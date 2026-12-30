#!/usr/bin/env python3
"""Local macOS Music/iTunes metadata and explicit playback controls. No dependencies."""
import base64
import json
import tempfile
from pathlib import Path
import platform
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HOST = "127.0.0.1"
PORT = 8765
ORIGIN = "https://yamaguchiyoshito.github.io"
ENDPOINT = "/v1/now-playing"
ARTWORK_ENDPOINT = "/v1/artwork"
CONTROL_ENDPOINT = "/v1/control"
COMMANDS = frozenset(("previous", "next", "pause", "play"))
MAX_ART_BYTES = 8 * 1024 * 1024
SCRIPT = r"""
function run() {
  var app = null, appName = "";
  for (var i = 0; i < 2; i++) {
    try {
      var candidate = Application(["Music", "iTunes"][i]);
      if (candidate.running()) { app = candidate; appName = ["Music", "iTunes"][i]; break; }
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
    var result = {state: state, title: title, artist: artist, id: id, app: appName};
    try { result.album = String(track.album() || ""); } catch (e) {}
    try { result.genre = String(track.genre() || ""); } catch (e) {}
    try { result.composer = String(track.composer() || ""); } catch (e) {}
    try { result.duration = Number(track.duration()); } catch (e) {}
    try { result.position = Number(app.playerPosition()); } catch (e) {}
    return JSON.stringify(result);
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


CONTROL_SCRIPT = r"""
function run(argv) {
  var app = null;
  for (var i = 0; i < 2; i++) {
    try {
      var candidate = Application(["Music", "iTunes"][i]);
      if (candidate.running()) { app = candidate; break; }
    } catch (e) {}
  }
  if (!app) return JSON.stringify({ok: false, reason: "not-running"});
  try {
    switch (argv[0]) {
      case "previous": app.previousTrack(); break;
      case "next": app.nextTrack(); break;
      case "pause": app.pause(); break;
      case "play": app.play(); break;
      default: return JSON.stringify({ok: false, reason: "invalid-command"});
    }
    return JSON.stringify({ok: true, state: String(app.playerState())});
  } catch (e) {
    return JSON.stringify({ok: false, reason: e.errorNumber === -1743 ? "permission" : "music-unavailable"});
  }
}
"""


def control_music(command):
    # Only fixed commands are accepted. Never evaluate caller-supplied scripts.
    if command not in COMMANDS:
        return {"ok": False, "reason": "invalid-command"}
    try:
        result = subprocess.run(
            ["/usr/bin/osascript", "-l", "JavaScript", "-e", CONTROL_SCRIPT, command],
            capture_output=True, text=True, timeout=6, check=True,
        )
        data = json.loads(result.stdout)
        if data.get("ok") is True:
            return {"ok": True, "state": data.get("state", "")}
        return {"ok": False, "reason": data.get("reason", "music-unavailable")}
    except (OSError, ValueError, subprocess.SubprocessError):
        return {"ok": False, "reason": "music-unavailable"}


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

    def invalidate(self):
        with self.lock:
            self.updated = float("-inf")



# Read only artwork that Music makes available through its scripting interface.
# Never scrape Apple Music or bypass unavailable streaming artwork.
ART_SCRIPT = r"""
on run argv
  set outPath to POSIX file (item 1 of argv)
  tell application "APP_NAME"
    set bytes to raw data of artwork 1 of current track
  end tell
  set outFile to open for access outPath with write permission
  try
    set eof outFile to 0
    write bytes to outFile
    close access outFile
  on error errMsg number errNum
    try
      close access outFile
    end try
    error errMsg number errNum
  end try
