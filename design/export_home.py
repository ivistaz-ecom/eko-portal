#!/usr/bin/env python3
"""
Export the eKO Home page as ONE self-contained HTML file (like the original Home_vNNN.html):
every image, font, document and script is inside the file, so it opens from disk with a
double-click, with no server, no sign-in and no internet needed (except the YouTube/CDN videos).

    python3 design/export_home.py [out.html]

It uses exactly what the portal serves (public/eko/...), so run it after
`python3 design/import_design.py ...`. Each file is stored once; on open, a small boot script
turns them into in-memory files, points every /eko/... path at them, then runs the same
scripts the portal runs. Server calls get canned answers, and links to other pages say that
only Home is in this file. The sample employee (EKO_ME below) can be edited in the HTML.
"""
import base64
import json
import mimetypes
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "dist" / "eko-home.html"

version = json.loads((PUB / "eko" / "current.json").read_text())["version"]
man = json.loads((PUB / "eko" / version / "manifest.json").read_text())

def read(url):
    return (PUB / url.lstrip("/")).read_text(encoding="utf-8")

css = read(man["css"])
# rules that pick pictures by their address would miss the in-memory copies
css = css.replace('img[src^="/eko/content/top-news-"]', "img")
scripts = [[u, read(u)] for u in man["scripts"]] + [["/eko/bridge.js", read("/eko/bridge.js")]]
body = man["body"]

# Every /eko/... file the page can reach: found in the texts, plus JSON the page fetches (and what that JSON names).
PATH_RE = re.compile(r"/eko/(?:img|content|fonts|vendor)/[A-Za-z0-9_.\-/%]+")
SKIP = ("/eko/content/preloader/",)  # the after-sign-in animation is not part of this file
files, queue = {}, []

def want(text):
    for m in PATH_RE.findall(text):
        p = m.rstrip(".")
        if p not in files and not p.startswith(SKIP) and (PUB / p.lstrip("/")).is_file():
            files[p] = None
            queue.append(p)

for t in [css, body] + [s for _, s in scripts]:
    want(t)
for extra in ("/eko/content/articles.json", "/eko/content/downloads/index.json", "/eko/content/holidays-2026.json"):
    if (PUB / extra.lstrip("/")).is_file() and extra not in files:
        files[extra] = None
        queue.append(extra)
while queue:
    p = queue.pop()
    if p.endswith(".json"):
        want((PUB / p.lstrip("/")).read_text(encoding="utf-8"))

