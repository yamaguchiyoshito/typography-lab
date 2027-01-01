import contextlib
import importlib.util
import io
import json
import threading
import unittest
from http.client import HTTPConnection, RemoteDisconnected
from pathlib import Path

spec = importlib.util.spec_from_file_location("bridge", Path(__file__).resolve().parents[2] / "docs/tools/music-bridge.py")
bridge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bridge)


class TestBridge(unittest.TestCase):
    def setUp(self):
        self.server = bridge.Server((bridge.HOST, 0), bridge.Handler)
        self.old_port = bridge.PORT
        bridge.PORT = self.server.server_port
        self.calls = 0
        def provider():
            self.calls += 1
            return {"state": "playing", "title": "楽曲", "artist": "作曲家", "id": "1"}
        self.art_calls = 0
        def artwork(track):
            self.art_calls += 1
            return {"mime": "image/png", "image": "dummy"}
        self.commands = []
        def control(command):
            self.commands.append(command)
            return {"ok": True, "state": "paused" if command == "pause" else "playing"}
        self.server.music = bridge.Player(provider, artwork, control)
        self.spotify_commands = []
        def spotify_control(command):
            self.spotify_commands.append(command)
            return {"ok": True, "state": "playing"}
        self.server.spotify = bridge.Player(
            lambda: {"state": "paused", "title": "Other", "artist": "Band", "id": "spotify:track:1", "artwork": "https://i.scdn.co/image/x"},
            lambda track: {"mime": "image/jpeg", "image": track["artwork"][-1]}, spotify_control)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        bridge.PORT = self.old_port

    def request(self, method="GET", origin=bridge.ORIGIN, path=bridge.ENDPOINT, extra=None, body=None):
        conn = HTTPConnection(bridge.HOST, bridge.PORT, timeout=2)
        headers = dict(extra or {})
        if origin is not None:
            headers["Origin"] = origin
        conn.request(method, path, body=body, headers=headers)
        response = conn.getresponse()
        result = response.status, dict(response.getheaders()), response.read()
        conn.close()
        return result

    def test_metadata_and_cache(self):
        code, headers, body = self.request()
        self.assertEqual(code, 200)
        self.assertEqual(headers["Access-Control-Allow-Origin"], bridge.ORIGIN)
        self.assertEqual(headers["Cache-Control"], "no-store")
        self.assertEqual(json.loads(body)["title"], "楽曲")
        self.request()
        self.assertEqual(self.calls, 1)

    def test_reject_other_origins_and_hosts(self):
        for origin in (None, "null", "https://example.org"):
            self.assertEqual(self.request(origin=origin)[0], 403)
        self.assertEqual(self.request(extra={"Host": "example.org"})[0], 403)
        self.assertEqual(self.request(path="/")[0], 403)
        self.assertEqual(self.calls, 0)

    def test_artwork_opt_in_and_cache(self):
        self.request()
        self.assertEqual(self.art_calls, 0)
        self.assertEqual(self.request(path=bridge.ARTWORK_ENDPOINT, origin="https://example.org")[0], 403)
        code, headers, body = self.request(path=bridge.ARTWORK_ENDPOINT)
        self.assertEqual(code, 200)
        self.assertEqual(json.loads(body)["title"], "楽曲")
        self.assertTrue(json.loads(body)["available"])
        self.request(path=bridge.ARTWORK_ENDPOINT)
        self.assertEqual(self.art_calls, 1)

    def test_control_strict_and_explicit(self):
        headers = {"Content-Type": "application/json"}
        path = bridge.CONTROL_ENDPOINT
        self.assertEqual(self.request(path=path)[0], 403)
        self.assertEqual(self.request("POST", path=path, origin="https://example.org", extra=headers, body='{"command":"next"}')[0], 403)
        self.assertEqual(self.request("POST", path=path, body='{"command":"next"}')[0], 415)
        for body in ('{"command":"anything"}', '{"command":"play","script":"x"}', '{"command":[]}', 'x'*129):
            self.assertEqual(self.request("POST", path=path, extra=headers, body=body)[0], 400)
        self.assertEqual(self.commands, [])
        status, headers_out, _ = self.request("OPTIONS", path=path, extra={"Access-Control-Request-Method":"POST"})
        self.assertEqual(status, 204)
        self.assertEqual(headers_out["Access-Control-Allow-Headers"], "Content-Type")
        self.request()
        for command in ("previous", "next", "pause", "play"):
            code, _, body = self.request("POST", path=path, extra=headers, body=json.dumps({"command":command}))
            self.assertEqual(code, 200)
            self.assertTrue(json.loads(body)["ok"])
        self.request()
        self.assertEqual(self.calls, 2)  # The command invalidated cached metadata.
        self.assertEqual(self.commands, ["previous", "next", "pause", "play"])

    def test_spotify_is_apart_from_music(self):
        code, _, body = self.request(path="/v1/spotify/now-playing")
        data = json.loads(body)
        self.assertEqual((code, data["title"], data["bridge"]), (200, "Other", 4))
        self.assertNotIn("artwork", data)
        self.assertEqual(self.calls, 0)
        data = json.loads(self.request(path="/v1/spotify/artwork")[2])
        self.assertEqual((data["available"], data["image"], data["id"]), (True, "x", "spotify:track:1"))
        self.assertEqual(self.request(path="/v1/spotify/now-playing", origin="https://example.org")[0], 403)
        for path in ("/v1/spotify", "/v1/spotify/", "/v1/spotify/other", "/v1/spotify/v1/now-playing"):
            self.assertEqual(self.request(path=path)[0], 403)
        headers = {"Content-Type": "application/json"}
        self.assertEqual(self.request("POST", path="/v1/spotify/control", extra=headers, body='{"command":"next"}')[0], 200)
        self.assertEqual((self.commands, self.spotify_commands), ([], ["next"]))

    def test_spotify_cover_only_from_its_own_server(self):
        ran = []
        original = bridge.subprocess.run
        class Done:
            stdout = b"\xff\xd8\xff\xe0rest"
        bridge.subprocess.run = lambda command, **_: ran.append(command) or Done
        try:
            cover = "i.scdn.co/image/ab67616d0000b273abcdef0123456789"
            self.assertEqual(bridge.read_spotify_artwork({"artwork": "https://" + cover})["mime"], "image/jpeg")
            bridge.read_spotify_artwork({"artwork": "http://" + cover})
            self.assertEqual([c[-1] for c in ran], ["https://" + cover] * 2)
            for url in ("", "-o/tmp/x", "file:///etc/passwd", "https://example.org/image/ab67616d0000b273abcdef", "https://i.scdn.co.example.org/image/ab67616d0000b273abcdef", "https://i.scdn.co/image/ab67616d0000b273?x"):
                self.assertIsNone(bridge.read_spotify_artwork({"artwork": url}))
            self.assertEqual(len(ran), 2)
        finally:
            bridge.subprocess.run = original

    def test_page_gone_before_the_answer(self):
        # A reload closes the connection; the bridge says nothing and goes on.
        original = bridge.Handler.respond_json
        def answer(error):
            def fail(handler, *_):
                raise error
            done = threading.Event()
            finish = self.server.shutdown_request
            def finished(request):
                finish(request)
                done.set()
            self.server.shutdown_request = finished
            bridge.Handler.respond_json = fail
            try:
                with contextlib.redirect_stderr(io.StringIO()) as said:
                    with self.assertRaises((RemoteDisconnected, ConnectionError)):
                        self.request()
                    self.assertTrue(done.wait(2))
                return said.getvalue()
            finally:
                bridge.Handler.respond_json = original
                del self.server.shutdown_request
        self.assertEqual(answer(BrokenPipeError(32, "Broken pipe")), "")
        self.assertEqual(answer(ConnectionResetError(54, "Reset")), "")
        self.assertIn("RuntimeError", answer(RuntimeError("a real fault")))
        self.assertEqual(self.request()[0], 200)

    def test_preflight(self):
        code, headers, _ = self.request("OPTIONS", extra={"Access-Control-Request-Method": "GET", "Access-Control-Request-Private-Network": "true"})
        self.assertEqual(code, 204)
        self.assertEqual(headers["Access-Control-Allow-Private-Network"], "true")
        self.assertEqual(headers["Access-Control-Allow-Origin"], bridge.ORIGIN)
        self.assertEqual(self.request("OPTIONS", extra={"Access-Control-Request-Method": "POST"})[0], 403)
        self.assertEqual(self.calls, 0)


if __name__ == "__main__":
    unittest.main()