end run
"""


def track_identity(data):
    return tuple(data.get(k, "") for k in ("id", "title", "artist", "album"))


def read_artwork(track):
    app = track.get("app")
    if app not in ("Music", "iTunes"):
        return None
    try:
        with tempfile.TemporaryDirectory(prefix="theater-art-") as tmp:
            file = Path(tmp) / "artwork"
            subprocess.run(
                ["/usr/bin/osascript", "-e", ART_SCRIPT.replace("APP_NAME", app), str(file)],
                capture_output=True, timeout=6, check=True,
            )
            if not file.is_file() or file.stat().st_size > MAX_ART_BYTES:
                return None
            data = file.read_bytes()
            if data.startswith(b"\x89PNG\r\n\x1a\n"):
                mime = "image/png"
            elif data.startswith(b"\xff\xd8\xff"):
                mime = "image/jpeg"
            elif data.startswith(b"GIF87a") or data.startswith(b"GIF89a"):
                mime = "image/gif"
            else:
                return None
            # Re-read the song after extraction; a track may have changed meanwhile.
            if track_identity(read_music()) != track_identity(track):
                return None
            return {"mime": mime, "image": base64.b64encode(data).decode("ascii")}
    except (OSError, subprocess.SubprocessError):
        return None


class ArtworkCache:
    """One in-memory artwork at a time; metadata polling never includes image bytes."""
    def __init__(self, provider=read_artwork):
        self.provider = provider
        self.lock = threading.Lock()
        self.key = None
        self.result = None
        self.updated = float("-inf")

    def get(self, track):
        identity = track_identity(track)
        if track.get("state") not in ("playing", "paused") or not track.get("title"):
            return {"available": False}
        with self.lock:
            if self.key != identity or (self.result is None and time.monotonic() - self.updated >= 10):
                self.result = self.provider(track)
                self.key = identity
                self.updated = time.monotonic()
            return {"available": bool(self.result), **dict(zip(("id", "title", "artist", "album"), identity)), **(self.result or {})}


class Handler(BaseHTTPRequestHandler):
    def allowed(self):
        # Exact browser origin and Host. Do not accept LAN access, DNS rebinding,
        # arbitrary websites, file:// origins, or requests with a missing Origin.
        return (self.headers.get("Host") == f"{HOST}:{PORT}"
                and self.headers.get("Origin") == ORIGIN
                and self.path in (ENDPOINT, ARTWORK_ENDPOINT, CONTROL_ENDPOINT))

    def cors(self):
        self.send_header("Access-Control-Allow-Origin", ORIGIN)
        self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")

    def do_OPTIONS(self):
        method = "POST" if self.path == CONTROL_ENDPOINT else "GET"
        if not self.allowed() or self.headers.get("Access-Control-Request-Method") != method:
            self.send_error(403)
            return
        self.send_response(204)
        self.cors()
        self.send_header("Access-Control-Allow-Methods", method)
        if method == "POST":
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()

    def respond_json(self, status, payload):
        body = json.dumps({"version": 1, "bridge": 3, **payload}, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if not self.allowed() or self.path == CONTROL_ENDPOINT:
            self.send_error(403)
            return
        track = self.server.cache.get()
        payload = self.server.artwork.get(track) if self.path == ARTWORK_ENDPOINT else track
        self.respond_json(200, payload)

    def do_POST(self):
        if not self.allowed() or self.path != CONTROL_ENDPOINT:
            self.send_error(403)
            return
        # Require a non-simple JSON request (CORS preflight), strict small
        # payload and exact command allowlist. No arbitrary AppleScript.
        if self.headers.get("Content-Type", "").split(";")[0].strip().lower() != "application/json":
            self.send_error(415)
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 128:
                raise ValueError()
            self.connection.settimeout(3)
            body = json.loads(self.rfile.read(size))
            if not isinstance(body, dict) or set(body) != {"command"} or not isinstance(body["command"], str) or body["command"] not in COMMANDS:
                raise ValueError()
        except (ValueError, OSError):
            self.send_error(400)
            return
        with self.server.control_lock:
            result = self.server.control(body["command"])
            if result.get("ok") is True:
                self.server.cache.invalidate()
        self.respond_json(200 if result.get("ok") is True else 409, result)

    def log_message(self, *_):
        pass  # Never log listening data or request details.


def main():
    if platform.system() != "Darwin":
        raise SystemExit("This bridge requires macOS Music or iTunes.")
    try:
        with ThreadingHTTPServer((HOST, PORT), Handler) as server:
            server.cache = MusicCache()
            server.artwork = ArtworkCache()
            server.control = control_music
            server.control_lock = threading.Lock()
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
