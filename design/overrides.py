"""
Content changes HCC asked for on top of the approved design. import_design.py applies these
after every import, so they survive new design versions. If a future design changes the code
around one of them, the importer prints a warning naming the override that no longer matched.

  design/content/            files copied to public/eko/content/ (images, PDFs, logo packs, icons)
  design/content/articles.json   news and award stories for the "Read more" popups
                                 (built from the Word files by design/build_articles.py)

Each JS override: (name, script file or "*" for all, pattern, replacement, expected matches).
A pattern starting with "LIT:" is matched literally. A replacement may be a function.
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "data"


def data(name):
    """Content lives in design/data/<name>.json (edit those, then run the importer)."""
    v = json.loads((DATA / f"{name}.json").read_text(encoding="utf-8"))
    if isinstance(v, dict):
        v = {k: x for k, x in v.items() if k != "_about"}
        return v["items"] if set(v) == {"items"} else v
    return v


def js(v) -> str:
    return json.dumps(v, ensure_ascii=False)


_json = json
ART = json.loads((HERE / "content" / "articles.json").read_text(encoding="utf-8"))
# Stories written in data/articles-extra.json join the ones built from Word documents
_extra = {x["id"]: x for x in data("articles-extra")}
if _extra:
    if isinstance(ART, dict):
        ART.update(_extra)
    (HERE / "content" / "articles.json").write_text(json.dumps(ART, ensure_ascii=False, indent=1), encoding="utf-8")
HOME = data("home")
CDN, HOME_VIDEO = HOME["cdn"], HOME["heroVideo"]
L = data("links")

# Home › Top Five (data/top-five.json)
TOP_FIVE = [(x["article"], x["tab"], x["description"]) for x in data("top-five")]
MEDIA_JS = "const MEDIA = [\n" + ",\n".join(
    f"    {{ id: 'm{i}', tag: {js(tag)}, date: '', t: {js(ART[a]['title'])}, s: {js(desc)}, "
    f"src: '{ART[a].get('image') or f'/eko/content/top-news-0{i}.webp'}', fb: 'clip', art: '{a}' }}"
    for i, (a, tag, desc) in enumerate(TOP_FIVE, 1)) + "\n  ];"

# Home › On the Conveyor (data/awards.json)
AWARDS_JS = "[" + ", ".join(
    "{ ini: '', icon2: 'award', col: '%s', tag: 'Award', icon: 'award', html: %s }" % (
        x["colour"],
        js(f"<strong>{ART[x['article']]['kicker']}</strong> {ART[x['article']]['title']} "
           f"<button class=\"eko-rm\" data-eko-read=\"{x['article']}\">Read more</button>"))
    for x in data("awards")) + "]"


# Side menu (data/menu.json) and quick links (data/quick-links.json)
def _menu_item(x):
    o = {"t": x["title"], "icon": x["icon"]}
    if x.get("link"):
        o.update(ext=True, href=L[x["link"]])
    if x.get("soon"):
        o["soon"] = True
    if x.get("popup"):
        o["xo"] = x["popup"]
    return js(o)


DEPTS_JS = "const DEPTS = [\n" + ",\n".join(
    "  { id: %s, lbl: %s, icon: %s, col: %s, items: [%s] }" % (
        js(g["id"]), js(g["label"]), js(g["icon"]), js(g["colour"]), ", ".join(_menu_item(x) for x in g["items"]))
    for g in data("menu")) + "\n];\n"


def _ql(k, x):
    o = {"t": x["title"], "icon": x["icon"], "col": x["colour"]}
    if x.get("soon"):
        o.update(d="Coming soon", m=f"{x['title']} is coming soon", soon=True)
    elif x.get("link"):
        o.update(d=x.get("subtitle", ""), m=x.get("message") or f"Opening {x.get('subtitle') or x['title']}", href=L[x["link"]])
    elif x.get("page"):
        o.update(d=x.get("subtitle", ""), go=x["page"])
    return f"  {k}: {js(o)}"


_QL = data("quick-links")
QL_JS = "const QL_ALL = {\n" + ",\n".join(_ql(k, x) for k, x in _QL.items()) + "\n};"
SHORTCUT_URLS = {k: L[x["link"]] for k, x in _QL.items() if k in ("leave", "pay") and x.get("link")}

# Employee Tool Kit induction videos (data/induction-videos.json)
KIT_VIDEOS_JS = "".join(f"IMG['kv{i}'] = {js(v['image'])};\n" for i, v in enumerate(data("induction-videos")) if v["image"].startswith("/")) + \
    "const KIT_VIDEOS = " + js([
    {"t": v["title"], "d": v["duration"], "img": (f"kv{i}" if v["image"].startswith("/") else v["image"]), "alt": v["alt"], "pos": v.get("position", "center 25%")}
    for i, v in enumerate(data("induction-videos"))]) + ";"
TOOLKIT_PLAYER = (
    '<article class="up eko-kv" id="tk-videos"><span class="kk">${ic(\'play\', 15)} Induction videos</span>'
    '<div class="nh eko-k7"><div class="nhk7-pl">'
    '<div class="nhk7-strip" role="tablist" aria-label="Induction videos">'
    '<button class="nav" data-act="kitVid" data-v="${(v - 1 + KIT_VIDEOS.length) % KIT_VIDEOS.length}" aria-label="Previous video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>'
    '<div class="trk">${KIT_VIDEOS.map((x, i) => `<button role="tab" data-act="kitVid" data-v="${i}" data-fk="kv${i}" aria-selected="${i === v}"><img src="${IMG[x.img]}" alt="" style="object-position:${x.pos || \'center 25%\'}"><span><small>0${i + 1} · ${x.d}</small>${esc(x.t)}</span><i class="pb" style="--w:${i <= v ? 100 : 0}%"></i></button>`).join(\'\')}</div>'
    '<button class="nav" data-act="kitVid" data-v="${(v + 1) % KIT_VIDEOS.length}" aria-label="Next video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>'
    '<button class="nhk7-scr" data-act="modal" data-type="video" aria-label="Play: ${esc(fv.t)}"><img src="${IMG[fv.img]}" alt="${esc(fv.alt)}" style="object-position:${fv.pos || \'center 25%\'}">'
    '<span class="nhk7-now">Now playing · 0${v + 1} / 0${KIT_VIDEOS.length}</span>'
    '<span class="nhk7-play"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>'
    '<span class="nhk7-cap"><b>${esc(fv.t)}</b>${fv.d} · From your induction call</span></button>'
    '</div></div></article>')

# Home › On the Shelves & Screens (data/brand-films.json)
def _film(f):
    inner = (f'<img class="im" src="/eko/content/films/{f["thumbnail"]}.webp" alt="" draggable="false">'
             f'<span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>'
             f'<span class="bc-l"><span>{f["label"]}</span><strong>{f["title"]}</strong></span>')
    if f.get("link"):  # a page (Frame.io share), opens in a new tab
        return f'<a class="bc4 bcv eko-bv" href="{f["link"]}" target="_blank" rel="noopener" draggable="false" aria-label="Watch {f["label"]}: {f["title"]} (opens in a new tab)">{inner}</a>'
    return f'<button class="bc4 bcv eko-bv" data-eko-video="{f["video"]}" data-eko-title="{f["title"]}" draggable="false" aria-label="Play {f["label"]}: {f["title"]}">{inner}</button>'
BRAND_FILMS_JS = "".join(_film(f) for f in data("brand-films"))

PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>'

# Home › Employee Resource Groups (data/erg-groups.json)
ERG_DATA = ",\n".join(
    "    " + js({"id": g["id"], "t": g["title"], "img": g["image"], "alt": g["alt"], "icon": g["icon"],
                 "tag": g["tagline"], "d": g["description"], "c": g["colour"]})
    for g in data("erg-groups"))

# Clean URLs (data/pages.json): design route name -> slug. Old #/ links still work.
SLUGS = data("pages")
ROUTER_JS = """const EKO_SLUG = %s; window.EKO_SLUG = EKO_SLUG;
const EKO_ROUTE = {}; Object.keys(EKO_SLUG).forEach((k) => { EKO_ROUTE[EKO_SLUG[k]] = k; }); window.EKO_ROUTE = EKO_ROUTE;
function ekoUrl(to) {
  const s = String(to || '').replace(/^#/, '').replace(/^\\/+/, ''); const i = s.indexOf('?');
  const p = i < 0 ? s : s.slice(0, i); const q = i < 0 ? '' : s.slice(i);
  return '/' + (EKO_SLUG[p] || EKO_SLUG[EKO_ROUTE[p]] || p || 'home') + q;
}
window.ekoUrl = ekoUrl;
function parseHash() {
  let h;
  if (location.hash.indexOf('#/') === 0) h = location.hash.slice(2);
  else { const seg = location.pathname.replace(/^\\/+|\\/+$/g, ''); h = (EKO_ROUTE[seg] || seg) + location.search; }""" % _json.dumps(SLUGS)

# Who we are (data/who-we-are.json)
WHO = data("who-we-are")
_H = lambda t: t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
VALUES_JS = "const VALS = " + js([
    {"k": v["word"], "c": v["colour"], "d": v["tagline"], "img": v["image"], "t": v.get("tint", ""), "n": v.get("numberColour", v["colour"]), "bh": [[b, ""] for b in v["behaviours"]]}
    for v in WHO["values"]]) + r""";
  function valDetail(i) {
    const v = VALS[i];
    const bh = v.bh.map((b, j) => `<li style="--j:${j}"><b>${j + 1}</b><span>${H(b[0])}</span></li>`).join('');
    return `<div class="eko-vstage eko-vslide" style="--c:${v.c};--n:${v.n};--t:${v.t}"><figure class="eko-vph"><img src="${v.img}" alt="" loading="lazy"><span class="eko-vtint" aria-hidden="true"></span><figcaption class="eko-vhead"><div class="eko-vword" role="heading" aria-level="3">${v.k.toUpperCase()}</div><p class="eko-vtag">${H(v.d)}</p></figcaption></figure><div class="eko-vbh"><span class="eko-vbh-k">Behaviours</span><ol>${bh}</ol></div></div>`;
  }"""
_W, _P = WHO["whyNow"], WHO["purposes"]
WHO_EXTRA = (
    f'<section class="eko-why"><div class="ab76-in eko-why-g"><figure><img src="{_W["image"]}" alt="{_H(_W["imageAlt"])}"></figure><div>'
    f'<span class="ab76-eyb">{_H(_W["kicker"])}</span><h2>{_H(_W["title"])}</h2><ol>'
    + "".join(f'<li><b>{i:02d}</b><div><h3>{_H(x["title"])}</h3><p>{_H(x["text"])}</p></div></li>' for i, x in enumerate(_W["points"], 1))
    + '</ol></div></div></section>'
    f'<section class="eko-vvb"><div class="ab76-in"><span class="ab76-eyb">{_H(_P["kicker"])}</span><h2>{_H(_P["title"])}</h2><div class="eko-vvb-g">'
    + "".join(f'<article><div class="eko-vvb-t" role="heading" aria-level="3">{_H(x["title"])}</div><b>{_H(x["label"])}</b><p>{_H(x["text"])}</p></article>' for x in _P["items"])
    + f'</div><div class="eko-vvb-line"><span>{_H(_P["scale"][0])}</span><span>{_H(_P["scale"][1])}</span></div></div></section>')

# Toolkit + Brand Assets downloads (data/downloads.json)
DOWNLOAD_FILES = data("downloads")
_dl_dir = HERE / "content" / "downloads"
if _dl_dir.is_dir():
    (_dl_dir / "index.json").write_text(json.dumps({
        "map": DOWNLOAD_FILES,
        "files": sorted(p.name for p in _dl_dir.iterdir() if p.is_file() and p.name != "index.json"),
    }, indent=1), encoding="utf-8")

# Weekly brand quiz (data/quiz.json)
QUIZ_BANK = [(q["question"], q["options"], q["answer"], q["explanation"]) for q in data("quiz")["questions"]]
QUIZ_JS = "const QUIZ_BANK = " + _json.dumps([{"q": q, "opts": o, "ans": a, "why": w} for q, o, a, w in QUIZ_BANK]) + """;
const QUIZ_WEEK = Math.floor((Date.now() / 864e5 + 3) / 7); window.EKO_QUIZ_WEEK = QUIZ_WEEK;  // changes every Monday
const QUIZ = (() => { const n = QUIZ_BANK.length, sets = Math.floor(n / 3), k = (QUIZ_WEEK % sets) * 3; return QUIZ_BANK.slice(k, k + 3).map((x, j) => { const r = (QUIZ_WEEK + j + k) % x.opts.length; const opts = x.opts.slice(r).concat(x.opts.slice(0, r)); return { q: x.q, opts, ans: (x.ans - r + opts.length) % opts.length, why: x.why }; }); })();"""

# Page banners (data/banners.json). v86 owns the banner photo on every page (no flicker).
_BN = data("banners")
BANNERS = _BN["pages"]
HOME_SLIDES = _BN["homeSlides"]
BANNERS_JS = ("const BN_MQ = matchMedia('(max-width: 760px)'); const bnPic = (d, dp, m, mp, w) => ({ get 0() { return BN_MQ.matches && m ? m : d; }, get 1() { return BN_MQ.matches && m ? (mp || dp) : dp; }, 2: w }); "
    + "".join(f"PIC[{_json.dumps(k)}] = bnPic({_json.dumps(v['image'])}, {_json.dumps(v['position'])}, {_json.dumps(v.get('mobile'))}, {_json.dumps(v.get('mobilePosition'))}, {_json.dumps(v['wash'])}); " for k, v in BANNERS.items())
    + "BN_MQ.addEventListener && BN_MQ.addEventListener('change', () => { try { banner86(); } catch (e) { /* ignore */ } }); ") + r"""window.__bn86 = PIC;
  // Draw each page's own banner photo in the first HTML (no old photo first, then a swap),
  // and fetch them all early so moving between pages shows the photo straight away.
  if (typeof pageHero === 'function' && !pageHero.__eko) {
    const basePH = pageHero;
    pageHero = function () {
      const html = basePH.apply(this, arguments); const c = PIC[route()];
      if (!c || !c[0]) return html;
      return html.replace(/(<figure class="bn-r"><img class="[^"]*") src="[^"]*"/, '$1 src="' + c[0] + '" style="object-position:' + c[1] + ' !important"');
    };
    pageHero.__eko = 1; window.pageHero = pageHero;
  }
  const preload = () => Object.keys(PIC).forEach((k) => { if (PIC[k][0]) { const i = new Image(); i.decoding = 'async'; i.src = PIC[k][0]; } });
  if ('requestIdleCallback' in window) requestIdleCallback(preload, { timeout: 4000 }); else setTimeout(preload, 1500);
  function banner86() {"""

# Toolkit › Newsletters (data/newsletters.json)
NEWSLETTERS = [(x["label"], x["title"], x["thumbnail"], x["link"]) for x in data("newsletters")]
_ARW = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
NEWS_HTML = ('<section class="rv tk-sec" id="tk-newsletters">${secH(\'Newsletters\', { chip: \'%d issues\', sub: \'Quality Chronicles and She Thrives. Each opens on Google Drive.\' })}<div class="eko-nl">' % len(NEWSLETTERS)
    + "".join(f'<a class="eko-nl-c" href="{u}" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/{f}.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>{k}</small><strong>{t}</strong><span class="eko-nl-go">Read on Google Drive {_ARW}</span></span></a>' for k, t, f, u in NEWSLETTERS)
    + '</div></section>')

# Who we are › Values in action (data/value-stories.json)
_VSD = data("value-stories")
_VS = _VSD["videoBase"]
VALUE_STORIES = [(x["name"], x["file"], x.get("designation", "")) for x in _VSD["stories"]]
_PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'
_CHEV = lambda d: f'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="{"M15 6l-6 6 6 6" if d < 0 else "M9 6l6 6-6 6"}"/></svg>'
WHO_STORIES = ('<section class="eko-vs"><div class="ab76-in"><div class="eko-vs-h"><div><span class="ab76-eyb">Values in action</span><h2>Our people, our values</h2>'
    '</div>'
    f'<div class="eko-vs-nav"><button type="button" data-eko-scroll="-1" aria-label="Previous stories">{_CHEV(-1)}</button><button type="button" data-eko-scroll="1" aria-label="More stories">{_CHEV(1)}</button></div></div>'
    '<div class="eko-vs-row" data-eko-row>'
    + "".join(f'<button type="button" class="eko-vs-c" data-eko-video="{_VS}{f}" data-eko-title="{n}"><span class="eko-vs-im"><video src="{_VS}{f}#t=2" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video><span class="eko-vs-play">{_PLAY}</span></span><span class="eko-vs-n"><strong>{n}</strong>{f'<small>{k}</small>' if k else ''}</span></button>' for n, f, k in VALUE_STORIES)
    + '</div></div></section>')

# Message from the leaders (data/leadership.json)
CEO = data("leadership")["ceoMessage"]

JS = [
    # Top Five: after the 5th story the section stays for a little longer, so it can be read
    ("top five: hold the last story", "27-app.js", "LIT:const p = st.progress * (n - 1), i = Math.round(p);", "const p = Math.min(n - 1, st.progress * (n - 1 + 1.5)), i = Math.round(p);", 1),
    ("top five: hold time in the timeline", "27-app.js", "LIT:          tl.to(odo, { yPercent: -(100 / n) * (i + 1), duration: 0.3, ease: 'power3.inOut' }, i + 0.35);\n        }\n",
     "          tl.to(odo, { yPercent: -(100 / n) * (i + 1), duration: 0.3, ease: 'power3.inOut' }, i + 0.35);\n        }\n        tl.to({}, { duration: 1.5 }, n - 1);\n", 1),
    ("top five: tabs jump to the right story", "27-app.js", "LIT:(dk._st.end - dk._st.start) * (i / (n - 1)) + 2", "(dk._st.end - dk._st.start) * (i / (n - 1 + 1.5)) + 2", 1),
    # Induction player: one video, so no "2 of 4" ring and no chapter strip
    ("induction: seen list", "27-app.js", "LIT:seen: [0, 1] };", "seen: [0] };", 1),
    # Induction videos from data/induction-videos.json
    ("induction videos", "25-app.js", r"const KIT_VIDEOS = \[\n.*?\n\];", lambda m: KIT_VIDEOS_JS, 1),
    # Journey of Happiness: the page only follows the journey when the person moved it
    # (click, key, touch, play). Before, a scroll the journey made by itself while loading
    # could throw the About page down to the middle of the journey.
    ("journey: follow only on user input", "48-v94.js", "LIT:  window.__jy94Follow = function (y) {\n    if (matchMedia('(max-width:760px)').matches) return;",
     "  let jyIn = 0, jyLast = 0;\n  const jyMark = () => { jyIn = performance.now(); };\n  window.__jy94Follow = function (y) {\n    const now = performance.now();\n    if (now - jyIn > 2000 && now - jyLast > 350) { jySync(true); return; }\n    jyLast = now;\n    if (matchMedia('(max-width:760px)').matches) return;", 1),
    ("journey: listen for input inside the frame", "48-v94.js", "LIT:    fr.addEventListener('load', () => { jyMeasure();",
     "    fr.addEventListener('load', () => { try { const w = fr.contentWindow; ['pointerdown', 'keydown', 'touchstart'].forEach((t) => w.addEventListener(t, jyMark, true)); } catch (e) { /* ignore */ } jyMeasure();", 1),
    ("banners: v78 leaves pages v86 owns alone", "31-v78.js", "LIT:if (V7.team && /^(leadTeam|leadMsg|leadership)$/.test(r)) {", "if (V7.team && /^(leadTeam|leadMsg|leadership)$/.test(r) && !(window.__bn86 && window.__bn86[r] && window.__bn86[r][0])) {", 1),
    # CEO message of the month
    ("CEO message", "*", "LIT:Sample message. The monthly note from the CEO appears here, in two or three lines, with a link to the full message and a short video.",
     CEO["text"].replace("'", "’"), 3),
    # Who we are: Own / Grow / Win pin while scrolling (bridge.js drives the active tab and the parallax)
    ("values: scroll wrapper open", "41-v86.js", 'LIT:<div class="v86-vals" data-v86-vals><div class="v86-pick"', '<div class="v86-vals eko-vscroll" data-v86-vals><div class="eko-vpin"><div class="v86-pick"', 1),
    ("values: scroll wrapper close", "41-v86.js", "LIT:<div data-v86-det aria-live=\"polite\">${valDetail(0)}</div></div>`;", "<div data-v86-det aria-live=\"polite\">${valDetail(0)}</div><span class=\"eko-vprog\" aria-hidden=\"true\"><i></i></span></div></div>`;", 1),
    # Banners: one script owns the photo (no flicker) + HCC banners for Who we are and Organisation structure
    ("banners: HCC images, v86 owns the photo", "41-v86.js", "LIT:  function banner86() {", lambda m: BANNERS_JS, 1),
    ("banners: v85 leaves the photo to v86", "40-v85.js", "LIT:    const img = Q('main.pg4 > .bn .bn-r img');\n    let src = cfg[0] ? V[cfg[0]] : null;",
     "    const img = window.__bn86 && window.__bn86[r] && window.__bn86[r][0] ? null : Q('main.pg4 > .bn .bn-r img');\n    let src = cfg[0] ? V[cfg[0]] : null;", 1),
    # Toolkit: Newsletters section and its link in the section bar
    ("toolkit newsletters section", "25-app.js", r'(<section class="rv tk-sec" id="tk-linkedin">.*?</section>)', lambda m: m.group(1) + NEWS_HTML, 1),
    ("toolkit newsletters link", "25-app.js", "LIT:['linkedin', 'LinkedIn banners']];", "['linkedin', 'LinkedIn banners'], ['newsletters', 'Newsletters']];", 1),
    ("home dates: holiday list link", "25-app.js", "LIT:${fhead('Your Calendar · Upcoming holidays and events', 'Your <span style=\"color:var(--yellow)\">Calendar.</span>', { light: 1 })}",
     "${fhead('Your Calendar · Upcoming holidays and events', 'Your <span style=\"color:var(--yellow)\">Calendar.</span>', { light: 1, sub: window.EKO_HOL && EKO_HOL.office ? 'Holidays shown for ' + esc(EKO_HOL.office) + ', your office.' : '', right: `<a class=\"lnk\" href=\"#/holidays\">${window.EKO_HOL && EKO_HOL.office ? esc(EKO_HOL.office) + ' holidays' : 'Holiday list'} ${ic('arrow', 16)}</a>` })}", 1),
    # Holidays for the employee's office (bridge.js loads them into the calendar)
    ("home calendar: holiday list link", "27-app.js", "LIT:head('Your calendar · Upcoming holidays and events', 'Your calendar', lnk('#/calendar', 'Open the calendar'))",
     "head('Your calendar · Upcoming holidays and events', 'Your calendar', lnk('#/holidays', window.EKO_HOL && EKO_HOL.office ? esc(EKO_HOL.office) + ' holidays' : 'Holiday list') + lnk('#/calendar', 'Open the calendar'), window.EKO_HOL && EKO_HOL.office ? 'Holidays shown for ' + esc(EKO_HOL.office) + ', your office.' : '')", 1),
    ("page title: holidays", "25-app.js", "LIT:local: 'Local news' };", "local: 'Local news', holidays: 'Holidays' };", 1),
    # Weekly brand quiz (QUIZ_BANK above)
    ("weekly brand quiz", "25-app.js", r"const QUIZ = \[\n.*?\n\];", lambda m: QUIZ_JS, 1),
    ("weekly quiz label", "25-app.js", "LIT:Quick quiz · 3 questions</span>", "This week’s brand quiz · new every Monday</span>", 1),
    # No copy buttons: swatches, the signature and every file button download instead
    ("swatch hint", "25-app.js", "LIT:Tap a colour to copy its code. ", "Tap a colour to download it as an image. ", 1),
    ("signature intro", "25-app.js", "LIT:Fill in your details and copy a signature that follows the brand rules.", "Fill in your details and download a signature that follows the brand rules.", 1),
    ("signature button", "25-app.js", "LIT:${ic('link', 16)} Copy the signature", "${ic('download', 16)} Download the signature", 1),
    # Who we are: values, behaviours and the two intro sections from the values deck
    ("values and behaviours", "41-v86.js", r"const VALS = \[\n.*?\n  \];\n  function valDetail\(i\) \{.*?\n  \}", lambda m: VALUES_JS, 1),
    ("values intro sections", "41-v86.js", "LIT:`<p class=\"v85-vsub\">Choose a value to see the behaviours that bring it to life.</p>${valsHtml()}`);",
     "`<p class=\"v85-vsub\">Choose a value to see the behaviours that bring it to life.</p>${valsHtml()}`).replace('<section class=\"wh76-val v85-vals\">', WHO_EXTRA_HTML + '<section class=\"wh76-val v85-vals\">').replace('<section class=\"wh76-cta\">', WHO_STORIES_HTML + '<section class=\"wh76-cta\">');", 1),
    ("values intro html", "41-v86.js", "LIT:  const baseWho = ROUTES.who;", lambda m: "  const WHO_EXTRA_HTML = " + _json.dumps(WHO_EXTRA) + ";\n  const WHO_STORIES_HTML = " + _json.dumps(WHO_STORIES) + ";\n  const baseWho = ROUTES.who;", 1),
    # Clean URLs (see SLUGS above)
    ("router: read the path", "25-app.js", "LIT:function parseHash() {\n  const h = location.hash.replace(/^#\\/?/, '');", lambda m: ROUTER_JS, 1),
    ("router: go() pushes a clean URL", "25-app.js", "LIT:function go(to) { location.hash = '#' + to; }",
     "function go(to) { const u = ekoUrl(to); if (location.pathname + location.search !== u) history.pushState(null, '', u); dispatchEvent(new HashChangeEvent('hashchange')); }\naddEventListener('popstate', () => dispatchEvent(new HashChangeEvent('hashchange')));", 1),
    ("router: signed-out goes to the real sign-in", "25-app.js", "LIT:if (p !== 'login' && !signedIn()) { location.replace('#/login');", "if (p !== 'login' && !signedIn()) { location.replace('/login');", 1),
    ("router: render key uses the query string", "25-app.js", "LIT:const key = S.route + '|' + (location.hash.split('?')[1] || '');", "const key = S.route + '|' + location.search.slice(1);", 1),
    ("router: first load", "25-app.js", "LIT:if (!signedIn()) location.replace('#/login'); else if (!location.hash || location.hash === '#/login') location.replace('#/home');",
     "if (location.hash.indexOf('#/') === 0) history.replaceState(null, '', /^#\\/?login/.test(location.hash) ? '/home' : ekoUrl(location.hash.slice(1))); else if (location.pathname === '/') history.replaceState(null, '', '/home');", 1),
    ("router: news link from home", "32-v79.js", "LIT:location.hash = '#/home';", "go('/home');", 1),
    # ERG cards: Book Club / Runners Club / Green Team with their own photos and a tagline
    ("erg groups", "40-v85.js", r"    \{ id: 'e1', t: 'Book Club'.*?c: '#2F9E52' \}", lambda m: ERG_DATA, 1),
    ("erg card image", "40-v85.js", "LIT:<div class=\"v85-ec-im\">${im(e.img, e.alt)}", '<div class="v85-ec-im"><img class="im" src="${e.img}" alt="${H(e.alt)}">', 1),
    ("erg card text", "40-v85.js", "LIT:<h3>${e.t}</h3><p>${e.d}</p><p class=\"v85-ec-nx\">${ic('calendar', 15)} ${e.next}</p>", '<h3>${H(e.t)}</h3><p class="v85-ec-tg">${H(e.tag)}</p><p>${H(e.d)}</p>', 1),
    ("who banner photo", "39-v85-assets.js", r'"who": "/eko/img/[0-9a-f]+\.webp"', '"who": "/eko/content/img/about-team.webp"', 1),
    # --- every page: the old banner film is replaced by Home page.mp4 ------------------------
    ("old banner film", "*", r"https://ivista-digital-bucket\.blr1\.cdn\.digitaloceanspaces\.com/HCCB/C9856\.mp4", HOME_VIDEO, 2),

    # --- Home › Top Five: data, card click and "Read more" -----------------------------------
    ("top-five stories", "27-app.js", r"const MEDIA = \[\n.*?\n  \];", lambda m: MEDIA_JS, 1),
    ("top-five card opens the story", "27-app.js",
     'LIT:${n.href ? `<a class="nhn-card" href="${n.href}" target="_blank" rel="noopener" style="--i:${i}" aria-label="Read on hccb.in: ${esc(n.t)}">',
     '${(n.href || n.art) ? `<a class="nhn-card" ${n.art ? `role="button" tabindex="0" data-eko-read="${n.art}"` : `href="${n.href}" target="_blank" rel="noopener"`} style="--i:${i}" aria-label="${n.art ? \'Read more\' : \'Read on hccb.in\'}: ${esc(n.t)}">', 1),
    ("top-five read more", "27-app.js",
     'LIT:${n.href ? `<a class="nh-lnk" href="${n.href}" target="_blank" rel="noopener">Read on hccb.in ${NE}</a>`',
     '${n.art ? `<button class="nh-lnk" data-eko-read="${n.art}">Read more ${ARW}</button>` : n.href ? `<a class="nh-lnk" href="${n.href}" target="_blank" rel="noopener">Read on hccb.in ${NE}</a>`', 1),
    # design bug in v106: on desktop it wiped the deck's height and animation on every page change
    ("top-five desktop deck (cards)", "52-v106.js",
     r"QA\('\.nhn-card', root\)\.forEach\(\(x\) => \{ \['transform', 'opacity', 'z-index'",
     "QA('.nhn-card', root).forEach((x) => { if (!x._f107) return; ['transform', 'opacity', 'z-index'", 1),
    ("top-five desktop deck (height)", "52-v106.js", r"root\.style\.removeProperty\('--n'\); return;", "return;", 1),

    # --- Home › banner: one video only -----------------------------------------------------
    ("banner video", "27-app.js", r"const HERO_VIDS = \[\n.*?\n  \];",
     lambda m: "const HERO_VIDS = [\n    { src: '" + HOME_VIDEO + "', poster: 'hero2', t: 'Inside HCC, on film', k: 'Featured video 01' }\n  ];", 1),
    ("banner video counter", "27-app.js", r"<small>Video \$\{i \+ 1\}/\$\{HERO_VIDS\.length\}</small>",
     "<small>${HERO_VIDS.length > 1 ? `Video ${i + 1}/${HERO_VIDS.length}` : 'Video'}</small>", 1),
    ("banner video dots", "27-app.js", r'<div class="hv47-d" role="group"',
     "<div class=\"hv47-d\"${HERO_VIDS.length > 1 ? '' : ' hidden'} role=\"group\"", 1),

    # --- Home › Employee Resource Groups: as designed; "Join the group" opens a request popup (bridge.js)

    # --- Home › On the Conveyor: awards ----------------------------------------------------
    ("conveyor awards (row 1)", "25-app.js", "LIT:${row(SHOUTS)}", lambda m: "${row(" + AWARDS_JS + ")}", 1),
    ("conveyor awards (row 2)", "25-app.js", "LIT:${row(SHOUTS.slice().reverse())}", lambda m: "${row(" + AWARDS_JS + ".slice().reverse())}", 1),
    ("conveyor subtitle", "32-v79.js", "LIT:'Birthdays, work anniversaries and more...'", "'Awards and recognition from across HCC'", 1),

    # --- Menu (side menu, quick links, shortcut button) ------------------------------------
    ("menu links", "25-app.js", r"const DEPTS = \[\n.*?\n\];\n(?=const PAGES)", lambda m: DEPTS_JS, 1),
    ("menu links keep href", "25-app.js", "LIT:go: x.go, ext: x.ext, xo: x.xo, m:", "go: x.go, ext: x.ext, xo: x.xo, href: x.href, soon: x.soon, m:", 3),
    ("menu coming soon tag", "25-app.js", "LIT:<span>${esc(x.t)}</span>${x.ext ? `<span class=\"ex\"",
     "<span>${esc(x.t)}</span>${x.soon ? '<span class=\"eko-soon\">Coming soon</span>' : ''}${x.ext ? `<span class=\"ex\"", 1),
    ("quick links", "25-app.js", r"const QL_ALL = \{\n.*?\n\};", lambda m: QL_JS, 1),
    ("quick links marquee", "27-app.js", 'LIT:return q.go ? `<a href="#${q.go}"${ex}>${inner}</a>`',
     'return q.href ? `<a href="${q.href}" target="_blank" rel="noopener"${ex}>${inner}</a>` : q.go ? `<a href="#${q.go}"${ex}>${inner}</a>`', 1),
    ("shortcut labels", "25-app.js",
     "LIT:[['hr', 'HR Helpdesk', 'chat', 'b-red'], ['it', 'IT Support / Ticket', 'monitor', 'b-blue'], ['leave', 'Leave & attendance', 'calendar', 'b-yellow'], ['pay', 'Payslips', 'card', 'b-green']",
     "[['hr', 'HR Helpdesk · Coming soon', 'chat', 'b-red'], ['it', 'IT Support · Coming soon', 'monitor', 'b-blue'], ['leave', 'Attendance (Beeforce)', 'calendar', 'b-yellow'], ['pay', 'Payroll (Dayforce)', 'card', 'b-green']", 1),

    # --- Toolkit page: induction videos as a player with a chapter strip (like the Home fold) ---
    ("toolkit player", "25-app.js",
     r'<article class="kv up" id="tk-videos">.*?</article>',
     lambda m: TOOLKIT_PLAYER, 1),

    # --- Home › Our Brands in the Market: HCC films first, then the brand films -----------
    ("brand films: only the three HCC films", "27-app.js", r'<div class="sl-track">\$\{BVIDS\.map\(\(v\) => `<button class="bc4 bcv" data-nh-yt=.*?`\)\.join\(\'\'\)\}',
     lambda m: '<div class="sl-track">' + BRAND_FILMS_JS, 1),

    # --- Toolkit: file-type icons supplied by HCC -------------------------------------------
    ("toolkit file icons (home)", "27-app.js", 'LIT:<span class="doc" style="--c:${col[f.ty.toUpperCase()] || \'#343434\'}">',
     '<span class="doc" data-ty="${f.ty.toLowerCase()}" style="--c:${col[f.ty.toUpperCase()] || \'#343434\'}">', 1),

    # --- Brand Assets: real files ----------------------------------------------------------
    ("brand logo packs", "25-app.js",
     "LIT:<button class=\"btn dark sm\" data-act=\"toast\" data-m=\"Logo pack download starts\">${ic('download', 16)} Download the logo pack</button>",
     "<div class=\"row eko-dl\"><a class=\"btn dark sm\" href=\"/eko/content/brand/HCC-Logo-Transparent.zip\" download>${ic('download', 16)} Logo pack, transparent</a>"
     "<a class=\"btn sm\" href=\"/eko/content/brand/HCC-Logo-With-Background.zip\" download>${ic('download', 16)} Logo pack, with background</a></div>", 1),
    ("brand guidelines and company documents", "25-app.js",
     "LIT:<button class=\"btn dark\" data-act=\"toast\" data-m=\"Brand guidelines PDF download starts\">${ic('download', 16)} Download the brand guidelines</button>",
     "<a class=\"btn dark\" href=\"/eko/content/brand/HCC-Design-Philosophy.pdf\" target=\"_blank\" rel=\"noopener\">${ic('download', 16)} Brand guidelines: Design Philosophy (PDF)</a>"
     "<a class=\"btn\" href=\"/eko/content/brand/HCC-Company-Profile.pdf\" target=\"_blank\" rel=\"noopener\">${ic('download', 16)} Company profile (PDF)</a>"
     "<a class=\"btn\" href=\"/eko/content/brand/HCC-Vision-and-Values.pdf\" target=\"_blank\" rel=\"noopener\">${ic('download', 16)} Vision and values (PDF)</a>", 1),
]

ICONS = {"pdf": "pdf.svg", "pptx": "pptx.svg", "xlsx": "xlsx.svg", "zip": "zip.svg", "guide": "guide.svg"}

# Appended to app.css
CSS = """
/* ---- content overrides (design/overrides.py) ---- */
/* Scroll animations: in the design file every image is embedded, so the page never re-measures
   while you scroll. Here images arrive as you scroll; re-measuring during a *smooth* scroll gives
   ScrollTrigger wrong start/end points (Top Five deck started/ended in the wrong place).
   Buttons that scroll on purpose still pass behavior:'smooth' themselves. */
html{scroll-behavior:auto!important}
.hv47-d[hidden]{display:none!important}
.nhn-card img[src^="/eko/content/top-news-"]{object-fit:cover;object-position:center top}
.nhn-card[data-eko-read]{cursor:pointer}

/* Toolkit page: player with a chapter strip */
.kit4:has(.eko-kv){grid-template-columns:repeat(2,minmax(0,1fr))!important}
.kit4 .eko-kv{grid-column:1 / -1;min-width:0}
.kit4 .eko-kv>.kk{margin-bottom:14px}
.eko-k7{background:none!important;padding:0!important;min-height:0!important}
.v85-ec-b .v85-ec-tg{font:700 15px/1.35 var(--fb)!important;color:#16120F!important}
.eko-k7 .nhk7-scr{width:100%}

/* Who we are: values deck content */
html body .eko-why{background:transparent;padding:clamp(40px,5vw,80px) 0}
html body .eko-why-g{background:#0d0b0a;color:#fff;border-radius:28px;padding:clamp(22px,3vw,40px);display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(28px,4vw,64px);align-items:center}
html body .eko-why figure{margin:0;border-radius:20px;overflow:hidden;aspect-ratio:4/5;max-height:600px}
html body .eko-why figure img{width:100%;height:100%;object-fit:cover;object-position:30% 20%}
html body .eko-why .ab76-eyb{color:#F49900!important}
html body .eko-why h2{font-size:clamp(30px,3.2vw,48px)!important;line-height:1.1!important;margin:10px 0 22px!important;color:#fff!important}
html body .eko-why ol{list-style:none;margin:0;padding:0}
html body .eko-why li{display:grid;grid-template-columns:48px 1fr;gap:10px;padding:22px 0;border-top:1px solid rgba(255,255,255,.16)}
html body .eko-why li:first-child{border-top:0}
html body .eko-why li>b{color:#F49900;font-size:18px;font-weight:700;line-height:1.5}
html body .eko-why h3{font-size:clamp(21px,1.9vw,27px)!important;line-height:1.2!important;margin:0 0 6px!important;color:#fff!important;font-weight:600!important}
html body .eko-why p{margin:0!important;color:rgba(255,255,255,.8)!important;font-size:17px!important;line-height:1.55!important}
html body .eko-vvb{padding:clamp(40px,6vw,96px) 0;background:#fff}
html body .eko-vvb h2{font-size:clamp(28px,3vw,44px)!important;line-height:1.12!important;margin:10px 0 clamp(28px,4vw,56px)!important;max-width:22ch}
html body .eko-vvb-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,48px)}
html body .eko-vvb-g .eko-vvb-t{display:block;font-size:clamp(34px,3.9vw,56px)!important;line-height:1!important;font-weight:700!important;margin:0 0 18px!important;color:#16120F!important;letter-spacing:-.02em}
html body .eko-vvb-g b{display:block;color:#F50002;font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:10px}
html body .eko-vvb-g p{margin:0!important;color:#4a4542!important;font-size:18px!important;line-height:1.55!important}
html body .eko-vvb-line{position:relative;display:flex;justify-content:space-between;margin-top:clamp(32px,4vw,56px);padding-top:22px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#6b6562}
html body .eko-vvb-line::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,#bdb8b4,#F50002)}
html body .eko-vvb-line::after{content:"";position:absolute;right:0;top:-5px;width:12px;height:12px;border-radius:50%;background:#F50002}
html body .eko-vvb-line span:last-child{color:#F50002}
html body .eko-vdet{display:grid;grid-template-columns:minmax(200px,.8fr) minmax(0,1.2fr);gap:clamp(20px,3vw,40px);align-items:center}
html body .eko-vimg{position:relative;margin:0;border-radius:22px;overflow:hidden;aspect-ratio:3/4}
html body .eko-vimg img{width:100%;height:100%;object-fit:cover}
html body .eko-vimg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,color-mix(in srgb,var(--c) 88%,transparent))}
html body .eko-vimg figcaption{position:absolute;left:18px;right:18px;bottom:16px;z-index:1;color:#fff}
html body .eko-vimg figcaption b{display:block;font-size:clamp(44px,4.4vw,64px);line-height:.9;font-weight:800;letter-spacing:-.02em}
html body .eko-vimg figcaption span{font-size:16px;font-weight:700}
html body .eko-vdet .v86-vd{font-size:clamp(26px,2.4vw,36px)!important;line-height:1.15!important;font-weight:600!important;color:var(--c)!important;margin:0 0 18px!important}
html body .eko-bl li{align-items:center;padding:16px 0!important}
html body .eko-bl h3{font-size:clamp(19px,1.7vw,24px)!important;line-height:1.3!important;font-weight:500!important;margin:0!important}
html body .eko-bl .v86-bn{color:var(--c)!important;font-weight:700!important;font-size:20px!important}
@media (max-width:900px){html body .eko-why-g,html body .eko-vdet{grid-template-columns:1fr}html body .eko-why figure{max-height:420px;aspect-ratio:auto}html body .eko-vvb-g{grid-template-columns:1fr}html body .eko-vimg{aspect-ratio:16/10}}


/* Toolkit + Brand Assets: banner flows into the next section the same way as About us.
   The section links row becomes the top of the white sheet that rises over the banner. */
html body main.pg4>section.bn+nav.ba-nav{position:relative;top:auto!important;z-index:2;isolation:isolate;margin:-36px 0 0!important;padding:clamp(34px,3.4vw,52px) 0 14px!important;background:transparent!important;backdrop-filter:none;opacity:1!important;transform:none!important}
html body main.pg4>section.bn+nav.ba-nav::before{content:"";position:absolute;z-index:-1;top:0;bottom:0;left:calc(50% - 50vw);right:calc(50% - 50vw);background:#fff;border-radius:36px 36px 0 0;box-shadow:0 -18px 30px -24px rgba(0,0,0,.3);pointer-events:none}
html body main.pg4>section.bn+nav.ba-nav .pill{opacity:1!important;transform:none!important}
html body main.pg4>nav.ba-nav+section:not(.bn){margin-top:0!important;padding-top:clamp(18px,2vw,28px)!important}
html body main.pg4>nav.ba-nav+section:not(.bn)::before{border-radius:0!important;box-shadow:none!important}
@media (max-width:700px){html body main.pg4>section.bn+nav.ba-nav::before{border-radius:24px 24px 0 0}}


/* No copy buttons on addresses */
html body .ad-i [data-act="copyText"],html body [data-nh-copy]{display:none!important}


/* Holidays page */
html body .eko-hol-top{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-bottom:22px}
html body .eko-hol-at{margin:0!important;flex:1 1 360px;font-size:17px!important;color:#4a4542!important}
html body .eko-hol-at b{color:#16120F}
html body .eko-hol-pick{display:flex;align-items:center;gap:10px;font-weight:600;font-size:14px}
html body .eko-hol-pick select{font:inherit;font-weight:500;padding:10px 38px 10px 14px;border-radius:999px;border:1px solid #d8d2cc;background:#fff;max-width:340px}
html body .eko-hol-next{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;padding:20px 24px;border-radius:20px;background:linear-gradient(96deg,#F50002,#FD6310);color:#fff;margin-bottom:28px}
html body .eko-hol-next span{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}
html body .eko-hol-next strong{font-size:clamp(22px,2.2vw,30px);font-weight:700}
html body .eko-hol-next small{font-size:16px;opacity:.95}
html body .eko-hol-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px}
html body .eko-hol-pick{max-width:100%}html body .eko-hol-pick select{min-width:0;width:100%}
@media (max-width:700px){html body .eko-hol-pick{flex:1 1 100%}}
html body .eko-hol-m{border:1px solid #ece6e0;border-radius:20px;padding:18px 18px 8px;background:#fff}
html body .eko-hol-m h3{font-size:20px!important;margin:0 0 8px!important}
html body .eko-hol-m h3 span{color:#8a8480;font-weight:500}
html body .eko-hol-m ul{list-style:none;margin:0;padding:0}
html body .eko-hol-m li{display:grid;grid-template-columns:52px 1fr auto;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #f1ece7}
html body .eko-hol-m li:first-child{border-top:0}
html body .eko-hol-m li.past{opacity:.5}
html body .eko-hol-m li.next .eko-hol-d{background:#F50002;color:#fff}
html body .eko-hol-d{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:#FEF4E3;line-height:1}
html body .eko-hol-d b{font-size:20px}
html body .eko-hol-d small{font-size:11px;font-weight:600;text-transform:uppercase;margin-top:3px}
html body .eko-hol-n strong{display:block;font-size:16px;font-weight:600}
html body .eko-hol-n small{color:#8a8480;font-size:13px}
html body .eko-hol-t{font-size:11px;font-weight:700;padding:4px 8px;border-radius:999px}
html body .eko-hol-t.t-FH{background:#FFF1E6;color:#C24A00}
html body .eko-hol-t.t-NH{background:#E7F6F7;color:#00747A}
html body .eko-hol-src{margin-top:20px!important;font-size:13px!important;color:#8a8480!important}


/* Values: the Own / Grow / Win film look (paper, giant numeral, value word, smile) */
html body .v86-vals{display:block!important}
html body .v86-pick{display:flex!important;flex-direction:row!important;flex-wrap:wrap;gap:6px clamp(18px,3vw,44px);margin:0 0 22px!important}
html body .v86-pick button{font-size:clamp(34px,4.4vw,64px)!important}
@media (max-width:600px){html body .v86-pick button{font-size:28px!important}html body .v86-pick{gap:4px 14px}}
html body .eko-vstage{position:relative;overflow:hidden;isolation:isolate;border-radius:28px;min-height:clamp(420px,42vw,560px);padding:clamp(28px,4vw,64px);display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(20px,4vw,64px);align-items:center;background:#F3EFE5 url(/eko/content/values/paper.webp) repeat;box-shadow:inset 0 0 120px rgba(120,100,70,.18)}
html body .eko-vnum{position:absolute;z-index:-1;left:clamp(-10px,2vw,40px);top:50%;transform:translateY(-50%);font-size:clamp(300px,40vw,640px);line-height:.8;font-weight:800;color:rgba(150,135,105,.22);letter-spacing:-.06em;animation:ekoNum .9s cubic-bezier(.2,.7,.2,1) both;pointer-events:none}
html body .eko-vhead{position:relative;text-align:center;justify-self:center}
html body .eko-vk{display:block;font-size:12px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:#6b6562;margin-bottom:6px}
html body .eko-vword{font-size:clamp(72px,10vw,150px)!important;line-height:.95;font-weight:800!important;letter-spacing:.02em;color:var(--c);animation:ekoWord .8s .1s cubic-bezier(.2,.7,.2,1) both}
html body .eko-smile{display:block;width:min(320px,80%);height:auto;margin:4px auto 0;overflow:visible}
html body .eko-smile path{fill:none;stroke:var(--c);stroke-width:12;stroke-linecap:round;stroke-dasharray:420;stroke-dashoffset:420;animation:ekoSmile 1s .45s ease-out forwards;opacity:.9}
html body .eko-vtag{margin:12px 0 0!important;font-size:clamp(18px,1.9vw,26px)!important;font-weight:600!important;letter-spacing:.14em;text-transform:uppercase;color:#16120F!important;animation:ekoWord .8s .3s both}
html body .eko-vbh-k{display:block;font-size:12px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;color:var(--c);margin-bottom:10px}
html body .eko-vbh ol{list-style:none;margin:0;padding:0}
html body .eko-vbh li{display:grid;grid-template-columns:40px 1fr;gap:10px;align-items:baseline;padding:16px 0;border-top:1px solid rgba(22,18,15,.12);animation:ekoRow .6s calc(.5s + var(--j) * .12s) both}
html body .eko-vbh li:first-child{border-top:0}
html body .eko-vbh li b{font-size:18px;color:var(--c)}
html body .eko-vbh li span{font-size:clamp(18px,1.7vw,24px);font-weight:600;text-transform:uppercase;letter-spacing:.02em;color:#16120F;line-height:1.25}
html body .eko-vbh li em{font-style:normal;font-weight:800;color:var(--c)}
@keyframes ekoNum{from{opacity:0;transform:translateY(-44%) scale(1.08)}to{opacity:1;transform:translateY(-50%) scale(1)}}
@keyframes ekoWord{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes ekoSmile{to{stroke-dashoffset:0}}
@keyframes ekoRow{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html body .eko-vstage *{animation:none!important}html body .eko-smile path{stroke-dashoffset:0}}
@media (max-width:900px){html body .eko-vstage{grid-template-columns:1fr;min-height:0}html body .eko-vnum{left:50%;transform:translate(-50%,-50%);top:30%;animation:none}}

/* Toolkit: Newsletters */
html body .eko-nl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(230px,100%),1fr));gap:20px}
html body .eko-nl-c{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;border:1px solid #ece6e0;color:#16120F;text-decoration:none;transition:transform .3s,box-shadow .3s}
html body .eko-nl-c:hover{transform:translateY(-4px);box-shadow:0 18px 36px -18px rgba(0,0,0,.35)}
html body .eko-nl-im{display:block;aspect-ratio:3/4;overflow:hidden;background:#f3efe5}
html body .eko-nl-im img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
html body .eko-nl-c:hover .eko-nl-im img{transform:scale(1.04)}
html body .eko-nl-b{display:flex;flex-direction:column;gap:6px;padding:16px 18px 18px;flex:1}
html body .eko-nl-b small{font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#F50002}
html body .eko-nl-b strong{font-size:16px;line-height:1.35;font-weight:600}
html body .eko-nl-go{margin-top:auto;padding-top:8px;display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600}


/* Who we are: values stories */
html body .eko-vs{padding:clamp(48px,6vw,96px) 0;background:#16120F;color:#fff}
html body .eko-vs-h{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:26px}
html body .eko-vs .ab76-eyb{color:#F49900!important}
html body .eko-vs h2{font-size:clamp(30px,3.2vw,48px)!important;line-height:1.1!important;margin:10px 0 8px!important;color:#fff!important}
html body .eko-vs-h p{margin:0!important;color:rgba(255,255,255,.75)!important;font-size:17px!important}
html body .eko-vs-nav{display:flex;gap:10px;flex:none}
html body .eko-vs-nav button{width:46px;height:46px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s}
html body .eko-vs-nav button:hover{background:rgba(255,255,255,.12)}
html body .eko-vs-row{display:grid;grid-auto-flow:column;grid-auto-columns:clamp(240px,24vw,340px);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:4px}
html body .eko-vs-row::-webkit-scrollbar{display:none}
html body .eko-vs-c{scroll-snap-align:start;display:flex;flex-direction:column;gap:12px;padding:0;border:0;background:none;color:#fff;text-align:left;cursor:pointer}
html body .eko-vs-im{position:relative;display:block;aspect-ratio:16/10;border-radius:18px;overflow:hidden;background:#2a2420}
html body .eko-vs-im video{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s;pointer-events:none}
html body .eko-vs-c:hover .eko-vs-im video{transform:scale(1.05)}
html body .eko-vs-im::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,rgba(0,0,0,.55))}
html body .eko-vs-play{position:absolute;left:14px;bottom:14px;z-index:1;width:48px;height:48px;border-radius:50%;background:#F50002;color:#fff;display:grid;place-items:center;box-shadow:0 0 0 6px rgba(245,0,2,.25);transition:transform .25s}
html body .eko-vs-c:hover .eko-vs-play,html body .eko-vs-c:focus-visible .eko-vs-play{transform:scale(1.1)}
html body .eko-vs-n strong{display:block;font-size:19px;font-weight:600}
html body .eko-vs-n small{color:rgba(255,255,255,.65);font-size:14px}
@media (max-width:700px){html body .eko-vs-nav{display:none}html body .eko-vs-row{grid-auto-columns:78%}}


/* Full-bleed sections (no box): the background runs edge to edge */
html body .eko-why{background:#0d0b0a!important;box-shadow:0 0 0 100vmax #0d0b0a;clip-path:inset(0 -100vmax);padding:clamp(56px,7vw,110px) 0!important;margin:0}
html body .eko-why-g{background:transparent!important;border-radius:0!important;padding:0!important}
html body .eko-vs{background:#fff!important;color:#16120F!important;box-shadow:0 0 0 100vmax #fff;clip-path:inset(0 -100vmax)}
html body .eko-vs .ab76-eyb{color:inherit!important}
html body .eko-vs h2{color:#16120F!important}
html body .eko-vs-h p{color:#6b6562!important}
html body .eko-vs-nav button{border-color:#d8d2cc;color:#16120F}
html body .eko-vs-nav button:hover{background:#f3efe8}
html body .eko-vs-c{color:#16120F}
html body .eko-vs-im{background:#ece6e0}
html body .eko-vs-n small{color:#6b6562}
html body .eko-vs-row{margin-right:calc(50% - 50vw);padding-right:max(24px,calc(50vw - 50%))}

/* Own / Grow / Win: the section pins and the value changes as you scroll */
html body .eko-vscroll{position:relative;height:calc(100vh * 2.7)}
html body .eko-vpin{position:sticky;top:calc(var(--hh,84px) + 16px);display:flex;flex-direction:column}
html body .eko-vpin .eko-vstage{min-height:min(560px,calc(100vh - var(--hh,84px) - 190px))}
html body .eko-vprog{display:block;height:3px;margin-top:14px;border-radius:3px;background:rgba(22,18,15,.1);overflow:hidden}
html body .eko-vprog i{display:block;height:100%;width:100%;background:#F50002;transform-origin:0 50%;transform:scaleX(var(--p,0))}
html body .eko-vscroll .eko-vnum{translate:0 calc(var(--pp,0) * -180px)}
html body .eko-vscroll .eko-vhead{translate:0 calc(var(--pp,0) * -40px)}
html body .eko-vscroll .eko-vbh{translate:0 calc(var(--pp,0) * 36px)}
@media (max-width:900px),(max-height:620px){html body .eko-vscroll{height:auto}html body .eko-vpin{position:static}html body .eko-vprog{display:none}}
@media (prefers-reduced-motion:reduce){html body .eko-vscroll .eko-vnum,html body .eko-vscroll .eko-vhead,html body .eko-vscroll .eko-vbh{translate:none}}


/* Top Five: room to stay on the 5th story */
html body .nhn-deck:not(.nhn107){height:calc(var(--n) * 85vh + 120vh)}

/* Induction player with a single video */
html[data-kit1] .nhk7-strip,html[data-kit1] .nhk7-now,html[data-kit1] .nhk7-prog,html[data-kit1] [data-nh-k7tab="videos"]{display:none!important}

/* Who we are: every section is a sheet with a curved top that slides over the one before
   (like Our vision), coloured from the homepage palette so each part reads on its own. */
html[data-r94="who"] main.pg4>section:not(.bn):not(.wh76-vis){position:relative!important;z-index:1!important;isolation:isolate;margin:-40px 0 0!important;padding-top:clamp(84px,7.5vw,116px)!important;padding-bottom:clamp(92px,8vw,124px)!important;background:transparent!important;box-shadow:none!important;clip-path:none!important;border-radius:0!important}
html[data-r94="who"] main.pg4>section:not(.bn):not(.wh76-vis)::before{content:""!important;display:block!important;position:absolute!important;z-index:-1!important;top:0!important;bottom:0!important;left:calc(50% - 50vw)!important;right:calc(50% - 50vw)!important;background:var(--who-bg,#fff)!important;border-radius:40px 40px 0 0!important;box-shadow:0 -18px 30px -24px rgba(0,0,0,.28)!important;pointer-events:none!important;opacity:1!important;transform:none!important}
html[data-r94="who"] main.pg4>section.eko-why{--who-bg:#0d0b0a}
html[data-r94="who"] main.pg4>section.eko-vvb{--who-bg:#FFF3DD}
html[data-r94="who"] main.pg4>section.wh76-val{--who-bg:#FFFCF6}
html[data-r94="who"] main.pg4>section.wh76-vb{--who-bg:#F1F1F3}
html[data-r94="who"] main.pg4>section.eko-vs{--who-bg:#E2F7F7}
html[data-r94="who"] main.pg4>section.wh76-cta,html[data-r94="who"] main.pg4>section:last-of-type:not(.eko-vs){--who-bg:#FFFFFF}
html[data-r94="who"] main.pg4>section.eko-why .eko-why-g{margin-top:0}
html[data-r94="who"] .eko-vvb h2{margin-bottom:clamp(28px,3.4vw,48px)!important}
html[data-r94="who"] .eko-vvb-line{margin-top:clamp(28px,3vw,44px)}
/* Three words we live by: steady gap between the intro and Own / Grow / Win */
html[data-r94="who"] .wh76-val .v85-vsub{margin:10px 0 0!important}
html[data-r94="who"] .wh76-val .eko-vscroll{margin-top:clamp(28px,3vw,44px)!important}
html[data-r94="who"] .eko-vpin .v86-pick{margin:0 0 18px!important;padding-top:6px}

/* Toolkit players (Home + Toolkit page): the v109 black card, with the picture fading into it */
html body .nh .nhk7-scr{background:#16120F}
html body .nh .nhk7-scr img{-webkit-mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,#000 52%,rgba(0,0,0,.55) 74%,transparent 100%)}
@media (min-width:701px){
  html body .nh .nhk7-scr{grid-template-rows:auto auto}
  html body .nh .nhk7-cap{grid-area:2 / 1!important;position:relative!important;z-index:1;margin-top:-72px;padding:0 28px 28px 112px;min-height:64px;display:flex;flex-direction:column;justify-content:center}
  html body .nh .nhk7-play{grid-area:2 / 1!important;position:relative!important;left:auto!important;top:auto!important;translate:none!important;z-index:2;align-self:center;justify-self:start;margin:-72px 0 28px 26px!important;width:60px;height:60px}
}
@media (max-width:900px){.kit4:has(.eko-kv){grid-template-columns:1fr!important}}

/* Brands: HCC films use a video frame as the thumbnail */
.bc4.eko-bv{position:relative;overflow:hidden;background:#1d1a17}
.bc4.eko-bv>video.im{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}

/* Conveyor: "Read more" on award cards */
.f-conv .sp .eko-rm{display:inline-flex;margin-left:6px;padding:4px 12px;border-radius:999px;border:0;background:#F50002;color:#fff;font:700 .78rem/1.4 var(--font-b,inherit);cursor:pointer;white-space:nowrap;vertical-align:middle}
.f-conv .sp .eko-rm:hover{background:#c8000a}

/* Menu: links not live yet */
.eko-soon{margin-left:auto;padding:2px 8px;border-radius:999px;background:#FFF1E6;color:#B04A00;font:700 .66rem/1.5 var(--font-b,inherit);letter-spacing:.02em;white-space:nowrap}

/* Brand Assets: download rows */
.eko-dl{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
#ba-guide .row{flex-wrap:wrap;gap:10px}
.eko-dl .btn:not(.dark),#ba-guide .row a.btn:not(.dark){border:1.5px solid currentColor}

/* Toolkit: HCC file-type icons */
""" + "\n".join(
    f'.ft.ft-{k},.doc[data-ty="{k}"]{{background:url(/eko/content/icons/{v}) center/contain no-repeat!important;color:transparent!important;'
    f'font-size:0!important;min-width:44px;width:44px;height:44px;padding:0!important;border-radius:0!important;box-shadow:none!important}}\n'
    f'.doc[data-ty="{k}"] b{{opacity:0}}' for k, v in ICONS.items()) + """

/* Read more / video popup */
.eko-pop{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:24px;background:rgba(18,12,8,.62);backdrop-filter:blur(6px);animation:ekoFade .2s ease}
.eko-pop-card{position:relative;width:min(860px,100%);max-height:min(88vh,980px);display:flex;flex-direction:column;background:#fff;color:#16120F;border-radius:26px;overflow:hidden;box-shadow:0 40px 80px -30px rgba(0,0,0,.55);animation:ekoUp .28s cubic-bezier(.2,.8,.2,1)}
.eko-pop-scroll{overflow:auto;overscroll-behavior:contain;padding:0 0 8px}
.eko-pop-hero{display:block;width:100%;height:min(460px,52vh);object-fit:contain;background:radial-gradient(70% 90% at 50% 40%,#FFF3E6,#F6E3D0)}
@media (min-width:641px){.eko-pop-hero-w{display:block;line-height:0}.eko-pop-hero-w .eko-pop-hero{width:100%;height:auto;aspect-ratio:2148/732;object-fit:cover;background:#102033}}
.eko-pop-head{padding:26px 36px 6px}
.eko-pop-k{display:inline-block;font:700 .78rem/1 var(--font-b,inherit);letter-spacing:.14em;text-transform:uppercase;color:#F50002;margin-bottom:12px}
.eko-pop h2{margin:0;font:800 clamp(1.5rem,3.2vw,2.15rem)/1.15 var(--font-d,inherit);letter-spacing:-.01em}
.eko-pop-sub{margin:10px 0 0;font-size:1.06rem;color:#5B5B63}
.eko-pop-body{padding:10px 36px 20px;font-size:1.02rem;line-height:1.68;color:#2a2622}
.eko-pop-body p{margin:0 0 1em}
.eko-pop-body img{display:block;width:auto;max-width:100%;height:auto;max-height:70vh;margin:18px auto;border-radius:16px}
.eko-pop-body blockquote{margin:0;padding:0}
.eko-pop-body ol,.eko-pop-body ul{padding-left:1.3em;margin:0 0 1em}
.eko-pop-body li{margin:0 0 .6em}
.eko-pop-body a{color:#C8000A}
.eko-pop-foot{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;padding:14px 22px;border-top:1px solid #EFE7E1;background:#FFFBF7}
.eko-pop-btn{display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 22px;border-radius:999px;border:1.5px solid #E4DCD5;background:#fff;color:#16120F;font:700 .95rem var(--font-b,inherit);text-decoration:none;cursor:pointer}
.eko-pop-btn.pri{background:#F50002;border-color:#F50002;color:#fff}
.eko-pop-btn.pri:hover{background:#c8000a}
.eko-pop-x{position:absolute;top:14px;right:14px;z-index:3;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.94);box-shadow:0 6px 18px -6px rgba(0,0,0,.35);display:grid;place-items:center;cursor:pointer;color:#16120F}
.eko-pop-x svg{width:20px;height:20px}
.eko-pop .eko-pop-btn:focus-visible,.eko-pop-x:focus-visible{outline:3px solid #193ABE;outline-offset:2px}
.eko-pop.vid .eko-pop-card{width:min(1100px,100%);background:#000}
.eko-pop.vid video{display:block;width:100%;max-height:80vh;background:#000}
.eko-pop.vid .eko-pop-cap{padding:12px 20px;color:#fff;font:700 1rem var(--font-b,inherit)}
.eko-pop-load{padding:60px;text-align:center;color:#5B5B63}
.eko-pop.form .eko-pop-card{width:min(600px,100%)}
.eko-form{display:flex;flex-direction:column;min-height:0;flex:1}
.eko-note{margin:0 0 16px;padding:12px 14px;border-radius:14px;background:#FFF5EC;color:#6B3A12;font-size:.95rem}
.eko-who{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px 18px;margin:0 0 18px}
.eko-who dt{font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:#7A726B}
.eko-who dd{margin:2px 0 0;font-weight:700;word-break:break-word}
.eko-lbl{display:block;font-weight:700;margin-bottom:8px}
.eko-lbl span{font-weight:500;color:#7A726B}
.eko-form textarea{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1.5px solid #E4DCD5;font:inherit;font-size:1rem;resize:vertical;min-height:96px}
.eko-form textarea:focus{outline:none;border-color:#FD6310;box-shadow:0 0 0 4px rgba(253,99,16,.15)}
.eko-err{margin:12px 0 0;color:#C8000A;font-weight:600}
.eko-pop-btn:disabled{opacity:.7;cursor:progress}
.eko-done{text-align:center;padding:40px 36px 20px}
.eko-tick{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#39B549;color:#fff;font-size:30px;font-weight:800;margin-bottom:14px}
@keyframes ekoFade{from{opacity:0}}
@keyframes ekoUp{from{opacity:0;transform:translateY(24px) scale(.98)}}
@media (max-width:640px){.eko-pop{padding:0;place-items:end center}.eko-pop-card{border-radius:22px 22px 0 0;max-height:94vh}.eko-pop-head{padding:22px 20px 4px}.eko-pop-body{padding:8px 20px 18px}}
@media (prefers-reduced-motion:reduce){.eko-pop,.eko-pop-card{animation:none}}
"""


# Footer corners and the mobile header (bridge.js sets --hdr-h, --ftr-h, --ftr-under)
CSS += """
html{background:var(--fwbg,#fff)}
html body{background-color:var(--ftr-under,#fff)!important;background-image:linear-gradient(var(--fwbg,#fff),var(--fwbg,#fff))!important;background-repeat:no-repeat!important;background-size:100% calc(100% - var(--ftr-h,0px) + 2px)!important;background-position:top!important}
html body:not(.r-home) footer.ftr{margin-top:0!important}
body.v82-tr main.pg4 .bn,html body main.pg4>section.lf48.v81-box{margin-top:calc(-1 * var(--hdr-h,82px))!important}
"""

# Memory game: a flip only repaints the cards, not the whole Home page (the full re-render flashed the old layout)
_MEM_PAINT = r"""function memPaint() {
  const m = S.mem, grids = document.querySelectorAll('.mem');
  if (!m || !grids.length) { keep(renderMain); return; }
  let ok = true;
  grids.forEach((g) => {
    const bs = g.querySelectorAll('.mc'); if (bs.length !== m.cards.length) { ok = false; return; }
    bs.forEach((b, i) => {
      const c = m.cards[i], on = m.open.includes(i) || m.matched.includes(c.k), was = b.classList.contains('on');
      b.classList.toggle('ok', m.matched.includes(c.k));
      if (on === was) return;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? c.k : 'Hidden card ' + (i + 1));
      b.innerHTML = on ? `<span class="mb" style="--bc:${MEM_BRANDS[c.k][0]};--bt:${MEM_BRANDS[c.k][1]}"><b>${c.k}</b></span>` : `<span>${ic('sparkle', 22)}</span>`;
    });
    const won = m.matched.length === MEM_ICONS.length, n = g.parentElement && g.parentElement.querySelector('.note[aria-live]');
    if (n) n.textContent = won ? 'All matched in ' + m.moves + ' moves.' : 'Moves: ' + m.moves;
  });
  if (!ok) keep(renderMain);
}
function memFlip(i) {"""
JS += [
    ("memory game: repaint only the cards", "25-app.js", "LIT:function memFlip(i) {", _MEM_PAINT, 1),
    ("memory game: flip uses the repaint", "25-app.js", "LIT:m.lock = true; keep(renderMain); setTimeout(() => { m.open = []; m.lock = false; keep(renderMain); }, 750); ",
     "m.lock = true; memPaint(); setTimeout(() => { m.open = []; m.lock = false; memPaint(); }, 750); ", 1),
]
JS += [
    ("memory game: last repaint", "25-app.js", "LIT:  }\n  keep(renderMain);\n}\nfunction v4Games", "  }\n  memPaint();\n}\nfunction v4Games", 1),
]

# Heading end words in the brand gradient (bridge.js marks the last word with .eko-gw)
CSS += """
html body .eko-gw,html body .fh h2 em{background:linear-gradient(96.24deg,#F50002 1.06%,#FD6310 33.64%,#B49D73 55.91%,#6BCE7F 83.77%,#6AC6CD 99.99%)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important;font-style:normal!important;padding-right:.04em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
html body .eko-gw-lt .eko-gw{background:linear-gradient(96.24deg,#FFFFFF 0%,#FFE3C4 45%,#F9CA7A 100%)!important;-webkit-background-clip:text!important;background-clip:text!important}
/* Quiz: the wrong pick stays readable on its pale red */
html body .gm .op.no,html body .gm .op.no *{color:#B3121A!important;-webkit-text-fill-color:#B3121A!important}
html body .gm .op.no svg{stroke:#B3121A!important}
/* Less space above: New joiners, On the Conveyor, Engagement zone, Presence in India, Leader messages archive */
html body .nhmix section.fold.f-games,html body .nhmix .v20s section.fold.f-games,html body section.fold.f-india,html body section.fold.f-conv,html body section.nh-sec.nh-join{padding-top:clamp(64px,5.5vw,96px)!important}
html body section.nh-join .nhj6-st{padding-top:0!important;align-items:flex-start!important}
html body main.pg4>section.lm91-arch{padding-top:clamp(56px,4.5vw,80px)!important}
html body section.lm91-arch .lm91-ah{padding-top:0!important}
"""

# Video rows (brand films, values stories): inside the page width, centred, 3 per view (1 on phones), ‹ › only when there are more
CSS += """
html body .f-brands .sl{container-type:inline-size;width:min(100% - 56px,var(--fwmax,1240px) - 56px);margin-inline:auto;overflow:hidden;padding:20px 0 70px;margin-top:-20px;margin-bottom:-70px}
html body .f-brands .sl-track{padding-inline:0!important;gap:24px!important}
html body .f-brands .sl-track>.bc4{flex:0 0 calc((100cqw - 48px) / 3)!important;border-radius:28px}
html body .f-brands[data-eko-more="0"] .sl-nav,html body .f-brands[data-eko-more="0"] .sl-prog{display:none!important}
html body .f-brands .sl-prog{width:min(100% - 56px,var(--fwmax,1240px) - 56px);margin-inline:auto}
html body .eko-vs-row{margin-right:0!important;padding-right:0!important;grid-auto-columns:calc((100% - 36px) / 3)!important;gap:18px!important}
html body .eko-vs[data-eko-more="0"] .eko-vs-nav{display:none!important}
@media (max-width:760px){
 html body .f-brands .sl{width:calc(100% - 40px)}
 html body .f-brands .sl-track>.bc4{flex-basis:100cqw!important}
 html body .eko-vs-row{grid-auto-columns:100%!important}
 html body .eko-vs[data-eko-more="1"] .eko-vs-nav{display:flex!important}
}
"""
JS += [
    # Journey of Happiness: scrollIntoView / focus inside the frame must not scroll the About page
    ("journey: keep the frame's scrolling inside the frame", "48-v94.js",
     "LIT:['pointerdown', 'keydown', 'touchstart'].forEach((t) => w.addEventListener(t, jyMark, true));",
     "['pointerdown', 'keydown', 'touchstart'].forEach((t) => w.addEventListener(t, jyMark, true)); "
     "try { const EP = w.Element.prototype, HP = w.HTMLElement.prototype, of = HP.focus; "
     "EP.scrollIntoView = function (o) { try { const r = this.getBoundingClientRect(), blk = (o && o.block) || 'start'; "
     "const top = w.scrollY + r.top - (blk === 'center' ? (w.innerHeight - r.height) / 2 : blk === 'end' ? w.innerHeight - r.height : 0); "
     "w.scrollTo({ top, behavior: (o && o.behavior) || 'auto' }); } catch (er) { /* ignore */ } }; "
     "HP.focus = function (o) { return of.call(this, Object.assign({}, o || {}, { preventScroll: true })); }; } catch (er) { /* ignore */ }", 1),
]

# Welcome form › Location: the office names exactly as in the HCCB Holiday list PDF (design/content/holidays-2026.json),
# so the location a person picks is the one their holidays come from.
_HOL_OFFICES = list(json.loads((HERE / "content" / "holidays-2026.json").read_text(encoding="utf-8"))["offices"].keys())
JS += [
    ("welcome form: locations from the holiday list", "25-app.js", r"const ONB_LOCS = \[[^\]]*\];",
     lambda m: "const ONB_LOCS = " + json.dumps(_HOL_OFFICES, ensure_ascii=False) + ";", 1),
    ("welcome form: no made-up default location", "25-app.js", "LIT:loc: S.onb.loc || 'Bengaluru head office' });",
     "loc: S.onb.loc || window.EKO_MY_OFFICE || '' });", 1),
    ("welcome form: placeholder when the office is not known", "25-app.js",
     "LIT:<select class=\"fld\" data-in-sel=\"loc\" aria-label=\"Location\">${ONB_LOCS.map(",
     "<select class=\"fld\" data-in-sel=\"loc\" aria-label=\"Location\">${o.loc ? '' : '<option value=\"\" selected disabled>Choose your location</option>'}${ONB_LOCS.map(", 1),
]
CSS += """
html body .eko-hol-chk{margin:6px 0 0;font:400 .92rem/1.5 var(--fb,inherit);color:#6E6862}
html body .eko-hol-chk b{color:#16120F;font-weight:600}
"""
CSS += """
html body .eko-gw-wm .eko-gw{background:linear-gradient(96.24deg,#F50002 1.06%,#FD6310 60%,#E5400B 100%)!important;-webkit-background-clip:text!important;background-clip:text!important}
"""


# Home carousel (data/banners.json › homeSlides): phone images up to 760px wide
_HS = _json.dumps([[x["image"], f"HCC banner {i + 1} of {len(HOME_SLIDES)}", x["position"], x.get("mobile"), x.get("mobilePosition")] for i, x in enumerate(HOME_SLIDES)])
JS += [
    ("home carousel: HCC banners", "27-app.js", r"const HS_SLIDES = \[1, 3, 4, 5\]\.map\([^\n]*\n",
     lambda m: "const HS_SLIDES = ((s) => matchMedia('(max-width: 760px)').matches ? s.map((x) => [x[3] || x[0], x[1], x[4] || x[2]]) : s)(" + _HS + ");\n", 1),
]

# Gradient end words: heavier, and stronger than headings that force their own text colour
CSS += """
html body #main h2 .eko-gw,html body main h2 .eko-gw{font-weight:800!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent!important}
html body #main h2 .eko-gw{background-image:linear-gradient(96.24deg,#F50002 1.06%,#FD6310 33.64%,#B49D73 55.91%,#6BCE7F 83.77%,#6AC6CD 99.99%)!important}
html body #main h2.eko-gw-lt .eko-gw{background-image:linear-gradient(96deg,#FFF0A3 0%,#FFD84D 45%,#FFB300 100%)!important}
html body #main h2.eko-gw-wm .eko-gw{background-image:linear-gradient(96deg,#D0001A 0%,#8E0B3C 55%,#3B0B3F 100%)!important}
/* colours chosen per section so the word stands out on that section's background */
html body #main .hl52 h2 .eko-gw{background-image:linear-gradient(96deg,#E8000F 0%,#D2420E 45%,#0D6A70 100%)!important}
html body #main .f-cal h2 .eko-gw{background-image:linear-gradient(96deg,#F50002 0%,#FD6310 45%,#1F8A5B 100%)!important}
html body #main .v85-erg h2 .eko-gw{background-image:linear-gradient(96deg,#7E0A10 0%,#3B0A0C 100%)!important}
html body #main .f-conv h2 .eko-gw{background-image:linear-gradient(96deg,#D0001A 0%,#8E0B3C 55%,#3B0B3F 100%)!important}
html body #main .f-games h2 .eko-gw,html body #main .f-brands h2 .eko-gw{background-image:linear-gradient(96deg,#FFF0A3 0%,#FFD84D 45%,#FFB300 100%)!important}
"""

# Home › Employee Tool Kit: the left side is the CEO's welcome card (data/welcome-card.json)
import html as _html
_WC = data("welcome-card")
_wc_msg = _html.escape(_WC["message"]).replace(_html.escape(_WC["highlight"]), f'<b class="eko-wc-hl">{_html.escape(_WC["highlight"])}</b>')
WELCOME_CARD = (f'<div class="nhk7-pl eko-wc-wrap"><article class="eko-wc"><figure class="eko-wc-im"><img src="{_WC["image"]}" alt="{_html.escape(_WC["imageAlt"])}" style="object-position:{_WC["imagePosition"]}" loading="lazy"></figure>'
    f'<div class="eko-wc-b"><span class="eko-wc-k">{_html.escape(_WC["label"])}</span><h3>{_html.escape(_WC["title"])}</h3><p>{_wc_msg}</p>'
    f'<footer>— <b>{_html.escape(_WC["name"])}</b>, {_html.escape(_WC["role"])}</footer></div></article></div>').replace("`", "\\`").replace("${", "\\${")
JS += [
    ("tool kit: welcome card on the left", "27-app.js", r'<div class="nhk7-pl">\n.*?\n        </div>\n(        <div class="nhk7-sh">)',
     lambda m: WELCOME_CARD + "\n" + m.group(1), 1),
    ("tool kit: no video-progress ring", "27-app.js", "LIT:${head('Employee Tool Kit', 'Everything from your induction', `<div class=\"nhk7-prog\">${ring}<span><b>Your induction</b>${K7.seen.length} of ${n} videos watched</span></div>`)}",
     "${head('', 'Employee Tool Kit', '', 'Everything you will need')}", 1),
]
CSS += """
html body .nhk7 .eko-wc-wrap{display:block}
html body .eko-wc{display:grid;grid-template-columns:minmax(0,35%) 1fr;background:#fff;border-radius:28px;overflow:hidden;box-shadow:0 24px 60px -28px rgba(60,20,10,.28),0 2px 8px rgba(0,0,0,.04);height:100%;min-height:100%}
html body .eko-wc-im{margin:0;background:#E9E8E6;position:relative;min-height:320px}
html body .eko-wc-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
html body .eko-wc-b{padding:clamp(26px,3vw,46px) clamp(24px,3vw,48px);display:flex;flex-direction:column;justify-content:center}
html body .eko-wc-k{align-self:flex-start;background:#F50002;color:#fff;border-radius:999px;padding:7px 16px;font:700 12px/1 var(--fh,inherit);letter-spacing:.18em;text-transform:uppercase}
html body .eko-wc-b h3{margin:18px 0 12px;font:700 clamp(1.3rem,1.7vw,1.75rem)/1.2 var(--fh,inherit);color:#16120F;letter-spacing:-.01em}
html body .eko-wc-b p{margin:0;font:500 clamp(.98rem,1.08vw,1.08rem)/1.75 var(--fh,inherit);color:#3A3330}
html body .eko-wc-hl{color:#F50002;font-weight:800;letter-spacing:.03em}
html body .eko-wc-b footer{margin-top:22px;padding-top:18px;border-top:1px solid #ECE6E1;font:500 1rem/1.4 var(--fh,inherit);color:#6E6862}
html body .eko-wc-b footer b{color:#3A3330;font-weight:700}
@media (max-width:760px){
 html body .eko-wc{grid-template-columns:1fr}
 html body .eko-wc-im{min-height:0;aspect-ratio:4/3.4}
}
"""

# Journey of Happiness: the play button drives the journey faster (was max(220px, 36% of the screen) a second)
import base64 as _b64
def _jy_fast(m):
    t = _b64.b64decode(m.group(1)).decode("utf-8")
    old = "acc+=Math.max(220, innerHeight*0.36)*(innerWidth<=760?2.6:1)*dt;"
    assert old in t, "journey autoplay pace not found"
    t = t.replace(old, "acc+=Math.max(500, innerHeight*0.8)*(innerWidth<=760?2.6:1)*dt;")
    t = t.replace("<b>25+ years in India</b>", "<b>29+ years in India</b>")
    # 14 Dec: boards without a product show only the text (no colour band); the state monuments are
    # softer; the Today board's text is sized to the board, so it never runs off on short screens
    css = (".hd.np .poster{grid-template-columns:1fr !important}.hd.np .slot{display:none !important}"
           ".panels .pn img{opacity:.2}"
           ".city.far>g,.city.mid>g,.city.farlit>*,.city.midlit>*{opacity:.2}"
           ".route{display:none !important}"
           ".main .bb .poster{container-type:size}"
           ".pa .msg small{font-size:clamp(.5rem,min(1.15cqw,3.6cqh),1rem) !important}"
           ".pa .msg b{font-size:clamp(1.1rem,min(4.8cqw,20cqh),4.2rem) !important}"
           ".pa .msg span{font-size:clamp(.5rem,min(1.45cqw,5cqh),1.15rem) !important;max-width:34ch}")
    i = t.rindex("</style>")
    t = t[:i] + "\n/* eKO 14 Dec */\n" + css + "\n" + t[i:]
    return 'jy:"' + _b64.b64encode(t.encode("utf-8")).decode("ascii") + '"'
JS += [("journey: faster play", "47-v94-assets.js", r'jy:"([A-Za-z0-9+/=]{5000,})"', _jy_fast, 1)]

JS += [("menu: Toolkit is Employee Toolkit", "25-app.js", "LIT:NAVX.push({ id: 'kit', t: 'Toolkit',", "NAVX.push({ id: 'kit', t: 'Employee Toolkit',", 1)]

# Heading end words: colours and weight as HCC set them in the browser
CSS += """
html body #main h2 .eko-gw{font-weight:700!important}
html body #main .hl52 h2 .eko-gw{background-image:linear-gradient(96deg,#E8000F 0%,#D2420E 45%)!important}
html body #main .v85-erg h2 .eko-gw{background-image:linear-gradient(96deg,#FFFFFF 0%,#FFFFFF 100%)!important}
html body #main .f-conv h2 .eko-gw,html body #main h2.eko-gw-wm .eko-gw{background-image:linear-gradient(274deg,#FD6310 0%,#F50002 100%)!important}
html body #main .f-games h2 .eko-gw,html body #main .f-brands h2 .eko-gw,html body #main h2.eko-gw-lt .eko-gw{background-image:linear-gradient(270deg,#6BCE7F 0%,#6AC6CD 99.99%)!important}
"""

# Headlines: Unity Headline Medium. Spans inside a heading were stuck on Unity Text.
CSS += """
html body :is(#main,.nhmix) :is(h1,h2):not(.v79-tw),
html body :is(#main,.nhmix) :is(h1,h2):not(.v79-tw) :is(span,b,strong,em,i){font-family:'TCCC Unity Headline','TCCC Headline',"Noto Sans Devanagari","Noto Sans Kannada","Noto Sans Tamil","Noto Sans Telugu","Noto Sans Malayalam","Noto Sans Gujarati","Nirmala UI",system-ui,sans-serif!important}
html body :is(#main,.nhmix) :is(h1,h2):not(.v79-tw){font-weight:500!important}
html body .nhmix .hs47 h1.hs47-t{font-size:60px!important;font-weight:500!important;line-height:1.28!important}
html body .hs47 .hs47-t .hs70-w{font-weight:500!important}
html body .hs47 .hs47-t .v79-g{display:block;font-size:40px!important;font-weight:500!important;line-height:1.35!important;margin-top:10px}
@media (min-width:701px){
 html body .hs47 .hs47-in{bottom:calc(24px + clamp(28px,5vh,64px))!important}
}
@media (max-width:700px){
 html body .nhmix .hs47 h1.hs47-t{font-size:32px!important;line-height:1.12!important}
 html body .hs47 .hs47-t .v79-g{font-size:22px!important}
}
@media (max-width:420px){
 html body .nhmix .hs47 h1.hs47-t{font-size:min(2.6rem,10.7vw)!important}
 html body .hs47 .hs47-t .v79-g{font-size:1em!important}
}
"""

# Greetings in title case (HCC edited these straight into the generated scripts; kept here so an import keeps them)
JS += [
    ("greeting: title case (header)", "25-app.js", r"'Good (morning|afternoon|evening)'", lambda m: "'Good " + m.group(1).capitalize() + "'", 6),
    ("greeting: title case (hero)", "32-v79.js", r"'good (morning|afternoon|evening)'", lambda m: "'Good " + m.group(1).capitalize() + "'", 3),
]

# Announcement bar (data/announcements.json)
_ANN = [[x["label"], x["text"]] for x in data("announcements")]
JS += [("announcements from data", "25-app.js", r"const ANN = \[\n.*?\n\];", lambda m: "const ANN = " + json.dumps(_ANN, ensure_ascii=False) + ";", 1)]

# Home: no "Explore Life at HCC" link (Looking for someone? / Find your people) and no "Open feed" (On the Conveyor)
JS += [
    ("life: no Explore Life at HCC (nh)", "27-app.js", "LIT:lnk('#/life', 'Explore Life at HCC')", "''", 1),
    ("life: no Explore Life at HCC (v4)", "25-app.js", "LIT:right: `<a class=\"lnk\" href=\"#/life\">Explore Life at HCC ${ic('arrow', 16)}</a>`", "right: ''", 1),
    ("conveyor: no Open feed (v4)", "25-app.js", "LIT:right: `<a class=\"lnk l\" href=\"#/community\">Open feed ${ic('arrow', 16)}</a>`", "right: ''", 1),
    ("conveyor: no Open feed (secH)", "25-app.js", "LIT:, more: ['Open feed', '/community']", "", 1),
]

# Home › New joiners (data/new-joiners.json): real people, no month, no numbers, no "Become a buddy"
_NJ = data("new-joiners")
_NJ_JS = "const JOINERS = " + json.dumps([{"n": x["name"], "r": x["role"], "l": "", "d": "", "c": x["colour"], "q": x["text"], "p": x["photo"]} for x in _NJ], ensure_ascii=False) + ";"
_NJ_STRIP = "const names = " + json.dumps([x["strip"] for x in _NJ], ensure_ascii=False) + ";"
JS += [
    ("joiners: data", "27-app.js", r"const JOINERS = \[\n.*?\n  \];", lambda m: _NJ_JS, 1),
    ("joiners: strip names", "27-app.js", r"const names = \['Ananya, Commercial[^\n]*\];", lambda m: _NJ_STRIP, 2),
    ("joiners: strip has its own wording", "27-app.js", "LIT:'aria-hidden=\"true\"' : ''}>Welcome, ${x}</span>`).join('<i aria-hidden=\"true\">✦</i>');", "'aria-hidden=\"true\"' : ''}>${x}</span>`).join('<i aria-hidden=\"true\">✦</i>');", 2),
    ("joiners: no month", "27-app.js", "LIT:New joiners · October", "New joiners", 2),
    ("joiners: no numbers", "27-app.js", r'\s*<div class="nhj-st"[^>]*>(?:<div><b>\d+</b><span>[^<]*</span></div>){3}</div>', "", 2),
    ("joiners: no Become a buddy", "27-app.js", "LIT:<button class=\"nh-btn gh\" data-act=\"toast\" data-m=\"Thanks. HR will pair you with a new joiner\">Become a buddy</button>", "", 2),
    ("joiners: sub without the buddy offer", "27-app.js", "LIT:Send a welcome, offer to be a buddy, or ask them about their first week.", "Send a welcome, or ask them about their first week.", 2),
    ("joiners: no sample note", "27-app.js", r'\s*<p class="nhj-note">Sample profiles\. Real stories come from the monthly joiner survey\.</p>', "", 2),
    ("joiners6: people as they are", "27-app.js", r"const J6 = JOINERS\.map\([^\n]*\n", "const J6 = JOINERS;\n", 1),
    ("joiners6: their photo", "27-app.js", "LIT:<img src=\"${IM(JP[i])}\" alt=\"\">", "<img src=\"${j.p}\" alt=\"\">", 1),
    ("joiners6: announcement, not a quote", "27-app.js", "LIT:<blockquote>&ldquo;${esc(j.q)}&rdquo;</blockquote><figcaption><b>${esc(j.n)}</b>${esc(j.r)}<small>${esc(j.l)} · Joined ${j.d}</small></figcaption>",
     "<blockquote class=\"eko-nj-t\">${esc(j.q)}</blockquote><figcaption><b>${esc(j.n)}</b>${esc(j.r)}</figcaption>", 1),
]
CSS += """
html body .nhj6 .eko-nj-t{font-style:normal}
html body .nhj6 .nhj6-ph img{object-fit:cover;object-position:center 20%}
"""

# On the Shelves & Screens: bigger thumbnails (wider row, still 3 per view on desktop, 1 on phones)
CSS += """
html body .f-brands .sl{width:min(100% - 56px,1560px)!important}
html body .f-brands .sl-prog{width:min(100% - 56px,1560px)!important}
html body .f-brands a.bc4{display:block;color:inherit;text-decoration:none}
@media (min-width:761px){html body .f-brands .fw{max-width:min(100% - 0px,1616px)!important}}
@media (max-width:760px){html body .f-brands .sl{width:calc(100% - 32px)!important}}
"""

# Presence in India map: zonal offices (data/zonal-offices.json) as their own type, filters Plants / Offices / Zonal offices (no "All")
_ZO = data("zonal-offices")
_ZO_JS = ("\n" + "".join(f"HCCB_LOCS.push({json.dumps([z['name'], z['place'], z['x'], z['y'], 'z'], ensure_ascii=False)}); " for z in _ZO)
          + "".join(f"SITE_ADDR[{json.dumps(z['name'])}] = {json.dumps(z['address'], ensure_ascii=False)}; " for z in _ZO)
          + "try { " + "".join(f"if (window.PLANT_IMG && PLANT_IMG[{json.dumps(z['photoFrom'])}]) PLANT_IMG[{json.dumps(z['name'])}] = PLANT_IMG[{json.dumps(z['photoFrom'])}]; " for z in _ZO) + "} catch (e) { /* ignore */ }\n")
JS += [
    ("map: zonal offices", "25-app.js", "LIT:const SITE_ADDR = { 'Head office': 'Brigade Magnum, B-Wing, 7th–9th Floor, Bellary Road, Kodigehalli Gate, Bengaluru, Karnataka 560092' };",
     "const SITE_ADDR = { 'Head office': 'Brigade Magnum, B-Wing, 7th–9th Floor, Bellary Road, Kodigehalli Gate, Bengaluru, Karnataka 560092' };" + _ZO_JS, 1),
    ("map: starts on Plants", "25-app.js", "LIT:S.im = { sel: -1, type: 'all',", "S.im = { sel: -1, type: 'p',", 1),
    ("map: filters without All", "25-app.js", "LIT:  const L = HCCB_LOCS, s = S.im; const nP = L.filter((l) => l[4] === 'p').length, nO = L.length - nP;\n  const seg = [['all', 'All', L.length], ['p', 'Plants', nP], ['o', 'Offices', nO]];",
     "  const L = HCCB_LOCS, s = S.im; const nP = L.filter((l) => l[4] === 'p').length, nO = L.filter((l) => l[4] === 'o').length, nZ = L.filter((l) => l[4] === 'z').length;\n  const seg = [['p', 'Plants', nP], ['o', 'Offices', nO], ['z', 'Zonal offices', nZ]];", 1),
    ("map: zonal pins look like offices", "25-app.js", "LIT:<button class=\"impin ${l[4]} ${imVis(i)", "<button class=\"impin ${l[4] === 'z' ? 'o z' : l[4]} ${imVis(i)", 1),
    ("map: zonal office label on the card", "25-app.js", "LIT:<span class=\"chip ${l[4] === 'p' ? 't-yellow' : 't-red'}\">${l[4] === 'p' ? 'Plant' : 'Office'}</span>",
     "<span class=\"chip ${l[4] === 'p' ? 't-yellow' : 't-red'}\">${l[4] === 'p' ? 'Plant' : l[4] === 'z' ? 'Zonal office' : 'Office'}</span>", 1),
    ("map: zonal office in the legend", "25-app.js", "LIT:<span><i class=\"o\"></i>Office</span>", "<span><i class=\"o\"></i>Office</span><span><i class=\"z\"></i>Zonal office</span>", 1),
    ("map: office count without zonal", "25-app.js", "LIT:const L = HCCB_LOCS; const nP = L.filter((l) => l[4] === 'p').length, nO = L.length - nP; const nS",
     "const L = HCCB_LOCS; const nP = L.filter((l) => l[4] === 'p').length, nO = L.filter((l) => l[4] !== 'p').length; const nS", 1),
]
CSS += """
html body .impin.z i{background:#00A19A!important}
html body .impin.z u{border-color:#00A19A!important}
html body .imw-leg i.z,html body .imw-seg i.z,html body .imli i.z{background:#00A19A!important}
"""

# Who we are: no CEO quote under the vision, no "Video bytes" (Hear it from our people) section
JS += [("who: no vision quote", "51-v102.js",
        "LIT:if (vg && !Q('.v102-q', vg)) vg.insertAdjacentHTML('beforeend', `<p class=\"v102-q\">“${VIS_Q}”</p><span class=\"v102-by\">Hemant Rupani, Chief Executive Officer</span>`);",
        "/* vision quote removed */", 1),
       ("who: no Video bytes section", "31-v78.js", r'\n    <section class="wh76-vb">.*?</section>', "", 1)]
CSS += """
html body .nhj6 .nhj6-c blockquote.eko-nj-t{font-size:clamp(1rem,1.2vw,1.2rem)!important;line-height:1.5!important;letter-spacing:0!important}
html body .nhj6 .nhj6-c figcaption{line-height:1.35}
"""
CSS += """
html body .nhj6 .nhj6-c .nhj6-ini{display:none!important}
"""
CSS += """
@media (min-width:761px){html body section.nh-join .nhj6-st{padding-top:calc(var(--hdr-h,82px) + 20px)!important}}
"""

# Leadership team: Bratin Roy in place of Himanshu Priyadarshi (photo: the New joiners one)
_BR = {"n": "Bratin Roy", "dept": "Public Affairs, Communications and Sustainability", "desig": "Chief Public Affairs, Communications & Sustainability Officer",
       "f": "enabling", "ini": "BR", "src": "/eko/content/joiners/bratin-roy.webp", "li": "",
       "d": "Joins HCC to lead the PACS function, focusing on strengthening corporate reputation, shaping the public policy agenda and advancing sustainability priorities."}
JS += [
    ("leaders: Bratin Roy leads PACS", "25-app.js", r"  \{ id: 'pac', n: 'Himanshu Priyadarshi'[^\n]*\},\n",
     lambda m: "  " + json.dumps(dict({"id": "pac"}, **_BR), ensure_ascii=False) + ",\n", 1),
    ("leaders: Bratin Roy's photo stays", "46-v93.js", "LIT:try { LEAD.forEach((l) => { if (LP[l.id]) l.src = LP[l.id]; }); } catch (e) { /* ignore */ }",
     "try { LEAD.forEach((l) => { if (LP[l.id]) l.src = LP[l.id]; }); } catch (e) { /* ignore */ }\n  try { const pac = LEAD.find((l) => l.id === 'pac'); if (pac) { pac.src = " + json.dumps(_BR["src"]) + "; pac.img = ''; } } catch (e) { /* ignore */ }", 1),
]

# 29+ years in India (was 25+), everywhere it is shown
JS += [
    ("29+ years in India", "*", r"'25\+', '(Years in India)'(, 25)?", lambda m: "'29+', '" + m.group(1) + "'" + (", 29" if m.group(2) else ""), 6),
    ("29+ years in India (about film)", "36-v81.js", "LIT:{ value: '25+', label: 'Years in India' }", "{ value: '29+', label: 'Years in India' }", 1),
]

# What we do: banner without the paragraph under "Serving consumers across India"
JS += [("what we do: banner without the paragraph", "*", r"'We are one of India’s leading non-alcoholic[^']*'", "''", 5)]
CSS += """
html body .bn p:empty,html body .bn .bn-s:empty{display:none!important}
"""

# On the Shelves & Screens: arrows only (no drag, no "Drag" cursor, no progress line)
JS += [
    ("films: no drag", "25-app.js", "LIT:sl.addEventListener('pointerdown', (e) => { if (e.button !== 0) return;", "sl.addEventListener('pointerdown', (e) => { if (e.button !== 0 || sl.id === 'bs') return;", 1),
    ("films: no Drag cursor", "25-app.js", "LIT:  if (dc) {\n    sl.addEventListener('pointerenter'", "  if (dc && sl.id !== 'bs') {\n    sl.addEventListener('pointerenter'", 1),
]
CSS += """
html body .f-brands .sl-prog{display:none!important}
html body .f-brands .sl{cursor:default!important}
"""

# Own / Grow / Win: the slide layout from the values deck (photo with the value's tint, word and tagline; numbered behaviours), no smile
CSS += """
html body .eko-vstage.eko-vslide{display:grid!important;grid-template-columns:minmax(0,42%) minmax(0,1fr)!important;gap:0!important;padding:0!important;background:#fff!important;box-shadow:0 30px 70px -36px rgba(40,20,10,.35)!important;align-items:stretch!important}
html body .eko-vslide .eko-vnum,html body .eko-vslide .eko-smile{display:none!important}
html body .eko-vph{position:relative;margin:0;overflow:hidden;min-height:clamp(360px,38vw,560px)}
html body .eko-vph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 25%}
html body .eko-vtint{position:absolute;inset:0;background:var(--t,transparent)}
html body .eko-vslide .eko-vhead{position:absolute!important;left:clamp(20px,3vw,44px);right:16px;bottom:clamp(28px,5vw,72px);text-align:left!important;justify-self:auto!important;translate:none!important}
html body .eko-vslide .eko-vword{color:#fff!important;font-size:clamp(64px,8.5vw,140px)!important;font-weight:800!important;line-height:.86!important;letter-spacing:-.01em!important;text-shadow:0 4px 30px rgba(0,0,0,.15)}
html body .eko-vslide .eko-vtag{color:#fff!important;margin:10px 0 0!important;font-size:clamp(20px,2.2vw,34px)!important;font-weight:600!important;letter-spacing:0!important;text-transform:none!important}
html body .eko-vslide .eko-vbh{align-self:center;padding:clamp(28px,4.5vw,72px)}
html body .eko-vslide .eko-vbh-k{display:none}
html body .eko-vslide .eko-vbh li{grid-template-columns:clamp(40px,4vw,64px) 1fr!important;align-items:center!important;padding:clamp(22px,3vw,40px) 0!important;border-top:0!important;border-bottom:1px solid #E6E3E0}
html body .eko-vslide .eko-vbh li:last-child{border-bottom:0}
html body .eko-vslide .eko-vbh li b{font-size:clamp(24px,2.4vw,36px)!important;font-weight:700!important;color:var(--n)!important}
html body .eko-vslide .eko-vbh li span{font-size:clamp(20px,2.1vw,32px)!important;font-weight:500!important;text-transform:none!important;letter-spacing:0!important;color:#16120F!important;line-height:1.25}
@media (max-width:900px){
 html body .eko-vstage.eko-vslide{grid-template-columns:1fr!important}
 html body .eko-vph{min-height:0;aspect-ratio:4/3.4}
}
"""

# Leadership team: the red CEO feature looks the same on the very first paint (it no longer waits for the
# script that marks it "own colour", which on a slow first load left it as a cream panel until a refresh)
CSS += """
html body main.pg4>section.lf48{position:relative;z-index:1;margin:calc(-1 * var(--hdr-h,82px)) calc(50% - 50vw) 0!important;width:auto!important;max-width:none!important;border-radius:0!important;padding-top:0!important;padding-left:max(var(--gut,24px),calc(50vw - 592px))!important;padding-right:max(var(--gut,24px),calc(50vw - 592px))!important;box-shadow:none!important;background-color:#F50002!important;opacity:1!important;transform:none!important;isolation:isolate}
html body main.pg4>section.lf48::before{content:none!important;display:none!important}
"""

CSS += """
html body a[href=""][target="_blank"]{display:none!important}
html body .eko-vslide .eko-vword{font-size:clamp(52px,6.4vw,112px)!important}
"""

# Home › Employee Tool Kit: the welcome message, in the "Message from the leaders" layout, brand colours only
# (Teal #6AC6CD to Green #6BCE7F with black text, Gold disc, Red accents) - data/welcome-message.json
_WM = data("welcome-message")
_e = lambda t: _html.escape(t, quote=True)
_WM_HTML = (f'<section class="nh-sec eko-wl" id="nh-kit" aria-label="{_e(_WM["kicker"])}: {_e(_WM["label"])}"><div class="eko-wl-in">'
    f'<div class="eko-wl-tx"><span class="eko-wl-k">{_e(_WM["kicker"])}</span><h2 class="eko-wl-h">{_e(_WM["title"])}<b aria-hidden="true">.</b></h2>'
    f'<span class="eko-wl-m">{_e(_WM["label"])}</span>'
    f'<blockquote class="eko-wl-bq"><span class="eko-wl-q" aria-hidden="true">“</span>'
    + "".join(f'<p{" class=\"eko-wl-p1\"" if i == 0 else ""}>{_e(p)}</p>' for i, p in enumerate(_WM["paragraphs"]))
    + f'</blockquote><div class="eko-wl-by"><b>{_e(_WM["name"])}</b><span>{_e(_WM["role"])}</span></div>'
    f'<div class="eko-wl-ctas"><a class="eko-wl-b" href="{_e(_WM["link"])}">{_e(_WM["button"])} <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></div>'
    f'<figure class="eko-wl-ph"><span class="eko-wl-disc" aria-hidden="true"></span><img src="{_e(_WM["photo"])}" alt="{_e(_WM["photoAlt"])}" loading="lazy"></figure>'
    '</div></section>')
JS += [("tool kit: welcome message section", "27-app.js", "LIT:  function kit7() {", lambda m: "  function kit7() { return " + json.dumps(_WM_HTML, ensure_ascii=False) + "; }\n  function kit7Before() {", 1)]
CSS += """
html body .nh-sec.eko-wl{position:relative;overflow:hidden;background:linear-gradient(135deg,#6AC6CD 0%,#6BCE7F 100%)!important;color:#000;padding:0!important}
html body .eko-wl-in{max-width:1240px;margin:0 auto;padding:clamp(64px,7vw,110px) 28px 0;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);gap:clamp(24px,4vw,64px);align-items:end}
html body .eko-wl-tx{padding-bottom:clamp(56px,6vw,96px)}
html body .eko-wl-k,html body .eko-wl-m{display:block;font:700 13px/1.2 var(--fh,inherit);letter-spacing:.22em;text-transform:uppercase;color:#000}
html body .eko-wl-h{margin:clamp(18px,2vw,28px) 0 clamp(28px,3vw,44px)!important;font-size:clamp(44px,6vw,96px)!important;line-height:.98!important;font-weight:700!important;color:#000!important;letter-spacing:-.02em}
html body .eko-wl-h b{color:#F50002}
html body .eko-wl-bq{position:relative;margin:14px 0 0;padding:0}
html body .eko-wl-q{position:absolute;left:clamp(-44px,-3vw,-30px);top:-.18em;font:700 clamp(56px,5vw,84px)/1 Georgia,serif;color:#F50002}
html body .eko-wl-bq p{margin:0 0 14px!important;font-size:clamp(16px,1.25vw,19px)!important;line-height:1.65!important;font-weight:500!important;color:#000!important;max-width:60ch}
html body .eko-wl-bq p.eko-wl-p1{font-size:clamp(24px,2.3vw,36px)!important;line-height:1.25!important;font-weight:700!important;margin-bottom:18px!important}
html body .eko-wl-by{margin-top:22px;display:flex;flex-direction:column;gap:2px}
html body .eko-wl-by b{font-size:clamp(18px,1.6vw,24px);font-weight:700}
html body .eko-wl-by span{font-size:clamp(15px,1.2vw,18px);color:#343434}
html body .eko-wl-ctas{margin-top:clamp(22px,2.4vw,34px)}
html body .eko-wl-b{display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 30px;border-radius:999px;background:#000;color:#fff!important;font:700 16px/1 var(--fh,inherit);text-decoration:none;transition:transform .2s,background .2s}
html body .eko-wl-b:hover{background:#343434;transform:translateY(-2px)}
html body .eko-wl-ph{position:relative;margin:0;align-self:end;display:flex;justify-content:center;min-height:clamp(420px,44vw,640px)}
html body .eko-wl-disc{position:absolute;left:50%;bottom:-8%;width:min(100%,560px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:#D7B959}
html body .eko-wl-ph img{position:relative;display:block;width:min(92%,470px);height:auto;align-self:end}
@media (max-width:860px){
 html body .eko-wl-in{grid-template-columns:1fr;padding-top:56px}
 html body .eko-wl-tx{padding-bottom:12px}
 html body .eko-wl-q{position:static;display:block;height:.5em}
 html body .eko-wl-ph{min-height:0;padding-top:24px}
 html body .eko-wl-ph img{width:min(78%,360px)}
 html body .eko-wl-disc{width:min(92%,420px)}
}
"""

# Menu: no "Message from the leaders" under Our Leadership
JS += [("menu: no Message from the leaders", "25-app.js",
        "LIT:    { t: 'Leadership team', go: '/leadTeam', icon: 'users', d: 'Photo, name and designation' },\n    { t: 'Message from the leaders', go: '/leadMsg', icon: 'mega', d: 'The monthly message' }] },",
        "    { t: 'Leadership team', go: '/leadTeam', icon: 'users', d: 'Photo, name and designation' }] },", 1)]


# =====================================================================================================
# Design v146 (14 Dec). v146 already carries many of the changes above (Top Five stories, new joiners,
# zonal offices, film row, conveyor awards, ERG cards, weekly quiz, Employee Tool Kit welcome message),
# so those overrides are not applied any more. Its own designs win for: preloader, Top Five, At a glimpse,
# dates, Employee Tool Kit, communities, conveyor, Brand Assets and Toolkit pages.
# =====================================================================================================
_V146_HAS = {
    "top five: hold the last story", "top five: hold time in the timeline", "top five: tabs jump to the right story",
    "top-five stories", "top-five card opens the story", "top-five read more",
    "top-five desktop deck (cards)", "top-five desktop deck (height)",
    "home dates: holiday list link", "home calendar: holiday list link",
    "weekly brand quiz", "weekly quiz label", "erg groups", "erg card image", "erg card text",
    "banner video counter", "banner video dots", "conveyor awards (row 1)", "conveyor awards (row 2)", "conveyor subtitle",
    "menu links keep href", "menu coming soon tag", "shortcut labels", "brand films: only the three HCC films",
    "toolkit file icons (home)", "memory game: repaint only the cards", "memory game: flip uses the repaint", "memory game: last repaint",
    "home carousel: HCC banners", "tool kit: welcome card on the left", "tool kit: no video-progress ring",
    "tool kit: welcome message section", "greeting: title case (hero)", "conveyor: no Open feed (v4)",
    "joiners: data", "joiners: strip names", "joiners: strip has its own wording", "joiners: no month", "joiners: no numbers",
    "joiners: no Become a buddy", "joiners: sub without the buddy offer", "joiners: no sample note",
    "joiners6: people as they are", "joiners6: their photo", "joiners6: announcement, not a quote",
    "map: zonal offices", "map: filters without All", "map: zonal pins look like offices",
    "map: zonal office label on the card", "map: office count without zonal",
}
JS = [o for o in JS if o[0] not in _V146_HAS]
JS = [(n, f, p, r, 1) if n == "old banner film" else (n, f, p, r, e) for (n, f, p, r, e) in JS]

# Side menu: no "Make eKO yours" card at the foot
JS += [("menu: no Make eKO yours card", "25-app.js",
        r'<div class="side-foot"><div class="fzcard"><strong>Make eKO yours</strong>.*?</button></div></div></div>', "", 1)]

# Employee resource groups: no "All groups" link
JS += [
    ("erg: no All groups (v85)", "40-v85.js", r"\n      <a class=\"v85-lnk\" href=\"#/community\">All groups \$\{ic\('arrow', 16\)\}</a>", "", 1),
    ("erg: no All groups (nh)", "27-app.js", "LIT:lnk('#/community', 'All groups')", "''", 1),
    ("erg: no All groups (fold)", "25-app.js", "LIT:right: slNav('es') + `<a class=\"lnk\" href=\"#/community\">All groups ${ic('arrow', 16)}</a>`", "right: slNav('es')", 1),
]

# The welcome animation's colours from the very first paint (EkoApp draws #eko-pre-boot after sign-in)
CSS += """
.eko-boot{position:fixed;inset:0;z-index:2147482999;background-color:#2A0806;background-image:linear-gradient(160deg,rgba(245,0,2,.62) 0%,rgba(253,99,16,.5) 36%,rgba(255,182,85,.38) 60%,rgba(107,206,127,.42) 84%,rgba(106,198,205,.5) 100%),linear-gradient(135deg,#F50002,#FD6310)}
"""

# At a glimpse: the brand magnet keeps its place and tilt on hover (it used to jump sideways)
CSS += """
html body .hl52 a.it:hover .pin74{transform:rotate(calc(var(--rt,0deg) * -1)) scale(1.08)!important}
html body .hl52 .pin74{transition:transform .25s cubic-bezier(.2,.8,.2,1)}
html body .hl52 .pin74 img{border-radius:50%;object-fit:cover!important}
"""

# At a glimpse: Maaza magnet in Maaza's mango colours (Tango #EB6424 to Pizazz #FA9500), not Coca-Cola red
JS += [("glimpse: Maaza magnet colour", "21-app.js", r'"maaza": "/eko/img/[0-9a-f]+\.webp"', '"maaza": "/eko/content/img/pin-maaza.webp"', 1)]

# Home section names, headings and subheadings (14 Dec list)
JS += [
    ("headings: Looking for someone?", "32-v79.js",
     "LIT:T(Q('.nh-eyb', life), 'Looking for someone?'); const lh = Q('h2.nh-h2', life); T(lh, 'Find your people');",
     "const ey = Q('.nh-eyb', life); if (ey) ey.classList.add('v79-hide'); const lh = Q('h2.nh-h2', life); T(lh, 'Looking for someone?');", 1),
    ("headings: On the Conveyor sub", "32-v79.js", "LIT:T(Q('.f-conv .fsub'), 'Awards and recognition from across HCC');",
     "T(Q('.f-conv .fsub'), 'Birthdays, work anniversaries, events and more');", 1),
    ("headings: The Leader's Lens", "27-app.js", 'LIT:<span class="eko-kw-k">Employee Tool Kit</span>', '<span class="eko-kw-k">The Leader’s Lens</span>', 1),
    ("headings: The Leader's Lens (label)", "27-app.js", 'LIT:aria-label="Employee Tool Kit: A message for new joiners"', 'aria-label="The Leader’s Lens: A message for new joiners"', 1),
    ("headings: Employee Resource Groups", "40-v85.js",
     'LIT:<span class="v85-eyb">Want to join a new community?</span><h2 id="v85-erg-h">Employee Resource Groups</h2>',
     '<h2 id="v85-erg-h">Find your people</h2>', 1),
]
CSS += """
html body .nh-life .nh-eyb.v79-hide{display:none!important}
"""

# Back-to-top bottle: mute button for its sound (bridge.js adds it)
CSS += """
html body .btlw .eko-mute{position:absolute;z-index:20;right:calc(100% + 6px);bottom:58%;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;padding:0;border:0;cursor:pointer;background:#FFFFFF;color:#343434;box-shadow:0 6px 16px -6px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.08);pointer-events:auto;transition:background .2s,color .2s}
html body .btlw .eko-mute svg{width:17px;height:17px}
html body .btlw .eko-mute[aria-pressed="true"]{background:#343434;color:#FFFFFF}
html body .btlw .eko-mute:hover{background:#F50002;color:#FFFFFF}
html body .btlw .eko-mute:focus-visible{outline:3px solid #F50002;outline-offset:2px}
"""

# At a glimpse (data/glimpse.json): the list is ready before Home first draws (v146 set it in a script
# that loads after Home, so the cards were missing until something redrew the page)
_GL5 = data("glimpse")
JS += [
    ("glimpse: data first", "02-v93-data.js", r"\A", lambda m: "window.EKO_GL5 = " + json.dumps(_GL5, ensure_ascii=False) + ";\n", 1),
    ("glimpse: no late copy", "59-eko-articles.js", r"window\.EKO_GL5=\[.*?\];", "", 1),
]

# Across the Map: no "A network built to reach far and wide" paragraph
CSS += """
html body .f-india .in94-net{display:none!important}
"""

# Menu icons (v146 eko-d-js) find their item by its link; the portal shows clean links (/about-us), so look up both
JS += [("menu icons: clean links", "63-eko-d-js.js", "LIT:var k=MH[a.getAttribute('href')];if(!k)continue;",
        "var hr=a.getAttribute('href')||'',sl=hr.replace(/^[#\\/]+/,'').split('?')[0];var k=MH[hr]||MH['#/'+((window.EKO_ROUTE&&EKO_ROUTE[sl])||sl)];if(!k)continue;", 1)]

# New joiners keeps its warm gold background (v146 turns pale sections white)
JS += [("joiners: keep warm gold", "63-eko-d-js.js", "LIT:if(e.dataset.lbg)continue;", "if(e.dataset.lbg||e.classList.contains('nhj6')||e.classList.contains('nhk7'))continue;", 1)]

# 14 Dec (2): New joiners tighter at top and bottom; On the Conveyor more room below
CSS += """
html body #nh-join.nhj6{padding-top:24px!important;padding-bottom:24px!important}
@media (min-width:901px){html body #nh-join .nhj6-st{padding-top:calc(var(--hdr-h,84px) + 4px)!important}}
html body .f-conv{padding-bottom:140px!important}
"""

# Who we are, Own / Grow / Win: a clear gap between the three words and the card
CSS += """
html body .eko-vpin>.v86-pick+*{margin-top:clamp(28px,3vw,44px)!important;translate:none!important}
html body .eko-vpin .eko-vstage{min-height:min(530px,calc(100vh - var(--hh,84px) - 230px))!important}
"""


# =====================================================================================================
# Brand Assets page from v147 (15 Dec). Every download is a real link to the brand pack in the ivista
# DigitalOcean Space (HCCB/brand/...), listed by item in data/brand-assets.json. Thumbnails are files in
# content/brand/th (not inline), and the font family zip is served by the portal.
# =====================================================================================================
_BA = {k: [{"label": f["label"], "url": f["url"]} for f in v] for k, v in data("brand-assets").items() if k != "base"} \
    if "items" not in data("brand-assets") else {k: [{"label": f["label"], "url": f["url"]} for f in v] for k, v in data("brand-assets")["items"].items()}


def _ba_data(m: "re.Match") -> str:
    d = json.loads(m.group(1))
    return "window.EKO_BA = " + json.dumps({"th": {k: 1 for k in d["th"]}, "dl": {}, "meta": d["meta"]}, ensure_ascii=False) + \
        ";\nwindow.EKO_BA_LINKS = " + json.dumps(_BA, ensure_ascii=False) + ";"


_BA_REAL = (
    "function real(key,label,cls){var f=(window.EKO_BA_LINKS||{})[key];if(!f||!f.length)return soon(label||key,label,cls);"
    "var A=function(x,t,c){return '<a class=\"b7-b '+(cls||'')+(c||'')+'\" href=\"'+x.url+'\" target=\"_blank\" rel=\"noopener\" download>'+ICO('download',c?14:16)+' '+t+'</a>'};"
    "if(f.length===1)return A(f[0],label||'Download');"
    "return '<span class=\"b7-bs\">'+f.map(function(x){return A(x,x.label,' b7-x')}).join('')+'</span>'}"
)

JS += [
    ("brand assets: data without embedded files", "62-eko-ba.js", r"window\.EKO_BA=(\{.*\});?\s*\Z", _ba_data, 1),
    ("brand assets: thumbnails are files", "63-eko-d-js.js", "LIT:var T=function(k){return D.th[k]?'data:image/webp;base64,'+D.th[k]:''};",
     "var T=function(k){return D.th[k]?'/eko/content/brand/th/'+k+'.webp':''};", 1),
    ("brand assets: buttons are links", "63-eko-d-js.js",
     r"function real\(key,label,cls\)\{return '<button class=\"b7-b '\+\(cls\|\|''\)\+'\" data-dl=\"'\+key\+'\">'\+ICO\('download',16\)\+' '\+\(label\|\|'Download'\)\+'</button>'\}",
     lambda m: _BA_REAL, 1),
    ("brand assets: every card has its file", "63-eko-d-js.js", "LIT:(o.dl?real(o.dl,'Download'):soon(o.t,'Download'))", "real(o.dl||o.k,'Download')", 1),
    ("brand assets: guidelines file", "63-eko-d-js.js", "LIT:soon('Brand guidelines',", "real('gd',", 1),
    ("brand assets: journey file", "63-eko-d-js.js", "LIT:soon('Employer Brand Transformation Journey',", "real('eb',", 1),
    ("brand assets: RISE video file", "63-eko-d-js.js", "LIT:soon('HCC x RISE logo unveil video','Download')", "real('rise_mp4','Download MP4')", 1),
    ("brand assets: wave AI file", "63-eko-d-js.js", "LIT:soon('Wave line design element',", "real('wv_ai',", 1),
    ("brand assets: mandala AI file", "63-eko-d-js.js", "LIT:soon('Mandala design element',", "real('md_ai',", 1),
    ("brand assets: one font file per weight", "63-eko-d-js.js", "LIT:<span>'+w[0]+'</span>Every colleague owns the brand</p>",
     "<span>'+w[0]+'</span>Every colleague owns the brand'+real('font_'+f[0]+'_'+w[0],'TTF',' mini fr-dl')+'</p>", 1),
]

CSS += """
html body .ba7 a.b7-b{text-decoration:none}
html body .ba7 .b7-bs{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}
html body .ba7 .b7-bs .b7-b.b7-x{height:34px;padding:0 12px;font-size:.8rem}
html body .ba7 .fl .fr p{position:relative;padding-right:76px!important}
html body .ba7 .fl .fr p .fr-dl{position:absolute;right:0;top:50%;transform:translateY(-50%);height:28px;padding:0 10px;font-size:.7rem;font-family:var(--fb)!important;font-weight:600!important;letter-spacing:0}
"""


# =====================================================================================================
# 15 Dec (2): Home and menu changes
# =====================================================================================================
# Announcement bar hidden (and not offered in Settings)
CSS += """
html body .ticker,html body #ticker{display:none!important}
"""
JS += [("settings: no announcement ticker toggle", "25-app.js", "LIT:['ticker', 'Announcement ticker'], ", "", 1)]

# Top Five: no tag on the card images
CSS += """
html body .nhn-card .nhn-tag{display:none!important}
"""

# Dates That Matter: no holiday-list button; the calendar steps from 3 months back to 12 months ahead
JS += [("calendar: month navigation", "25-app.js", r"function v4Cal\(\) \{.*?\n\}\n(?=function v4Comm)", lambda m: r'''function v4Cal() {
  const off = Math.max(-3, Math.min(12, S.calOff || 0));
  const cm = new Date(TODAY.getFullYear(), TODAY.getMonth() + off, 1), y = cm.getFullYear(), m = cm.getMonth();
  const mk = y + '-' + String(m + 1).padStart(2, '0');
  const evs = eventsOn(S.day);
  const up = off === 0 ? EVENTS.filter((e) => e.d >= iso(TODAY)).slice(0, 5) : EVENTS.filter((e) => e.d.slice(0, 7) === mk).slice(0, 8);
  const title = MON[m] + ' ' + y;
  const nav = `<button class="eko-calnav" data-act="calMo" data-v="-1" aria-label="Previous month"${off <= -3 ? ' disabled' : ''}>${ic('left', 18)}</button><button class="eko-calnav" data-act="calMo" data-v="1" aria-label="Next month"${off >= 12 ? ' disabled' : ''}>${ic('right', 18)}</button>`;
  return `<section class="fold f-cal rv" id="cal" aria-label="${t('cal')}"><div class="fw">
    ${fhead('', 'Upcoming holidays and events', { light: 1, sub: 'Dates That Matter', right: '' })}
    <div class="cal4">
      <div class="wk4 up"><div class="eko-calmo"><p class="mo" aria-live="polite">${title}</p>${nav}</div>
        <div class="mg4" role="group" aria-label="${title}, pick a day">${DOW.map((d) => `<span class="hd">${d}</span>`).join('')}${(() => { const lead = dowOf(new Date(y, m, 1)); const dim = new Date(y, m + 1, 0).getDate(); let h = ''; for (let i = 0; i < lead; i++) h += '<span></span>'; for (let d = 1; d <= dim; d++) { const dt = new Date(y, m, d); const s = iso(dt); const e = eventsOn(s); h += `<button class="dd ${s === iso(TODAY) ? 'today' : ''} ${dt < TODAY ? 'past' : ''} ${e.length ? 'has' : ''}" data-act="day" data-d="${s}" data-fk="day${s}" aria-pressed="${s === S.day}" aria-label="${d} ${MON[m]}${e.length ? ', ' + e.length + (e.length > 1 ? ' events' : ' event') : ''}"><b>${d}</b><span class="dts">${e.slice(0, 3).map((x) => `<i style="background:${EV_KIND[x.k][2]}"></i>`).join('')}</span></button>`; } return h; })()}</div>
        <div class="evd evd59" aria-live="polite">${evs.length ? evs.map((e) => `<p><span>On this day</span><b>${esc(e.t)}</b></p>`).join('') : (up[0] ? `<p><span>${off === 0 ? 'Coming up' : 'This month'}</span><b>${esc(up[0].t)}</b></p>` : '')}</div>
      </div>
      <ol class="up4">${up.length ? up.map((e, i) => { const d = parseISO(e.d); return `<li class="up" style="--d:${i}"><a href="#/calendar"><span class="ud"><b>${d.getDate()}</b><small>${MON[d.getMonth()].slice(0, 3)}</small></span><span class="ut"><strong>${esc(e.t)}</strong><small>${EV_KIND[e.k][0]} · ${e.time}${e.place ? ' · ' + esc(e.place) : ''}</small></span><span class="ua" aria-hidden="true">${ic('ext', 20)}</span></a></li>`; }).join('') : `<li class="up eko-cal0"><span class="ut"><strong>No holidays or events in ${MON[m]}</strong></span></li>`}</ol>
    </div>
  </div></section>`;
}
''', 1)]
CSS += """
html body .f-cal .eko-calmo{display:flex;align-items:center;gap:8px}
html body .f-cal .eko-calmo .mo{margin-right:auto!important}
html body .f-cal .eko-calnav{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:1.5px solid rgba(0,0,0,.6);background:transparent;color:#000;cursor:pointer;padding:0;transition:background .2s,color .2s}
html body .f-cal .eko-calnav:hover:not([disabled]),html body .f-cal .eko-calnav:focus-visible:not([disabled]){background:#000!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
html body .f-cal .eko-calnav:hover:not([disabled]) svg,html body .f-cal .eko-calnav:focus-visible:not([disabled]) svg,html body .f-cal .eko-calnav:hover:not([disabled]) svg *,html body .f-cal .eko-calnav:focus-visible:not([disabled]) svg *{stroke:#fff!important;color:#fff!important}
html body .f-cal .eko-calnav[disabled]{opacity:.3;cursor:default}
html body .f-cal .eko-calnav:focus-visible{outline:3px solid #F50002;outline-offset:2px}
html body .f-cal .eko-cal0{list-style:none;padding:22px 0;border-bottom:1px solid rgba(0,0,0,.14)}
html body .f-cal .eko-cal0 strong{font-weight:600}
"""

# Employee resource groups: no note under the subheading, no taglines on the cards
CSS += """
html body .v85-erg .v85-note,html body .v85-erg .v85-ec-tg{display:none!important}
"""

# New joiners: "Say Hii"
JS += [("joiners: Say Hii", "27-app.js", 'LIT:data-m="Your welcome note opens in Viva Engage">Send a welcome ${ARW}</button>',
        'data-m="Your welcome note opens in Viva Engage">Say Hii ${ARW}</button>', 2)]

# Menu: "Who we are" reads "Own Grow Win"; no descriptions and no "Explore …" links in the dropdowns
JS += [("menu: Own Grow Win", "25-app.js", "LIT:t: 'Who we are', go: '/who'", "t: 'Own Grow Win', go: '/who'", 2)]
CSS += """
html body .ddm .ddm-d,html body .ddm .ddm-i div>span,html body .ddm .ddm-all{display:none!important}
html body .ddm .ddm-i{align-items:center}
"""

# Home: Employee Tool Kit back in its earlier (v120) format, after Refresh corner; The Leader's Lens is its own
# section where the toolkit was, in the style of the Message from the leaders page
_LL = data("leaders-lens"); _CEO = data("leadership")["ceoMessage"]
def _ll_quote(t, hl):
    for h in hl:
        t = t.replace(h, '<em>' + h + '</em>', 1)
    return t
_LL_HTML = (
    '<section class="nh-sec eko-ll ll2" id="nh-lens" aria-labelledby="eko-ll-h"><div class="ll2-in">'
    '<figure class="ll2-ph"><span class="ll2-art"><i class="ll2-dot o" aria-hidden="true"></i><i class="ll2-dot k" aria-hidden="true"></i>'
    '<img src="' + _LL["photo"] + '" alt="' + _LL["photoAlt"] + '" loading="lazy"></span>'
    '<figcaption><b>' + _CEO["name"] + '</b><span>' + _CEO["role"] + '</span></figcaption></figure>'
    '<div class="ll2-tx"><h2 id="eko-ll-h">' + _LL["title"].replace("Lens", '<span class="eko-gw">Lens</span>') + '</h2>'
    '<p class="ll2-sub">' + _LL["label"] + '</p>'
    '<span class="ll2-q" aria-hidden="true">“</span>'
    '<blockquote>' + _ll_quote(_CEO["text"], _LL.get("highlights", [])) + '</blockquote>'
    '<a class="ll2-btn" href="' + _LL["link"] + '">Read More ${ic(\'arrow\', 18)}</a></div>'
    '</div></section>'
)
_KIT7_V120 = (Path(__file__).parent / "kit7_v120.js").read_text(encoding="utf-8")
JS += [
    ("tool kit: v120 format", "27-app.js", r"function kit7\(\) \{\n    return `<section class=\"nh-sec eko-kw\".*?\n  \}\n(?=  function kit7Files\(\))",
     lambda m: _KIT7_V120 + "\n  function leadersLens() {\n    return `" + _LL_HTML.replace("`", "\\`") + "`;\n  }\n", 1),
    ("home: Leader's Lens where the tool kit was", "27-app.js", "LIT:      kit: () => seg('kit', kit7()),",
     "      kit: () => seg('kit', leadersLens()),\n      tkit: () => seg('tkit', kit7()),", 1),
    ("home: tool kit after Refresh corner", "27-app.js", "LIT:const MIX_KEYS = ['news', 'lead', 'cal', 'high', 'kit', 'life', 'join', 'conv', 'say', 'brands', 'india'];",
     "const MIX_KEYS = ['news', 'lead', 'cal', 'high', 'kit', 'life', 'join', 'conv', 'say', 'tkit', 'brands', 'india'];", 1),
    ("home: section names", "27-app.js", "LIT:kit: 'Employee Tool Kit', lead:", "kit: 'The Leader’s Lens', tkit: 'Employee Tool Kit', lead:", 1),
]
CSS += """
html body #main section.eko-ll.ll2{position:relative;overflow:hidden;color:#16120F;background:#F0F0F0!important;padding:clamp(64px,7vw,110px) 0 clamp(56px,6vw,96px)!important}
html body .ll2-in{width:min(1240px,100% - 56px);margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5vw,88px);align-items:center}
html body .ll2-ph{margin:0;display:flex;flex-direction:column;align-items:center;text-align:center}
html body .ll2-art{position:relative;display:block;width:min(100%,520px)}
html body .ll2-art img{display:block;width:100%;height:auto;position:relative;z-index:1}
html body .ll2-dot{position:absolute;z-index:2;border-radius:50%;display:block}
html body .ll2-dot.o{width:clamp(36px,4.4vw,62px);aspect-ratio:1;background:#F49900;left:-1%;top:36%;animation:ll2f 6s ease-in-out infinite}
html body .ll2-dot.k{width:clamp(24px,2.8vw,40px);aspect-ratio:1;background:#000;right:9%;top:22%;animation:ll2f 7s ease-in-out -2s infinite}
@keyframes ll2f{50%{transform:translateY(-10px)}}
html body .ll2-ph figcaption{margin-top:clamp(16px,2vw,26px);display:flex;flex-direction:column;gap:6px}
html body .ll2-ph figcaption b{font:700 clamp(1.3rem,1.9vw,1.75rem)/1.2 var(--fd);color:#16120F}
html body .ll2-ph figcaption span{font:500 clamp(1rem,1.25vw,1.2rem)/1.3 var(--fb);color:#343434}
html body .ll2 h2{margin:0;font:700 clamp(2.6rem,5vw,4.6rem)/1.02 var(--fd)!important;letter-spacing:-.035em;color:#16120F!important}
html body .ll2 h2 b{color:#F50002}
html body .ll2-sub{margin:clamp(14px,1.6vw,22px) 0 0;font:400 clamp(1.1rem,1.5vw,1.45rem)/1.4 var(--fb);color:#343434}
html body .ll2-q{display:block;margin-top:clamp(28px,3.6vw,56px);font:700 clamp(6rem,10vw,9.5rem)/.62 var(--fd);color:#F50002;height:.62em;letter-spacing:-.06em}
html body .ll2 blockquote{margin:clamp(22px,2.8vw,40px) 0 0;font:500 clamp(1.75rem,3vw,2.85rem)/1.32 var(--fd);color:#16120F;max-width:20ch;letter-spacing:-.01em}
html body .ll2 blockquote em{font-style:normal;color:#F50002}
html body .ll2-btn{display:inline-flex;align-items:center;gap:12px;margin-top:clamp(28px,3.4vw,48px);padding:0 30px;min-height:60px;border-radius:999px;background:#000;color:#fff!important;text-decoration:none!important;font:700 1.1rem/1 var(--fb);transition:transform .2s,background .2s}
html body .ll2-btn:hover,html body .ll2-btn:focus-visible{background:#F50002;transform:translateY(-2px)}
html body .ll2-btn svg{transition:transform .2s}html body .ll2-btn:hover svg{transform:translateX(4px)}
@media (max-width:900px){html body .ll2-in{grid-template-columns:1fr}html body .ll2-art{width:min(86%,420px)}html body .ll2 blockquote{max-width:none}}
@media (prefers-reduced-motion:reduce){html body .ll2-dot{animation:none}}
"""


# =====================================================================================================
# 15 Dec (3)
# =====================================================================================================
# Employee Tool Kit: Ritesh's welcome card (v147 design) on the left, in place of the video player
_WM = data("welcome-message")
_KW = ('<article class="eko-tw" aria-label="A welcome message from ' + _WM["name"] + '">'
       '<figure class="eko-tw-ph"><img src="' + _WM["photo"] + '" alt="' + _WM["photoAlt"] + '" loading="lazy"></figure>'
       '<div class="eko-tw-tx"><h3 class="eko-tw-h">' + _WM["title"] + '<b aria-hidden="true">.</b></h3>'
       '<span class="eko-tw-q" aria-hidden="true">“</span><h4>' + _WM["paragraphs"][0] + '</h4>'
       + "".join("<p>" + x + "</p>" for x in _WM["paragraphs"][1:]) +
       '<div class="eko-tw-by"><b>' + _WM["name"] + '</b><span>' + _WM["role"] + '</span></div></div></article>')
JS += [("tool kit: welcome card", "27-app.js", "LIT:${KIT_WELCOME}", _KW.replace("`", "\\`"), 1)]
CSS += """
html body .nhk7 .eko-tw{position:relative;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(12px,2vw,28px);align-items:center;background:#E48040;border-radius:28px;overflow:hidden;padding:clamp(24px,3vw,40px) clamp(22px,3vw,40px) 0 0;color:#000;min-height:100%}
html body .nhk7 .eko-tw-ph{margin:0;align-self:end;display:flex;justify-content:center}
html body .nhk7 .eko-tw-ph img{display:block;width:100%;height:auto;max-height:520px;object-fit:contain;object-position:bottom;-webkit-mask-image:linear-gradient(180deg,#000 82%,transparent);mask-image:linear-gradient(180deg,#000 82%,transparent)}
html body .nhk7 .eko-tw-tx{padding-bottom:clamp(24px,3vw,40px)}
html body .nhk7 .eko-tw-h{margin:0 0 14px;font:700 clamp(1.8rem,2.8vw,2.6rem)/1.02 var(--fd);letter-spacing:-.03em;color:#fff}
html body .nhk7 .eko-tw-h b{color:#000}
html body .nhk7 .eko-tw-q{display:block;font:900 56px/.6 Georgia,serif;color:#16120F;margin:8px 0 6px}
html body .nhk7 .eko-tw h4{margin:0 0 8px;font:700 1.02rem/1.3 var(--fd);color:#000}
html body .nhk7 .eko-tw p{margin:0 0 10px;font:500 .9rem/1.55 var(--fb);color:#000}
html body .nhk7 .eko-tw-by{margin-top:14px;padding-top:14px;border-top:1px solid rgba(0,0,0,.28)}
html body .nhk7 .eko-tw-by b{display:block;font:700 1rem/1.2 var(--fd)}
html body .nhk7 .eko-tw-by span{font:500 .85rem/1.3 var(--fb)}
html body .nhk7 .nhk7-g{align-items:stretch}
@media (max-width:760px){html body .nhk7 .eko-tw{grid-template-columns:1fr;padding:28px 22px 0}html body .nhk7 .eko-tw-ph{order:2}html body .nhk7 .eko-tw-ph img{max-height:340px}html body .nhk7 .eko-tw-tx{padding-bottom:4px}}
"""

# Menu dropdowns: titles sit in the middle of their icons
CSS += """
html body .ddm .ddm-i{display:flex!important;align-items:center!important}
html body .ddm .ddm-i>div,html body .ddm .ddm-i>span:not(.eko-mi){display:flex;flex-direction:column;justify-content:center;align-self:center;min-height:0!important;padding-top:0!important;margin-top:0!important}
html body .ddm .ddm-i strong{margin:0!important;line-height:1.2}
"""

# Brand Assets: shorter backgrounds note; no signature builder (the approved image and Word format stay);
# Own Grow Win shows its logo, signature and badges, with "Explore more" to a page of everything
JS += [
    ("brand assets: backgrounds note", "63-eko-d-js.js", "LIT:'Meeting backgrounds for Teams and Zoom, 16:9.'", "'Meeting backgrounds'", 1),
    ("brand assets: no signature builder", "63-eko-d-js.js", r"'<div class=\"b7-sg\"><div class=\"sg-f\">'.*?(?='<div class=\"b7-gr g2 sg-fl\">')", "", 1),
    ("brand assets: signature note", "63-eko-d-js.js", "LIT:'Fill in your details, copy the signature, or start from the approved image and Word format.'",
     "'Start from the approved image and Word format.'", 1),
    ("brand assets: hero text", "63-eko-d-js.js", "LIT:templates, an email signature generator, virtual backgrounds", "templates, email signature, virtual backgrounds", 1),
    ("brand assets: Own Grow Win explore more", "63-eko-d-js.js", "LIT:    sub('Flags',",
     "    '<div class=\"b7-ogw-more\"><a class=\"b7-b red\" href=\"#/ogwAssets\">Explore more '+ICO('arrow',16)+'</a></div><div class=\"b7-ogw-rest\">'+\n    sub('Flags',", 1),
    ("brand assets: Own Grow Win rest closes", "63-eko-d-js.js", "LIT:M.ogw_vv,cls:'w2'})+'</div>'+\n   '</div>'+",
     "M.ogw_vv,cls:'w2'})+'</div>'+'</div>'+\n   '</div>'+", 1),
    ("brand assets: Own Grow Win page", "63-eko-d-js.js", "LIT:ROUTES.assets=pageAssets147;", r"""ROUTES.assets=pageAssets147;
ROUTES.ogwAssets=function(){var d=document.createElement('div');d.innerHTML=pageAssets147();var pn=d.querySelector('[data-pn="ogw"]');if(!pn)return pageAssets147();var mo=pn.querySelector('.b7-ogw-more');if(mo)mo.remove();pn.hidden=false;pn.classList.add('b7-ogw-all');
  return crumbs('Brand Assets','Own Grow Win')+pageHero('gptw','Colleagues celebrating together','Brand Assets','Own Grow Win','Everything for the Own Grow Win campaign: logo, email signature, badges, flags, standees, wall prints, posters, danglers, stickers and slides.')+
  '<div class="ba7 ba7-ogw"><section class="b7 b7-w" id="ba-ogw"><div class="b7-in">'+head('06','Campaigns and more','Own Grow Win campaign assets')+pn.outerHTML+
  '<p class="b7-ogw-back"><a class="b7-b light" href="#/assets?s=more">'+ICO('left',16)+' Back to Brand Assets</a></p></div></section></div>'};
if(typeof CRUMB_TO!=='undefined')CRUMB_TO['Brand Assets']='assets';""", 1),
]
CSS += """
html body .ba7 .b7-ogw-rest{display:none}
html body .ba7 .b7-ogw-all .b7-ogw-rest{display:block}
html body .ba7 .b7-ogw-more{display:flex;justify-content:center;margin-top:clamp(28px,3vw,44px)}
html body .ba7 .b7-ogw-more a,html body .ba7 .b7-ogw-back a{text-decoration:none}
html body .ba7 .b7-ogw-back{margin:clamp(32px,4vw,56px) 0 0;display:flex;justify-content:center}
"""

# Employee Tool Kit (15 Dec, option C): Ritesh stands in front of the card with his head above it (clean cut at the
# card's bottom, soft shadow); wider message; one column of "Read and keep" files and an Employee Toolkit button
CSS += """
html body .nhk7,html body .nhk7 .nh-in,html body .nhk7 .nhk7-g,html body .nhk7 .nhk7-pl{overflow:visible!important}
@media (min-width:901px){
  html body .nh .nhk7 .nhk7-g{grid-template-columns:minmax(0,2.1fr) minmax(0,1fr)!important;align-items:start!important;margin-top:clamp(40px,5vw,90px)}
  html body .nhk7 .eko-tw{--ph:clamp(430px,40vw,575px);display:block!important;overflow:visible!important;padding:clamp(28px,3vw,40px) clamp(24px,3vw,40px) clamp(24px,3vw,36px) 0!important;min-height:calc(var(--ph) - 70px)}
  html body .nhk7 .eko-tw-tx{margin-left:calc(var(--ph) * .66);padding-bottom:0!important}
  html body .nhk7 .eko-tw-ph{position:absolute!important;left:0;bottom:0;height:var(--ph);width:auto!important;margin:0!important;display:block!important;z-index:2;pointer-events:none;filter:drop-shadow(0 22px 26px rgba(60,20,0,.38))}
  html body .nhk7 .eko-tw-ph img{height:100%!important;width:auto!important;max-height:none!important;object-fit:contain!important;-webkit-mask-image:none!important;mask-image:none!important;clip-path:inset(-40% 0 0 0 round 0 0 0 28px)}
}
html body .nhk7 .eko-tk-files{grid-template-columns:minmax(0,1fr)!important;margin-top:0!important}
html body .nhk7 .eko-tk-b{display:inline-flex;align-items:center;gap:10px;margin-top:18px;padding:14px 26px;border-radius:999px;background:#000;color:#fff!important;font:700 .95rem/1 var(--fd);text-decoration:none;transition:background .2s}
html body .nhk7 .eko-tk-b:hover{background:#F50002}
html body .nhk7 .eko-tk-b:focus-visible{outline:3px solid #F50002;outline-offset:3px}
"""


# =====================================================================================================
# 16 Dec
# =====================================================================================================
# Employee Tool Kit card: "sunny orange" (Orange to Copper to Amber from the bottom-left), Ritesh a little further left
CSS += """
html body .nhk7 .eko-tw{background:radial-gradient(125% 150% at 0% 100%,#FD6310 0%,#E48040 45%,#F49900 100%)!important}
@media (min-width:901px){html body .nhk7 .eko-tw-ph{left:-48px!important}}
"""

# Refresh corner: the label reads "Refresh corner", the heading "Your go-to fun zone" (no line under it)
JS += [("headings: Refresh corner", "32-v79.js", "LIT:T(Q('.f-eng h2'), 'Refresh corner'); T(Q('.f-eng .fsub'), 'Your go-to fun zone');",
        "{ const eh = Q('.f-eng h2'); T(eh, 'Refresh corner'); { const ee = Q('.f-eng .eyb'); if (ee) ee.remove(); } { const ep = Q('.f-eng .fh .fsub'); if (ep) T(ep, 'Your go-to fun zone'); else if (eh) sub(eh, 'fsub', 'Your go-to fun zone'); } }", 1)]

# New joiners: People & Progress / New roles. New chapters.
JS += [
    ("joiners: People & Progress", "27-app.js", r'(<span class="nh-eyb"(?: data-nh-rev)?>)New joiners(</span>\s*<h2 class="nh-h2"(?: data-nh-split)?>)Say hello to our newest faces(</h2>\s*<p class="nh-sub"(?: data-nh-rev)?>)Every month new colleagues join our plants, zone offices and teams\. Send a welcome, or ask them about their first week\.',
     r"\1People &amp; Progress\2New roles.<br>New chapters.\3Get to know the colleagues joining our teams and those stepping into new roles across HCC. Take a moment to say hello, and share your best wishes!", 2),
]

# Menu: About us gets an open-book icon (our story)
JS += [("menu: About us icon", "63-eko-d-js.js", "LIT:  var MH={'#/about':'about',",
        "  MI.about='<svg class=\"ico eko-mi\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M2.5 5.5c2.8-1.3 6.2-1.3 9.5.9v13.1c-3.3-2.2-6.7-2.2-9.5-.9z\"/><path d=\"M21.5 5.5c-2.8-1.3-6.2-1.3-9.5.9v13.1c3.3-2.2 6.7-2.2 9.5-.9z\"/><path d=\"M5.5 9.2c1.4-.3 2.9-.1 4.3.6M5.5 12.4c1.4-.3 2.9-.1 4.3.6M18.5 9.2c-1.4-.3-2.9-.1-4.3.6M18.5 12.4c-1.4-.3-2.9-.1-4.3.6\"/></svg>';\n  var MH={'#/about':'about',", 1)]

# Brand Assets: Brand Ambassador Program and Social media guidelines move to the Toolkit page
def _ba_move(m: "re.Match") -> str:
    amb = m.group(2).rstrip().rstrip("+").replace("head('07',", "head(n,").replace('id="ba-ambassador"', 'id="tk-ambassador"')
    soc = m.group(4).rstrip().rstrip("+").replace("head('08',", "head(n,").replace('id="ba-social"', 'id="tk-social"')
    return "  '</div>';\n}\nfunction baAmb(n){return " + amb + ";}\nfunction baSocial(n){var list=function(a){return a.map(function(x){return '<li>'+x+'</li>'}).join('')};return " + soc + ";}\n"
JS += [
    ("brand assets: ambassador and social to the Toolkit", "63-eko-d-js.js", r"(  /\* 07 ambassador \*/\n)(.*?)(  /\* 08 social \*/\n)(.*?)  '</div>';\n\}\n", _ba_move, 1),
    ("brand assets: nav without ambassador and social", "63-eko-d-js.js", "LIT:,['ambassador','Brand Ambassador Program'],['social','Social media guidelines']];", "];", 1),
]

# Toolkit page, redesigned in the Brand Assets style: numbered sections, a sticky section bar, brand colours.
# Section contents come from the earlier page (so search, copy, downloads and links keep working).
_TK_WM = _KW  # Ritesh's welcome card, same as Home
TOOLKIT_JS = r"""
var TK_OLD=pageToolkit;
function pageToolkit148(){
  setTimeout(function(){var n=S.q.s&&document.getElementById('tk-'+S.q.s);if(n)n.scrollIntoView({behavior:'auto',block:'start'})},140);
  var d=document.createElement('div');d.innerHTML=TK_OLD();
  var inner=function(id){var e=d.querySelector('#tk-'+id);if(!e)return '';var c=e.cloneNode(true);var h=c.querySelector('.sec-h');if(h)h.remove();return c.innerHTML};
  var outer=function(sel){var e=d.querySelector(sel);if(!e)return '';var c=e.cloneNode(true);c.removeAttribute('id');c.classList.add('tk8-player');return c.outerHTML};
  var kit=d.querySelector('.kit4'),docs=kit?[].slice.call(kit.children).filter(function(a){return a.classList.contains('kd')}).map(function(a){return a.outerHTML}).join(''):'';
  var SEC=[['welcome','Welcome'],['videos','Induction video'],['docs','Documents and assets'],['acronyms','Acronyms'],['locations','Locations and addresses'],['visit','Plan a visit'],['linkedin','LinkedIn banners'],['newsletters','Newsletters'],['social','Social media'],['ambassador','Brand Ambassador']];
  var pad=function(i){return (i<10?'0':'')+i};
  var sec=function(cls,id,n,ey,t,sb,body){return '<section class="b7 '+cls+' tk8-s" id="tk-'+id+'"><div class="b7-in">'+head(n,ey,t,sb)+body+'</div></section>'};
  return crumbs('Toolkit')+pageHero('team','Colleagues laughing together at a colourful tiled wall','Employee Toolkit','Your toolkit, from day one','A welcome from our leaders, your induction video and documents, and the guides you will need after: acronyms, locations, visits, banners, newsletters and social media.')+
  '<div class="ba7 tk8">'+
  '<nav class="b7-nav" aria-label="Toolkit sections"><div class="b7-in">'+SEC.map(function(s,i){return '<a href="#/toolkit?s='+s[0]+'" '+(S.q.s===s[0]?'aria-current="true"':'')+'><i>'+pad(i+1)+'</i>'+s[1]+'</a>'}).join('')+'</div></nav>'+
  sec('b7-w','welcome','01','Welcome message','Welcome to HCC','A note from our Chief Human Resources Officer for everyone joining us.','<div class="tk8-wm">'+TK_WM+'</div>')+
  sec('b7-k','videos','02','Induction video','Watch your induction again','From your induction call, any time you need it.',outer('#tk-videos'))+
  sec('b7-w','docs','03','Documents and assets','Read and keep','The documents and templates shared with you on your induction call.','<div class="tk8-docs">'+docs+'</div>')+
  sec('b7-g','acronyms','04','Know your acronyms','Speak the HCC language',ACRONYMS.length+' terms you will hear in your first weeks. Type to look one up.',inner('acronyms'))+
  sec('b7-w','locations','05','Locations and addresses','Our plants and offices','Factsheets and site contacts on the map, and every address to copy.',inner('locations')+'<div id="tk-addresses" class="tk8-addr">'+inner('addresses')+'</div>')+
  sec('b7-r','visit','06','Plan a visit','Planning a market or factory visit','Six steps, from approval to sharing what you learned.',inner('visit'))+
  sec('b7-w','linkedin','07','LinkedIn banners','LinkedIn background brand images','1584 x 396 px banners for your profile.',inner('linkedin'))+
  sec('b7-k','newsletters','08','Newsletters','Quality Chronicles and She Thrives','Each issue opens on Google Drive.',inner('newsletters'))+
  baSocial('09')+baAmb('10')+
  '</div>';
}
pageToolkit=pageToolkit148;ROUTES.toolkit=pageToolkit148;
try{if(S.route==='toolkit'&&typeof renderMain==='function')renderMain()}catch(e){}
"""
JS += [("toolkit: redesigned page", "63-eko-d-js.js", "LIT:/* interactions (delegated) */",
        lambda m: "var TK_WM=" + json.dumps(_TK_WM, ensure_ascii=False) + ";\n" + TOOLKIT_JS + "\n/* interactions (delegated) */", 1)]

CSS += """
html body .tk8 .tk8-s{scroll-margin-top:calc(var(--hdr-h,84px) + 56px)}
html body .tk8 .tk8-wm{max-width:1040px;margin:clamp(40px,5vw,80px) auto 0}
html body .tk8 .tk8-docs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,2vw,28px)}
html body .tk8 .tk8-docs .kd{margin:0;background:#FFF8F2;border:1px solid rgba(0,0,0,.08);border-radius:24px;padding:clamp(22px,2.4vw,32px)}
html body .tk8 .tk8-docs .kd h3{font:700 clamp(1.3rem,1.8vw,1.6rem)/1.15 var(--fd);margin:6px 0 16px}
html body .tk8 .tk8-player{max-width:1040px;margin:0 auto}
html body .tk8 .tk8-player .kk{color:#fff}
html body .tk8 .tk8-addr{margin-top:clamp(36px,4vw,56px)}
html body .tk8 .b7-g .card{background:#fff;border-radius:24px}
html body .tk8 .b7-r .visit6 li{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.28)}
html body .tk8 .b7-r .visit6 li strong,html body .tk8 .b7-r .visit6 li p{color:#fff}
html body .tk8 .b7-r .visit6 .vn{background:#fff;color:#F50002}
html body .tk8 .b7-k .eko-nl-c,html body .tk8 .b7-k .nl-c{background:#fff;color:#000}
@media (max-width:760px){html body .tk8 .tk8-docs{grid-template-columns:1fr}}
"""

def _dup_card_css(css: str) -> str:
    def dup(m: "re.Match") -> str:
        sel, body = m.group(1), m.group(2)
        if ".eko-tw" not in sel or ".nhk7" not in sel:
            return m.group(0)
        sel2 = ",".join(x.replace(".nh .nhk7 ", ".tk8-wm ").replace(".nhk7 ", ".tk8-wm ") for x in sel.split(",") if ".eko-tw" in x)
        return m.group(0) + sel2 + "{" + body + "}"
    return re.sub(r"([^{}@]+)\{([^{}]*)\}", dup, css)
CSS = _dup_card_css(CSS)
CSS += """
html body [data-nh-root]>.nhseg,html body [data-nh-root]>.nh{background:transparent!important}
"""
CSS += """
html body svg.eko-mi[viewBox="0 0 24 24"],html body svg.eko-mi[viewBox="0 0 24 24"] *{fill:none!important;stroke:currentColor!important}
"""
CSS += """
html body .tk8 .up,html body .tk8 .rv{opacity:1!important;transform:none!important;visibility:visible!important}
"""
CSS += """
html body .tk8 section.b7.b7-w{background:#fff!important;color:#000}
html body .tk8 section.b7.b7-k{background:#000!important;color:#fff}
html body .tk8 section.b7.b7-g{background:#6BCE7F!important;color:#000}
html body .tk8 section.b7.b7-r{background:linear-gradient(120deg,#F50002,#FD6310)!important;color:#fff}
html body .tk8 section.b7{margin:0!important;border-radius:0!important;max-width:none!important;width:auto!important}
html body .tk8 section.b7.b7-r .eko-gw{background-image:linear-gradient(270deg,#6BCE7F 0%,#6AC6CD 99.99%)!important}
"""
CSS += """
html body #main .tk8 section#tk-linkedin.b7-w{background:#fff!important}
html body #main .tk8 section#tk-linkedin .lkb{background:#FFF8F2!important;border:1px solid rgba(0,0,0,.08)!important}
"""


# =====================================================================================================
# Design v156 (21 Dec): Brand Assets, campaign assets (and Employer Brand Journey) and Toolkit pages come
# from v156 as they are, so the earlier overrides for those pages are not applied.
# =====================================================================================================
_V156_HAS = {n for (n, f, p, r, e) in JS if n.startswith("brand assets:") or n == "toolkit: redesigned page"}
JS = [o for o in JS if o[0] not in _V156_HAS]

# 21 Dec: own banner photos for the Toolkit and Campaign assets pages.
_BN_SWAP = r"""
;(function(){var B={'campaign-assets':'/eko/content/banners/campaign-assets.webp',more:'/eko/content/banners/campaign-assets.webp'};
Object.keys(B).forEach(function(r){var f=ROUTES[r];if(!f)return;ROUTES[r]=function(){var h=f.apply(this,arguments);var i=h.indexOf('<section class="bn');if(i<0)return h;var j=h.indexOf('</section>',i);var s=h.slice(i,j).replace(/(<figure class="bn-r[^>]*>\s*<img[^>]*?src=")[^"]*"/,'$1'+B[r]+'"').replace('<section class="bn','<section data-bn="'+r.replace('more','campaign-assets')+'" class="bn');return h.slice(0,i)+s+h.slice(j)}});})();
"""
JS += [("banners: toolkit and campaign assets", "63-eko-d-js.js", r"\}\)\(\);\s*$", lambda m: m.group(0) + _BN_SWAP, 1)]

# v156 registers campaign-assets and employer-brand-journey after the first route() ran: re-route once they exist.
JS += [("v156: late routes on direct visit", "63-eko-d-js.js", r"\}\)\(\);\s*$",
        lambda m: m.group(0) + "\n;(function(){try{var sg=location.pathname.replace(/^\\/+|\\/+$/g,'');var k=(window.EKO_ROUTE&&EKO_ROUTE[sg])||sg;if(k&&k!=='home'&&S.route==='home'&&ROUTES[k])route()}catch(e){}})();\n", 1)]

CSS += """
.bn[data-bn="campaign-assets"] .bn-r::after{background:linear-gradient(90deg,rgba(0,0,0,.6) 0%,rgba(0,0,0,0) 55%)!important}
.bn[data-bn="campaign-assets"] .bn-r img{object-position:right center!important}
"""

# =====================================================================================================
# 22 Dec round
# =====================================================================================================
# At a glimpse: the 16:9 slot for the 6th card; the magnets follow the cards that swapped (2nd <-> 4th in data)
JS += [("glimpse: shapes follow the photos, 6th 16:9", "27-app.js", "LIT:[['4/2.25', '4/5'], ['4/3.2', '4/2.6'], ['4/2.6', '4/6']][ci][k]", "[['4/2.25', '4/2.6'], ['4/3.2', '4/5'], ['4/2.6', '16/9']][ci][k]", 1)]

# Top five heading: same as Dates That Matter
CSS += """
html body #main #nh-news .nhn-dl .nh-eyb{color:#16120F}
html body #main #nh-news .nhn-dh{margin-top:16px!important}
html body #main #nh-news .nhn-dl .v79-sub{font-size:18.72px!important;line-height:1.6!important;margin-top:18px!important;color:#16120F!important}
html body #main #nh-news h2 .eko-gw{background-image:linear-gradient(274deg,#FD6310 0%,#F50002 100%)!important}
"""

# After the Leader's Lens: Looking for someone?, New roles, then Find your people
JS += [("home: ERG after New joiners", "40-v85.js", "LIT:    lifeW.insertAdjacentHTML('beforebegin', html);",
        "    { const jw = Q('.mixk-join'); if (jw) jw.insertAdjacentHTML('afterend', html); else lifeW.insertAdjacentHTML('beforebegin', html); }", 1)]

# Refresh corner: no poll, two quizzes side by side (the second quiz takes next week's three questions)
_QZ2 = r"""
;const QUIZ2 = (() => { const n = QUIZ_BANK.length, sets = Math.floor(n / 3), k = ((QUIZ_WEEK + 1) % sets) * 3; return QUIZ_BANK.slice(k, k + 3).map((x, j) => { const r = (QUIZ_WEEK + j + k + 1) % x.opts.length; const opts = x.opts.slice(r).concat(x.opts.slice(0, r)); return { q: x.q, opts, ans: (x.ans - r + opts.length) % opts.length, why: x.why }; }); })();
function ekoQz2() {
  if (!S.qz2) S.qz2 = { i: 0, score: 0, pick: null, done: false };
  const z = S.qz2, Q2 = QUIZ2, q = Q2[z.i];
  if (z.done) return `<div class="qz-end"><span class="qz-sc">${z.score}<small>/${Q2.length}</small></span><p>${z.score === Q2.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-act="qz2Reset">Play again</button></div>`;
  return `<div class="qz-p" aria-label="Question ${z.i + 1} of ${Q2.length}">${Q2.map((x, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${q.q}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => { const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : ''; return `<button class="op ${c}" data-act="qz2Pick" data-v="${i}" data-fk="qy${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('')}</div><p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + q.why}</p>${z.pick != null ? `<button class="bt bt-k sm" data-act="qz2Next">${z.i >= Q2.length - 1 ? 'See my score' : 'Next question'} ${ic('arrow', 16)}</button>` : ''}`;
}
ACT.qz2Pick = (el) => { if (!S.qz2 || S.qz2.pick != null) return; S.qz2.pick = +el.dataset.v; if (S.qz2.pick === QUIZ2[S.qz2.i].ans) S.qz2.score++; keep(renderMain); };
ACT.qz2Next = () => { if (S.qz2.i >= QUIZ2.length - 1) S.qz2.done = true; else { S.qz2.i++; S.qz2.pick = null; } keep(renderMain); };
ACT.qz2Reset = () => { S.qz2 = { i: 0, score: 0, pick: null, done: false }; keep(renderMain); };
"""
JS += [("refresh corner: second quiz (defs)", "25-app.js", r"\Z", lambda m: "\n" + _QZ2, 1),
       ("refresh corner: poll becomes a second quiz", "27-app.js",
        "LIT:<article class=\"gm up\" style=\"--d:1\"><span class=\"kk\">${ic('poll', 16)} Feedback · Live poll</span><h3>${SAY_POLL.q}</h3><div class=\"o4\" role=\"group\" aria-label=\"Poll options\">${poll}</div></article>",
        "<article class=\"gm up\" style=\"--d:1\"><span class=\"kk\">${ic('target', 16)} Quick quiz · ${QUIZ2.length} questions</span>${ekoQz2()}</article>", 1)]

# Our Leadership menu: Leadership team first; Organisation structure is now Our Network
JS += [("menu: leadership team first", "25-app.js",
        "LIT:    { t: 'Organisation structure', go: '/leadOrg', icon: 'grid', d: 'How leadership is organised' },\n    { t: 'Leadership team', go: '/leadTeam', icon: 'users', d: 'Photo, name and designation' }] },",
        "    { t: 'Leadership team', go: '/leadTeam', icon: 'users', d: 'Photo, name and designation' },\n    { t: 'Our Network', go: '/leadOrg', icon: 'grid', d: 'How leadership is organised' }] },", 1),
       ("rename: Our Network (25)", "25-app.js", "LIT:'Organisation structure'", "'Our Network'", 9),
       ("rename: Our Network (27)", "27-app.js", "LIT:'Organisation structure'", "'Our Network'", 2),
       ("rename: Our Network (v91)", "45-v91.js", "LIT:e.textContent = 'Organisation structure'", "e.textContent = 'Our Network'", 1),
       ("rename: Our Network (pill)", "25-app.js", "LIT:Organisation structure ${ic(", "Our Network ${ic(", 1)]

# Brand Assets: badges move to Campaign assets (first type); banner title "Campaign assets"
def _pg_badges(m):
    pg, end = json.JSONDecoder().raw_decode(m.group(1))
    a = pg["assets"]; j = a.index("<h3>Badges"); st = a.rfind('<div class="b7-rh">', 0, j)
    k = a.index("</article></div>", a.rindex("Badge_Own_Grow_Win_white_58mm_print.pdf")) + len("</article></div>")
    blk = a[st:k]; pg["assets"] = a[:st] + a[k:]
    blk = re.sub(r'<span class="b7-rn">.*?</span>(?=</div><div class="b7-rail)', "", blk, flags=re.S)
    blk = blk.replace('class="b7-rail bd-rail"', 'class="b7-rail bd-rail mcx-bd"')
    mo = pg["more"]
    mo = mo.replace('<button aria-selected="true" data-sub="m0" role="tab">', '<button aria-selected="false" data-sub="m0" role="tab">', 1)
    mo = mo.replace('<div aria-label="Asset type" class="b7-chips" role="tablist">',
                    '<div aria-label="Asset type" class="b7-chips" role="tablist"><button aria-selected="true" data-sub="mb" role="tab"><span>Badges</span><em>4</em></button>', 1)
    mo = mo.replace('<div class="b7-sp" data-sp="m0">', '<div class="b7-sp" data-sp="mb">' + blk + '</div><div class="b7-sp" data-sp="m0" hidden="">', 1)
    pg["more"] = mo
    return "var PG=" + json.dumps(pg, ensure_ascii=False) + m.group(1)[end:]
JS += [("campaign assets: badges moved from Brand Assets", "63-eko-d-js.js", r"var PG=(.*)\Z", _pg_badges, 1),
       ("campaign assets: banner title", "63-eko-d-js.js", "LIT:'Brand Assets','More campaign assets',", "'Brand Assets','Campaign assets',", 1)]
CSS += """
html body #main .ba7 .mcx-bd{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px;overflow:visible!important;padding:0!important;margin:0!important}
@media (max-width:1100px){html body #main .ba7 .mcx-bd{grid-template-columns:repeat(2,minmax(0,1fr))}}
html body #main .ba7 .mcx-bd>.bd-c{width:auto!important;min-width:0!important;flex:none!important}

"""

# 23 Dec: remove the Arrange page tab (red layout button on the right edge)
JS += [("remove arrange page tab", "25-app.js",
        "LIT:function fabHtml() { return fabHtmlBase() + sdTabHtml() + arrTabHtml(); }",
        "function fabHtml() { return fabHtmlBase() + sdTabHtml(); }", 1),
       ("remove arrange from mobile side tools", "25-app.js",
        'LIT:<button data-act="arrOpen">Arrange this page</button>',
        "", 1)]
CSS += """
html body .arrtab{display:none!important}
"""

# 23 Dec: At a glimpse is the heading; What's happening? is the line under it
JS += [("glimpse: heading and subtitle", "32-v79.js",
        "LIT:T(Q('.hl52 .nh-eyb'), 'At a glimpse'); T(Q('.hl52 h2.hl52-t'), 'What’s happening?');",
        "{ const ey = Q('.hl52 .nh-eyb'); if (ey) ey.classList.add('v79-hide'); const gh = Q('.hl52 h2.hl52-t'); T(gh, 'At a glimpse'); sub(gh, 'v79-sub', 'What’s happening?'); }", 1)]
CSS += """
html body .hl52 .nh-eyb.v79-hide{display:none!important}
html body #main .hl52 .v79-sub{font-size:18.72px!important;line-height:1.6!important;margin-top:18px!important;color:#16120F!important}
"""

# 23 Dec: drop the Top five eyebrow above News that moved HCC
JS += [("top five: remove eyebrow span", "27-app.js",
        'LIT:<div class="nhn-dl"><span class="nh-eyb">${k}</span><h2 class="nhn-dh">',
        '<div class="nhn-dl"><h2 class="nhn-dh">', 1),
       ("top five: remove leftover eyebrow", "32-v79.js",
        "LIT:    const news = Q('.nh-news h2.nhn-dh'); if (news && news.textContent !== 'News that moved HCC') { news.textContent = 'News that moved HCC'; } sub(news, 'v79-sub', 'Catch up on the latest stories and updates here.');",
        "    const news = Q('.nh-news h2.nhn-dh'); if (news && news.textContent !== 'News that moved HCC') { news.textContent = 'News that moved HCC'; } sub(news, 'v79-sub', 'Catch up on the latest stories and updates here.');\n    { const ey = Q('.nh-news .nhn-dl .nh-eyb'); if (ey) ey.remove(); }", 1)]
CSS += """
html body #main #nh-news .nhn-dl .nh-eyb{display:none!important}
html body #main #nh-news .nhn-dh{margin-top:0!important}
"""

# 23 Dec: drop the Upcoming holidays and events eyebrow above Dates That Matter
JS += [("calendar: omit empty eyebrow", "25-app.js",
        'LIT:<div class="fh-t"><span class="eyb${o.light ? \' l\' : \'\'} up">${k}</span><h2 class="up"',
        '<div class="fh-t">${k ? `<span class="eyb${o.light ? \' l\' : \'\'} up">${k}</span>` : \'\'}<h2 class="up"', 1),
       ("calendar: remove leftover eyebrow", "32-v79.js",
        "LIT:    const cal = Q('.f-cal h2'); T(cal, 'Dates That Matter'); const ce = Q('.f-cal .eyb'); if (ce && /Your Calendar ·\\s*/.test(ce.textContent)) ce.textContent = ce.textContent.replace(/Your Calendar ·\\s*/, '');",
        "    const cal = Q('.f-cal h2'); T(cal, 'Upcoming holidays and events'); { const ce = Q('.f-cal .eyb'); if (ce) ce.remove(); } { const cp = Q('.f-cal .fh .fsub'); if (cp) T(cp, 'Dates That Matter'); else if (cal) sub(cal, 'fsub', 'Dates That Matter'); }", 1)]
CSS += """
html body .f-cal .fh .eyb{display:none!important}
html body .f-cal .fh h2{margin-top:0!important;max-width:22ch!important}
html body .f-cal .fh{margin-bottom:16px!important}
html body #main .f-cal .fh-t{margin-bottom:0!important}
html body #main section.f-cal.fold{padding-top:calc(clamp(88px,11vw,150px) + 34px)!important}
html body .f-cal .eko-calnav:hover:not([disabled]),html body .f-cal .eko-calnav:focus-visible:not([disabled]){background:#000!important;color:#fff!important;-webkit-text-fill-color:#fff!important}
html body .f-cal .eko-calnav:hover:not([disabled]) svg,html body .f-cal .eko-calnav:focus-visible:not([disabled]) svg,html body .f-cal .eko-calnav:hover:not([disabled]) svg *,html body .f-cal .eko-calnav:focus-visible:not([disabled]) svg *{stroke:#fff!important;color:#fff!important}
html body .v85-erg .v85-eyb{display:none!important}
html body .v85-erg .v85-head h2{margin-top:0!important}
html body .nhk7 .nh-eyb,html body .f-eng .fh .eyb,html body .f-brands .fh .eyb,html body .f-india .fh .eyb{display:none!important}
html body .nhk7 .nh-h2,html body .f-eng .fh h2,html body .f-brands .fh h2,html body .f-india .fh h2{margin-top:0!important;max-width:none!important}
html body .f-india .fsub{display:block!important;margin-top:18px!important;color:#16120F!important;opacity:.82}
html body .f-eng .fsub,html body .f-brands .fsub{display:block!important;margin-top:18px!important;color:#FFFFFF!important;opacity:.92}
html body .nhk7 .nh-sub{display:block!important;margin-top:18px!important;color:#16120F!important}
"""

# 23 Dec: Home section headings — eyebrow into h2, previous h2 into p
JS += [
    ("headings: omit empty tool kit eyebrow", "27-app.js",
     'LIT:const head = (k, title, right, sub) => `<header class="nh-head"><div><span class="nh-eyb" data-nh-rev>${k}</span><h2 class="nh-h2" data-nh-split>${title}</h2>',
     'const head = (k, title, right, sub) => `<header class="nh-head"><div>${k ? `<span class="nh-eyb" data-nh-rev>${k}</span>` : \'\'}<h2 class="nh-h2" data-nh-split>${title}</h2>', 1),
    ("headings: On the Shelves & Screens", "27-app.js",
     "LIT:${fhead('Our brands in the market', 'On shelves, screens and the street.', { light: 1, right: slNav('bs') })}",
     "${fhead('', 'On the Shelves & Screens', { light: 1, sub: 'Our Brands in the Market', right: slNav('bs') })}", 1),
    ("headings: Refresh corner fold", "27-app.js",
     "LIT:${fhead('Engagement zone', 'Give back, play and <em>have your say.</em>', { light: 1, sub: 'CSR activities every month, a live poll, a quick quiz and a brand memory game, all in one place.' })}",
     "${fhead('', 'Refresh corner', { light: 1, sub: 'Your go-to fun zone' })}", 1),
    ("headings: Presence in India", "25-app.js",
     "LIT:${fhead(t('india'), '<span class=\"in71-h\" data-in71-h>Our people,<br><span class=\"in-hl\">our plants.</span></span>', { sub: 'Find a factory or a zonal office. Tap a state or a pin, or drag the map.' })}",
     "${fhead('', 'Presence in India', { sub: 'Across the Map' })}", 1),
    ("headings: tool kit h2 and subtitle", "32-v79.js",
     "LIT:    T(Q('.nhk7 h2.nh-h2'), 'Everything you will need');",
     "    { const kh = Q('.nhk7 h2.nh-h2'); T(kh, 'Employee Tool Kit'); { const ke = Q('.nhk7 .nh-eyb'); if (ke) ke.remove(); } { const kp = Q('.nhk7 .nh-sub'); if (kp) T(kp, 'Everything you will need'); else if (kh) sub(kh, 'nh-sub', 'Everything you will need'); } }", 1),
    ("headings: brands h2 and subtitle", "32-v79.js",
     "LIT:    T(Q('.f-brands h2'), 'On the Shelves & Screens'); T(Q('.f-brands .eyb'), 'Our Brands in the Market');",
     "    { const bh = Q('.f-brands h2'); T(bh, 'On the Shelves & Screens'); { const be = Q('.f-brands .eyb'); if (be) be.remove(); } { const bp = Q('.f-brands .fh .fsub'); if (bp) T(bp, 'Our Brands in the Market'); else if (bh) sub(bh, 'fsub', 'Our Brands in the Market'); } }", 1),
    ("headings: Presence in India h2 and subtitle", "32-v79.js",
     "LIT:    const ih = Q('.f-india [data-in71-h]') || Q('.f-india h2'); if (ih && ih.textContent.trim() !== 'Across the Map') ih.innerHTML = 'Across <span class=\"in-hl\">the Map</span>';\n    T(Q('.f-india .fsub'), 'Find our plants or zonal offices here');",
     "    { const ih = Q('.f-india h2'); T(ih, 'Presence in India'); { const ie = Q('.f-india .eyb'); if (ie) ie.remove(); } { const ip = Q('.f-india .fh .fsub'); if (ip) T(ip, 'Across the Map'); else if (ih) sub(ih, 'fsub', 'Across the Map'); } }", 1),
    ("headings: Presence in India fixed headline", "32-v79.js",
     "LIT:PLANTS71[k] = 'Across <span class=\"in-hl\">the Map</span>';",
     "PLANTS71[k] = 'Presence in India';", 1),
]




# =====================================================================================================
# 23 Dec round (2)
# =====================================================================================================
# Preloader: the new design (design/preloader_v174.js + .css, from eKO_preloader.html): "Where HCC" and the
# rotating word on one line, in the brand font
_PRE_JS = (Path(__file__).parent / "preloader_v174.js").read_text(encoding="utf-8")
JS += [("preloader: v174 design", "57-eko-intro-js.js", r"\(function \(\) \{.*\}\)\(\);\s*\Z", lambda m: _PRE_JS + "\n", 1)]
CSS += (Path(__file__).parent / "preloader_v174.css").read_text(encoding="utf-8")

# First-visit pop-up: brand panel on the left (fizz, cap, greeting), the form on the right.
# No "Welcome message" label and no "Signed in with your HCC single sign on" line.
_ONB2 = r"""
function onbHtml() {
  const o = S.onb, st = Math.min(o.step, 2), N = 3;
  const dots = `<div class="onb-dots" aria-hidden="true">${Array.from({ length: N }, (_, i) => `<i class="${i === st ? 'on' : i < st ? 'dn' : ''}"></i>`).join('')}</div>`;
  const heads = [`Welcome to eKO,<span class="onb2-nm">${EKO_ME.firstH}</span>`, `Add a<span class="onb2-nm">photo</span>`, `Choose your<span class="onb2-nm">language</span>`];
  const bub = [[6, 14, 0, 6], [18, 8, 1.2, 5], [30, 22, 2.6, 7], [44, 10, .4, 5.5], [58, 16, 1.8, 6.5], [70, 7, 3.1, 4.8], [82, 20, .9, 7.2], [92, 11, 2.2, 5.6], [12, 9, 3.6, 6], [50, 6, 4.2, 5], [64, 12, 5, 6.4], [38, 18, 4.6, 7.5]]
    .map((b) => `<i style="--x:${b[0]}%;--s:${b[1]}px;--d:${b[2]}s;--t:${b[3]}s"></i>`).join('');
  let body = '';
  if (st === 0) body = `<div class="onb-f onb-f2"><label>Full name<input class="fld" data-in-txt="name" value="${esc(o.name)}" aria-label="Full name"></label>
    <label>Designation<input class="fld" data-in-txt="desig" value="${esc(o.desig)}" aria-label="Designation"></label>
    <label>Function<select class="fld" data-in-sel="fn" aria-label="Function">${[['isc', 'Integrated Supply Chain'], ['commercial', 'Commercial'], ['enabling', 'Enabling Functions']].map((x) => `<option value="${x[0]}" ${o.fn === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>
    <label>Location<select class="fld" data-in-sel="loc" aria-label="Location">${o.loc ? '' : '<option value="" selected disabled>Choose your location</option>'}${ONB_LOCS.map((x) => `<option ${o.loc === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>`;
  if (st === 1) body = `<p class="muted">A clear face photo helps colleagues find and recognise you. You can add it later.</p>
    <div class="onb-ph"><span class="onb-av ${o.photo ? 'has' : ''}" ${o.photo ? `style="background-image:url(${o.photo})"` : ''}>${o.photo ? '' : EKO_ME.initialsH}</span><label class="btn ghost sm"><input type="file" accept="image/*" data-in-file="photo" class="sr">${ic('plus', 16)} Choose a photo</label></div>`;
  if (st === 2) body = `<p class="muted">${LANGS.length} languages are planned. English and Hindi have sample text here.</p>
    <div class="onb-lg" role="radiogroup" aria-label="Preferred language">${LANGS.map((x) => `<button role="radio" aria-checked="${o.lang === x.id}" data-act="onbLang" data-v="${x.id}"><span class="b ${o.lang === x.id ? 'b-yellow' : 'b-soft'}">${o.lang === x.id ? ic('check', 18) : ic('globe', 18)}</span>${x.name}</button>`).join('')}</div>`;
  const last = st === N - 1;
  return `<div class="scrim"></div><div class="modal onb onb2" role="dialog" aria-modal="true" aria-labelledby="onb2-h"><div class="xo-b onb2-g">
    <aside class="onb2-hero"><span class="onb2-fz" aria-hidden="true">${bub}</span><img class="onb2-cap" src="${CAP_IMG}" alt=""><span class="onb2-k">Step ${st + 1} of ${N}</span><h2 id="onb2-h">${heads[st]}</h2>${dots}</aside>
    <div class="onb2-main">${body}
    <div class="onb-act"><div class="row"><button class="lnk" data-act="onbSkip">Skip</button><button class="lnk" data-act="onbLater">Remind me later</button></div><div class="row">${st > 0 ? `<button class="btn ghost sm" data-act="onbBack">Back</button>` : ''}<button class="btn dark" data-act="${last ? 'onbDone' : 'onbNext'}" id="onb-next">${last ? 'Finish' : 'Continue'} ${ic('arrow', 16)}</button></div></div></div></div></div>`;
}
"""
JS += [("first visit: new pop-up design", "25-app.js", r"\Z", lambda m: "\n" + _ONB2, 1)]
CSS += """
html body .modal.onb.onb2{width:min(1020px,calc(100vw - 32px))!important;max-width:none!important;padding:0!important;border-radius:32px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 40px 120px -30px rgba(40,0,0,.55)!important}
html body .modal.onb2 .onb2-g{display:grid!important;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);padding:0!important;min-height:540px;gap:0!important}
html body .onb2-hero{position:relative;overflow:hidden;color:#fff;padding:clamp(28px,3.4vw,44px);display:flex;flex-direction:column;justify-content:flex-end;gap:16px;
  background-color:#2A0806;background-image:linear-gradient(160deg,rgba(245,0,2,.62) 0%,rgba(253,99,16,.5) 36%,rgba(255,182,85,.38) 60%,rgba(107,206,127,.42) 84%,rgba(106,198,205,.5) 100%),linear-gradient(135deg,#F50002,#FD6310)}
html body .onb2-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(420px 320px at 40% 40%,rgba(0,0,0,.22),transparent 72%);pointer-events:none}
html body .onb2-fz{position:absolute;inset:0;pointer-events:none}
html body .onb2-fz i{position:absolute;bottom:-30px;left:var(--x);width:var(--s);height:var(--s);border-radius:50%;border:1.5px solid rgba(255,255,255,.85);background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.95),rgba(255,255,255,.14) 45%,transparent 70%);opacity:0;animation:onb2b var(--t) cubic-bezier(.3,.1,.3,1) var(--d) infinite}
@keyframes onb2b{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-640px) translateX(18px) scale(1);opacity:.85}}
html body .onb2-cap{position:absolute;top:clamp(26px,3.4vw,44px);left:clamp(28px,3.4vw,44px);width:clamp(78px,8vw,104px);height:auto;filter:drop-shadow(0 16px 26px rgba(52,0,0,.45));animation:onb2c 5s ease-in-out infinite;transform-origin:50% 60%}
@keyframes onb2c{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-10px) rotate(6deg)}}
html body .onb2-k{position:relative;align-self:flex-start;display:inline-flex;align-items:center;min-height:30px;padding:0 14px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.45);font:500 .85rem/1 var(--fb);letter-spacing:.04em;color:#fff}
html body .onb2-hero h2{position:relative;margin:0!important;font:700 clamp(1.9rem,3.2vw,2.8rem)/1.04 var(--fd)!important;letter-spacing:-.03em;color:#fff!important;text-shadow:0 8px 28px rgba(52,0,0,.35)}
html body .onb2-hero h2 .onb2-nm{display:block;font-size:1.32em;letter-spacing:-.035em}
html body .onb2-hero .onb-dots{position:relative;display:flex;gap:8px;margin:4px 0 0!important}
html body .onb2-hero .onb-dots i{display:block;width:34px;height:6px;border-radius:999px;background:rgba(255,255,255,.35)!important}
html body .onb2-hero .onb-dots i.on{width:58px;background:#fff!important}
html body .onb2-hero .onb-dots i.dn{background:rgba(255,255,255,.75)!important}
html body .onb2-main{display:flex;flex-direction:column;justify-content:center;gap:26px;padding:clamp(28px,3.6vw,48px)}
html body .onb2-main .onb-f2{margin:0!important}
html body .onb2-main .muted{margin:0!important}
html body .onb2-main .onb-act{margin-top:6px!important}
@media (max-width:760px){html body .modal.onb2 .onb2-g{grid-template-columns:1fr;min-height:0}html body .onb2-hero{min-height:230px}html body .onb2-cap{width:64px}html body .modal.onb.onb2{max-height:calc(100dvh - 24px);overflow:auto!important}}
@media (prefers-reduced-motion:reduce){html body .onb2-fz i,html body .onb2-cap{animation:none}}
"""

# Dates That Matter: the line under the heading matches other section p tags; 28px below; event rows are no longer links
CSS += """
html body #main .f-cal .fh-t>p.fsub{font-size:var(--t-lead)!important;font-weight:400!important;line-height:1.6!important;padding-bottom:28px!important}
html body .f-cal .up4 .up4-nl{cursor:default}
html body .f-cal .up4 .ua{display:none!important}
"""
JS += [("calendar: event rows are not links", "25-app.js", 'LIT:<li class="up" style="--d:${i}"><a href="#/calendar"><span class="ud">',
        '<li class="up" style="--d:${i}"><a class="up4-nl"><span class="ud">', 1),
       ("calendar: no arrow on event rows", "25-app.js", "LIT:<span class=\"ua\" aria-hidden=\"true\">${ic('ext', 20)}</span></a></li>`; }).join('')",
        "</a></li>`; }).join('')", 1)]

# On the Conveyor: the new belt (design/content/conveyor, from Conveyor_Belt_Animation_Pack): two belts with
# gears at both ends; shout-outs and awards ride inside, the second belt runs the other way
_CVB = r"""function v4Conveyor() {
  const AW = [
    { id: 'award-top-employer', t: 'Top Employer 2026', d: 'Our people practices, now recognised globally' },
    { id: 'award-et-shark', t: 'ET BrandEquity Shark Awards 2026', d: 'GreenSweep: Driving Sustainability Through Community Engagement' },
    { id: 'award-pro-mfg', t: 'Pro MFG Manufacturing Confluence 2026', d: 'Leading with Safety, Winning with Purpose' },
    { id: 'award-bidadi-boiler', t: 'Best Boiler Award', d: 'Bidadi factory wins Best Boiler Award' }
  ];
  const col = { 'lt-red': 'c-red', 'lt-teal': 'c-teal', 'lt-ochre': 'c-ochre' };
  const S5 = SHOUTS.map((s) => (dupe) => `<article class="cvb-p"${dupe ? ' aria-hidden="true"' : ''}><span class="cvb-av ${col[s.col] || 'c-teal'}">${s.ini ? s.ini : ic(s.icon2 || s.icon, 22)}</span><p class="cvb-t">${s.html}</p><span class="cvb-tag">${ic(s.icon, 16)} ${s.tag}</span></article>`);
  const A4 = AW.map((a) => (dupe) => `<button type="button" class="cvb-p cvb-aw" data-eko-read="${a.id}"${dupe ? ' aria-hidden="true" tabindex="-1"' : ''}><span class="cvb-av c-ochre">${ic('award', 22)}</span><span class="cvb-t"><strong>${a.t}</strong>. ${a.d}</span><span class="cvb-tag">${ic('award', 16)} Award</span></button>`);
  const rowA = [S5[0], A4[0], S5[1], A4[1], S5[2]], rowB = [S5[3], A4[2], S5[4], A4[3]];
  const belt = (arr, rev) => `<div class="cvb-belt${rev ? ' rev' : ''}"><div class="cvb-win"><div class="cvb-track">${arr.map((f) => f(false)).join('')}${arr.map((f) => f(true)).join('')}</div></div>
      <span class="cvb-run top" aria-hidden="true"></span><span class="cvb-run bot" aria-hidden="true"></span>
      <span class="cvb-cap l" aria-hidden="true"><img src="/eko/content/conveyor/cap-ring.svg" alt=""></span><span class="cvb-cap r" aria-hidden="true"><img src="/eko/content/conveyor/cap-ring.svg" alt=""></span>
      <img class="cvb-gear l" src="/eko/content/conveyor/rotator.svg" alt="" aria-hidden="true"><img class="cvb-gear r" src="/eko/content/conveyor/rotator.svg" alt="" aria-hidden="true"><span class="cvb-frame" aria-hidden="true"></span></div>`;
  return `<section class="fold f-conv rv cvb" aria-label="On the conveyor">
    <div class="fw">${fhead('Shoutouts &amp; Milestones', 'On the Conveyor.', { light: 1, sub: 'Moments from the eKO community, rolling past.', right: '' })}</div>
    <div class="cvb-belts ${S.beltPaused ? 'paused' : ''}" id="belts">${belt(rowA, false)}${belt(rowB, true)}
      <button class="belt-pp cvb-pp" data-act="beltPP" aria-pressed="${!!S.beltPaused}" aria-label="${S.beltPaused ? 'Play the conveyor' : 'Pause the conveyor'}">${ic(S.beltPaused ? 'play' : 'pause', 20)}</button>
    </div>
  </section>`;
}
"""
JS += [("conveyor: new belt design", "25-app.js", r"function v4Conveyor\(\) \{\n.*?\n\}\n", lambda m: _CVB, 1)]
CSS += """
html body .f-conv.cvb .cvb-belts{--H:150px;--b:15px;--g:calc(var(--H) - 2*var(--b) - 12px);position:relative;display:flex;flex-direction:column;gap:clamp(36px,4vw,56px);padding:clamp(28px,3vw,44px) 0 0;zoom:1!important}
html body .cvb-belt{position:relative;height:var(--H);margin:0 clamp(8px,1.2vw,20px)}
html body .cvb-run{position:absolute;left:calc(var(--H)/2);right:calc(var(--H)/2);height:var(--b);background:url(/eko/content/conveyor/rib-tile.svg) 0 0/22px 100% repeat-x;animation:cvbrib var(--rib,.5s) linear infinite;z-index:1}
html body .cvb-run.top{top:0}html body .cvb-run.bot{bottom:0;animation-direction:reverse}
html body .cvb-belt.rev .cvb-run.top{animation-direction:reverse}html body .cvb-belt.rev .cvb-run.bot{animation-direction:normal}
@keyframes cvbrib{to{background-position:-22px 0}}
html body .cvb-cap{position:absolute;top:0;width:var(--H);height:var(--H);z-index:2}
html body .cvb-cap.l{left:0;clip-path:inset(0 50% 0 0)}html body .cvb-cap.r{right:0;clip-path:inset(0 0 0 50%)}
html body .cvb-cap img{width:100%;height:100%;display:block;animation:cvbspin 34s linear infinite reverse}
html body .cvb-gear{position:absolute;top:50%;width:var(--g);height:var(--g);margin-top:calc(var(--g)/-2);z-index:3;animation:cvbspin 9s linear infinite reverse}
html body .cvb-gear.l{left:calc(var(--H)/2 - var(--g)/2)}html body .cvb-gear.r{right:calc(var(--H)/2 - var(--g)/2)}
html body .cvb-belt.rev .cvb-gear,html body .cvb-belt.rev .cvb-cap img{animation-direction:normal}
@keyframes cvbspin{to{transform:rotate(360deg)}}
html body .cvb-frame{position:absolute;inset:0;z-index:4;pointer-events:none;border:2px solid #4d5257;border-radius:calc(var(--H)/2)}
html body .cvb-frame::after{content:"";position:absolute;inset:calc(var(--b) - 2px);border:2px solid #4d5257;border-radius:calc(var(--H)/2 - var(--b))}
html body .cvb-win{position:absolute;top:var(--b);bottom:var(--b);left:calc(var(--H)*.62);right:calc(var(--H)*.62);overflow:hidden;z-index:0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent);mask-image:linear-gradient(90deg,transparent,#000 48px,#000 calc(100% - 48px),transparent)}
html body .cvb-track{display:flex;gap:56px;height:100%;align-items:center;width:max-content;padding-left:56px;animation:cvbslide var(--dur,80s) linear infinite}
html body .cvb-belt.rev .cvb-track{animation-direction:reverse}
@keyframes cvbslide{to{transform:translateX(-50%)}}
html body .cvb-p{flex:none;display:flex;align-items:center;gap:16px;max-width:min(720px,80vw);min-height:84px;padding:12px 26px 12px 12px;border-radius:999px;background:#fff;border:0;box-shadow:0 10px 0 -4px rgba(0,0,0,.16);color:#16120F;text-align:left;font:inherit}
html body button.cvb-p{cursor:pointer}html body button.cvb-p:hover .cvb-t strong,html body button.cvb-p:focus-visible .cvb-t strong{color:#F50002}
html body .cvb-av{flex:none;display:grid;place-items:center;width:60px;height:60px;border-radius:50%;font:700 1.15rem/1 var(--fd);color:#16120F}
html body .cvb-av.c-red{background:#F50002;color:#fff}html body .cvb-av.c-teal{background:#6AC6CD}html body .cvb-av.c-ochre{background:#F49900}
html body .cvb-av svg{width:24px;height:24px}
html body .cvb-t{margin:0!important;font:500 1.05rem/1.45 var(--fb)!important;color:#16120F!important;max-width:44ch;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html body .cvb-t strong{font-weight:700;color:#16120F;transition:color .2s}
html body .cvb-tag{flex:none;display:inline-flex;align-items:center;gap:8px;padding-left:20px;border-left:1.5px solid rgba(22,18,15,.14);font:700 1rem/1.2 var(--fb);color:#F50002;white-space:nowrap}
html body .cvb-tag svg{width:17px;height:17px}
html body .cvb-belts.paused *,html body .cvb-belt:hover *{animation-play-state:paused!important}
html body .cvb-pp{position:absolute!important;right:clamp(12px,2vw,28px);top:-8px;z-index:6}
@media (max-width:900px){html body .f-conv.cvb .cvb-belts{--H:118px;--b:12px}html body .cvb-p{min-height:68px;gap:12px;padding:8px 18px 8px 8px}html body .cvb-av{width:48px;height:48px;font-size:1rem}html body .cvb-t{font-size:.95rem!important;max-width:32ch}html body .cvb-tag{font-size:.9rem;padding-left:14px}}
@media (max-width:560px){html body .f-conv.cvb .cvb-belts{--H:96px;--b:10px}html body .cvb-tag{display:none}html body .cvb-t{font-size:.88rem!important;max-width:26ch}html body .cvb-av{width:40px;height:40px}}
@media (prefers-reduced-motion:reduce){html body .cvb-belts *{animation:none!important}html body .cvb-win{overflow-x:auto}}
"""

# Employee Tool Kit on Home: the colleagues photo on the left in place of Ritesh's card; on the right, files and
# PowerPoint decks from the Employee Toolkit page
_TK_FILES = [("Employee handbook 2026", "PDF", "2.4 MB"), ("Code of conduct", "PDF", "1.1 MB"), ("POSH policy", "PDF", "820 KB"),
             ("Induction deck", "PPTX", "The slides from your induction call"), ("Corporate PowerPoint template", "PPTX", "16:9, with the HCC master")]
_TK_COL = {"PDF": "#F50002", "PPTX": "#FD6310"}
_TK_DL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'
_TK_FILES_HTML = "".join(
    f'<button class="nhk7-f" style="--i:{i}" data-act="toast" data-m="{t} is downloading"><span class="doc" data-ty="{ty.lower()}" style="--c:{_TK_COL[ty]}"><b>{ty}</b></span>'
    f'<span class="tt">{t}<small>{m}</small></span><span class="dl">{_TK_DL}</span></button>' for i, (t, ty, m) in enumerate(_TK_FILES))
JS += [("tool kit: colleagues photo instead of Ritesh's card", "27-app.js", r'<article class="eko-tw" aria-label="A welcome message from [^"]*">.*?</article>',
        lambda m: '<figure class="eko-tkph"><img src="/eko/content/toolkit/employee-toolkit-home.webp" alt="Two HCC colleagues talking over a laptop at work" loading="lazy"></figure>', 1),
       ("tool kit: files and decks from the toolkit", "27-app.js",
        "LIT:<div class=\"nhk7-files eko-tk-files\" data-nh-k7files>${(() => { const t = K7.tab; K7.tab = 'docs'; const h = kit7Files(); K7.tab = t; return h; })()}</div>\n          <a class=\"eko-tk-b\"",
        '<div class="nhk7-files eko-tk-files" data-nh-k7files>' + _TK_FILES_HTML.replace("`", "\\`").replace("${", "\\${") + '</div>\n          <a class="eko-tk-b"', 1)]
CSS += """
html body .nhk7 .eko-tkph{margin:0;position:relative;border-radius:28px;overflow:hidden;min-height:100%;box-shadow:0 24px 60px -28px rgba(60,20,10,.35)}
html body .nhk7 .eko-tkph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:40% 40%;display:block}
@media (max-width:900px){html body .nhk7 .eko-tkph{min-height:0;aspect-ratio:3/2}}
"""

# Presence in India: the Bengaluru head office card uses the new lobby photo
JS += [("presence in india: Bangalore office photo", "15-app.js", 'LIT:"Head office": "/eko/img/b4ecf298fd.webp"', '"Head office": "/eko/content/img/bangalore-office.webp"', 1)]

# Header and footer: Viva Hub in Quick links and the footer, KO Chat in the footer; no Community in the menus;
# "Learning and external sites" is now L&D (data/menu.json)
JS += [("quick links: Viva Hub by default", "25-app.js", "LIT:const QL_DEFAULT = ['hrdesk', 'it', 'leave', 'pay', 'dir', 'docs', 'learn', 'events'];",
        "const QL_DEFAULT = ['hrdesk', 'it', 'leave', 'pay', 'dir', 'docs', 'learn', 'events', 'viva'];", 1),
       ("menu: no Community in the mega menu", "25-app.js", "LIT:  { t: 'Community', go: '/community', icon: 'chat', col: 'b-green', d: 'Social feed, groups and Viva Engage' },\n", "", 1),
       ("footer: Viva Hub and KO Chat", "25-app.js",
        "LIT:${TOP_SEARCH.map((x, i) => `<button data-act=\"topGo\" data-i=\"${i}\">${x.t} ${ic('arrow', 14)}</button>`).join('')}</nav>",
        "${TOP_SEARCH.map((x, i) => `<button data-act=\"topGo\" data-i=\"${i}\">${x.t} ${ic('arrow', 14)}</button>`).join('')}"
        + "<a class=\"ft-x\" href=" + json.dumps(L["vivahub"]) + " target=\"_blank\" rel=\"noopener\">Viva Hub ${ic('ext', 14)}</a>"
        + "<a class=\"ft-x\" href=" + json.dumps(L["kochat"]) + " target=\"_blank\" rel=\"noopener\">KO Chat ${ic('ext', 14)}</a></nav>", 1)]

# Brand Assets › Virtual backgrounds: without "What it takes to be digital" (Becoming the Best)
def _pg_no_btb(m):
    pg, end = json.JSONDecoder().raw_decode(m.group(1))
    a = pg["assets"]
    i = a.index('<img alt="What it takes to be digital"'); st = a.rfind('<figure class="b7-f', 0, i); en = a.index("</figure>", i) + len("</figure>")
    pg["assets"] = a[:st] + a[en:]
    return "var PG=" + json.dumps(pg, ensure_ascii=False) + m.group(1)[end:]
JS += [("brand assets: drop What it takes to be digital", "63-eko-d-js.js", r"var PG=(.*)\Z", _pg_no_btb, 1)]

# Fonts: TCCC only. Every other face (Montserrat, Caveat, Lilita, the intro's Poppins and Serif) now points at the
# TCCC Unity files; Noto Sans stays only for Indian scripts (TCCC has no Devanagari, Kannada, Tamil and so on).
_ALIAS = {"Montserrat": "TCCC Unity Text", "eKO Intro Poppins": "TCCC Unity Text", "Caveat": "TCCC Unity Text",
          "V107 Lilita": "TCCC Unity Headline", "eKO Intro Serif": "TCCC Unity Headline", "Noto Sans": "TCCC Unity Text"}
def CSS_POST(css):
    faces = re.findall(r"@font-face\s*\{[^}]*\}", css)
    tccc = {}
    for f in faces:
        fam = re.search(r"font-family:\s*['\"]?([^;'\"]+)", f).group(1).strip()
        w = re.search(r"font-weight:\s*([\d ]+)", f); src = re.search(r"src:\s*([^;}]+)", f)
        if fam.startswith("TCCC Unity") and src:
            tccc.setdefault(fam, {})[w.group(1).strip() if w else "400"] = src.group(1).strip()
    out = css
    for f in faces:
        fam = re.search(r"font-family:\s*['\"]?([^;'\"]+)", f).group(1).strip()
        if fam in _ALIAS:
            out = out.replace(f, f.replace("{", "{unicode-range:U+0900-0DFF,U+1CD0-1CFF,U+A8E0-A8FF;", 1) if fam == "Noto Sans" else "")
    add = []
    for fam, tgt in _ALIAS.items():
        for w, src in sorted(tccc.get(tgt, {}).items()):
            rng = "unicode-range:U+0000-08FF,U+0E00-FFFF;" if fam == "Noto Sans" else ""
            add.append(f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:normal;font-display:swap;{rng}src:{src}}}")
    return out + "\n/* TCCC only: other families are aliases of the TCCC Unity files */\n" + "\n".join(add) + "\n"
CSS += """
html body footer .fx-q{grid-template-columns:repeat(3,minmax(0,1fr))!important}
html body footer .fx-q a.ft-x{font-weight:600!important;text-decoration:none!important;display:inline-flex;align-items:center;gap:6px}
html body #main section.ll2 h2,html body #main section.ll2 h2 *{font-weight:700!important}
html body #main section.ll2 h2 b{color:#F50002!important;-webkit-text-fill-color:#F50002!important;background:none!important}
html body #main section.ll2 .ll2-q{font-size:clamp(7rem,11vw,10.5rem)!important}
"""
CSS += """
@media (max-width:760px){html body .onb2-cap{left:auto!important;right:22px;top:20px!important;width:58px!important}html body .onb2-hero{padding-top:28px!important}}
"""
CSS += """
@media (max-width:560px){html body .cvb-p{max-width:min(300px,72vw)}html body .cvb-win{left:calc(var(--H)*.5);right:calc(var(--H)*.5)}}
"""

# Leader's Lens: "Lens" in the gradient, no full stop; heading, subtitle, button, width and padding as in the other sections
CSS += """
html body #main section.eko-ll.ll2{padding:clamp(88px,9.67vw,150px) 0 clamp(72px,8vw,120px)!important}
html body .ll2-in{width:min(1240px,100%)!important;padding:0 28px!important;box-sizing:border-box}
html body #main section.ll2 h2{font:500 var(--t-h2)/1.1 var(--fd)!important;letter-spacing:-.035em!important;color:#16120F!important}
html body #main section.ll2 h2 .eko-gw{font-weight:700!important}
html body #main section.ll2 .ll2-sub{margin:18px 0 0!important;font:400 var(--t-lead)/1.6 var(--fb)!important;color:#16120F!important}
html body #main section.ll2 .ll2-q{margin-top:28px!important;font-size:clamp(4.5rem,6vw,6rem)!important}
html body #main section.ll2 blockquote{margin:18px 0 0!important;font:500 clamp(1.35rem,2.1vw,1.9rem)/1.4 var(--fd)!important;max-width:26ch}
html body #main section.ll2 .ll2-btn{margin-top:28px!important;min-height:0!important;padding:14px 26px!important;gap:10px!important;font:700 .95rem/1 var(--fd)!important}
html body #main section.ll2 .ll2-btn:hover,html body #main section.ll2 .ll2-btn:focus-visible{transform:none}
"""

# Leader's Lens, refined: smaller photo, 18px name / 16px role, quieter quote, spacing as the other sections
CSS += """
html body #main section.ll2 .ll2-in{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)!important;gap:clamp(32px,5vw,80px)!important;align-items:center!important}
html body #main section.ll2 .ll2-art{width:min(100%,380px)!important}
html body #main section.ll2 .ll2-dot.o{width:clamp(26px,2.8vw,40px)!important;left:-2%!important;top:38%!important}
html body #main section.ll2 .ll2-dot.k{width:clamp(16px,1.8vw,26px)!important;right:8%!important;top:24%!important}
html body #main section.ll2 .ll2-ph figcaption{margin-top:18px!important;gap:4px!important}
html body #main section.ll2 .ll2-ph figcaption b{font:700 18px/1.3 var(--fd)!important;color:#16120F!important}
html body #main section.ll2 .ll2-ph figcaption span{font:400 16px/1.4 var(--fb)!important;color:#343434!important}
html body #main section.ll2 .ll2-q{margin-top:28px!important;font-size:clamp(3.4rem,4.4vw,4.4rem)!important}
html body #main section.ll2 blockquote{margin:14px 0 0!important;font:500 clamp(1.2rem,1.6vw,1.45rem)/1.55 var(--fd)!important;max-width:32ch!important;letter-spacing:0!important}
html body #main section.ll2 .ll2-btn{margin-top:28px!important}
@media (max-width:900px){html body #main section.ll2 .ll2-in{grid-template-columns:1fr!important}html body #main section.ll2 .ll2-art{width:min(72%,300px)!important}}
"""

# =====================================================================================================
# 24 Dec: Employee Toolkit page from v184 (only the toolkit): a welcome from Hemant Rupani at the top and from
# Ritesh Pratap Singh after "Read and keep", black-and-white cut-outs on a red shape, Read More opens the rest
# =====================================================================================================
_TK184 = (Path(__file__).parent / "toolkit_v184_tk.html").read_text(encoding="utf-8")
def _pg_tk184(m):
    pg, end = json.JSONDecoder().raw_decode(m.group(1))
    pg["tk"] = _TK184
    return "var PG=" + json.dumps(pg, ensure_ascii=False) + m.group(1)[end:]
JS += [("toolkit: v184 page", "63-eko-d-js.js", r"var PG=(.*)\Z", _pg_tk184, 1),
       ("toolkit: v184 intro line", "63-eko-d-js.js",
        "LIT:A welcome from our leaders, your induction video and documents, and the guides you will need after: acronyms, locations, visits, banners, newsletters and social media.",
        "A welcome from our leaders, the documents and guides you will need after: acronyms, visits, banners, newsletters and social media.", 1),
       ("toolkit: leader panels keep their white", "63-eko-d-js.js",
        "LIT:if(e.dataset.lbg||e.classList.contains('nhj6')||e.classList.contains('nhk7'))continue;",
        "if(e.dataset.lbg||e.classList.contains('nhj6')||e.classList.contains('nhk7')||e.id==='nh-lens'||e.id==='tk-welcome'||e.id==='tk-chro')continue;", 1)]
CSS += "\n/* v184 toolkit leader panels */\n" + (Path(__file__).parent / "toolkit_v184.css").read_text(encoding="utf-8")
