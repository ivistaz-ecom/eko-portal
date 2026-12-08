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
from pathlib import Path

HERE = Path(__file__).resolve().parent
ART = json.loads((HERE / "content" / "articles.json").read_text(encoding="utf-8"))
CDN = "https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/"
HOME_VIDEO = CDN + "Home%20page.mp4"


def js(v) -> str:
    return json.dumps(v, ensure_ascii=False)


# ---------------------------------------------------------------------------------------
# Home › Top Five: headline + short description; "Read more" opens the full story
# ---------------------------------------------------------------------------------------
TOP_FIVE = [  # (article id, tab label, description under the headline)
    ("news-1", "From our leaders", "For this edition of OWN. GROW. WIN., we asked HCC leaders who their role models were growing up, and why."),
    ("news-2", "Beyond the Desk", "Meet Prashant Kumar, National Manager – Strategy, whose journey back to sport is one of patience, determination and an ambition he never gave up on."),
    ("news-3", "NextGen Quorum", "Following the footsteps of her heroes to new heights: meet Ansu Varghese, Team Lead, Quality Assurance at HCCB Greenfield."),
    ("news-4", "Beyond the Desk", "Meet Bhawani Shankar Sharma, a committed runner, long-distance cyclist and finance professional for whom discipline extends far beyond the workplace."),
    ("news-5", "Beyond the Desk", "Sukrutha Gowda, our Quality Executive in Chittoor, recently had the honour of representing India in indoor hockey."),
]
MEDIA_JS = "const MEDIA = [\n" + ",\n".join(
    f"    {{ id: 'm{i}', tag: {js(tag)}, date: '', t: {js(ART[a]['title'])}, s: {js(desc)}, "
    f"src: '/eko/content/top-news-0{i}.webp', fb: 'clip', art: '{a}' }}"
    for i, (a, tag, desc) in enumerate(TOP_FIVE, 1)) + "\n  ];"

# ---------------------------------------------------------------------------------------
# Home › On the Conveyor: award titles; "Read more" opens the full story
# ---------------------------------------------------------------------------------------
AWARDS = ["award-top-employer", "award-et-shark", "award-pro-mfg", "award-bidadi-boiler"]
AWARD_COLS = ["lt-red", "lt-teal", "lt-ochre", "lt-red"]
AWARDS_JS = "[" + ", ".join(
    "{ ini: '', icon2: 'award', col: '%s', tag: 'Award', icon: 'award', html: %s }" % (
        AWARD_COLS[i % len(AWARD_COLS)],
        js(f"<strong>{ART[a]['kicker']}</strong> {ART[a]['title']} "
           f"<button class=\"eko-rm\" data-eko-read=\"{a}\">Read more</button>"))
    for i, a in enumerate(AWARDS)) + "]"

# ---------------------------------------------------------------------------------------
# Menu: third-party links from External_Links_Intranet.xlsx; everything else "Coming soon"
# ---------------------------------------------------------------------------------------
L = {
    "successfactors": "https://performancemanager10.successfactors.com/sf/goals?bplte_company=hindustancP&_s.crb=8cSXN%252fr1q9%252b5CaUljBiB5MMBmRp4DX2nMHHAyd3h9E4%253d",
    "acronyms": "https://hccbplcoke.sharepoint.com/sites/HCCBPL-MyOrganization/CSR%20Images%20%20photos/april%2023/Know%20your%20HCCB%20acronym_v9_14th%20oct.pdf?ga=1",
    "dayforce": "https://ess.dayforce.com/ACS",
    "hgs": "https://ess.hgsbs.com/sso/HCCBPL_IdP/saml_rec",
    "aprajitha": "https://login.simplianceglobal.com/sso_login/sso_login_native/",
    "beeforce": "https://app.beeforce.in/landing-page",
    "hrpolicies": "https://hccbplcoke.sharepoint.com/sites/HCCBPL-MyOrganization/Pages/HRAwarenessPolicies.aspx",
    "visitor": "https://app.happy-visitor.com/visitor_management/ssoEmployeeCreateVisit",
    "tallect": "https://coca-cola.tallect.com/home",
    "zyla": "https://navigo.zyla.in/",
    "kochat": "https://teams.microsoft.com/l/app/ce8c2c75-42fb-49b8-b4ba-57e9adc3ccb1?source=app-profile-card",
}


def item(t, icon, href=None, **kw):
    parts = [f"t: {js(t)}", f"icon: '{icon}'"]
    if href:
        parts += ["ext: true", f"href: {js(href)}"]
    for k, v in kw.items():
        parts.append(f"{k}: {js(v)}")
    return "{ " + ", ".join(parts) + " }"


