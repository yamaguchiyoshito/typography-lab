#!/usr/bin/env python3
"""Read-only macOS Music/iTunes bridge for Typography Theater. No dependencies."""
import json
import platform
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = "127.0.0.1"
PORT = 8765
ORIGIN = "https://yamaguchiyoshito.github.io"
ENDPOINT = "/v1/now-playing"
SCRIPT = r"""
function run() {
  var app = null;
  for (var i = 0; i < 2; i++) {
    try {
      var candidate = Application(["Music", "iTunes"][i]);
      if (candidate.running()) { app = candidate; break; }
    } catch (e) {}
  }
  if (!app) return JSON.stringify({state: "not-running"});
  try {
    var state = String(app.playerState());
    if (state !== "playing" && state !== "paused") {
      return JSON.stringify({state: "stopped"});
    }
    var track = app.currentTrack();
    var title = String(track.name() || "");
    var artist = String(track.artist() || "");
    var id = "";
    try { id = String(track.persistentID() || ""); } catch (e) {}
    return JSON.stringify({state: state, title: title, artist: artist, id: id});
  } catch (e) {
    return JSON.stringify({state: "error", reason: e.errorNumber === -1743 ? "permission" : "music-unavailable"});
  }
}
"""

def read_music():
    try:
        result = subprocess.run(
            ["/usr/bin/osascript", "-l", "JavaScript", "-e", SCRIPT],
            capture_output=True, text=True, timeout=6, check=True,
        )
        data = json.loads(result.stdout)
        if data.get("state") not in ("playing", "paused", "stopped", "not-running", "error"):
            raise ValueError("Unexpected state")
        return data
    except subprocess.CalledProcessError as error:
        return {"state": "error", "reason": "permission" if "-1743" in (error.stderr or "") else "music-unavailable"}
    except (OSError, ValueError, subprocess.TimeoutExpired):
        return {"state": "error", "reason": "music-unavailable"}


class MusicCache:
    """Limit Apple Events to at most one read per second across all tabs."""
    def __init__(self, provider=read_music):
        self.provider = provider
        self.lock = threading.Lock()
        self.updated = float("-inf")
        self.data = {"state": "not-running"}

    def get(self):
        with self.lock:
            if time.monotonic() - self.updated >= 1:
                self.data = self.provider()
                self.updated = time.monotonic()
            return dict(self.data)


class Handler(BaseHTTPRequestHandler):
    def allowed(self):
        # Exact browser origin and Host. Do not accept LAN access, DNS rebinding,
        # arbitrary websites, file:// origins, or requests with a missing Origin.
        return (self.headers.get("Host") == f"{HOST}:{PORT}"
                and self.headers.get("Origin") == ORIGIN
                and self.path == ENDPOINT)

    def cors(self):
        self.send_header("Access-Control-Allow-Origin", ORIGIN)
        self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")

    def do_OPTIONS(self):
        if not self.allowed() or self.headers.get("Access-Control-Request-Method") != "GET":
            self.send_error(403)
            return
        self.send_response(204)
        self.cors()
        self.send_header("Access-Control-Allow-Methods", "GET")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()

    def do_GET(self):
        if not self.allowed():
            self.send_error(403)
            return
        body = json.dumps({"version": 1, **self.server.cache.get()}, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *_):
        pass  # Never log listening data or request details.


def main():
    if platform.system() != "Darwin":
        raise SystemExit("This bridge requires macOS Music or iTunes.")
    try:
        with ThreadingHTTPServer((HOST, PORT), Handler) as server:
            server.cache = MusicCache()
            print("Typography Theater — Apple Music bridge")
            print("Open https://yamaguchiyoshito.github.io/typography-lab/theater.html")
            print("再生設定 → Apple Music。初回の操作許可を承認してください。")
            print("Ctrl+C で終了。曲名・アーティストを外部サーバーへ送信しません。", flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
    except OSError as error:
        raise SystemExit(f"Bridge could not listen on {HOST}:{PORT}: {error}")


if __name__ == "__main__":
    main()
