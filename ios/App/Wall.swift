import UIKit
import WebKit

/// The one screen: the page of the Theater without its controls, and the hands on
/// it. A tap brings the next work, a swipe to the right the one before, and a long
/// press hands over the picture.
final class Wall: UIViewController {
    private(set) var web: WKWebView!
    private let player = Player()
    private var check: Check?
    private let notes = Notes()
    private let touch = UIView(), cover = UIView(), words = UILabel(), settings = UIButton(configuration: .tinted()), hint = UILabel()
    private var saving: [ObjectIdentifier: URL] = [:]
    private var busy = false

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .black
        check = Check(CommandLine.arguments)

        let setup = WKWebViewConfiguration()
        setup.setURLSchemeHandler(Site(), forURLScheme: Site.scheme)
        setup.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "theater")
        let scripts = ["shell", "touch"].map { try! String(contentsOf: Bundle.main.url(forResource: $0, withExtension: "js")!, encoding: .utf8) }
        setup.userContentController.addUserScript(WKUserScript(source: ([Words.script] + scripts).joined(separator: "\n"),
                                                               injectionTime: .atDocumentStart, forMainFrameOnly: true))
        setup.websiteDataStore = .nonPersistent()
        web = WKWebView(frame: view.bounds, configuration: setup)
        web.navigationDelegate = self
        web.isOpaque = false
        web.backgroundColor = .black
        web.scrollView.isScrollEnabled = false
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.isUserInteractionEnabled = false
        web.accessibilityElementsHidden = true
        view.addSubview(web)

        // VoiceOver finds one picture, which is told by its song.
        touch.isAccessibilityElement = true
        touch.accessibilityTraits = [.image, .button]
        touch.accessibilityHint = Words.say("タップで次の一枚、長押しで保存・共有")
        view.addSubview(touch)
        touch.addGestureRecognizer(UITapGestureRecognizer(target: self, action: #selector(showNext)))
        for direction in [UISwipeGestureRecognizer.Direction.left, .right] {
            let swipe = UISwipeGestureRecognizer(target: self, action: direction == .left ? #selector(showNext) : #selector(showPrevious))
            swipe.direction = direction
            touch.addGestureRecognizer(swipe)
        }
        touch.addGestureRecognizer(UILongPressGestureRecognizer(target: self, action: #selector(held)))

        cover.backgroundColor = .black
        for label in [words, hint] {
            label.textColor = UIColor(white: 1, alpha: 0.72)
            label.numberOfLines = 0
            label.textAlignment = .center
            label.adjustsFontForContentSizeCategory = true
            label.translatesAutoresizingMaskIntoConstraints = false
        }
        words.font = .preferredFont(forTextStyle: .body)
        hint.font = .preferredFont(forTextStyle: .footnote)
        hint.text = Words.say("タップで次の一枚、長押しで保存・共有")
        hint.alpha = 0
        settings.setTitle(Words.say("設定を開く"), for: .normal)
        settings.tintColor = .white
        settings.translatesAutoresizingMaskIntoConstraints = false
        settings.addAction(UIAction { _ in UIApplication.shared.open(URL(string: UIApplication.openSettingsURLString)!) }, for: .touchUpInside)
        cover.addSubview(words)
        cover.addSubview(settings)
        view.addSubview(cover)
        view.addSubview(hint)
        NSLayoutConstraint.activate([
            words.centerXAnchor.constraint(equalTo: cover.centerXAnchor), words.centerYAnchor.constraint(equalTo: cover.centerYAnchor),
            words.widthAnchor.constraint(lessThanOrEqualTo: cover.widthAnchor, multiplier: 0.8), words.widthAnchor.constraint(lessThanOrEqualToConstant: 420),
            settings.centerXAnchor.constraint(equalTo: cover.centerXAnchor), settings.topAnchor.constraint(equalTo: words.bottomAnchor, constant: 20),
            hint.centerXAnchor.constraint(equalTo: view.centerXAnchor), hint.widthAnchor.constraint(lessThanOrEqualTo: view.widthAnchor, multiplier: 0.8),
            hint.bottomAnchor.constraint(equalTo: view.safeAreaLayoutGuide.bottomAnchor, constant: -14)])
        player.nameless = { [weak self] in self?.notes?.nameless() }
        player.standing = { [weak self] in self?.stand($0) }
        stand(.asking)
        web.load(URLRequest(url: Site.home))
        check?.begin(self)
    }

    /// An iPad shows the work to its edges. On an iPhone the camera would cover a part.
    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        let inset = view.window?.safeAreaInsets ?? .zero, camera = traitCollection.userInterfaceIdiom == .phone && max(inset.top, inset.left) > 24
        web.frame = camera ? view.bounds.inset(by: UIEdgeInsets(top: inset.top, left: inset.left, bottom: inset.left > 0 ? 0 : inset.bottom, right: inset.right)) : view.bounds
        touch.frame = view.bounds
        cover.frame = view.bounds
    }

    /// Until the first song is on the wall there are words in its place. Later a pause
    /// or the end of a list leaves the last work where it hangs.
    private func stand(_ standing: Player.Standing) {
        UIApplication.shared.isIdleTimerDisabled = standing == .playing || check != nil
        guard !cover.isHidden else { return }
        settings.isHidden = standing != .refused
        words.text = switch standing {
        case .asking: ""
        case .refused: Words.say("「ミュージック」の曲を読む許可が必要です。")
        case .silent: Words.say("「ミュージック」で曲を再生すると、ここに絵が出ます。")
        case .playing, .paused: words.text
        }
    }

    private func uncover(_ title: String) {
        touch.accessibilityLabel = title
        guard !cover.isHidden else { return }
        UIView.animate(withDuration: 0.8) { self.cover.alpha = 0 } completion: { _ in self.cover.isHidden = true }
        UIView.animate(withDuration: 0.6, delay: 1.2) { self.hint.alpha = 1 } completion: { _ in
            UIView.animate(withDuration: 0.8, delay: 4) { self.hint.alpha = 0 }
        }
    }

    @objc func showNext() { press("next") }
    @objc private func showPrevious() { press("prev") }
    private func press(_ button: String) {
        UIView.animate(withDuration: 0.3) { self.hint.alpha = 0 }
        web.evaluateJavaScript("document.getElementById('\(button)').click()")
    }

    @objc private func held(_ press: UILongPressGestureRecognizer) {
        guard press.state == .began, !busy else { return }
        UIImpactFeedbackGenerator(style: .medium).impactOccurred()
        save()
    }

    func save() {
        busy = true
        web.evaluateJavaScript("document.getElementById('png').click()") { _, error in if error != nil { self.busy = false } }
        // The page may have nothing to give while it draws the next work.
        DispatchQueue.main.asyncAfter(deadline: .now() + 15) { self.busy = false }
    }

    private func share(_ file: URL) {
        let sheet = UIActivityViewController(activityItems: [file], applicationActivities: nil)
        sheet.completionWithItemsHandler = { _, _, _, _ in try? FileManager.default.removeItem(at: file.deletingLastPathComponent()) }
        sheet.popoverPresentationController?.sourceView = view
        sheet.popoverPresentationController?.sourceRect = CGRect(x: view.bounds.midX, y: view.bounds.maxY - 20, width: 1, height: 1)
        present(sheet, animated: true)
    }
}

extension Wall: WKScriptMessageHandlerWithReply {
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage, replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == Site.scheme,
              let body = message.body as? [String: Any] else { return replyHandler(nil, "refused") }
        if let path = body["ask"] as? String {
            let reply: (Int, String) -> Void = { [weak self] in
                self?.notes?.answered(path, $1, from: self?.player.from)
                replyHandler([$0, $1] as [Any], nil)
            }
            if let check { check.answer(path, reply) } else { player.answer(path, reply) }
        } else if let title = body["shown"] as? String {
            uncover(title)
            notes?.shown()
            replyHandler(true, nil)
        } else if let fault = body["fault"] as? String {
            check?.faults.append(fault)
            replyHandler(true, nil)
        } else {
            replyHandler(nil, "refused")
        }
    }
}

extension Wall: WKNavigationDelegate, WKDownloadDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if action.shouldPerformDownload { return decisionHandler(.download) }
        let url = action.request.url, inner = action.targetFrame?.isMainFrame == false
        decisionHandler(url?.scheme == Site.scheme && (url?.path == Site.home.path || inner) || url?.scheme == "about" && inner ? .allow : .cancel)
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        check?.faults.append("page stopped")
        notes?.stopped()
        webView.reload()
    }

    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String, completionHandler: @escaping (URL?) -> Void) {
        let folder = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let file = folder.appendingPathComponent(suggestedFilename)
        saving[ObjectIdentifier(download)] = file
        completionHandler(file)
    }

    func downloadDidFinish(_ download: WKDownload) {
        busy = false
        guard let file = saving.removeValue(forKey: ObjectIdentifier(download)) else { return }
        if let check { check.saved.append(file) } else { share(file) }
    }

    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        busy = false
        if let file = saving.removeValue(forKey: ObjectIdentifier(download)) { try? FileManager.default.removeItem(at: file.deletingLastPathComponent()) }
    }
}
