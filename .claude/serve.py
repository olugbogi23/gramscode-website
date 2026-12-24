"""Dev server mirroring the GitHub Pages build: pages from agencygtm.framer.website/, assets from repo root."""
import http.server, os, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SITE = os.path.join(ROOT, "agencygtm.framer.website")

class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self, path):
        rel = http.server.SimpleHTTPRequestHandler.translate_path(self, path)
        rel = os.path.relpath(rel, os.getcwd())
        for base in (SITE, ROOT):
            p = os.path.join(base, rel)
            if os.path.exists(p):
                return p
        return os.path.join(SITE, rel)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

os.chdir(SITE)
http.server.ThreadingHTTPServer(("", int(sys.argv[1])), H).serve_forever()
