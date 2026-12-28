#!/usr/bin/env python3
"""Build a self-contained reading dossier, combined prompts and a clean ZIP."""

import html
import json
import re
import shutil
import zipfile
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
prompts = sorted((ROOT / "master-prompts").glob("MP[0-9][0-9]-*.md"))
combined = "# Royal Skills Academy — MP01–MP11\n\n"
combined += "Uitvoerbare opdrachten; voer één MP tegelijk uit in de repository. "
combined += "Lees eerst AGENTS.md en PROGRESS.md. Dit bestand bundelt de afzonderlijke prompts.\n\n"
combined += "\n\n---\n\n".join(p.read_text() for p in prompts)
(ROOT / "MASTERPROMPTS-01-11.md").write_text(combined.rstrip() + "\n")

order = [
    "README.md", "START-HERE.md", "ROADMAP.md", "CURRICULUM.md",
    "docs/90-DAY-ACTION-PLAN.md", "docs/research/RESEARCH.md", "docs/research/SOURCES.md",
    "docs/PRODUCT.md", "docs/ARCHITECTURE.md", "docs/DESIGN.md", "docs/DATA-CONTRACTS.md",
    "docs/CONTENT-GUIDE.md", "docs/ASSESSMENT.md", "docs/SIMULATIONS.md", "docs/VENTURES.md",
    "docs/PRIVACY-COSTS.md", "docs/QA.md", "docs/DECISIONS.md", "docs/BACKLOG.md",
    "docs/LAUNCH-CHECKLIST.md", "docs/VERIFICATION-REPORT.md", "docs/MP01-VERIFICATION.md", "docs/MP02-VERIFICATION.md", "docs/MP02-STORAGE.md", "curriculum/WEEKS.md", "curriculum/queen-q01.md",
    "examples/README.md", "examples/venture-case.md", "templates/README.md",
]
order.extend(str(p.relative_to(ROOT)) for p in sorted((ROOT / "templates").glob("*.md"))
             if p.name != "README.md")
order.extend(f"curriculum/queen-q{i:02}.md" for i in range(2,13))
order.extend(["docs/MP03-CONTENT-REVIEW.md", "docs/MP03-VERIFICATION.md", "docs/handoffs/MP03.md"])
order.extend(f"curriculum/king-k{i:02}.md" for i in range(1,13))
order.extend(["docs/MP04-CONTENT-REVIEW.md", "docs/MP04-STORAGE.md", "docs/MP04-VERIFICATION.md", "docs/handoffs/MP04.md", "examples/marketing-experiment.md"])
order.extend(f"curriculum/emperor-e{i:02}.md" for i in range(1,16))
order.extend(["docs/MP05-CONTENT-REVIEW.md", "docs/MP05-STORAGE.md", "docs/MP05-VERIFICATION.md", "docs/handoffs/MP05.md", "examples/product-validation.md"])
order.extend(f"curriculum/financial-f{i:02}.md" for i in range(1,19))
order.extend(["docs/MP06-CONTENT-REVIEW.md", "docs/MP06-STORAGE.md", "docs/MP06-VERIFICATION.md", "docs/handoffs/MP06.md", "examples/finance-administration.md"])
order.extend(f"curriculum/leverage-l{i:02}.md" for i in range(1,19))
order.extend(["docs/MP07-CONTENT-REVIEW.md", "docs/MP07-STORAGE.md", "docs/MP07-VERIFICATION.md", "docs/handoffs/MP07.md", "examples/systems-sop.md"])
order.extend(f"curriculum/leadership-s{i:02}.md" for i in range(1,25))
order.extend(["docs/MP08-CONTENT-REVIEW.md", "docs/MP08-STORAGE.md", "docs/MP08-VERIFICATION.md", "docs/handoffs/MP08.md", "examples/leadership-decision-cycle.md"])
order.extend(f"curriculum/capital-c{i:02}.md" for i in range(1,25))
order.extend(["docs/MP09-CONTENT-REVIEW.md", "docs/MP09-STORAGE.md", "docs/MP09-VERIFICATION.md", "docs/handoffs/MP09.md", "examples/capital-allocation.md"])
order.extend(["simulations/README.md", "docs/MP10-STORAGE.md", "docs/MP10-AI-BOUNDARY.md", "docs/MP10-VERIFICATION.md", "docs/handoffs/MP10.md"])
order.extend(str(p.relative_to(ROOT)) for p in sorted((ROOT / "curriculum").glob("integration-i*.md")))
order.extend(str(p.relative_to(ROOT)) for p in sorted((ROOT / "curriculum").glob("graduation-i*.md")))
order.extend(["docs/MP11-CONTENT-REVIEW.md", "docs/MP11-STORAGE.md", "docs/MP11-VERIFICATION.md", "docs/KNOWN-ISSUES.md", "docs/handoffs/MP11.md"])
order.append("master-prompts/README.md")
order.extend(str(p.relative_to(ROOT)) for p in prompts)
order.extend(["AGENTS.md", "PROGRESS.md", "CHANGELOG.md"])
order.extend([
    "docs/GITHUB-PAGES.md", "docs/handoffs/MP11-0.11.3.md",
    "docs/DRAFTS-0.11.4.md", "docs/CONTENT-REVIEW-0.11.4.md",
    "docs/RELEASE-0.11.4.md", "docs/handoffs/MP11-0.11.4.md",
    "docs/RELEASE-0.11.5.md", "docs/handoffs/MP11-0.11.5.md",
])
sections = {name: f"doc-{i}" for i, name in enumerate(order)}


