import AppKit
import WebKit

/// Theater --check FOLDER [works]: plays two made-up songs, saves what is on the
/// screen and a report, and ends. It reads no player and keeps nothing else.
final class Check {
    private let folder: URL, works: Int
    private var song = 0
    private var faults: [String] = []
    private var saves: [String] = []
    private let songs = [["id": "1", "title": "遠くの街の灯り", "artist": "架空の楽団", "album": "夜の標本"],
                         ["id": "2", "title": "Paper Moon Station", "artist": "Imaginary Band", "album": "Night Samples"]]

    /// Theater --player [spotify]: what the app says, once, and without the window.
    static func player() -> Never {
        let music = Music(CommandLine.arguments.contains("spotify") ? .spotify : .music)
        music.answer("now-playing", command: nil) { status, now in
            print(status, now)
            music.answer("artwork", command: nil) { status, art in
                print(status, art.prefix(200), art.count)
                music.answer("control", command: "pause") { status, done in
                    print(status, done)
                    exit(0)
                }
            }
        }
        RunLoop.main.run()
        exit(1)
    }

    init?(_ arguments: [String]) {
        guard let at = arguments.firstIndex(of: "--check"), arguments.count > at + 1 else { return nil }
        folder = URL(fileURLWithPath: arguments[at + 1], isDirectory: true)
        works = arguments.count > at + 2 ? Int(arguments[at + 2]) ?? 60 : 60
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
    }

    func noted(_ line: String) { if line != "start", line != "end" { faults.append(line) } }

    func saved(_ file: URL, _ name: String) {
        let place = folder.appendingPathComponent("saved-" + name)
        try? FileManager.default.removeItem(at: place)
        try? FileManager.default.moveItem(at: file, to: place)
        saves.append(name)
    }

    func answer(_ path: String, _ reply: (Int, String) -> Void) {
        var body: [String: Any] = ["version": 1, "bridge": 4, "state": "playing", "app": "Music", "position": 12, "duration": 200]
        body.merge(songs[song]) { _, new in new }
        if path == "artwork", let url = Bundle.main.url(forResource: "icon", withExtension: "png"), let data = try? Data(contentsOf: url) {
            body.merge(["available": true, "mime": "image/png", "image": data.base64EncodedString()]) { _, new in new }
        }
        reply(200, String(decoding: try! JSONSerialization.data(withJSONObject: body), as: UTF8.self))
    }

    func begin(_ app: AppDelegate) {
        Task { @MainActor in
            var report: [String: Any] = [:]
            do {
                try await shown(app)
                try await picture(app, "first")
                var memories = [memory()]
                let started = Date()
                for n in 1...max(1, works) {
                    if n == works / 2 { song = 1; try await shown(app) }
                    _ = try await app.web.callAsyncJavaScript("""
                        const before=current;document.querySelector('#next').click();
                        for(let i=0;i<600&&current===before;i++)await new Promise(r=>setTimeout(r,25));
                        if(current===before)throw Error('no next work');
                        """, arguments: [:], in: nil, contentWorld: .page)
                    if n % max(1, works / 10) == 0 { memories.append(memory()) }
                    if n <= 12 || n > works - 4 { try await picture(app, String(format: "work-%03d", n)) }
                }
                report["secondsPerWork"] = Date().timeIntervalSince(started) / Double(max(1, works))
                report["memory"] = memories
                report["page"] = try await app.web.callAsyncJavaScript("""
                    return {agent:navigator.userAgent,secure:isSecureContext,filter:'filter' in CanvasRenderingContext2D.prototype,
                     source:document.querySelector('#sourceMusic').getAttribute('aria-pressed'),status:document.querySelector('#musicStatus').textContent,
                     jacket:current.state.jacketBack>0,stored:(()=>{try{localStorage.setItem('t','1');return localStorage.getItem('t')==='1'}catch{return false}})()}
                    """, arguments: [:], in: nil, contentWorld: .page)
                _ = try await app.web.evaluateJavaScript("document.querySelector('#share').click();document.querySelector('#png').click()")
                for _ in 0..<80 where saves.isEmpty { try await Task.sleep(nanoseconds: 250_000_000) }
                report["link"] = NSPasteboard.general.string(forType: .string)?.hasPrefix(Site.web.absoluteString) ?? false
                report["asked"] = try await asked()
                app.help()
                try await Task.sleep(nanoseconds: 1_500_000_000)
                report["help"] = NSApp.windows.contains { $0.isVisible && ($0.contentView as? WKWebView)?.title == Words.say("Theaterの使い方") }
                report["language"] = Words.language
                report["menus"] = NSApp.mainMenu!.items.flatMap { $0.submenu!.items.map(\.title) }.filter { !$0.isEmpty }
                try await words(app)
            } catch {
                faults.append("check: \(error)")
            }
            report["works"] = works
            report["saved"] = saves
            report["faults"] = faults
            let good = faults.isEmpty && !saves.isEmpty && report["link"] as? Bool == true && report["help"] as? Bool == true
            report["good"] = good
            let data = try! JSONSerialization.data(withJSONObject: report, options: [.prettyPrinted, .sortedKeys])
            try? data.write(to: folder.appendingPathComponent("report.json"))
            print(String(decoding: data, as: UTF8.self))
            exit(good ? 0 : 1)
        }
    }

