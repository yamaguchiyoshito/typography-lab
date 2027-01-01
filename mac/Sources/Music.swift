import Foundation

/// What plays, its cover, and four commands: the work of music-bridge.py, whose
/// scripts are built in, without its server. Nothing leaves this Mac.
final class Music {
    typealias Track = [String: Any]
    static let commands: Set<String> = ["previous", "next", "pause", "play"]
    private static let largest = 8 * 1024 * 1024

    private let reading = DispatchQueue(label: "theater.music")
    private let drawing = DispatchQueue(label: "theater.artwork")
    private var track: Track = ["state": "not-running"]
    private var read = Date.distantPast
    private var heard = false
    private var cover: (key: [String], image: Track?, at: Date)?

    /// The status and the JSON which the bridge would answer with.
    func answer(_ path: String, command: String?, reply: @escaping (Int, String) -> Void) {
        func send(_ status: Int, _ body: Track) {
            let all = body.merging(["version": 1, "bridge": 4]) { mine, _ in mine }
            let data = (try? JSONSerialization.data(withJSONObject: all)) ?? Data("{}".utf8)
            DispatchQueue.main.async { reply(status, String(decoding: data, as: UTF8.self)) }
        }
        switch path {
        case "now-playing":
            reading.async { send(200, self.now()) }
        case "artwork":
            drawing.async { send(200, self.artwork()) }
        case "control":
            guard let command, Self.commands.contains(command) else { return send(400, ["ok": false, "reason": "invalid-command"]) }
            reading.async {
                let result = self.control(command)
                self.read = .distantPast
                send(result["ok"] as? Bool == true ? 200 : 409, result)
            }
        default:
            send(404, ["ok": false])
        }
    }

    private func now() -> Track {
        if Date().timeIntervalSince(read) >= 1 {
            track = ask()
            read = Date()
        }
        return track
    }

    private func ask() -> Track {
        // Until the music app has answered once, no answer in time means that the
        // question of macOS, whether Theater may read it, is still on the screen.
        var late = false
        guard let out = run("now", ["-l", "JavaScript"], late: { late = true }), let data = try? JSONSerialization.jsonObject(with: out) as? Track,
              let state = data["state"] as? String, ["playing", "paused", "stopped", "not-running", "error"].contains(state)
        else { return ["state": "error", "reason": late && !heard ? "permission" : "music-unavailable"] }
        if ["playing", "paused", "stopped"].contains(state) { heard = true }
        return data
    }

    private func control(_ command: String) -> Track {
        guard let out = run("control", ["-l", "JavaScript"], [command]),
              let data = try? JSONSerialization.jsonObject(with: out) as? Track else { return ["ok": false, "reason": "music-unavailable"] }
        return data
    }

    private func identity(_ track: Track) -> [String] {
        ["id", "title", "artist", "album"].map { track[$0] as? String ?? "" }
    }

    private func artwork() -> Track {
        let track = reading.sync { now() }, key = identity(track)
        guard ["playing", "paused"].contains(track["state"] as? String ?? ""), !key[1].isEmpty else { return ["available": false] }
        if cover == nil || cover!.key != key || (cover!.image == nil && Date().timeIntervalSince(cover!.at) >= 10) {
            cover = (key, draw(track, key), Date())
        }
        let names: Track = ["id": key[0], "title": key[1], "artist": key[2], "album": key[3], "available": cover?.image != nil]
        return names.merging(cover?.image ?? [:]) { mine, _ in mine }
    }

    private func draw(_ track: Track, _ key: [String]) -> Track? {
        guard let app = track["app"] as? String, ["Music", "iTunes"].contains(app) else { return nil }
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("theater-art-" + UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: file) }
        guard run("artwork-" + app, [], [file.path]) != nil, let data = try? Data(contentsOf: file),
              data.count <= Self.largest, let mime = kind(data) else { return nil }
        // The song may have changed while its cover was read.
        guard identity(reading.sync { ask() }) == key else { return nil }
        return ["mime": mime, "image": data.base64EncodedString()]
    }

    private func kind(_ data: Data) -> String? {
        if data.starts(with: [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]) { return "image/png" }
        if data.starts(with: [0xFF, 0xD8, 0xFF]) { return "image/jpeg" }
        if data.starts(with: Data("GIF8".utf8)) { return "image/gif" }
        return nil
    }

    /// One of the built-in scripts. It has six seconds.
    private func run(_ script: String, _ options: [String], _ arguments: [String] = [], late: () -> Void = {}) -> Data? {
        guard let file = Bundle.main.url(forResource: script, withExtension: "txt", subdirectory: "scripts") else { return nil }
        let process = Process(), out = Pipe()
        process.executableURL = URL(fileURLWithPath: "/usr/bin/osascript")
        process.arguments = options + [file.path] + arguments
        process.standardOutput = out
        process.standardError = FileHandle.nullDevice
        do { try process.run() } catch { return nil }
        let limit = DispatchWorkItem { if process.isRunning { process.terminate() } }
        DispatchQueue.global().asyncAfter(deadline: .now() + 6, execute: limit)
        let data = out.fileHandleForReading.readDataToEndOfFile()
        process.waitUntilExit()
        limit.cancel()
        if process.terminationReason == .uncaughtSignal { late() }
        return process.terminationStatus == 0 ? data : nil
    }
}