DEPTS_JS = "const DEPTS = [\n" + ",\n".join([
    "  { id: 'hr', lbl: 'HR', icon: 'users', col: 'b-red', items: [" + ", ".join([
        item("HR policies", "doc", L["hrpolicies"]),
        item("HR portal (Aprajitha)", "link", L["aprajitha"]),
        item("SuccessFactors", "target", L["successfactors"]),
        item("Payroll (Dayforce)", "rupee", L["dayforce"]),
        item("Payroll ESS (HGS)", "rupee", L["hgs"]),
        item("Attendance (Beeforce)", "calendar", L["beeforce"]),
        item("Visitor management", "userplus", L["visitor"]),
        item("Celebrating You points (Tallect)", "award", L["tallect"]),
        item("Employee wellness (Zyla)", "heart", L["zyla"]),
        item("Internal job openings", "briefcase", soon=True),
        item("Employee referral", "users", soon=True)]) + "] }",
    "  { id: 'fin', lbl: 'Finance, procurement and compliance', icon: 'wallet', col: 'b-green', items: [" + ", ".join([
        item("Finance corner", "rupee", soon=True), item("Procurement", "cart", soon=True), item("Compliance policies", "shield", soon=True)]) + "] }",
    "  { id: 'conv', lbl: 'Conveyance and utilities', icon: 'card', col: 'b-orange', items: [" + ", ".join([
        item("Conveyance", "card", soon=True), item("Utilities", "key", soon=True)]) + "] }",
    "  { id: 'learn', lbl: 'Learning and external sites', icon: 'cap', col: 'b-yellow', items: [" + ", ".join([
        item("Know your HCCB acronyms", "book", L["acronyms"]),
        item("Learning and development site", "cap", soon=True), item("Work That Matters", "target", soon=True)]) + "] }",
    "  { id: 'comm', lbl: 'Community', icon: 'chat', col: 'b-teal', items: [" + ", ".join([
        item("Employee resource groups (Viva Engage)", "chat", soon=True)]) + "] }",
    "  { id: 'sup', lbl: 'Support', icon: 'chat', col: 'b-red', items: [" + ", ".join([
        item("KO Chat", "chat", L["kochat"]),
        "{ t: 'Contact support', icon: 'chat', xo: 'support' }",
        item("IT Support ticket", "monitor", soon=True), item("HR Helpdesk", "users", soon=True),
        "{ t: 'Give feedback', icon: 'mail', xo: 'feedback' }"]) + "] }",
]) + "\n];\n"

QL_JS = """const QL_ALL = {
  hrdesk: { t: 'HR Helpdesk', icon: 'chat', col: 'b-red', d: 'Coming soon', m: 'HR Helpdesk is coming soon', soon: true },
  it: { t: 'IT Support', icon: 'monitor', col: 'b-blue', d: 'Coming soon', m: 'IT Support is coming soon', soon: true },
  leave: { t: 'Attendance', icon: 'calendar', col: 'b-yellow', d: 'Beeforce', m: 'Opening Beeforce', href: %s },
  pay: { t: 'Payroll', icon: 'card', col: 'b-green', d: 'Dayforce', m: 'Opening Dayforce', href: %s },
  dir: { t: 'Directory', icon: 'user', col: 'b-teal', d: 'Coming soon', m: 'Directory is coming soon', soon: true },
  docs: { t: 'HR policies', icon: 'doc', col: 'b-soft', d: 'SharePoint', m: 'Opening HR policies', href: %s },
  learn: { t: 'Learning', icon: 'cap', col: 'b-orange', d: 'Coming soon', m: 'Learning is coming soon', soon: true },
  events: { t: 'Events', icon: 'calendar', col: 'b-blue', d: 'Upcoming calendar items', go: '/calendar' }
};""" % (js(L["beeforce"]), js(L["dayforce"]), js(L["hrpolicies"]))

# Shortcut button (bottom left): same destinations; bridge.js opens them
SHORTCUT_URLS = {"leave": L["beeforce"], "pay": L["dayforce"]}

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

BRAND_FILMS = [  # (video, label, title)
    (CDN + "MYSURU%202026%20Finale.mp4", "HCC film", "Mysuru 2026 Finale"),
    (CDN + "Project%20SHINE.mp4", "HCC film", "Project SHINE"),
    (CDN + "Velankanni.mp4", "HCC film", "Velankanni"),
]
BRAND_FILMS_JS = "".join(
    f'<button class="bc4 bcv eko-bv" data-eko-video="{u}" data-eko-title="{t}" draggable="false" aria-label="Play {l}: {t}">'
    f'<video class="im" src="{u}#t=1" muted playsinline preload="metadata" aria-hidden="true"></video>'
    f'<span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>'
    f'<span class="bc-l"><span>{l}</span><strong>{t}</strong></span></button>' for u, l, t in BRAND_FILMS)

PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>'

JS = [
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
    ("brand films", "27-app.js", "LIT:<div class=\"sl-track\">${BVIDS.map((v) => `<button class=\"bc4 bcv\" data-nh-yt=",
     lambda m: '<div class="sl-track">' + BRAND_FILMS_JS + '${BVIDS.map((v) => `<button class="bc4 bcv" data-nh-yt=', 1),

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
.eko-k7 .nhk7-scr{width:100%}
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