    /// The open settings and the guide, and what was left in Japanese in another language.
    @MainActor private func words(_ app: AppDelegate) async throws {
        for (open, name) in [("#musicSettings", "music"), ("#settings", "settings")] {
            _ = try await app.web.callAsyncJavaScript("document.querySelector(open).click()", arguments: ["open": open], in: nil, contentWorld: .page)
            try await picture(app, "words-" + name)
            guard Words.language != "ja" else { continue }
            let left = try await app.web.callAsyncJavaScript("""
                return [...document.querySelectorAll('.panel *')].filter(e=>e.offsetParent&&e.id!=='musicTrack'&&e.id!=='musicMeta')
                 .flatMap(e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data.trim())).filter(t=>/[\\u3040-\\u30ff]/.test(t));
                """, arguments: [:], in: nil, contentWorld: .page) as? [String] ?? []
            if !left.isEmpty { faults.append("in Japanese: " + left.joined(separator: " | ")) }
        }
        if let view = NSApp.windows.first(where: { $0.isVisible && $0.title == Words.say("Theaterの使い方") })?.contentView as? WKWebView,
           let image = try? await view.takeSnapshot(configuration: nil), let tiff = image.tiffRepresentation,
           let data = NSBitmapImageRep(data: tiff)?.representation(using: .jpeg, properties: [.compressionFactor: 0.8]) {
            try data.write(to: folder.appendingPathComponent("words-help.jpg"))
        }
    }

    /// How often a player is asked in four seconds: before it has told of a song,
    /// right after that, and while the same song goes on.
    @MainActor private func asked() async throws -> [Int] {
        final class Count { var n = 0 }
        var all: [Int] = []
        for app in [Music.App.music, .spotify] {
            let count = Count()
            let player = Music(app) { count.n += 1; return ["state": "playing", "id": "1", "title": "t", "artist": "a", "position": 1.0, "duration": 300.0] }
            for part in 0..<3 {
                if part == 1 {
                    DistributedNotificationCenter.default().postNotificationName(.init(Music.notices[app]![0]), object: nil, userInfo: nil, deliverImmediately: true)
                    try await Task.sleep(nanoseconds: 300_000_000)
                }
                let before = count.n
                for _ in 0..<4 {
                    await withCheckedContinuation { done in player.answer("now-playing", command: nil) { _, _ in done.resume() } }
                    try await Task.sleep(nanoseconds: 1_050_000_000)
                }
                all.append(count.n - before)
            }
        }
        if all[0] < 4 || all[3] < 4 || all[1] < 2 || all[4] < 2 || all[2] > 0 || all[5] > 0 { faults.append("asked: \(all)") }
        return all
    }

    /// Waits until the song is on the page together with its cover.
    @MainActor private func shown(_ app: AppDelegate) async throws {
        for _ in 0..<240 {
            try await Task.sleep(nanoseconds: 250_000_000)
            let there = try? await app.web.callAsyncJavaScript(
                "return typeof current!=='undefined'&&!!current&&current.state.text===title&&current.state.jacketBack>0&&!musicTextPending",
                arguments: ["title": songs[song]["title"]!], in: nil, contentWorld: .page) as? Bool
            if there == true { return }
        }
        throw CocoaError(.coderValueNotFound, userInfo: [NSLocalizedDescriptionKey: "the song is not shown"])
    }

    @MainActor private func picture(_ app: AppDelegate, _ name: String) async throws {
        try await Task.sleep(nanoseconds: 900_000_000)
        let image = try await app.web.takeSnapshot(configuration: nil)
        guard let tiff = image.tiffRepresentation, let map = NSBitmapImageRep(data: tiff),
              let data = map.representation(using: .jpeg, properties: [.compressionFactor: 0.8]) else { return }
        try data.write(to: folder.appendingPathComponent(name + ".jpg"))
    }

    /// Megabytes held by this app and the processes of its page.
    private func memory() -> Int {
        let process = Process(), out = Pipe()
        process.executableURL = URL(fileURLWithPath: "/bin/ps")
        process.arguments = ["-axo", "rss=,comm="]
        process.standardOutput = out
        guard (try? process.run()) != nil else { return 0 }
        let text = String(decoding: out.fileHandleForReading.readDataToEndOfFile(), as: UTF8.self)
        return text.split(separator: "\n").filter { $0.contains("com.apple.WebKit") || $0.hasSuffix("/Theater") }
            .reduce(0) { $0 + (Int($1.split(separator: " ").first ?? "0") ?? 0) } / 1024
    }
}
