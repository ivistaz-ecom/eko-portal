#!/usr/bin/env python3
"""
Import an approved eKO design file (e.g. Home_v109.html) into the Next.js app.

    python3 design/import_design.py /path/to/Home_v109.html

What it does (standard library only, safe to re-run for every new design version):
  1. Pulls every embedded image/font (data:...;base64) out into public/eko/img and
     public/eko/fonts, named by content hash, so the browser can cache them.
     Embedded sub-pages (base64 HTML used in iframes) are processed the same way.
  2. Writes all <style> blocks, in order, to public/eko/<version>/app.css.
  3. Writes every <script>, in order, to public/eko/<version>/js/NN-name.js.
     The two GSAP CDN scripts are served locally from public/eko/vendor/.
  4. Replaces the sample employee "Alex Lopes" with the signed-in user (window.EKO_ME),
     and namespaces saved preferences per user.
  5. Writes public/eko/<version>/manifest.json; the Home page reads it, so switching
     to a new design version needs no code change.
"""
import base64
import hashlib
import json
import os
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent  # frontend/
PUBLIC = ROOT / "public"
IMG_DIR, FONT_DIR = PUBLIC / "eko" / "img", PUBLIC / "eko" / "fonts"

EXT = {
    "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg", "image/jpg": "jpg", "image/gif": "gif",
    "image/svg+xml": "svg", "image/avif": "avif", "font/woff": "woff", "font/woff2": "woff2",
    "font/ttf": "ttf", "font/otf": "otf", "application/font-woff": "woff", "application/font-woff2": "woff2",
    "video/mp4": "mp4", "video/webm": "webm", "audio/mpeg": "mp3", "application/pdf": "pdf",
}
DATA_URI = re.compile(r"data:([a-zA-Z]+/[a-zA-Z0-9.+\-]+);base64,([A-Za-z0-9+/=]+)")
B64_HTML = re.compile(r"([\"'])(PC[A-Za-z0-9+/]{2000,}={0,2})\1")  # base64 that starts with "<!" / "<h"
VENDOR = {
    "gsap.min.js": "/eko/vendor/gsap.min.js",
    "ScrollTrigger.min.js": "/eko/vendor/ScrollTrigger.min.js",
}

written: dict[str, str] = {}


def save_blob(mime: str, b64: str) -> str:
    raw = base64.b64decode(b64)
    h = hashlib.sha1(raw).hexdigest()[:10]
    ext = EXT.get(mime.lower(), mime.split("/")[-1].split("+")[0])
    folder = FONT_DIR if mime.startswith(("font/", "application/font")) else IMG_DIR
    path = folder / f"{h}.{ext}"
    if not path.exists():
        path.write_bytes(raw)
    url = f"/eko/{folder.name}/{h}.{ext}"
    written[url] = mime
    return url


def externalise(text: str) -> str:
    """Replace data URIs with file URLs, and recurse into embedded base64 HTML documents."""
    def blob(m: re.Match) -> str:
        try:
            return save_blob(m.group(1), m.group(2))
        except Exception:  # broken or partial data URI (e.g. built up in code): leave it alone
            return m.group(0)
    text = DATA_URI.sub(blob, text)
    # GSAP from our own server (also inside embedded sub-pages), no CDN dependency
    text = re.sub(r"https://cdnjs\.cloudflare\.com/ajax/libs/gsap/[\d.]+/(gsap|ScrollTrigger)\.min\.js", r"/eko/vendor/\1.min.js", text)

    def sub_doc(m: re.Match) -> str:
        try:
            doc = base64.b64decode(m.group(2)).decode("utf-8")
        except Exception:
            return m.group(0)
        if "<" not in doc[:200]:
            return m.group(0)
        doc = externalise(doc)
        return m.group(1) + base64.b64encode(doc.encode("utf-8")).decode("ascii") + m.group(1)

    return B64_HTML.sub(sub_doc, text)


