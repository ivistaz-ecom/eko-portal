# Approved design → Next.js

The portal UI is the approved HTML design (currently **Home_v109.html**), imported as-is so every
page, image, animation and interaction matches it exactly. Sign-in stays with Microsoft 365.

**Is `design/` needed?** Yes, in the code repository: it is the source for everything HCC
supplied, and the importer rebuilds `public/eko/` from it. The live site never reads it (Next.js
only serves `public/`), so on the server it is just kept for the next import.

## Content: design/data/*.json

All the text, links and lists HCC changes live in plain JSON files in `design/data/`, one file
per subject. Each file starts with an `"_about"` line saying what it controls. Edit a file, then
run the importer and rebuild (`python3 design/import_design.py <Home_vNNN.html>`, then
`npm run build`).

| File | What it controls |
|---|---|
| `home.json` | Home banner video |
| `top-five.json` | Home › Top Five (story ids from `content/articles.json`, tab label, description) |
| `awards.json` | Home › On the Conveyor award stories |
| `erg-groups.json` | Home › Employee Resource Groups cards |
| `brand-films.json` | Home › On the Shelves & Screens films |
| `induction-videos.json` | Employee Tool Kit induction player (one entry = no chapter strip) |
| `links.json` | Every third-party site, by name |
| `menu.json` | Side menu groups (items point to `links.json` names or say `soon`) |
| `quick-links.json` | Quick links |
| `pages.json` | Page addresses (route -> slug) |
| `banners.json` | Page banners HCC supplied |
| `who-we-are.json` | Own / Grow / Win, Why now, Vision-values-behaviours |
| `value-stories.json` | Who we are › Values in action videos |
| `leadership.json` | CEO message of the month |
| `newsletters.json` | Toolkit › Newsletters |
| `downloads.json` | Which file each Toolkit / Brand Assets button downloads |
| `quiz.json` | Weekly brand quiz questions |

Long-form stories stay in `content/articles.json` (built from the Word files) and holidays in
`content/holidays-2026.json` (also used by the API).

## How it fits together

| Piece | What it does |
|---|---|
| `design/import_design.py` | Turns `Home_vNNN.html` into files under `public/eko/` (run it for every new design version) |
| `public/eko/img`, `public/eko/fonts` | Every image and font from the design, one file each (named by content hash) |
| `public/eko/vNNN/app.css` | All the design's styles, in order |
| `public/eko/vNNN/js/*.js` | All the design's scripts, in order (sample user "Alex Lopes" replaced by the signed-in employee) |
| `public/eko/vNNN/manifest.json` | List of the files above; `public/eko/current.json` says which version is live |
| `public/eko/vendor/` | GSAP 3.12.5, served locally instead of the CDN |
| `public/eko/bridge.js` | **Hand-written.** Connects the design to the real portal: Microsoft-only sign-in, real sign-out, saves first-visit details, photo and language |
| `components/eko/EkoApp.tsx` | Loads the design for the signed-in user |
| `app/(portal)/[...slug]/page.tsx` | One page for every portal URL (`/home`, `/about-us`, `/toolkit` ...) |
| `components/LoginForm.tsx` | The design's sign-in card (lg47), with both buttons going to Microsoft |

Pages have clean URLs: `/home`, `/about-us`, `/who-we-are`, `/what-we-do`, `/our-leadership`,
`/toolkit`, `/brand-assets`, `/news`, `/calendar`, `/holidays`, and so on. The list is `SLUGS` in
`design/overrides.py` (design route name -> slug). Moving between pages never reloads, the Back
button works, and old links such as `/home#/assets` redirect to `/brand-assets`.

## Importing a new design version (e.g. Home_v110.html)

```bash
cd frontend
python3 design/import_design.py /path/to/Home_v110.html   # or: npm run import-design -- /path/to/Home_v110.html
npm run build && pm2 restart eko-web
```

The importer prints a warning if it finds the sample name somewhere it could not replace, and
removes images and fonts from earlier imports that nothing uses any more.
Old version folders (`public/eko/v109/`) can be deleted once the new one is live. Re-running the
importer never touches `bridge.js`, the React files or the backend.

