import Foundation

/// The words of the app. Japanese is the source and the key; words.json holds
/// the others in the order of `columns`. macOS picks the language out of the
/// .lproj folders: that of the Mac, or the one set for this app alone.
enum Words {
    static let language = Bundle.main.preferredLocalizations.first ?? "en"
    private static let columns = ["en", "ko", "zh-Hant", "zh-HK"]
    private static let all: [String: String] = {
        guard let column = columns.firstIndex(of: language), let url = Bundle.main.url(forResource: "words", withExtension: "json"),
              let data = try? Data(contentsOf: url), let rows = try? JSONDecoder().decode([String: [String]].self, from: data) else { return [:] }
        // Hong Kong has an entry of its own only where it differs from Taiwan.
        return rows.mapValues { $0[min(column, $0.count - 1)] }
    }()

    /// A menu may come before the word, where the same word means two things.
    static func say(_ text: String) -> String { all[text] ?? text.components(separatedBy: "/").last! }

    /// What shell.js needs to put the page into the same language.
    static var script: String {
        let data = try! JSONSerialization.data(withJSONObject: ["language": language, "words": all] as [String: Any])
        return "window.theaterWords=" + String(decoding: data, as: UTF8.self) + ";"
    }
}
