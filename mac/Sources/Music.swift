import Foundation

/// What plays, its cover, and four commands: the work of music-bridge.py, whose
/// scripts are built in, without its server. One for Music, and one for Spotify,
/// whose covers come from its image server. Nothing else leaves this Mac.
final class Music: NSObject {
    typealias Track = [String: Any]
    enum App { case music, spotify }
    /// Both apps tell every program when a song starts or stops.
    static let notices: [App: [String]] = [.music: ["com.apple.Music.playerInfo", "com.apple.iTunes.playerInfo"],
                                        .spotify: ["com.spotify.client.PlaybackStateChanged"]]
    static let commands: Set<String> = ["previous", "next", "pause", "play"]
    private static let largest = 8 * 1024 * 1024

    private let reading = DispatchQueue(label: "theater.music")
    private let drawing = DispatchQueue(label: "theater.artwork")
    private var track: Track = ["state": "not-running"]
    private var read = Date.distantPast
    private var heard = false
    private let app: App
    private let asking: (() -> Track)?
    // Once the app has been heard to tell of its songs, it is asked each 15
    // seconds, and each second only just after the news.
    private var told = false
    private var news = Date.distantPast
    private var cover: (key: [String], image: Track?, at: Date)?

    init(_ app: App, asking: (() -> Track)? = nil) {
        self.app = app
        self.asking = asking
        super.init()
        for name in Self.notices[app]! {
            DistributedNotificationCenter.default().addObserver(self, selector: #selector(changed), name: .init(name), object: nil,
                                                                suspensionBehavior: .deliverImmediately)
        }
    }

    @objc private func changed() {
        reading.async {
            self.told = true
            self.news = Date()
            self.read = .distantPast
        }
    }

    /// The status and the JSON which the bridge would answer with.
    func answer(_ path: String, command: String?, reply: @escaping (Int, String) -> Void) {
        func send(_ status: Int, _ body: Track) {
            let all = body.merging(["version": 1, "bridge": 4]) { mine, _ in mine }
            let data = (try? JSONSerialization.data(withJSONObject: all)) ?? Data("{}".utf8)
            DispatchQueue.main.async { reply(status, String(decoding: data, as: UTF8.self)) }
        }
        switch path {
        case "now-playing":
            reading.async { send(200, self.now().filter { $0.key != "artwork" }) }
        case "artwork":
            drawing.async { send(200, self.artwork()) }
        case "control":
            guard let command, Self.commands.contains(command) else { return send(400, ["ok": false, "reason": "invalid-command"]) }
            reading.async {
                let result = self.control(command)
                self.read = .distantPast
                self.news = Date()
                send(result["ok"] as? Bool == true ? 200 : 409, result)
            }
        default:
            send(404, ["ok": false])
        }
    }

    private func now() -> Track {
        let age = Date().timeIntervalSince(read), fresh = Date().timeIntervalSince(news) < 4
        let position = track["position"] as? Double, duration = track["duration"] as? Double ?? 0, playing = track["state"] as? String == "playing"
        let over = playing && duration > 0 && (position ?? 0) + age >= duration
        if age < 1 || (age < 15 && told && !fresh && !over && track["state"] as? String != "error") {
            guard playing, let position else { return track }
            return track.merging(["position": duration > 0 ? min(duration, position + age) : position + age]) { _, new in new }
        }
        let before = track
        track = asking?() ?? ask()
        // A song of which there was no news: back to asking each second.
        if told, !fresh, identity(before) != identity(track) || before["state"] as? String != track["state"] as? String { told = false }
        read = Date()
        return track
    }

    private func ask() -> Track {
        // Until the music app has answered once, no answer in time means that the
        // question of macOS, whether Theater may read it, is still on the screen.
        var late = false
        guard let out = run(app == .spotify ? "now-Spotify" : "now", ["-l", "JavaScript"], late: { late = true }), let data = try? JSONSerialization.jsonObject(with: out) as? Track,
              let state = data["state"] as? String, ["playing", "paused", "stopped", "not-running", "error"].contains(state)
        else { return ["state": "error", "reason": late && !heard ? "permission" : "music-unavailable"] }
        if ["playing", "paused", "stopped"].contains(state) { heard = true }
        return data
    }

    private func control(_ command: String) -> Track {
        guard let out = run(app == .spotify ? "control-Spotify" : "control", ["-l", "JavaScript"], [command]),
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
        if self.app == .spotify { return fetch(track) }
        guard let app = track["app"] as? String, ["Music", "iTunes"].contains(app) else { return nil }
        let file = FileManager.default.temporaryDirectory.appendingPathComponent("theater-art-" + UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: file) }
        guard run("artwork-" + app, [], [file.path]) != nil, let data = try? Data(contentsOf: file),
              data.count <= Self.largest, let mime = kind(data) else { return nil }
        // The song may have changed while its cover was read.
        guard identity(reading.sync { ask() }) == key else { return nil }
        return ["mime": mime, "image": data.base64EncodedString()]
    }

    /// Spotify gives the address of the cover at its own image server: the only
    /// request which leaves this Mac, and only for a cover which is wanted.
    private func fetch(_ track: Track) -> Track? {
        let address = (track["artwork"] as? String ?? "").replacingOccurrences(of: "http://", with: "https://")
        guard address.range(of: "^https://i\\.scdn\\.co/image/[0-9a-zA-Z]{16,80}$", options: .regularExpression) != nil,
              let data = run(URL(fileURLWithPath: "/usr/bin/curl"), ["-fsS", "--proto", "=https", "--max-time", "6", "--max-filesize", String(Self.largest), address]),
              data.count <= Self.largest, let mime = kind(data) else { return nil }
        return ["mime": mime, "image": data.base64EncodedString()]
    }

    private func kind(_ data: Data) -> String? {
        if data.starts(with: [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]) { return "image/png" }
        if data.starts(with: [0xFF, 0xD8, 0xFF]) { return "image/jpeg" }
        if data.starts(with: Data("GIF8".utf8)) { return "image/gif" }
        return nil
    }

    /// One of the built-in scripts.
    private func run(_ script: String, _ options: [String], _ arguments: [String] = [], late: () -> Void = {}) -> Data? {
        guard let file = Bundle.main.url(forResource: script, withExtension: "txt", subdirectory: "scripts") else { return nil }
        return run(URL(fileURLWithPath: "/usr/bin/osascript"), options + [file.path] + arguments, late: late)
    }

    /// What a program of macOS prints. It has six seconds.
    private func run(_ program: URL, _ arguments: [String], late: () -> Void = {}) -> Data? {
        let process = Process(), out = Pipe()
        process.executableURL = program
        process.arguments = arguments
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
