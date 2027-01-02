import UIKit

/// With NOTES=1 (ios/install.command notes), what can only be seen on a real device is
/// written to the Mac at the other end of the cable: each song with its cover and how
/// long its work took, and every five minutes the heat and the battery.
final class Notes {
    private var song: (name: String, at: Date, cover: String)?
    private var told: Set<String> = [], covers = 0, stops = 0, unnamed = false
    private let began = Date()

    init?() {
        guard ProcessInfo.processInfo.environment["NOTES"] == "1" else { return nil }
        UIDevice.current.isBatteryMonitoringEnabled = true
        write("記録を始めました。\(UIDevice.current.model) \(UIDevice.current.systemVersion)")
        Timer.scheduledTimer(withTimeInterval: 300, repeats: true) { [weak self] _ in self?.health() }
    }

    /// What the page was answered. from: where the cover was found.
    func answered(_ path: String, _ text: String, from: String?) {
        guard let body = try? JSONSerialization.jsonObject(with: Data(text.utf8)) as? [String: Any], let title = body["title"] as? String else { return }
        let name = title + " — " + (body["artist"] as? String ?? "")
        unnamed = false
        if song?.name != name {
            if let song, !told.contains(song.name) { write("×　\(song.name)　絵が出る前に次の曲になった") }
            song = (name, Date(), "なし")
        }
        if path == "artwork", body["available"] as? Bool == true { song?.cover = ["device": "端末から", "Apple": "Appleから"][from ?? ""] ?? "あり" }
    }

    /// The work of the song is on the screen.
    func shown() {
        guard let song, told.insert(song.name).inserted else { return }
        if song.cover != "なし" { covers += 1 }
        write("\(told.count)曲目　\(song.name)　ジャケット: \(song.cover)　\(String(format: "%.1f", Date().timeIntervalSince(song.at)))秒")
        if told.count == 10 { write("10曲の結果: ジャケットが出たのは\(covers)曲。" + (covers > 5 ? "この形で進められる。" : "半分以下なので、作り方を変える必要がある。")) }
    }

    func nameless() {
        guard !unnamed else { return }
        unnamed = true
        write("×　再生中なのに曲名が読めない")
    }

    func stopped() { stops += 1; write("×　絵のページが止まり、開き直した（\(stops)回目）") }

    private func health() {
        let heat = switch ProcessInfo.processInfo.thermalState { case .nominal: "ふつう"; case .fair: "少し温かい"; case .serious: "熱い"; case .critical: "とても熱い"; @unknown default: "不明" }
        let battery = UIDevice.current.batteryLevel
        write("\(Int(Date().timeIntervalSince(began) / 60))分　熱: \(heat)　電池: \(battery < 0 ? "不明" : "\(Int(battery * 100))%")　止まった回数: \(stops)")
    }

    private func write(_ line: String) { print(line); fflush(stdout) }
}
