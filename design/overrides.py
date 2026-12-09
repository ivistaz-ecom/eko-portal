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

BRAND_FILMS = [  # (video, label, title, thumbnail in design/content/films)
    (CDN + "MYSURU%202026%20Finale.mp4", "HCC film", "Mysuru 2026 Finale", "mysuru-2026-finale"),
    (CDN + "Project%20SHINE.mp4", "HCC film", "Project SHINE", "project-shine"),
    (CDN + "Velankanni.mp4", "HCC film", "Velankanni", "velankanni"),
]
BRAND_FILMS_JS = "".join(
    f'<button class="bc4 bcv eko-bv" data-eko-video="{u}" data-eko-title="{t}" draggable="false" aria-label="Play {l}: {t}">'
    f'<img class="im" src="/eko/content/films/{th}.webp" alt="" draggable="false">'
    f'<span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>'
    f'<span class="bc-l"><span>{l}</span><strong>{t}</strong></span></button>' for u, l, t, th in BRAND_FILMS)

PLAY_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>'

ERG_DATA = """    { id: 'e1', t: 'Book Club', img: '/eko/content/img/Book_Club.webp', alt: 'Three colleagues sitting together with books', icon: 'book', tag: 'Read, Relax, Connect', d: 'Love a good story? Join us to catch up with other book lovers to swap book recommendations and talk about what we\\u2019re reading. All genres\\u2014and all reading speeds\\u2014are welcome.', c: '#F49900' },
    { id: 'e2', t: 'Runners Club', img: '/eko/content/img/Runners_Club.webp', alt: 'Three runners stretching before a run', icon: 'hand', tag: 'Every Pace Welcome', d: 'Lace up with HCC teammates for group runs, register for local races, and exchange fitness tips. Whether you\\u2019re training for a marathon or just starting out, come get moving with like-minded people.', c: '#00A19A' },
    { id: 'e3', t: 'Green Team', img: '/eko/content/img/Green_Team.webp', alt: 'Volunteers planting saplings outdoors', icon: 'leaf', tag: 'Go Green', d: 'Join our volunteer programs, share your suggestions, and team up for local environmental cleanups\\u2014you\\u2019ll create a meaningful impact right in your community.', c: '#2F9E52' }"""


# ---------------------------------------------------------------------------
# Clean URLs: /about-us instead of /home#/about. The design's own route names stay
# internal; EKO_SLUG maps them to the slugs people see. Old #/ links still work.
SLUGS = {
    "home": "home", "about": "about-us", "who": "who-we-are", "what": "what-we-do",
    "ourHccb": "our-hcc", "leadership": "our-leadership", "leadOrg": "organisation-structure",
    "leadTeam": "leadership-team", "leadMsg": "leader-messages", "toolkit": "toolkit",
    "kitMsg": "welcome-message", "acronyms": "acronyms", "assets": "brand-assets",
    "news": "news", "local": "local-news", "calendar": "calendar", "community": "community",
    "life": "life-at-hcc", "say": "have-your-say", "games": "quizzes", "hr": "hr-services",
    "svc": "services", "locations": "presence-in-india", "search": "search",
    "functions": "functions", "isc": "integrated-supply-chain", "commercial": "commercial",
    "enabling": "enabling-functions", "holidays": "holidays",
}
import json as _json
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