## HCC content on top of the design

Everything HCC supplied lives in `design/` and is re-applied on every import:

| File | What it holds |
|---|---|
| `design/overrides.py` | All content changes: Top Five headlines, banner video, ERG videos, Conveyor awards, menu links from *External_Links_Intranet.xlsx* (others say "Coming soon"), Brand Assets files, Toolkit icons, and two design fixes (Top Five deck, smooth scrolling) |
| `design/content/articles.json` | Full text of the news stories and awards shown in the "Read more" popups |
| `design/content/` | Images, Brand Assets files (`brand/`), Toolkit icons (`icons/`) |
| `design/build_articles.py` | Rebuilds `articles.json` from the Word files (`python3 design/build_articles.py /folder/with/docx`) |
| `design/content/preloader/` | The welcome animation (eKO trucks), shown after sign-in in a frame. `next.config.mjs` allows framing for this folder only |
| `design/content/films/` | Thumbnails for the three HCC films in On the Shelves & Screens (`BRAND_FILMS`) |
| `design/content/banners/` | Page banners HCC supplied (`BANNERS` in `overrides.py` says which page uses which) |
| `design/content/newsletters/` | Newsletter thumbnails; the links are `NEWSLETTERS` in `overrides.py` (Toolkit > Newsletters) |
| `design/content/values/` | Photos from the Vision, Values & Behaviours deck (Who we are page) |
| `design/content/downloads/` | Every file the Toolkit and Brand Assets buttons download. `DOWNLOAD_FILES` in `overrides.py` maps each button to a file name |
| `design/build_downloads.py` | Rebuilds the generated downloads: virtual backgrounds, LinkedIn banners, PowerPoint template, letterhead, Word header, email signature template |
| `design/content/holidays-2026.json` | HCCB Holiday list 2026, by office (same file as the backend's `app/data/holidays-2026.json`) |

**Downloads still to come from HCC.** Put these in `design/content/downloads/` with exactly these
names and the buttons start working after the next import and build: `TCCC-Unity-Headline-Regular.otf`,
`TCCC-Unity-Headline-Bold.otf`, `TCCC-Unity-Text-Regular.otf`, `TCCC-Unity-Text-Bold.otf`,
`TCCC-Unity-Font-Family.zip`, `HCC-Employee-Handbook-2026.pdf`, `HCC-Code-of-Conduct.pdf`,
`HCC-Leave-and-Attendance-Policy.pdf`, `HCC-POSH-Policy.pdf`, `HCC-IT-and-Data-Security-Guidelines.pdf`,
`HCC-Induction-Checklist.xlsx`, `HCC-Induction-Deck.pptx`. Until then those buttons say the file is coming soon.

**Weekly quiz.** `QUIZ_BANK` in `overrides.py` holds questions from the Coca-Cola brands FAQ;
three new ones show every Monday and the set repeats after five weeks. Add questions (multiples
of three) to make the cycle longer.

To add a "Visit website" button to a story, put the link in the `ARTICLES` list in
`build_articles.py`, re-run it, then run the importer.

After any change in `design/`, run the importer **and** `npm run build`: Next.js only serves
files that were in `public/` when it was built.

## What talks to the backend

| Design action | API call |
|---|---|
| Sign out (profile menu) | `POST /api/auth/logout` |
| First-visit popup, details step | `PATCH /api/users/me/profile` (name, designation, function, location) |
| First-visit popup, photo | `POST /api/users/me/photo` |
| First-visit popup, Finish / Skip | `PATCH /api/users/me/language` |
| Header language menu | `PATCH /api/users/me/language` |
| ERG "Join the group" popup | `POST /api/erg/requests`, `GET /api/erg/requests/mine` |
| Holidays (Home calendar, Calendar, `/holidays`) | `GET /api/holidays/me` (office from Azure; `?office=` when the person picks one) |
| Any click, typing or scrolling | `POST /api/auth/activity` (keeps the 1-day inactivity timer fair) |

Everything else in the design (news, events, leaders, brand assets, polls, quiz) is still the
design's sample content, stored in the browser. Moving each section to live data is the next step.
