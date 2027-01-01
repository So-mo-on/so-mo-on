"""Turns data.py and templates/ into plain web pages in public/.

    python3 build.py          build the site (this is what the host runs)
    python3 build.py serve    preview it at http://localhost:8080
"""
import importlib
import shutil
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from jinja2 import Environment, FileSystemLoader

import data

ROOT = Path(__file__).parent
PUBLIC = ROOT / "public"
PAGES = {                      # web address → template
    "/": "index.html",
    "/writing": "writing.html",
    "/symptonet": "analytics.html",   # linked from the CV
}


def build():
    importlib.reload(data)
    content = {
        "name": data.NAME,
        "tagline": data.TAGLINE,
        "about": data.ABOUT,
        "contact": data.CONTACT,
        "experiences": data.WORK_EXPERIENCES,
        "projects": data.PROJECTS,
        "education": data.EDUCATION,
        "presentations": data.PRESENTATIONS,
        "skills": data.SKILLS,
        "papers": data.PAPERS,
        "writing_intro": data.WRITING_INTRO,
    }
    templates = Environment(loader=FileSystemLoader(ROOT / "templates"), autoescape=True)
    pages = {path: templates.get_template(name).render(path=path, **content) for path, name in PAGES.items()}

    shutil.copytree(ROOT / "static", PUBLIC / "static", dirs_exist_ok=True,
                    ignore=shutil.ignore_patterns("*.md", ".*"))
    for path, html in pages.items():
        folder = PUBLIC / path.strip("/")
        folder.mkdir(parents=True, exist_ok=True)
        (folder / "index.html").write_text(html, encoding="utf-8")
    not_found = templates.get_template("404.html").render(path="", **content)
    (PUBLIC / "404.html").write_text(not_found, encoding="utf-8")


class Preview(SimpleHTTPRequestHandler):
    def do_GET(self):
        # Rebuild on each page view, so saved edits show after a refresh.
        if "." not in self.path:
            try:
                build()
            except Exception as error:
                message = f"The site could not be built.\n\n{type(error).__name__}: {error}"
                self.send_response(500)
                self.send_header("Content-Type", "text/plain; charset=utf-8")
                self.end_headers()
                self.wfile.write(message.encode())
                return
        super().do_GET()


if __name__ == "__main__":
    build()
    if sys.argv[1:] == ["serve"]:
        print("Preview: http://localhost:8080  (press Ctrl-C to stop)")
        try:
            ThreadingHTTPServer(("127.0.0.1", 8080), partial(Preview, directory=PUBLIC)).serve_forever()
        except KeyboardInterrupt:
            pass
    else:
        print(f"Built {len(PAGES)} pages in {PUBLIC}")