# ---------------------------------------------------------------------------
# Who we are: Vision, Values & Behaviours (from Values_PPT.pdf)
VALUES_JS = r"""const VALS = [
    { k: 'Own', c: '#F50002', d: 'Act Like an Owner', img: '/eko/content/values/own.webp', bh: [['WOW our Consumers', ''], ['Ambition > Resources [A>R]', ''], ['Own the Short and the Long-term', '']] },
    { k: 'Grow', c: '#F49900', d: 'Courage to Grow', img: '/eko/content/values/grow.webp', bh: [['Think Big, Act Fast', ''], ['Express Authentically', ''], ['Champion Change', '']] },
    { k: 'Win', c: '#00A19A', d: 'Win Together', img: '/eko/content/values/win.webp', bh: [['Excel in Execution', ''], ['Develop and Care for Each Other', ''], ['Benefit Stakeholders and Society', '']] }
  ];
  function valDetail(i) {
    const v = VALS[i];
    const bh = v.bh.map((b, j) => { const w = b[0].split(' '); return `<li style="--j:${j}"><b>${j + 1}</b><span><em>${w[0]}</em> ${w.slice(1).join(' ')}</span></li>`; }).join('');
    return `<div class="eko-vstage" style="--c:${v.c}"><span class="eko-vnum" aria-hidden="true">${i + 1}</span><div class="eko-vhead"><div class="eko-vword" role="heading" aria-level="3">${v.k.toUpperCase()}</div><svg class="eko-smile" viewBox="0 0 320 70" aria-hidden="true"><path d="M14 12 Q160 96 306 12"/></svg><p class="eko-vtag">${v.d}</p></div><div class="eko-vbh"><span class="eko-vbh-k">Behaviours</span><ol>${bh}</ol></div></div>`;
  }"""
WHO_EXTRA = """<section class="eko-why"><div class="ab76-in eko-why-g"><figure><img src="/eko/content/values/why.webp" alt="A colleague standing beside a Sprite cooler in a store"></figure><div><span class="ab76-eyb">Why now</span><h2>Why we are updating our values now</h2><ol><li><b>01</b><div><h3>Higher ambition</h3><p>Our goal has moved beyond being just the best sales and distribution company.</p></div></li><li><b>02</b><div><h3>More eyes on us</h3><p>How we perform, decide &amp; behave will be seen by more people, and judged more closely, than ever before.</p></div></li><li><b>03</b><div><h3>A changing workforce</h3><p>Younger, more diverse teams expect clear values and leaders who model them.</p></div></li></ol></div></div></section><section class="eko-vvb"><div class="ab76-in"><span class="ab76-eyb">Vision, values and behaviours</span><h2>Vision, values and behaviours serve different purposes</h2><div class="eko-vvb-g"><article><div class="eko-vvb-t" role="heading" aria-level="3">Vision</div><b>Where we are going</b><p>Our long-term destination. It does not change frequently.</p></article><article><div class="eko-vvb-t" role="heading" aria-level="3">Values</div><b>What we stand for</b><p>The principles we hold to, including under pressure.</p></article><article><div class="eko-vvb-t" role="heading" aria-level="3">Behaviours</div><b>How we act</b><p>Observable, day-to-day actions. What we are measured on.</p></article></div><div class="eko-vvb-line"><span>Long-term, rarely changes</span><span>Lived every day</span></div></div></section>"""

# ---------------------------------------------------------------------------
# Toolkit + Brand Assets downloads. Button label (as the design names it) -> file in
# design/content/downloads/. Files marked "from HCC" are not generated: add them there.
DOWNLOAD_FILES = {
    # Brand Assets, generated by design/build_downloads.py
    "powerpoint template": "HCC-PowerPoint-Template.pptx",
    "corporate powerpoint template": "HCC-PowerPoint-Template.pptx",
    "word document header": "HCC-Word-Document-Header.docx",
    "letterhead": "HCC-Letterhead.docx",
    "standard template": "HCC-Email-Signature-Template.docx",
    "colour bar background": "HCC-Virtual-Background-Colour-Bar.jpg",
    "charcoal background": "HCC-Virtual-Background-Charcoal.jpg",
    "sunrise background": "HCC-Virtual-Background-Sunrise.jpg",
    "clean white background": "HCC-Virtual-Background-Clean-White.jpg",
    "colour bar banner": "HCC-LinkedIn-Banner-Colour-Bar.jpg",
    "refresh the nation banner": "HCC-LinkedIn-Banner-Refresh-the-Nation.jpg",
    "our people banner": "HCC-LinkedIn-Banner-Our-People.jpg",
    # from HCC (fonts are licensed; documents are owned by HR)
    "tccc unity headline regular": "TCCC-Unity-Headline-Regular.otf",
    "tccc unity headline bold": "TCCC-Unity-Headline-Bold.otf",
    "tccc unity text regular": "TCCC-Unity-Text-Regular.otf",
    "tccc unity text bold": "TCCC-Unity-Text-Bold.otf",
    "font family": "TCCC-Unity-Font-Family.zip",
    "employee handbook 2026": "HCC-Employee-Handbook-2026.pdf",
    "code of conduct": "HCC-Code-of-Conduct.pdf",
    "leave and attendance policy": "HCC-Leave-and-Attendance-Policy.pdf",
    "posh policy": "HCC-POSH-Policy.pdf",
    "it and data security guidelines": "HCC-IT-and-Data-Security-Guidelines.pdf",
    "induction checklist": "HCC-Induction-Checklist.xlsx",
    "induction deck": "HCC-Induction-Deck.pptx",
}
_dl_dir = Path(__file__).resolve().parent / "content" / "downloads"
if _dl_dir.is_dir():
    (_dl_dir / "index.json").write_text(_json.dumps({
        "map": DOWNLOAD_FILES,
        "files": sorted(p.name for p in _dl_dir.iterdir() if p.is_file() and p.name != "index.json"),
    }, indent=1), encoding="utf-8")

