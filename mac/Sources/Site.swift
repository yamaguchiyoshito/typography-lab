import Foundation
import WebKit

/// The files of the page, out of the app itself: theater://app/theater.html.
final class Site: NSObject, WKURLSchemeHandler {
    static let scheme = "theater"
    static let home = URL(string: "theater://app/theater.html")!
    static let web = URL(string: "https://yamaguchiyoshito.github.io/typography-lab/")!

    private let root = Bundle.main.resourceURL!.appendingPathComponent("site", isDirectory: true).standardizedFileURL
    private let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8",
                         "svg": "image/svg+xml", "png": "image/png", "ttf": "font/ttf", "woff2": "font/woff2"]

    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url else { return task.didFailWithError(URLError(.badURL)) }
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        guard file.path.hasPrefix(root.path + "/"), let type = types[file.pathExtension], let data = try? Data(contentsOf: file) else {
            return task.didFailWithError(URLError(.fileDoesNotExist))
        }
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
                                        headerFields: ["Content-Type": type, "Content-Length": String(data.count)])!)
        task.didReceive(data)
        task.didFinish()
    }

    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}

    /// Where a page which this app does not hold is on the web.
    static func onWeb(_ url: URL) -> URL? {
        if url.scheme == "https" { return url }
        guard url.scheme == scheme, var parts = URLComponents(url: url, resolvingAgainstBaseURL: false) else { return nil }
        parts.scheme = web.scheme
        parts.host = web.host
        parts.path = web.path + "/" + url.path.drop { $0 == "/" }
        parts.path = parts.path.replacingOccurrences(of: "//", with: "/")
        return parts.url
    }
}