# ---------------------------------------------------------------------------
# The design shows a sample employee ("Alex Lopes"). Swap in the real one.
# EKO_ME is set by the Home page before these scripts run (see components/eko/EkoApp.tsx).
# *H fields are HTML-escaped for use inside the design's HTML templates.
# ---------------------------------------------------------------------------
PERSONALISE = [
    ("sigName: 'Alex Lopes', sigRole: 'Commercial, South zone', sigPhone: '+91 00000 00000', sigMail: 'alex.lopes@hccb.in'",
     "sigName: EKO_ME.name, sigRole: EKO_ME.role || 'Commercial, South zone', sigPhone: EKO_ME.phone || '+91 00000 00000', sigMail: EKO_ME.email"),
    ("name: S.onb.name || 'Alex Lopes', desig: S.onb.desig || 'Manager, Commercial Excellence'",
     "name: EKO_ME.name, desig: S.onb.desig || EKO_ME.jobTitle || 'Manager, Commercial Excellence'"),
    ("toast('All set. eKO is yours, Alex. ", "toast('All set. eKO is yours, ' + EKO_ME.first + '. "),
    ("'You’re all caught up, Alex. Tap the cap to celebrate.'", "'You’re all caught up, ' + EKO_ME.firstH + '. Tap the cap to celebrate.'"),
    ("|| 'Alex';", "|| EKO_ME.first;"),
    ("'<span class=\"avatar\">AL</span>'", "EKO_ME.av"),
    ("${o.photo ? '' : 'AL'}", "${o.photo ? '' : EKO_ME.initialsH}"),
    ('value="Alex Lopes"', 'value="${EKO_ME.nameH}"'),
    ('<span class="avatar">AL</span>', "${EKO_ME.av}"),
    ("const KEY = 'eko_portal_prefs_v1';", "const KEY = 'eko_portal_prefs_v1' + (window.EKO_ME && EKO_ME.id ? ':' + EKO_ME.id : '');"),
]


LONG_TOKEN = re.compile(r"([A-Za-z0-9+/=]{400,})")  # base64 payloads: never touch


def personalise(js: str) -> str:
    parts = LONG_TOKEN.split(js)
    for k in range(0, len(parts), 2):  # even indexes are ordinary code
        p = parts[k]
        for old, new in PERSONALISE:
            p = p.replace(old, new)
        # Every remaining "Alex" sits inside an HTML template literal (greetings, menus).
        parts[k] = re.sub(r"\bAlex\b", "${EKO_ME.firstH}", p)
    return "".join(parts)