# ---------------------------------------------------------------------------
# Weekly brand quiz: 3 questions a week, rotating through this bank every Monday.
# Source: The Coca-Cola Company brands FAQ, https://www.coca-colacompany.com/about-us/faq/brands
QUIZ_BANK = [
    ("Coca-Cola Zero got a new name, look and recipe in the U.S. What is it called now?", ["Coca-Cola Zero Sugar", "Diet Coke", "Coca-Cola Light"], 0, "Coca-Cola Zero became Coca-Cola Zero Sugar: the taste of Coke with zero sugar and zero calories."),
    ("When did Coca-Cola Zero Sugar reach U.S. shelves nationwide?", ["August 2017", "March 2012", "January 2021"], 0, "It reached U.S. shelves nationwide in August 2017."),
    ("Which of these is The Coca-Cola Company's sparkling mineral water brand?", ["Topo Chico", "Fresca", "Fuze Tea"], 0, "Topo Chico Sparkling Mineral Water, plus the flavored Topo Chico Sabores line."),
    ("How much added sugar is there in Topo Chico Sabores?", ["None", "A teaspoon per can", "The same as a regular soda"], 0, "Topo Chico Sabores has no added sugars."),
    ("Which flavor pairing is part of Topo Chico Sabores?", ["Lime with Mint Extract", "Mango with Chili", "Apple with Cinnamon"], 0, "The pairings are Lime with Mint, Blueberry with Hibiscus and Tangerine with Ginger."),
    ("What makes club soda different from sparkling water?", ["Added mineral salts", "Added sugar", "It has no bubbles"], 0, "Club soda is sparkling water with mineral salts, which give it a slightly salty or tangy taste."),
    ("Are sparkling water and carbonated water the same thing?", ["Yes, only the source of the bubbles differs", "No, carbonated water is sweetened", "No, sparkling water is always flavored"], 0, "They are the same; the only difference is whether the carbonation is natural or added."),
    ("Which brand born in India is one of the company's billion-dollar sparkling soft drinks?", ["Thums Up", "Limca", "Kinley"], 0, "Thums Up sits alongside Coca-Cola, Sprite and Fanta among the billion-dollar sparkling brands."),
    ("Which mango drink is a billion-dollar brand for The Coca-Cola Company?", ["Maaza", "Rimzim", "Kinley"], 0, "Maaza is in the juice, value-added dairy and plant-based group of billion-dollar brands."),
    ("Which of these is a no-calorie option?", ["Sprite Zero", "Fanta Orange", "Maaza"], 0, "Sprite Zero is one of the low and no-calorie options, with Diet Coke and Coca-Cola Zero Sugar."),
    ("fairlife is a billion-dollar brand in which group?", ["Juice, dairy and plant-based", "Sparkling soft drinks", "Water and sports drinks"], 0, "fairlife is in the juice, value-added dairy and plant-based group."),
    ("Which of these is a coffee brand in the billion-dollar portfolio?", ["Costa", "Fresca", "Aquarius"], 0, "Costa (and Georgia) are the coffee brands; Aquarius is a sports drink and Fresca a soft drink."),
    ("Which still waters does the company suggest trying?", ["Dasani, smartwater and vitaminwater", "Thums Up, Sprite and Fanta", "Costa, Georgia and Gold Peak"], 0, "Dasani, smartwater and vitaminwater are its still waters and water beverages."),
    ("Besides sodas, what else does The Coca-Cola Company make?", ["Water, dairy, juices, teas and coffees", "Only colas", "Only bottled water"], 0, "It calls itself a total beverage company: still and sparkling drinks, water, dairy, juices, sports and plant-based drinks, teas and coffees."),
    ("Powerade belongs to which billion-dollar group?", ["Water, sports, coffee and tea", "Sparkling soft drinks", "Juice and dairy"], 0, "Powerade sits with BODYARMOR, Dasani and Costa in the water, sports, coffee and tea group."),
]
QUIZ_JS = "const QUIZ_BANK = " + _json.dumps([{"q": q, "opts": o, "ans": a, "why": w} for q, o, a, w in QUIZ_BANK]) + """;
const QUIZ_WEEK = Math.floor((Date.now() / 864e5 + 3) / 7); window.EKO_QUIZ_WEEK = QUIZ_WEEK;  // changes every Monday
const QUIZ = (() => { const n = QUIZ_BANK.length, sets = Math.floor(n / 3), k = (QUIZ_WEEK % sets) * 3; return QUIZ_BANK.slice(k, k + 3).map((x, j) => { const r = (QUIZ_WEEK + j + k) % x.opts.length; const opts = x.opts.slice(r).concat(x.opts.slice(0, r)); return { q: x.q, opts, ans: (x.ans - r + opts.length) % opts.length, why: x.why }; }); })();"""