MIME = {".webp": "image/webp", ".woff2": "font/woff2", ".woff": "font/woff", ".svg": "image/svg+xml", ".json": "application/json",
        ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation"}
total = 0
for p in list(files):
    f = PUB / p.lstrip("/")
    b = f.read_bytes()
    total += len(b)
    files[p] = [MIME.get(f.suffix.lower()) or mimetypes.guess_type(f.name)[0] or "application/octet-stream", base64.b64encode(b).decode("ascii")]

data = {"css": css, "body": body, "scripts": scripts, "files": files}
blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

ME = {
    "id": 1, "name": "Asha Rao", "first": "Asha", "initials": "AR",
    "email": "asha.rao@hccb.in", "phone": "", "jobTitle": "Brand Manager",
    "city": "Bangalore", "department": "Commercial", "jobFunction": "Commercial",
    "workLocation": "Bangalore Support Center", "photo": "", "lang": "en",
}

BOOT = r"""
(function () {
  'use strict';
  // ---- the sample employee: edit freely ----
  var me = window.EKO_ME_SAMPLE;
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  me.nameH = esc(me.name); me.firstH = esc(me.first); me.initialsH = esc(me.initials);
  me.role = [me.department, me.city].filter(Boolean).join(', ');
  me.av = me.photo ? '<span class="avatar avph" style="background-image:url(' + esc(me.photo) + ')" role="img" aria-label="' + me.nameH + '"></span>' : '<span class="avatar">' + me.initialsH + '</span>';
  me.firstLogin = false; me.welcome = false;
  window.EKO_ME = me;
  window.EKO_STANDALONE = true;

  function boot() {
    var D = JSON.parse(document.getElementById('eko-data').textContent);
    var URLS = {};
    Object.keys(D.files).forEach(function (p) {
      var f = D.files[p], bin = atob(f[1]), n = bin.length, u8 = new Uint8Array(n);
      for (var i = 0; i < n; i++) u8[i] = bin.charCodeAt(i);
      URLS[p] = URL.createObjectURL(new Blob([u8], { type: f[0] }));
    });
    var RE = /\/eko\/(?:img|content|fonts|vendor)\/[A-Za-z0-9_.\-\/%]+/g;
    var fix = function (s) { return s.replace(RE, function (m) { if (URLS[m]) return URLS[m]; var t = m.replace(/\.+$/, ''); return URLS[t] ? URLS[t] + m.slice(t.length) : m; }); };

    // ---- server calls get canned answers ----
    var realFetch = window.fetch.bind(window);
    var json = function (o, st) { return Promise.resolve(new Response(JSON.stringify(o), { status: st || 200, headers: { 'Content-Type': 'application/json' } })); };
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var path = url.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
      if (URLS[path]) return realFetch(URLS[path]);
      if (path.indexOf('/api/') === 0) {
        if (path === '/api/holidays/me') return json({ detail: 'not in the HTML version' }, 404); // falls back to the holiday list inside this file
        if (path === '/api/erg/requests/mine') return json({ requests: [] });
        return json({ ok: true });
      }
      return realFetch(input, init);
    };

    // ---- opened from disk: keep the address as it is ----
    var realReplace = history.replaceState.bind(history);
    ['pushState', 'replaceState'].forEach(function (k) {
      var orig = history[k].bind(history);
      history[k] = function (st) { try { return orig(st, ''); } catch (e) { /* ignore */ } };
    });
    try {
      sessionStorage.setItem('eko_in', '1');
      localStorage.setItem('eko_onb_seen', '1');
    } catch (e) { /* private mode */ }

    // ---- page styles and markup ----
    var st = document.createElement('style'); st.textContent = fix(D.css); document.head.appendChild(st);
    var defs = document.createElement('div'); defs.className = 'eko-defs'; defs.innerHTML = fix(D.body); document.body.appendChild(defs);

    // ---- the portal's scripts, in order ----
    var run = function (code) { var s = document.createElement('script'); s.text = code; document.body.appendChild(s); };
    D.scripts.forEach(function (x) {
      run(fix(x[1]) + '\n//# sourceURL=' + x[0]);
      if (/25-app\.js$/.test(x[0])) run("parseHash = function () { return 'home' + (location.search || ''); };");
    });

    // ---- only Home is in this file ----
    var toast = function () {
      var t = document.getElementById('eko-only-home');
      if (!t) {
        t = document.createElement('div'); t.id = 'eko-only-home'; t.setAttribute('role', 'status');
        t.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:99999;background:#16120F;color:#fff;padding:12px 20px;border-radius:999px;font:600 14px/1.3 Montserrat,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:opacity .25s';
        document.body.appendChild(t);
      }
      t.textContent = 'This HTML file has only the Home page. Open eko.ivista.biz for the rest of eKO.';
      t.style.opacity = '1'; clearTimeout(t._h); t._h = setTimeout(function () { t.style.opacity = '0'; }, 2600);
    };
    var isHome = function (to) { var s = String(to || '').replace(/^#?\/*/, '').split(/[?#]/)[0]; return !s || s === 'home'; };
    var baseGo = window.go;
    window.go = function (to) {
      if (!isHome(to)) { toast(); return; }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', function (e) {
      if (location.hash.indexOf('#/') === 0) {
        var h = location.hash.slice(1);
        try { realReplace(null, '', location.pathname + location.search); } catch (er) { /* ignore */ }
        if (!isHome(h)) { e.stopImmediatePropagation(); toast(); }
      }
    }, true);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if ((href.charAt(0) === '/' && href.indexOf('//') !== 0 && !URLS[href.split('?')[0]]) || href.indexOf('#/') === 0) {
        e.preventDefault(); e.stopImmediatePropagation();
        if (!isHome(href)) toast(); else window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, true);
    if (typeof baseGo !== 'function') console.warn('[eKO] router not found');

    // ---- lay out once everything is in, like the portal does ----
    var imgs = [].slice.call(document.images).filter(function (im) { return !im.complete; });
    Promise.race([
      Promise.all(imgs.map(function (im) { return new Promise(function (r) { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); }); }).concat(document.fonts ? [document.fonts.ready] : [])),
      new Promise(function (r) { setTimeout(r, 6000); })
    ]).then(function () {
      window.dispatchEvent(new Event('load'));
      requestAnimationFrame(function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
    });
  }
  if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot, { once: true });
})();
"""

HTML = f"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#F50002">
<meta name="referrer" content="no-referrer">
<title>eKO, HCC Employee Portal · Home</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Outfit:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&display=swap">
<style>html,body{{margin:0;padding:0}}</style>
</head>
<body>
<noscript>eKO needs JavaScript turned on.</noscript>
<script>
/* Sample employee shown in this HTML version. Edit the name, title and office as you like. */
window.EKO_ME_SAMPLE = {json.dumps(ME, ensure_ascii=False, indent=1)};
</script>
<script id="eko-data" type="application/json">{blob}</script>
<script>{BOOT}</script>
</body>
</html>
"""
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(HTML, encoding="utf-8")
print(f"{OUT}: {OUT.stat().st_size / 1e6:.1f} MB ({len(files)} files, {total / 1e6:.1f} MB before encoding)")
