"""เซิร์ฟเวอร์สำหรับลองเว็บในเครื่อง ทำงานเหมือน Cloudflare Pages:
ที่อยู่ที่ไม่มีไฟล์จริง เช่น /tarot หรือ /months จะได้ index.html (เว็บเลือกหน้าเองจากที่อยู่)

ใช้:  python tools/serve.py [port]    แล้วเปิด http://localhost:5173
"""
import http.server
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 5173


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path):
            self.path = '/index.html'
        return super().send_head()

    def end_headers(self):
        # ไม่ให้เบราว์เซอร์จำไฟล์เก่า แก้โค้ดแล้วรีเฟรชเห็นทันที
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


if __name__ == '__main__':
    http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