# ---------------------------------------------------------------------------
# Page banners HCC supplied (design route -> [image, object-position, colour wash]).
# The design had two scripts both setting the banner photo (v85 and v86); they kept
# undoing each other, so the photo flickered. v86 now owns the photo on every page.
BANNERS = {
    "who": ["/eko/content/banners/who-we-are.webp", "right center", "narrow"],
    "leadOrg": ["/eko/content/banners/organisation-structure.webp", "right center", "narrow"],
}
BANNERS_JS = "".join(f"PIC[{_json.dumps(k)}] = {_json.dumps(v)}; " for k, v in BANNERS.items()) + r"""window.__bn86 = PIC;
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

# Toolkit: Newsletters (Google Drive links)
NEWSLETTERS = [
    ("Quality Chronicles · Issue 2", "How Goblej cut consumer complaints by more than 70%", "quality-chronicles-goblej", "https://drive.google.com/file/d/1fQTkqpf8Aei_C2GQrawpUhsUNCkWNpm0/view"),
    ("She Thrives · Newsletter 2026", "Women in Supply Chain: cover story, frontline stories and women leads", "she-thrives-2026", "https://drive.google.com/file/d/14FxGXMPXW1KZwZiY1-QLmVBNYpnhX9n1/view"),
    ("She Thrives · Q2 2026", "Quarterly edition celebrating women across our integrated supply chain", "she-thrives-q2", "https://drive.google.com/file/d/1ANeRdqqx64-ggQ_FjZg8QBVGei4pnmGo/view"),
    ("She Thrives · Warehouse Champion", "Women in Supply Chain: on the warehouse floor", "she-thrives-warehouse-champion", "https://drive.google.com/file/d/1AspZg3nuB9dm8cdLCNKtt1lmdTaByLft/view"),
    ("Quality Chronicles · Issue 3", "How Avinya improved pulp quality and consistency in Minute Maid Pulpy Orange", "quality-chronicles-pulpy-orange", "https://drive.google.com/file/d/1_Fjbvd7GylXYnsdlFvBe-1Em3wreorvN/view"),
    ("Quality Chronicles", "How Vijayawada fixed the closure mold issue", "quality-chronicles-closure-mold", "https://drive.google.com/file/d/1M42L8tLfLlnkDJfy9FDPE9Q7P7k5-sbv/view"),
]
_ARW = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>'
NEWS_HTML = ('<section class="rv tk-sec" id="tk-newsletters">${secH(\'Newsletters\', { chip: \'%d issues\', sub: \'Quality Chronicles and She Thrives. Each opens on Google Drive.\' })}<div class="eko-nl">' % len(NEWSLETTERS)
    + "".join(f'<a class="eko-nl-c" href="{u}" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/{f}.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>{k}</small><strong>{t}</strong><span class="eko-nl-go">Read on Google Drive {_ARW}</span></span></a>' for k, t, f, u in NEWSLETTERS)
    + '</div></section>')

# Who we are: values stories (videos on the HCC CDN; each opens in the video popup)
VALUE_STORIES = [("Avinash", "HCCB_Avinash_Leaders%20Story.mp4", "Leader’s story"), ("Bratin", "HCCB_Bratin_Story_v1.mp4", ""), ("Girish", "HCCB_Girish_Story.mp4", ""),
    ("Harsh", "HCCB_Harsh_Story_v1.mp4", ""), ("Hemant", "HCCB_Hemant_Story_v1.mp4", ""), ("Himanshu", "HCCB_Himanshu_Story_v1.mp4", ""),
    ("Pooja", "HCCB_Pooja_Story_v1.mp4", ""), ("Ritesh", "HCCB_Ritesh_Story_v1.mp4", ""), ("Shalini", "HCCB_Shalini_Story_v1.mp4", ""),
    ("Sunaina", "HCCB_Sunaina_Story_v1.mp4", ""), ("Vinay", "HCCB_Vinay_Story_v1.mp4", ""), ("Yogi", "HCCB_Yogi_Story_v1.mp4", "")]
_VS = "https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/"
_PLAY = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>'
_CHEV = lambda d: f'<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="{"M15 6l-6 6 6 6" if d < 0 else "M9 6l6 6-6 6"}"/></svg>'
WHO_STORIES = ('<section class="eko-vs"><div class="ab76-in"><div class="eko-vs-h"><div><span class="ab76-eyb">Values in action</span><h2>Our people, our values</h2>'
    '<p>Twelve colleagues on what Own, Grow and Win look like in their work.</p></div>'
    f'<div class="eko-vs-nav"><button type="button" data-eko-scroll="-1" aria-label="Previous stories">{_CHEV(-1)}</button><button type="button" data-eko-scroll="1" aria-label="More stories">{_CHEV(1)}</button></div></div>'
    '<div class="eko-vs-row" data-eko-row>'
    + "".join(f'<button type="button" class="eko-vs-c" data-eko-video="{_VS}{f}" data-eko-title="{n}’s story"><span class="eko-vs-im"><video src="{_VS}{f}#t=2" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video><span class="eko-vs-play">{_PLAY}</span></span><span class="eko-vs-n"><strong>{n}</strong><small>{k or "Values story"}</small></span></button>' for n, f, k in VALUE_STORIES)
    + '</div></div></section>')

JS = [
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
     "Every bottle we ship starts with someone on this team. Let’s keep raising the bar, together.", 3),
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


/* Preloader: eKO trucks animation */
.eko-pre{position:fixed;inset:0;z-index:2147483000;background:#F3EFE5;overflow:hidden;will-change:transform}
.eko-pre iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#F3EFE5}
.eko-pre-skip{position:absolute;right:clamp(16px,3vw,36px);bottom:clamp(18px,4vh,40px);z-index:2;display:inline-flex;align-items:center;gap:8px;padding:11px 20px;border-radius:999px;border:1px solid rgba(210,0,0,.35);background:rgba(255,255,255,.82);backdrop-filter:blur(6px);color:#D20000;font:600 15px/1 inherit;cursor:pointer;transition:background .2s}
.eko-pre-skip:hover,.eko-pre-skip:focus-visible{background:#fff;outline:2px solid #D20000;outline-offset:2px}
.eko-pre-bar{position:absolute;left:0;right:0;top:0;height:4px;z-index:2;background:rgba(210,0,0,.12)}
.eko-pre-bar span{display:block;height:100%;background:#D20000;transform-origin:0 50%}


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
