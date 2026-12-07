#!/usr/bin/env python3
"""
Turn the Word documents HCC supplies (news stories, awards) into popup articles.

    python3 design/build_articles.py            # uses the list in ARTICLES below

Writes design/content/articles.json and design/content/articles/*.webp. The importer copies
design/content to public/eko/content, where the portal's "Read more" popups load them.
Needs pandoc and Pillow. Edit ARTICLES to add, reorder or re-link stories.
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
OUT_DIR = HERE / "content" / "articles"
OUT_JSON = HERE / "content" / "articles.json"
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/mnt/user-data/uploads")

# id, source .docx (glob inside SRC), kicker shown above the title, refer link ("" = none yet)
ARTICLES = [
    ("news-1", "*News-1.docx", "OWN. GROW. WIN.", ""),
    ("news-2", "*News-2.docx", "Beyond the Desk", ""),
    ("news-3", "*News-3.docx", "NextGen Quorum", ""),
    ("news-4", "*News-4.docx", "Beyond the Desk", ""),
    ("news-5", "*News-5.docx", "Beyond the Desk", ""),
    ("award-top-employer", "Awards/Top Employer Recognition.docx", "Top Employer 2026", None),  # None = use the link in the document
    ("award-et-shark", "Awards/ET_Awards_HCC_2026.docx", "ET BrandEquity Shark Awards 2026", ""),
    ("award-pro-mfg", "Awards/Pro MFG Awards - Vizag team.docx", "Pro MFG Manufacturing Confluence 2026", ""),
    ("award-bidadi-boiler", "Awards/Bidadi factory wins Best Boiler Award.docx", "Best Boiler Award", ""),
]

PREFIX = re.compile(r"^(H|Article headline|Headline)\s*:\s*", re.I)


def text_of(html: str) -> str:
    html = html.replace("\u200b", "")
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", html)).replace("&amp;", "&").strip()


def convert(aid: str, docx: Path, kicker: str, ref):
    tmp = Path(tempfile.mkdtemp())
    html = subprocess.run(["pandoc", str(docx), "-t", "html", "--wrap=none", f"--extract-media={tmp}"],
                          check=True, capture_output=True, text=True).stdout

    # images: keep real ones, resize to max 1400px wide WebP
    n = 0
    def img(m):
        nonlocal n
        src = Path(m.group(1))
        if not src.exists() or src.stat().st_size < 2000:
            return ""
        n += 1
        im = Image.open(src).convert("RGB")
        if im.width > 1400:
            im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
        name = f"{aid}-{n}.webp"
        im.save(OUT_DIR / name, "WEBP", quality=82, method=6)
        return f'<img src="/eko/content/articles/{name}" alt="" loading="lazy" width="{im.width}" height="{im.height}">'
    html = re.sub(r'<img src="([^"]+)"[^>]*>', img, html).replace("\u200b", "")

    blocks = re.findall(r"<(?:p|h\d|blockquote|ol|ul)\b.*?</(?:p|h\d|blockquote|ol|ul)>", html, flags=re.S)
    title, sub, body, skip_alt = "", "", [], False
    for b in blocks:
        t = text_of(b)
        if not t and "<img" not in b:
            continue
        if t in {".", "OR"}:
            skip_alt = t == "OR"
            continue
        if skip_alt:  # alternative headline offered in the document: drop it
            skip_alt = False
            continue
        if not title:
            title = PREFIX.sub("", t)
            continue
        if t.lower().startswith("subheading:"):
            sub = t.split(":", 1)[1].strip()
            continue
        b = re.sub(r"(<(?:p|li)[^>]*>(?:<strong>)?)\s*Slide \d+:\s*", r"\1", b)
        body.append(b)

    poster0 = HERE / "content" / f"top-{aid.replace('news-', 'news-0')}.webp"
    if poster0.exists() and body and body[0].startswith("<p><img") and not text_of(body[0]):
        body = body[1:]  # the document opens with the same poster the popup already shows on top

    links = re.findall(r'href="(https?://[^"]+)"', html)
    if ref is None:
        ref = links[0] if links else ""
    poster = HERE / "content" / f"top-{aid.replace('news-', 'news-0')}.webp"  # Top Five card image, if any
    first_img = re.search(r'src="(/eko/content/articles/[^"]+)"', "\n".join(body))
    if first_img and not poster.exists() and body and body[0].startswith("<p><img") and not text_of(body[0]):
        body = body[1:]  # its first picture becomes the popup's top image; don't show it twice
    summary = next((text_of(b) for b in body if text_of(b) and len(text_of(b)) > 60), "")
    shutil.rmtree(tmp, ignore_errors=True)
    return {"id": aid, "kicker": kicker, "title": title, "sub": sub, "summary": summary,
            "image": f"/eko/content/{poster.name}" if poster.exists() else (first_img.group(1) if first_img else ""), "ref": ref, "html": "\n".join(body)}


def main():
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True)
    out = {}
    for aid, pattern, kicker, ref in ARTICLES:
        found = sorted(SRC.glob(pattern)) or sorted(SRC.rglob(Path(pattern).name))
        if not found:
            print("missing:", pattern)
            continue
        out[aid] = convert(aid, found[0], kicker, ref)
        a = out[aid]
        print(f"{aid}: {a['title'][:70]} | {len(a['html'])//1024} KB text | ref={'yes' if a['ref'] else 'no'}")
    OUT_JSON.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
