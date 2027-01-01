import UIKit
import WebKit

/// Theater --check: two made-up songs in place of the Music app, a few works, the
/// screen turned once. Pictures and a report stay in Documents, and the app ends.
final class Check {
    var faults: [String] = [], saved: [URL] = []
    private var song = 0
    private let folder = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    private let songs = [["id": "1", "title": "遠くの街の灯り", "artist": "架空の楽団", "album": "夜の標本"],
                         ["id": "2", "title": "Paper Moon Station", "artist": "Imaginary Band", "album": "Night Samples"]]

    init?(_ arguments: [String]) { guard arguments.contains("--check") else { return nil } }

    func answer(_ path: String, _ reply: (Int, String) -> Void) {
        var body: [String: Any] = ["version": 1, "bridge": 4, "state": "playing", "app": "Music", "position": 12, "duration": 200]
        body.merge(songs[song]) { _, new in new }
        if path == "artwork", let data = UIImage(named: "cover.png")?.pngData() {
            body.merge(["available": true, "mime": "image/png", "image": data.base64EncodedString()]) { _, new in new }
        }
        reply(200, String(decoding: try! JSONSerialization.data(withJSONObject: body), as: UTF8.self))
    }

    func begin(_ wall: Wall) {
        Task { @MainActor in
            var report: [String: Any] = ["language": Words.language, "system": UIDevice.current.systemVersion]
            do {
                try await Task.sleep(nanoseconds: 1_000_000_000)
                let pad = wall.traitCollection.userInterfaceIdiom == .pad
                try await shown(wall)
                try await picture(wall, "work-0")
                let started = Date()
                for n in 1...8 {
                    if n == 5 {
                        song = 1
                        // An iPad lets no app turn its window. The page is turned in tests/ios.
                        if !pad { turn(wall) }
                        try await shown(wall)
                        try await Task.sleep(nanoseconds: 1_500_000_000)
                    }
                    try await script(wall, "window.before=current")
                    wall.showNext()
                    try await wait("no next work") { try await self.script(wall, "return current!==before") as? Bool == true }
                    try await picture(wall, "work-\(n)")
                }
                report["seconds"] = Date().timeIntervalSince(started)
                wall.save()
                try await wait("nothing saved") { !self.saved.isEmpty }
                report["saved"] = UIImage(contentsOfFile: saved[0].path).map { [$0.size.width, $0.size.height] } ?? []
                // Names of fonts which this system does not have: another is drawn.
                report["page"] = try await script(wall, """
                    const c=document.createElement('canvas').getContext('2d'),wide=f=>{c.font='40px '+f;return c.measureText('Theater mwiQ 遠くの街').width};
                    const has=n=>['monospace','serif'].some(f=>Math.abs(wide('"'+n+'",'+f)-wide(f))>.01);
                    const own=new Set([...document.fonts].map(f=>f.family.replace(/"/g,''))),general=/^(sans-serif|serif|monospace|cursive|fantasy|system-ui|ui-.*)$/;
                    const lists=fontPresetGroups.flatMap(g=>g[1].map(r=>r[0].split(',').map(n=>n.trim().replace(/"/g,'')).filter(n=>!general.test(n)))).filter(l=>l.length);
                    return {agent:navigator.userAgent,ratio:devicePixelRatio,drawn:[current.bitmap.width,current.bitmap.height],page:[innerWidth,innerHeight],
                     missing:lists.filter(l=>!l.some(n=>own.has(n)||has(n))).map(l=>l[0]),
                     seen:[...document.querySelectorAll('header,button,aside')].filter(e=>e.checkVisibility()).length}
                    """)
                if (report["page"] as? [String: Any])?["seen"] as? Int != 0 { faults.append("controls are seen") }
            } catch {
                faults.append("check: \(error)")
            }
            report["faults"] = faults
            report["good"] = faults.isEmpty
            let data = try! JSONSerialization.data(withJSONObject: report, options: [.prettyPrinted, .sortedKeys])
            try? data.write(to: folder.appendingPathComponent("report.json"))
            exit(faults.isEmpty ? 0 : 1)
        }
    }

    @MainActor private func turn(_ wall: Wall) {
        wall.view.window?.windowScene?.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight)) { self.faults.append("turn: \($0.localizedDescription)") }
    }

    @MainActor @discardableResult private func script(_ wall: Wall, _ text: String) async throws -> Any? {
        try await wall.web.callAsyncJavaScript(text, arguments: ["title": songs[song]["title"]!], in: nil, contentWorld: .page)
    }

    @MainActor private func wait(_ fault: String, _ done: () async throws -> Bool) async throws {
        for _ in 0..<240 {
            if try await done() { return }
            try await Task.sleep(nanoseconds: 250_000_000)
        }
        throw CocoaError(.coderValueNotFound, userInfo: [NSLocalizedDescriptionKey: fault])
    }

    @MainActor private func shown(_ wall: Wall) async throws {
        try await wait("the song is not shown") {
            (try? await self.script(wall, "return typeof current!=='undefined'&&!!current&&current.state.text===title&&current.state.jacketBack>0&&!musicTextPending")) as? Bool == true
        }
    }

    @MainActor private func picture(_ wall: Wall, _ name: String) async throws {
        try await Task.sleep(nanoseconds: 2_000_000_000)
        let image = UIGraphicsImageRenderer(bounds: wall.view.bounds).image { _ in wall.view.drawHierarchy(in: wall.view.bounds, afterScreenUpdates: true) }
        try image.jpegData(compressionQuality: 0.85)?.write(to: folder.appendingPathComponent(name + ".jpg"))
    }
}
