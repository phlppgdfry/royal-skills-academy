#!/usr/bin/env python3
"""Check real exported route/file targets, including a GitHub project prefix."""

import os
import re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1] / "out"
PREFIX = os.environ.get("NEXT_PUBLIC_BASE_PATH", "")
ORIGIN = "https://export.invalid"
errors = []
checked = 0


class Targets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in {"href", "src"} and value:
                self.urls.append(value)


if PREFIX and not re.fullmatch(r"/[A-Za-z0-9_-]+(?:/[A-Za-z0-9_-]+)*", PREFIX):
    raise SystemExit("Ongeldige NEXT_PUBLIC_BASE_PATH.")
pages = sorted(ROOT.rglob("*.html"))
if not (ROOT / "index.html").is_file() or not (ROOT / "404.html").is_file():
    raise SystemExit("Geen volledige statische export: voer npm run build uit.")
if not (ROOT / ".nojekyll").is_file():
    errors.append(".nojekyll ontbreekt; _next moet op GitHub Pages beschikbaar blijven.")
for page in pages:
    relative = page.relative_to(ROOT).as_posix()
    route = "/" + relative
    if route.endswith("index.html"):
        route = route[:-len("index.html")]
    parser = Targets()
    parser.feed(page.read_text())
    for raw in parser.urls:
        if raw.startswith("#"):
            continue
        target = urlsplit(urljoin(ORIGIN + PREFIX + route, raw))
        if target.scheme not in {"http", "https"} or target.netloc != "export.invalid":
            continue
        pathname = unquote(target.path)
        if PREFIX and not pathname.startswith(PREFIX + "/"):
            errors.append(f"{relative}: doel buiten projectpad: {raw}")
            continue
        local = (ROOT / pathname[len(PREFIX):].lstrip("/")).resolve()
        if not local.is_relative_to(ROOT.resolve()):
            errors.append(f"{relative}: doel buiten export: {raw}")
            continue
        if local.is_dir():
            local = local / "index.html"
        checked += 1
        if not local.is_file():
            errors.append(f"{relative}: ontbrekend doel: {raw}")

if errors:
    print("\n".join(errors[:50]))
    raise SystemExit(f"FOUT: {len(errors)} ongeldige doelen.")
print(f"OK: {len(pages)} HTML-bestanden, {checked} lokale links/assets; prefix {PREFIX or '/'}.")
