import MediaPlayer
import UIKit

/// What the Music app plays, in the words of music-bridge.py. iOS lets another app
/// read its song, its place in the song and, for most songs, its cover. For a song
/// which is streamed the cover can be missing: then the number of the song, and
/// nothing else, is sent to Apple for it.
final class Player {
    enum Standing { case asking, refused, silent, paused, playing }
    var standing: (Standing) -> Void = { _ in }
    /// For Notes: a song plays and has no name, and where the last cover was found.
    var nameless: () -> Void = {}
    private(set) var from: String?

    /// Touched only once there is permission.
    private lazy var music = MPMusicPlayerController.systemMusicPlayer
    private var asked = false
    private var cover: (id: String, image: String?, at: Date)?
    private let web: URLSession = {
        let plain = URLSessionConfiguration.ephemeral
        plain.httpCookieStorage = nil
        plain.timeoutIntervalForRequest = 6
        return URLSession(configuration: plain)
    }()

    /// The page asks about once a second.
    func answer(_ path: String, _ reply: @escaping (Int, String) -> Void) {
        func send(_ status: Int, _ body: [String: Any]) {
            let all = body.merging(["version": 1, "bridge": 4]) { mine, _ in mine }
            reply(status, String(decoding: (try? JSONSerialization.data(withJSONObject: all)) ?? Data("{}".utf8), as: UTF8.self))
        }
        switch path {
        case "now-playing": send(200, now())
        case "artwork": Task { @MainActor in send(200, await artwork()) }
        default: send(404, ["ok": false])
        }
    }

    private func now() -> [String: Any] {
        switch MPMediaLibrary.authorizationStatus() {
        case .authorized: break
        case .notDetermined:
            if !asked { asked = true; MPMediaLibrary.requestAuthorization { _ in } }
            standing(.asking)
            return ["state": "stopped"]
        default:
            standing(.refused)
            return ["state": "error", "reason": "permission"]
        }
        guard let song = music.nowPlayingItem, let title = song.title, !title.isEmpty else {
            standing(.silent)
            if music.playbackState == .playing { nameless() }
            return ["state": "stopped"]
        }
        let playing = [.playing, .seekingForward, .seekingBackward].contains(music.playbackState), at = music.currentPlaybackTime
        standing(playing ? .playing : .paused)
        return ["state": playing ? "playing" : "paused", "app": "Music", "position": at.isFinite ? max(0, at) : 0,
                "duration": song.playbackDuration.isFinite ? song.playbackDuration : 0].merging(names(song)) { mine, _ in mine }
    }

    private func names(_ song: MPMediaItem) -> [String: Any] {
        ["id": number(song) ?? String(song.persistentID), "title": song.title ?? "", "artist": song.artist ?? "", "album": song.albumTitle ?? ""]
    }

    /// The number of a song at Apple. One from a CD has none.
    private func number(_ song: MPMediaItem) -> String? {
        let id = song.playbackStoreID
        return id.range(of: "^[1-9][0-9]{3,19}$", options: .regularExpression) == nil ? nil : id
    }

    @MainActor private func artwork() async -> [String: Any] {
        guard MPMediaLibrary.authorizationStatus() == .authorized, let song = music.nowPlayingItem else { return ["available": false] }
        let all = names(song), id = all["id"] as! String
        if cover?.id != id || (cover?.image == nil && Date().timeIntervalSince(cover!.at) >= 10) {
            var image = song.artwork?.image(at: CGSize(width: 1000, height: 1000))?.jpegData(compressionQuality: 0.92)
            from = image == nil ? nil : "device"
            if image == nil, let number = number(song) { image = await fetch(number); from = image == nil ? nil : "Apple" }
            cover = (id, image?.base64EncodedString(), Date())
        }
        guard cover?.id == id, let image = cover?.image else { return all.merging(["available": false]) { mine, _ in mine } }
        return all.merging(["available": true, "mime": "image/jpeg", "image": image]) { mine, _ in mine }
    }

    /// Two requests, both to Apple: where the cover is, and the cover.
    private func fetch(_ number: String) async -> Data? {
        var ask = URLComponents(string: "https://itunes.apple.com/lookup")!
        ask.queryItems = [URLQueryItem(name: "id", value: number), URLQueryItem(name: "country", value: Locale.current.region?.identifier ?? "US")]
        guard let (data, _) = try? await web.data(from: ask.url!), let found = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let small = (found["results"] as? [[String: Any]])?.first?["artworkUrl100"] as? String,
              let place = URL(string: small.replacingOccurrences(of: "100x100bb", with: "1000x1000bb")),
              place.scheme == "https", place.host?.hasSuffix(".mzstatic.com") == true,
              let (image, _) = try? await web.data(from: place), image.count <= 8 * 1024 * 1024 else { return nil }
        return UIImage(data: image)?.jpegData(compressionQuality: 0.92)
    }
}
