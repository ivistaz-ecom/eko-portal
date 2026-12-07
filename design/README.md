# Approved design → Next.js

The portal UI is the approved HTML design (currently **Home_v109.html**), imported as-is so every
page, image, animation and interaction matches it exactly. Sign-in stays with Microsoft 365.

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
| `components/eko/EkoApp.tsx` | Loads the design for the signed-in user on `/home` |
| `components/LoginForm.tsx` | The design's sign-in card (lg47), with both buttons going to Microsoft |

Pages are hash routes, exactly as in the design: `/home#/home`, `/home#/about`, `/home#/leadership`,
`/home#/toolkit`, `/home#/assets`, `/home#/news`, `/home#/calendar`, and so on.

## Importing a new design version (e.g. Home_v110.html)

```bash
cd frontend
python3 design/import_design.py /path/to/Home_v110.html   # or: npm run import-design -- /path/to/Home_v110.html
npm run build && pm2 restart eko-web
```

The importer prints a warning if it finds the sample name somewhere it could not replace.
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
| Any click, typing or scrolling | `POST /api/auth/activity` (keeps the 1-day inactivity timer fair) |

Everything else in the design (news, events, leaders, brand assets, polls, quiz) is still the
design's sample content, stored in the browser. Moving each section to live data is the next step.