def inline(text, path):
    # Escape first; only our explicit Markdown constructs become HTML.
    text = html.escape(text)

    def link(match):
        label, target = match.group(1), html.unescape(match.group(2))
        if target.startswith(("https://", "http://")):
            return f'<a href="{html.escape(target, quote=True)}" rel="noreferrer">{label}</a>'
        local = target.split("#", 1)[0]
        resolved = (path.parent / unquote(local)).resolve()
        try:
            relative = str(resolved.relative_to(ROOT))
        except ValueError:
            return label
        if relative in sections:
            return f'<a href="#{sections[relative]}">{label}</a>'
        return f'<span title="Bestand in het downloadpakket">{label}</span>'

    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", link, text)
    text = re.sub(r"`([^`]+)`", r"<code>\1</code>", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    return text


def render(path):
    lines = path.read_text().splitlines()
    out, paragraph, list_kind, in_code = [], [], None, False

    def flush_paragraph():
        if paragraph:
            out.append("<p>" + inline(" ".join(paragraph), path) + "</p>")
            paragraph.clear()

    def close_list():
        nonlocal list_kind
        if list_kind:
            out.append(f"</{list_kind}>")
            list_kind = None

    i = 0
    while i < len(lines):
        line = lines[i]
        if line.startswith("```"):
            flush_paragraph()
            close_list()
            out.append("</code></pre>" if in_code else "<pre><code>")
            in_code = not in_code
        elif in_code:
            out.append(html.escape(line) + "\n")
        elif not line.strip():
            flush_paragraph()
            close_list()
        elif line.startswith("|"):
            flush_paragraph()
            close_list()
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-+:?", c) for c in cells):
                    rows.append(cells)
                i += 1
            out.append('<div class="table-wrap"><table>')
            for n, row in enumerate(rows):
                tag = "th" if n == 0 else "td"
                out.append("<tr>" + "".join(f"<{tag}>" + inline(c, path) + f"</{tag}>" for c in row) + "</tr>")
            out.append("</table></div>")
            continue
        elif re.match(r"^#{1,6} ", line):
            flush_paragraph()
            close_list()
            prefix, title = line.split(" ", 1)
            level = min(len(prefix) + 1, 6)
            out.append(f"<h{level}>" + inline(title, path) + f"</h{level}>")
        elif re.match(r"^(?:- |\d+\. )", line):
            flush_paragraph()
            kind = "ul" if line.startswith("- ") else "ol"
            if list_kind != kind:
                close_list()
                out.append(f"<{kind}>")
                list_kind = kind
            item = re.sub(r"^(?:- |\d+\. )", "", line)
            out.append("<li>" + inline(item, path) + "</li>")
        elif line.startswith("> "):
            flush_paragraph()
            close_list()
            out.append("<blockquote>" + inline(line[2:], path) + "</blockquote>")
        elif line == "---":
            flush_paragraph()
            close_list()
            out.append("<hr>")
        else:
            paragraph.append(line)
        i += 1
    flush_paragraph()
    close_list()
    if in_code:
        out.append("</code></pre>")
    return "\n".join(out)


nav, articles = [], []
for name in order:
    path = ROOT / name
    first = path.read_text().splitlines()[0].lstrip("# ")
    nav.append(f'<a href="#{sections[name]}">{html.escape(first)}</a>')
    articles.append(f'<article id="{sections[name]}"><div class="file">{html.escape(name)}</div>{render(path)}</article>')

page = '''<!doctype html>
<html lang="nl-BE"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Royal Skills Academy — voorbereidingsdossier</title><link rel="icon" href="data:,">
<style>
:root{color-scheme:light;--navy:#102033;--paper:#f7f5ef;--gold:#b28a39;--ink:#172334}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:var(--paper);color:var(--ink);font:16px/1.65 system-ui,-apple-system,sans-serif}
a{color:#254d79;text-underline-offset:3px}a:focus-visible,summary:focus-visible{outline:3px solid #b28a39;outline-offset:3px}
.skip{position:absolute;left:8px;top:-60px;background:white;padding:10px}.skip:focus{top:8px;z-index:5}
header{background:var(--navy);color:white;padding:50px max(24px,6vw)}header .tag{color:#e4c782;letter-spacing:.12em;font-size:12px;text-transform:uppercase}
h1{font-size:clamp(28px,4vw,48px);line-height:1.13;margin:14px 0}header p{max-width:740px;color:#d4deea}
.badge{display:inline-block;border:1px solid #8194aa;border-radius:20px;padding:4px 12px;font-size:13px}
.layout{display:grid;grid-template-columns:290px minmax(0,1fr);max-width:1520px;margin:auto}
aside{padding:28px 20px;align-self:start;position:sticky;top:0;max-height:100vh;overflow:auto;background:#edece6;border-right:1px solid #d8dde3}
nav a{display:block;font-size:13px;line-height:1.4;padding:7px 4px}summary{cursor:pointer;font-weight:650;margin-bottom:12px}
main{min-width:0;padding:16px clamp(20px,5vw,70px) 90px}article{padding:34px 0;border-bottom:1px solid #d8dde3;max-width:1000px}
article h2{font-size:30px;line-height:1.2;margin:8px 0 24px}h3{font-size:21px;margin:32px 0 10px}h4{font-size:18px;margin:25px 0 8px}
p,li{max-width:80ch}.file{font:12px/1.5 ui-monospace,monospace;color:#596777;overflow-wrap:anywhere}
.table-wrap{overflow:auto;margin:20px 0}table{border-collapse:collapse;font-size:14px;width:100%}th,td{text-align:left;vertical-align:top;padding:10px 12px;border:1px solid #d8dde3;min-width:110px}th{background:#e8ebee}
code{font:13px/1.5 ui-monospace,monospace;background:#e8ebee;padding:2px 4px;border-radius:3px;overflow-wrap:anywhere}pre{overflow:auto;background:#e8ebee;padding:18px;border-radius:8px}pre code{padding:0;white-space:pre}
blockquote{border-left:3px solid var(--gold);margin:18px 0;padding:10px 18px;background:white}li{margin:5px 0}
@media(max-width:850px){.layout{display:block}aside{position:static;max-height:none;border:0;padding:18px 24px}aside nav{max-height:220px;overflow:auto}main{padding-top:0}article h2{font-size:26px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
@media print{header{background:white;color:black;padding:10px}header p{color:black}aside,.skip{display:none}.layout{display:block}main{padding:0}article{break-before:page;border:0}table{font-size:10px}a{color:inherit}pre{white-space:pre-wrap}}
</style></head><body><a class="skip" href="#content">Naar inhoud</a>
<header><div class="tag">Persoonlijk ondernemerschap · Nederlands</div>
<h1>Royal Skills Academy</h1><p>Onderzoek, curriculum, architectuur en elf uitvoerbare masterprompts. Dit is het leesdossier. MP01–MP11 zijn gebouwd, met Queen Sales, King Marketing, Emperor Product, Financial, Leverage, Leadership en Capital Academy, zes labs, examens en venturelogboek; de README legt uit hoe je die lokaal start.</p>
<span class="badge">MP11 beschikbaar · december 2026</span></header>
<div class="layout"><aside><details open><summary>Inhoud van het dossier</summary><nav aria-label="Dossieronderdelen">NAVIGATION</nav></details></aside>
<main id="content">ARTICLES</main></div></body></html>'''
page = page.replace("NAVIGATION", "\n".join(nav)).replace("ARTICLES", "\n".join(articles))
(ROOT / "DOSSIER.html").write_text(page)

package = json.loads((ROOT / "package.json").read_text()) if (ROOT / "package.json").exists() else None
phase = int(package["version"].split(".")[1]) if package else 0
archive = ROOT.parent / (f"royal-skills-academy-mp{phase:02}.zip" if package else "royal-skills-academy-voorbereiding.zip")
exclude = {".git", ".firecrawl", "private", "node_modules", ".next", "out", "__pycache__", ".playwright-mcp"}
with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as z:
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file() or exclude.intersection(path.relative_to(ROOT).parts) or path.relative_to(ROOT).parts[:2] == ("public", "downloads"):
            continue
        if path.name.startswith(".env") or path.suffix in {".zip", ".pyc", ".tsbuildinfo", ".log"}:
            continue
        z.write(path, str(Path(ROOT.name) / path.relative_to(ROOT)))
print(f"Dossier: {ROOT / 'DOSSIER.html'} ({len(order)} onderdelen)")
print(f"Bundel: {ROOT / 'MASTERPROMPTS-01-11.md'}")
print(f"Download: {archive} ({archive.stat().st_size:,} bytes)")

# Local release downloads are derived artifacts, excluded from the source ZIP.
downloads = ROOT / "public" / "downloads"
downloads.mkdir(parents=True, exist_ok=True)
shutil.copy2(archive, downloads / archive.name)
shutil.copy2(ROOT / "DOSSIER.html", downloads / "DOSSIER.html")
report = ROOT / "docs" / f"MP{phase:02}-VERIFICATION.md"
if report.exists():
    report_text = report.read_text()
    report_text = re.sub(r"\[([^\]]+)\]\(([^)]+\.md)\)", lambda m: f"[{m[1]}](DOSSIER.html#{sections.get('docs/' + m[2], 'content')})", report_text)
    (downloads / f"verification-mp{phase:02}.md").write_text(report_text)
print(f"Lokale webdownloads: {downloads}")