def apply_overrides(out: Path) -> None:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    try:
        import overrides  # type: ignore
    except ImportError:
        return
    content_src, content_dst = Path(__file__).resolve().parent / "content", PUBLIC / "eko" / "content"
    if content_src.is_dir():
        if content_dst.exists():
            shutil.rmtree(content_dst)
        shutil.copytree(content_src, content_dst)
    scripts = sorted((out / "js").iterdir())
    for name, fname, pattern, repl, expected in getattr(overrides, "JS", []):
        targets = scripts if fname == "*" else [f for f in scripts if f.name.endswith(fname)]
        if not targets:
            print(f"WARNING: override '{name}': no script named *{fname}")
            continue
        total, changed = 0, {}
        for f in targets:
            text = f.read_text(encoding="utf-8")
            if pattern.startswith("LIT:"):
                lit = pattern[4:]
                n = text.count(lit)
                if n:
                    rep = repl(None) if callable(repl) else repl
                    text = text.replace(lit, rep)
            else:
                text, n = re.subn(pattern, repl, text, flags=re.S)
            if n:
                total += n
                changed[f] = text
        if os.environ.get("EKO_REPORT") and total:
            print(f"  ok {total:>3}  {name}  [{', '.join(f.name for f in changed)}]")
        if total != expected:
            print(f"WARNING: override '{name}' matched {total} time(s), expected {expected}")
            if total == 0:
                continue
        for f, text in changed.items():
            f.write_text(text, encoding="utf-8")
    css = getattr(overrides, "CSS", "")
    if css:
        with open(out / "app.css", "a", encoding="utf-8") as fh:
            fh.write("\n" + css)
    post = getattr(overrides, "CSS_POST", None)  # optional: a function that rewrites the finished app.css
    if post:
        p = out / "app.css"
        p.write_text(post(p.read_text(encoding="utf-8")), encoding="utf-8")


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit("usage: import_design.py Home_vNNN.html")
    src = Path(sys.argv[1])
    html = src.read_text(encoding="utf-8")
    m = re.search(r"v(\d+)", src.stem)
    version = f"v{m.group(1)}" if m else "current"
    out = PUBLIC / "eko" / version
    if out.exists():
        shutil.rmtree(out)
    (out / "js").mkdir(parents=True)
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    FONT_DIR.mkdir(parents=True, exist_ok=True)

    # 1) CSS: every <style> block in document order (head and body)
    # (skip <style> text that only appears inside a script, e.g. the design's PNG export template)
    no_scripts = re.sub(r"<script\b[^>]*>.*?</script>", "", html, flags=re.S)
    styles = re.findall(r"<style\b[^>]*>(.*?)</style>", no_scripts, flags=re.S)
    css = "\n".join(externalise(s) for s in styles)
    (out / "app.css").write_text(f"/* Imported from {src.name}. Do not edit by hand: re-run design/import_design.py */\n{css}", encoding="utf-8")

    # 2) JS: every <script> in document order
    scripts = []
    for i, sm in enumerate(re.finditer(r"<script\b([^>]*)>(.*?)</script>", html, flags=re.S)):
        attrs, body = sm.group(1), sm.group(2)
        srcm = re.search(r'src="([^"]+)"', attrs)
        if srcm:
            name = srcm.group(1).rsplit("/", 1)[-1]
            scripts.append(VENDOR.get(name, srcm.group(1)))
            continue
        if not body.strip():
            continue
        idm = re.search(r'id="([^"]+)"', attrs)
        fname = f"{i:02d}-{(idm.group(1) if idm else 'app')}.js"
        js = personalise(externalise(body))
        (out / "js" / fname).write_text(js, encoding="utf-8")
        scripts.append(f"/eko/{version}/js/{fname}")

    # 2b) HCC content overrides (design/overrides.py) and their files (design/content/)
    apply_overrides(out)

    # 3) Static body markup (SVG gradient/filter defs) without scripts and styles
    body = html[html.index("<body"):]
    body = body[body.index(">") + 1:].replace("</body>", "").replace("</html>", "")
    body = re.sub(r"<script\b[^>]*>.*?</script>", "", body, flags=re.S)
    body = re.sub(r"<style\b[^>]*>.*?</style>", "", body, flags=re.S)
    body = re.sub(r"\n{2,}", "\n", body).strip()

    # Images the Next.js sign-in page reuses (same files the design's own sign-in uses)
    alljs = "\n".join((out / "js" / f).read_text(encoding="utf-8") for f in sorted(p.name for p in (out / "js").iterdir()))
    def find(pattern: str) -> str:
        mm = re.search(pattern, alljs)
        return mm.group(1) if mm else ""
    assets = {
        "logo": find(r"LOGO_BLACK = '([^']+)'"),
        "loginPhoto": find(r'EKO_V76=\{[^}]*login:"([^"]+)"') or find(r'zDSC07052":\s*"([^"]+)"'),
        "cap": find(r"CAP_IMG = '([^']+)'"),
    }
    manifest = {"version": version, "source": src.name, "css": f"/eko/{version}/app.css", "scripts": scripts,
                "assets": assets, "body": externalise(body)}
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    (PUBLIC / "eko" / "current.json").write_text(json.dumps({"version": version}), encoding="utf-8")

    # 4) Remove images/fonts left over from earlier imports that nothing uses any more
    used = alljs + (out / "app.css").read_text(encoding="utf-8") + manifest["body"]
    bridge = PUBLIC / "eko" / "bridge.js"
    if bridge.exists():
        used += bridge.read_text(encoding="utf-8")
    # Embedded sub-pages (base64 HTML in iframes, e.g. the Journey of Happiness) use files too.
    for m in B64_HTML.finditer(used):
        try:
            used += base64.b64decode(m.group(2)).decode("utf-8", "ignore")
        except Exception:
            pass
    pruned = 0
    for d in (IMG_DIR, FONT_DIR):
        for f in d.iterdir():
            if f.is_file() and re.fullmatch(r"[0-9a-f]{10}\.\w+", f.name) and f.name not in used:
                f.unlink()
                pruned += 1
    if pruned:
        print(f"removed {pruned} unused image/font file(s) from earlier imports")

    left = [s for s in scripts if s.startswith(f"/eko/{version}/") and re.search(r"\bAlex\b", LONG_TOKEN.sub("", (PUBLIC / s.lstrip("/")).read_text(encoding="utf-8")))]
    print(f"{src.name} -> public/eko/{version}: {len(styles)} style blocks, {len(scripts)} scripts, {len(written)} files referenced")
    if left:
        print("WARNING: sample name still present in", left)


if __name__ == "__main__":
    main()
