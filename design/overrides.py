"""
Content changes HCC asked for on top of the approved design. import_design.py applies these
after every import, so they survive new design versions. If a future design changes the code
around one of them, the importer prints a warning naming the override that no longer matched.

Files in design/content/ are copied to public/eko/content/ and referenced as /eko/content/<name>.
"""

CDN = "https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/"

# (name, file the code lives in, regex, replacement, expected number of matches)
JS = [
    # --- Home › Top Five: the five supplied images, in order 01–05 -------------------------
    # (also drops "loc", which would otherwise make the design use its own local photo)
    *[(f"top-five image {i}", "27-app.js",
       rf"(\{{ id: 'm{i}', [^\n]*?)src: '[^']*'((?:, loc: '[^']*')?)",
       rf"\1src: '/eko/content/top-news-0{i}.webp'", 1) for i in range(1, 6)],

    # --- Home › Top Five: fix in the design's v106 phone deck -------------------------------
    # On desktop it "undid" its phone layout every time anything on the page changed: it
    # removed the deck's --n (collapsing the scroll length from 5 screens to ~80px) and wiped
    # the scroll animation's card styles, so the fanned-card animation flickered or never ran.
    # Now it only undoes cards it actually laid out for phones, and leaves --n alone.
    ("top-five desktop deck (cards)", "52-v106.js",
     r"QA\('\.nhn-card', root\)\.forEach\(\(x\) => \{ \['transform', 'opacity', 'z-index'",
     "QA('.nhn-card', root).forEach((x) => { if (!x._f107) return; ['transform', 'opacity', 'z-index'", 1),
    ("top-five desktop deck (height)", "52-v106.js",
     r"root\.style\.removeProperty\('--n'\); return;", "return;", 1),

    # --- Home › banner: one video only (Home page.mp4) --------------------------------------
    ("banner video", "27-app.js",
     r"const HERO_VIDS = \[\n.*?\n  \];",
     "const HERO_VIDS = [\n    { src: '" + CDN + "Home%20page.mp4', poster: 'hero2', t: 'Inside HCC, on film', k: 'Featured video 01' }\n  ];", 1),

    ("banner video counter", "27-app.js", r"<small>Video \$\{i \+ 1\}/\$\{HERO_VIDS\.length\}</small>",
     "<small>${HERO_VIDS.length > 1 ? `Video ${i + 1}/${HERO_VIDS.length}` : 'Video'}</small>", 1),
    ("banner video dots", "27-app.js", r'<div class="hv47-d" role="group"',
     "<div class=\"hv47-d\"${HERO_VIDS.length > 1 ? '' : ' hidden'} role=\"group\"", 1),

    # --- Home › Employee Resource Groups: a video on each card -------------------------------
    ("ERG video 1", "40-v85.js", r"(\{ id: 'e1', t: 'Book Club', )", r"\1vid: '" + CDN + "MYSURU%202026%20Finale.mp4', ", 1),
    ("ERG video 2", "40-v85.js", r"(\{ id: 'e2', t: 'Inclusion and Accessibility', )", r"\1vid: '" + CDN + "Project%20SHINE.mp4', ", 1),
    ("ERG video 3", "40-v85.js", r"(\{ id: 'e3', t: 'Green Team', )", r"\1vid: '" + CDN + "Velankanni.mp4', ", 1),
    ("ERG card media", "40-v85.js",
     r'<div class="v85-ec-im">\$\{im\(e\.img, e\.alt\)\}',
     '<div class="v85-ec-im">${e.vid ? `<video class="im eko-vid" src="${e.vid}" poster="${IMG[e.img]}" muted loop playsinline preload="none" data-eko-autoplay aria-label="${esc(e.t)} video"></video>` : im(e.img, e.alt)}', 1),
]

# Appended to app.css
CSS = """
/* ---- content overrides (design/overrides.py) ---- */
/* Scroll animations: in the design file every image is embedded, so the page never re-measures
   while you scroll. Here images arrive as you scroll; re-measuring during a *smooth* scroll gives
   ScrollTrigger wrong start/end points (Top Five deck started/ended in the wrong place).
   Buttons that scroll on purpose still pass behavior:'smooth' themselves. */
html{scroll-behavior:auto!important}
html body .v85-ec-im>video.eko-vid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:18px;display:block;background:#EFE7E1}
.hv47-d[hidden]{display:none!important}
.nhn-card img[src^="/eko/content/top-news-"]{object-fit:cover;object-position:center top}
"""
