import AppKit
import WebKit

final class AppDelegate: NSObject, NSApplicationDelegate, NSWindowDelegate {
    private var window: NSWindow!
    private var guide: NSWindow?
    private(set) var web: WKWebView!
    private let music = Music(.music), spotify = Music(.spotify)
    private var check: Check?
    private var watching: [NSKeyValueObservation] = []
    private var awake: NSObjectProtocol?
    private var saving: [ObjectIdentifier: (file: URL, name: String)] = [:]

    func applicationDidFinishLaunching(_ notification: Notification) {
        check = Check(CommandLine.arguments)
        NSApp.mainMenu = menu()

        let setup = WKWebViewConfiguration()
        setup.setURLSchemeHandler(Site(), forURLScheme: Site.scheme)
        setup.preferences.isElementFullscreenEnabled = true
        setup.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "theater")
        let shell = try! String(contentsOf: Bundle.main.url(forResource: "shell", withExtension: "js")!, encoding: .utf8)
        setup.userContentController.addUserScript(WKUserScript(source: Words.script + "\n" + shell, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        if check != nil { setup.websiteDataStore = .nonPersistent() }

        web = WKWebView(frame: .zero, configuration: setup)
        web.navigationDelegate = self
        web.uiDelegate = self
        web.underPageBackgroundColor = NSColor(srgbRed: 0x16 / 255, green: 0x1B / 255, blue: 0x19 / 255, alpha: 1)

        window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 1200, height: 760),
                          styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
        window.title = "Theater"
        window.minSize = NSSize(width: 480, height: 360)
        window.isReleasedWhenClosed = false
        window.collectionBehavior = .fullScreenPrimary
        window.appearance = NSAppearance(named: .darkAqua)
        window.backgroundColor = web.underPageBackgroundColor
        window.contentView = web
        window.delegate = self
        window.center()
        if check == nil { window.setFrameAutosaveName("Theater") }
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(web)
        NSApp.activate(ignoringOtherApps: true)

        watching = [web.observe(\.fullscreenState) { [weak self] _, _ in DispatchQueue.main.async { self?.stayAwake() } }]
        note("start")
        web.load(URLRequest(url: check == nil ? kept() : Site.home))
        check?.begin(self)
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
    func applicationWillTerminate(_ notification: Notification) { keep(); note("end") }
    func windowWillClose(_ notification: Notification) { keep() }
    func windowDidEnterFullScreen(_ notification: Notification) { stayAwake() }
    func windowDidExitFullScreen(_ notification: Notification) { stayAwake() }

    // The page writes its settings into its own address. That is all there is to keep.
    private func keep() {
        guard check == nil, let url = web.url, url.scheme == Site.scheme, url.path == Site.home.path else { return }
        UserDefaults.standard.set(url.absoluteString, forKey: "page")
    }

    private func kept() -> URL {
        guard let text = UserDefaults.standard.string(forKey: "page"), let url = URL(string: text),
              url.scheme == Site.scheme, url.path == Site.home.path else { return Site.home }
        return url
    }

    /// In full screen it hangs on the wall: the display stays on.
    private func stayAwake() {
        let full = window.styleMask.contains(.fullScreen) || web.fullscreenState == .inFullscreen
        if full, awake == nil {
            awake = ProcessInfo.processInfo.beginActivity(options: [.userInitiated, .idleDisplaySleepDisabled], reason: "Theater in full screen")
        } else if !full, let held = awake {
            ProcessInfo.processInfo.endActivity(held)
            awake = nil
        }
    }

    /// ~/Library/Logs/Theater.log holds starts and faults, and never a song.
    func note(_ line: String) {
        check?.noted(line)
        let file = FileManager.default.urls(for: .libraryDirectory, in: .userDomainMask)[0].appendingPathComponent("Logs/Theater.log")
        let data = Data((ISO8601DateFormatter().string(from: Date()) + " " + line + "\n").utf8)
        if let handle = try? FileHandle(forWritingTo: file) {
            defer { try? handle.close() }
            _ = try? handle.seekToEnd()
            try? handle.write(contentsOf: data)
        } else {
            try? data.write(to: file)
        }
    }

    private func menu() -> NSMenu {
        let bar = NSMenu()
        func add(_ title: String, _ items: [(String, Selector, String)?]) {
            let item = NSMenuItem(), list = NSMenu(title: Words.say(title))
            for entry in items {
                if let (name, action, key) = entry { list.addItem(withTitle: Words.say(name), action: action, keyEquivalent: key) } else { list.addItem(.separator()) }
            }
            item.submenu = list
            bar.addItem(item)
        }
        add("Theater", [("Theaterについて", #selector(about), ""), nil,
                        ("Theaterを隠す", #selector(NSApplication.hide(_:)), "h"), nil,
                        ("Theaterを終了", #selector(NSApplication.terminate(_:)), "q")])
        // Without these, the fields of the page take no shortcuts.
        add("編集", [("編集/取り消す", Selector(("undo:")), "z"), nil, ("編集/カット", #selector(NSText.cut(_:)), "x"), ("編集/コピー", #selector(NSText.copy(_:)), "c"),
                   ("編集/ペースト", #selector(NSText.paste(_:)), "v"), ("編集/すべてを選択", #selector(NSText.selectAll(_:)), "a")])
        add("ウインドウ", [("ウインドウ/しまう", #selector(NSWindow.performMiniaturize(_:)), "m"), ("ウインドウ/閉じる", #selector(NSWindow.performClose(_:)), "w")])
        NSApp.windowsMenu = bar.items.last?.submenu
        add("ヘルプ", [("Theaterの使い方", #selector(help), "?"), ("曲の操作を許可する…", #selector(permission), ""), nil,
                     ("Web版のTheaterを開く", #selector(openWeb), "")])
        NSApp.helpMenu = bar.items.last?.submenu
        return bar
    }

    @objc private func about() {
        let centred = NSMutableParagraphStyle()
        centred.alignment = .center
        centred.lineSpacing = 3
        let text = [Words.say("いま流れている曲を、一枚の絵に。"), "",
                    Words.say("再生中の曲名とジャケットを、文字の作品にして飾ります。"),
                    Words.say("曲の情報は、このMacの外へ送りません。"),
                    Words.say("Spotifyのジャケットだけ、Spotifyから受け取ります。"), "",
                    Words.say("同梱の書体") + ": Alfa Slab One, Dela Gothic One, UnifrakturMaguntia, Soukou Mincho, Zero Gothic, Rampart One, "
                        + "Train One, Stick, Reggae One, RocknRoll One, DotGothic16, Palette Mosaic, Sawarabi Mincho, "
                        + "GenYoMin2 JP, Zen Old Mincho, Shippori Mincho B1, GenRyuMin2 JP, Hina Mincho",
                    "(SIL Open Font License 1.1)", "Oradano-mincho-GSRR (terms of its author)"].joined(separator: "\n")
        let credits = NSAttributedString(string: text, attributes: [
            .font: NSFont.systemFont(ofSize: 11), .foregroundColor: NSColor.labelColor, .paragraphStyle: centred])
        NSApp.orderFrontStandardAboutPanel(options: [.credits: credits])
    }

    /// The guide is a page of the app, and holds no script.
    @objc func help() {
        if guide == nil, let page = Bundle.main.url(forResource: "help", withExtension: "html") {
            let setup = WKWebViewConfiguration()
            setup.defaultWebpagePreferences.allowsContentJavaScript = false
            let view = WKWebView(frame: .zero, configuration: setup)
            let made = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 560, height: 700),
                                styleMask: [.titled, .closable, .resizable], backing: .buffered, defer: false)
            made.title = Words.say("Theaterの使い方")
            made.isReleasedWhenClosed = false
            made.contentView = view
            made.center()
            view.loadFileURL(page, allowingReadAccessTo: Bundle.main.resourceURL!)
            guide = made
        }
        guide?.makeKeyAndOrderFront(nil)
    }

    @objc private func permission() {
        NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Automation")!)
    }

    @objc private func openWeb() {
        if let page = Site.onWeb(Site.home) { NSWorkspace.shared.open(page) }
    }
}

extension AppDelegate: WKScriptMessageHandlerWithReply {
    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.securityOrigin.protocol == Site.scheme,
              let body = message.body as? [String: Any] else { return replyHandler(nil, "refused") }
        if let path = body["ask"] as? String {
            let reply: (Int, String) -> Void = { replyHandler([$0, $1] as [Any], nil) }
            if let check { return check.answer(path, reply) }
            let other = path.hasPrefix("spotify/")
            (other ? spotify : music).answer(other ? String(path.dropFirst(8)) : path, command: body["command"] as? String, reply: reply)
        } else if let text = body["copy"] as? String {
            NSPasteboard.general.clearContents()
            NSPasteboard.general.setString(text, forType: .string)
            replyHandler(true, nil)
        } else if let fault = body["fault"] as? String {
            note("fault " + fault.prefix(300))
            replyHandler(true, nil)
        } else {
            replyHandler(nil, "refused")
        }
    }
}

extension AppDelegate: WKNavigationDelegate {
    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if action.shouldPerformDownload { return decisionHandler(.download) }
        guard let url = action.request.url else { return decisionHandler(.cancel) }
        let own = url.scheme == Site.scheme && (url.path == Site.home.path || action.targetFrame?.isMainFrame == false)
        if own || (url.scheme == "about" && action.targetFrame?.isMainFrame == false) { return decisionHandler(.allow) }
        decisionHandler(.cancel)
        if action.navigationType == .linkActivated, let page = Site.onWeb(url) { NSWorkspace.shared.open(page) }
    }

    func webView(_ webView: WKWebView, navigationAction: WKNavigationAction, didBecome download: WKDownload) { download.delegate = self }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        note("page stopped, started again")
        webView.reload()
    }
}

extension AppDelegate: WKUIDelegate {
    // A link for a window of its own opens in the browser.
    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration, for action: WKNavigationAction,
                 windowFeatures: WKWindowFeatures) -> WKWebView? {
        if let url = action.request.url, let page = Site.onWeb(url) { NSWorkspace.shared.open(page) }
        return nil
    }

    func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters, initiatedByFrame frame: WKFrameInfo,
                 completionHandler: @escaping ([URL]?) -> Void) {
        let panel = NSOpenPanel()
        panel.allowsMultipleSelection = parameters.allowsMultipleSelection
        panel.beginSheetModal(for: window) { completionHandler($0 == .OK ? panel.urls : nil) }
    }
}

// The page gives up its picture after five seconds, so it is written first and
// the place for it is asked for afterwards.
extension AppDelegate: WKDownloadDelegate {
    func download(_ download: WKDownload, decideDestinationUsing response: URLResponse, suggestedFilename: String,
                  completionHandler: @escaping (URL?) -> Void) {
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("theater-save-" + UUID().uuidString)
        saving[ObjectIdentifier(download)] = (file, suggestedFilename)
        completionHandler(file)
    }

    func downloadDidFinish(_ download: WKDownload) {
        guard let (file, name) = saving.removeValue(forKey: ObjectIdentifier(download)) else { return }
        if let check { return check.saved(file, name) }
        let panel = NSSavePanel()
        panel.nameFieldStringValue = name
        panel.beginSheetModal(for: window) { [weak self] answer in
            defer { try? FileManager.default.removeItem(at: file) }
            guard answer == .OK, let place = panel.url else { return }
            do { try Data(contentsOf: file).write(to: place, options: .atomic) } catch { self?.note("fault not saved"); NSAlert(error: error).runModal() }
        }
    }

    func download(_ download: WKDownload, didFailWithError error: Error, resumeData: Data?) {
        if let (file, _) = saving.removeValue(forKey: ObjectIdentifier(download)) { try? FileManager.default.removeItem(at: file) }
        note("fault download")
    }
}
