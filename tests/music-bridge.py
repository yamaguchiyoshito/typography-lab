import importlib.util
import json
import threading
import unittest
from http.client import HTTPConnection
from pathlib import Path

spec = importlib.util.spec_from_file_location("bridge", Path(__file__).resolve().parents[1] / "docs/tools/music-bridge.py")
bridge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bridge)


class TestBridge(unittest.TestCase):
    def setUp(self):
        self.server = bridge.ThreadingHTTPServer((bridge.HOST, 0), bridge.Handler)
        self.old_port = bridge.PORT
        bridge.PORT = self.server.server_port
        self.calls = 0
        def provider():
            self.calls += 1
            return {"state": "playing", "title": "楽曲", "artist": "作曲家", "id": "1"}
        self.server.cache = bridge.MusicCache(provider)
        self.art_calls = 0
        def artwork(track):
            self.art_calls += 1
            return {"mime": "image/png", "image": "dummy"}
        self.server.artwork = bridge.ArtworkCache(artwork)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        bridge.PORT = self.old_port

    def request(self, method="GET", origin=bridge.ORIGIN, path=bridge.ENDPOINT, extra=None):
        conn = HTTPConnection(bridge.HOST, bridge.PORT, timeout=2)
        headers = dict(extra or {})
        if origin is not None:
            headers["Origin"] = origin
        conn.request(method, path, headers=headers)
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

    def test_preflight(self):
        code, headers, _ = self.request("OPTIONS", extra={"Access-Control-Request-Method": "GET", "Access-Control-Request-Private-Network": "true"})
        self.assertEqual(code, 204)
        self.assertEqual(headers["Access-Control-Allow-Private-Network"], "true")
        self.assertEqual(headers["Access-Control-Allow-Origin"], bridge.ORIGIN)
        self.assertEqual(self.request("OPTIONS", extra={"Access-Control-Request-Method": "POST"})[0], 403)
        self.assertEqual(self.calls, 0)


if __name__ == "__main__":
    unittest.main()
