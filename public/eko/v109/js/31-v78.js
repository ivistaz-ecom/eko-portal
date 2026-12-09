
/* =====================================================================
   v78 (includes v77, v76): About page back to its own content around the
   truck road; the road moves one milestone per scroll; tighter section
   spacing; calmer organisation tree; leadership portrait; nav spacing.
   ---------------------------------------------------------------------
   v77 (includes v76): supplied photos on About, Leadership and Messages;
   GSAP-driven truck road with a closing "Today" hoarding; Organisation
   structure opens down to departments, locations and teams; calmer
   function pages; even button padding; quieter menu icons.
   ---------------------------------------------------------------------
   v76
   1) Sign-in: the Maaza photograph replaces the Sprite photograph.
   2) About us: content from hindustancoca-cola.com/about-us, a truck that
      drives the milestones in as you scroll.
   3) Who we are: open editorial layout instead of boxes.
   4) Organisation structure: the full top-down tree, down to teams and places.
   5) Type: brand fonts, calmer weights, no text below 12px.
   6) Inner pages: inertia scrolling and section reveals.
   ===================================================================== */
(function () {
  const A = window.EKO_V76 || {};
  const V7 = window.EKO_V77 || {};
  /* leadership photographs supplied for v77 */
  try {
    const L7 = (id) => LEAD.find((x) => x.id === id);
    ['gc', 'cco', 'chro'].forEach((id) => { const x = L7(id); if (x && V7[id]) x.src = V7[id]; });
    if (V7.ceo && LEAD[0]) { LEAD[0].src = V7.ceo; LEAD[0].img = ''; }
  } catch (e) { /* ignore */ }
  const reduce = () => (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (typeof S !== 'undefined' && S.motion === false);
  const MEDIA = 'https://media.hindustancoca-cola.com/';
  const H = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 1. sign-in photograph ---------- */
  function loginPhoto() {
    const i = document.querySelector('.login .lg47-img'); if (!i || !A.login) return;
    if (i.getAttribute('src') !== A.login) { i.setAttribute('src', A.login); i.setAttribute('alt', 'A colleague holding a Maaza festive pack'); }
  }
  if (typeof window.renderLogin === 'function') { const base = window.renderLogin; window.renderLogin = function () { base.apply(this, arguments); loginPhoto(); }; }
  new MutationObserver(loginPhoto).observe(document.body, { childList: true, subtree: true });
  loginPhoto();

  /* ---------- 2. About us ---------- */
  const mimg = (y, f) => V7['m' + y] || (MEDIA + f);
  const MILES = [
    ['1997', 'Company incorporated', 'Our company was incorporated, marking the beginning of the The Coca-Cola Company’s re-entry journey in India', 'DSC_03127_8b64964171.webp', 'Colourful Coca-Cola branded kiosk'],
    ['2000', 'Beginning commercial production', 'Commercial production began at Khurda, Odisha. We also established a bottling unit at Wada, Maharashtra where Kinley was launched.', '2000_0be69da525.webp', 'Packaged water bottles moving on a production line'],
    ['2014', 'Introducing Coke Zero', 'Coke Zero was launched in India. We established a new bottling unit at Bidadi, Karnataka', 'DSC_03029_1_be513b29d8.webp', 'Coca-Cola cans moving on a canning line'],
    ['2016', 'Innovating for greater access', 'The ASSP (Affordable Small Sparkling Package) line was established at Ameenpur, Telangana', 'RRR_3463_fc721d1f6b.webp', 'Fanta bottles being filled on the production line'],
    ['2018', 'The launch of Monster', 'Monster was launched in India, expanding the portfolio into energy under sparkling beverages', 'Monster_edited_592cf7522f.webp', 'Hand picking a Monster Energy can from a cooler'],
    ['2022', 'Strengthening our manufacturing network', 'We established a new bottling unit in Siddipet, Telangana', 'DSC_02649_6390d01488.webp', 'Exterior of an HCCB manufacturing facility'],
    ['2023', 'Making more choices accessible', 'We marked 25 years of operations in India, with a portfolio spanning 37 products across four beverage categories', 'DSC_02639_1_e4a2b9625a.webp', 'Retail partner arranging drinks in a Coca-Cola cooler'],
    ['2025', 'A new chapter in our journey', 'Jubilant Beverages Limited acquired a 40% stake in the company', 'DSC_06877_6f54b30e09.webp', 'Staff serving Coca-Cola from a fountain dispenser']
  ];
  const AWARDS = [
    ['mahatma_award_19ef1df8cd.webp', 'Mahatma Award 2026 for CSR Excellence', 'While we are proud of this milestone, we know that creating lasting impact is an ongoing journey.'],
    ['csr_times_award_0a67eac124.webp', 'CSR TIMES Award 2026 ‘Silver Award’ in the Integrated Community Development category at 13th National CSR & ESG Summit', ''],
    ['Communi_Con_218cd1eff5.webp', 'Communicon Awards 2026 \'Gold\' for its GreenSweep initiative', '', V7.aw3]
  ];
  /* a sparse skyline: a few buildings, drawn once */
  function skyline(seed, n, hMin, hMax, fill, win) {
    let s = seed; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    let x = 0, out = '';
    for (let i = 0; i < n; i++) {
      const w = 60 + r() * 110, h = hMin + r() * (hMax - hMin), gap = 40 + r() * 160; x += gap;
      out += `<rect x="${x.toFixed(0)}" y="${(300 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="3" fill="${fill}"/>`;
      if (win) { for (let wy = 300 - h + 18; wy < 290; wy += 26) for (let wx = x + 12; wx < x + w - 14; wx += 22) if (r() > 0.45) out += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="8" height="12" rx="1.5" fill="${win}"/>`; }
      if (r() > 0.7) out += `<rect x="${(x + w / 2 - 2).toFixed(0)}" y="${(300 - h - 22).toFixed(0)}" width="4" height="22" fill="${fill}"/>`;
      x += w;
    }
    return { svg: `<svg viewBox="0 0 ${x.toFixed(0)} 300" preserveAspectRatio="xMinYMax meet" aria-hidden="true">${out}</svg>`, w: x };
  }
  function pageAbout76() {
    const far = skyline(7, 18, 90, 220, '#F4DCD3', null), near = skyline(19, 12, 70, 170, '#EBC9BE', '#F7E4DC');
    const JRx = (typeof JR !== 'undefined' && JR) || [['What we believe', 'Own, Grow, Win'], ['How we work', 'Superlative execution, every day'], ['Growing together', 'People, partners and communities'], ['What’s next', 'Making more choices accessible']];
    const bp = (typeof BOILER !== 'undefined') ? BOILER : '';
    return `${crumbs('Our HCC', 'About us')}${pageHero('qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'About us', 'Hindustan Coca-Cola', 'Bringing refreshing moments to millions of consumers across Southern and Western India.')}
    <section class="ab78-who ab76-sec" aria-labelledby="ab78-who-h">
      <div class="ab76-in ab78-who-g">
        <div class="ab78-who-l"><span class="ab76-eyb">Who we are</span><h2 id="ab78-who-h">We are the largest non-alcoholic ready-to-drink (NARTD) beverage company in India<sup>*</sup></h2></div>
        <div class="ab78-who-r"><p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, Juice and Energy beverages. Our portfolio includes iconic brands from The Coca-Cola Company and Monster.</p>
          <button class="bt bt-o sm ab78-copy" data-act="copyText" data-txt="${H(bp)}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button></div>
      </div>
      <dl class="ab76-in ab78-st">${[['1997', 'Incorporated'], ['37', 'Products'], ['4', 'Beverage categories'], ['25+', 'Years in India']].map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
      <div class="ab76-in"><button class="ab76-film ab78-film" data-act="modal" data-type="video" aria-label="Play the corporate video">${im('video', 'A leader speaking in an interview')}<span class="ab76-pl" aria-hidden="true">${ic('play', 28)}</span><span class="ab76-ft"><span>Corporate video</span><strong>Hindustan Coca-Cola, the corporate film</strong></span></button></div>
    </section>

    <section class="ab78-jr" aria-labelledby="ab78-jr-h">
      <div class="ab76-in ab78-jr-g">
        <div class="ab78-jr-h"><span class="ab76-eyb">Our journey</span><h2 id="ab78-jr-h">On the road to making what’s next possible</h2><p>Our journey is shaped by what we believe, how we work and the future we want to create. We’re committed to growing together with our people, partners and communities, creating value and finding meaningful ways to make a difference along the way.</p></div>
        <ol class="ab78-jr-l">${JRx.map((x, i) => `<li style="--i:${i}"><span class="ab78-n">0${i + 1}</span><span class="ab78-dot" aria-hidden="true"></span><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol>
      </div>
    </section>

    <section class="ab76-road" style="--n:${MILES.length + 1}" aria-labelledby="ab76-road-h">
      <div class="ab76-pin">
        <header class="ab76-road-h ab76-in">
          <div><span class="ab76-eyb">Our journey</span><h2 id="ab76-road-h">Milestones That Shaped Our Growth</h2></div>
          <ol class="ab76-years" aria-label="Jump to a year">${MILES.map((m, i) => `<li><button data-ab76-go="${i}" aria-label="${m[0]}: ${H(m[1])}">${m[0]}</button></li>`).join('')}<li><button data-ab76-go="${MILES.length}" aria-label="Today: Still on the road to making what’s next possible.">Today</button></li></ol>
        </header>
        <div class="ab76-scene" aria-hidden="false">
          <div class="ab76-sun" aria-hidden="true"></div>
          <div class="ab76-city far" data-w="${far.w}" aria-hidden="true">${far.svg}${far.svg}</div>
          <div class="ab76-city near" data-w="${near.w}" aria-hidden="true">${near.svg}${near.svg}</div>
          <ol class="ab76-world">${MILES.map((m, i) => `<li class="ab76-fly" style="--i:${i}" data-i="${i}"><article><figure><img src="${mimg(m[0], m[3])}" alt="${H(m[4])}" loading="lazy"></figure><div class="ab76-fly-tx"><b>${m[0]}</b><h3>${m[1]}</h3><p>${m[2]}</p></div></article><span class="ab76-pole" aria-hidden="true"></span></li>`).join('')}<li class="ab76-fly ab77-today" style="--i:${MILES.length}" data-i="${MILES.length}"><article><div class="ab77-board"><b>Today</b><p>Still on the road to making what’s next possible.</p></div></article><span class="ab76-pole" aria-hidden="true"></span><span class="ab76-pole p2" aria-hidden="true"></span></li></ol>
          <div class="ab76-tarmac" aria-hidden="true"><i class="ab76-lane"></i></div>
          <div class="ab76-truck" aria-hidden="true"><img src="${A.truck || ''}" alt=""><i class="ab76-dust"></i></div>
        </div>
        <p class="ab76-hint ab76-in" aria-hidden="true">Scroll to drive through the years</p>
      </div>
    </section>

`;
  }
  ROUTES.about = pageAbout76;

  /* the drive: one number (0 to 1) moves the world past the truck.
     With GSAP present, ScrollTrigger scrubs that number so the motion is
     smoothed and eased; without it, the page scroll drives it directly. */
  let road = null, st = null;
  function roadInit() {
    if (st) { try { st.kill(); } catch (e) { /* ignore */ } st = null; }
    const sec = document.querySelector('.ab76-road'); if (!sec) { road = null; return; }
    road = { sec, world: sec.querySelector('.ab76-world'), flys: [...sec.querySelectorAll('.ab76-fly')], far: sec.querySelector('.ab76-city.far'), near: sec.querySelector('.ab76-city.near'), lane: sec.querySelector('.ab76-lane'), truck: sec.querySelector('.ab76-truck'), yrs: [...sec.querySelectorAll('[data-ab76-go]')], last: -1, p: 0 };
    sec.addEventListener('click', (e) => { const b = e.target.closest('[data-ab76-go]'); if (!b) return; roadGo(+b.dataset.ab76Go); });
    if (window.gsap && window.ScrollTrigger && !reduce()) {
      try {
        gsap.registerPlugin(ScrollTrigger);
        const proxy = { p: 0 };
        const tw = gsap.to(proxy, { p: 1, ease: 'none', paused: true, onUpdate: () => roadRender(proxy.p) });
        st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, animation: tw, invalidateOnRefresh: true, snap: matchMedia('(pointer: coarse)').matches ? { snapTo: 1 / (road.flys.length - 1), duration: { min: 0.35, max: 0.9 }, delay: 0.05, ease: 'power2.inOut' } : false });
        road.gsap = true; ScrollTrigger.refresh();
        gsap.to(road.truck.querySelector('img'), { y: -1.6, duration: 0.18, ease: 'sine.inOut', repeat: -1, yoyo: true });
      } catch (e) { road.gsap = false; }
    }
    roadRender(roadP());
  }
  /* one scroll, one milestone: inside the road, a wheel or key press moves to the next stop */
  let stepping = false;
  function roadStops() { const n = road.flys.length; const top = road.sec.getBoundingClientRect().top + scrollY; const span = road.sec.offsetHeight - innerHeight; return { n, top, span, at: (i) => top + span * (i / (n - 1)) }; }
  function roadGo(i) {
    const R = roadStops(); i = Math.max(0, Math.min(R.n - 1, i)); const to = R.at(i) + 1; const from = scrollY; stepping = true;
    if (window.gsap) { const o = { y: from }; gsap.to(o, { y: to, duration: 0.95, ease: 'power2.inOut', onUpdate: () => window.scrollTo({ top: o.y, behavior: 'instant' }), onComplete: () => { setTimeout(() => { stepping = false; }, 120); } }); }
    else { window.scrollTo({ top: to, behavior: 'smooth' }); setTimeout(() => { stepping = false; }, 800); }
  }
  function roadIndex() { const R = roadStops(); return Math.round(Math.max(0, Math.min(1, (scrollY - R.top) / Math.max(1, R.span))) * (R.n - 1)); }
  function inRoad(dir) { if (!road || !road.sec.isConnected || reduce()) return false; const R = roadStops(); const y = scrollY; if (dir > 0) return y >= R.top - 4 && y < R.at(R.n - 1) - 2; return y > R.top + 2 && y <= R.at(R.n - 1) + 4; }
  document.addEventListener('wheel', (e) => {
    if (!road || Math.abs(e.deltaY) < 2 || e.ctrlKey) return; const dir = e.deltaY > 0 ? 1 : -1;
    if (!inRoad(dir)) return; e.preventDefault(); e.stopImmediatePropagation(); if (stepping) return; roadGo(roadIndex() + dir);
  }, { passive: false, capture: true });
  document.addEventListener('keydown', (e) => {
    if (!road || !/^(ArrowDown|ArrowUp|PageDown|PageUp| )$/.test(e.key) || e.target.closest('input,textarea,select')) return; const dir = /Down|PageDown| /.test(e.key) ? 1 : -1;
    if (!inRoad(dir)) return; e.preventDefault(); if (!stepping) roadGo(roadIndex() + dir);
  }, true);
  function roadP() { const r = road.sec.getBoundingClientRect(); const span = Math.max(1, road.sec.offsetHeight - innerHeight); return Math.max(0, Math.min(1, -r.top / span)); }
  function roadFrame() { if (!road || !road.sec.isConnected || road.gsap) return; roadRender(roadP()); }
  function roadRender(p) {
    if (!road || !road.sec.isConnected) return;
    const n = road.flys.length; const vw = road.sec.clientWidth;
    const mob = vw < 760; const gap = mob ? vw * 0.84 : Math.max(400, Math.min(580, vw * 0.4));
    const tr = road.truck.getBoundingClientRect(), sr = road.sec.getBoundingClientRect();
    const start = mob ? vw * 0.13 : (tr.right - sr.left) + vw * 0.03;
    /* each stop holds beside the truck for a moment before the next rolls in */
    const t = p * (n - 1); const i0 = Math.min(n - 1, Math.floor(t)); let fr = t - i0; fr = fr * fr * (3 - 2 * fr);
    const q = Math.min(n - 1, i0 + fr); const x = -q * gap;
    road.world.style.setProperty('--gap', gap + 'px'); road.world.style.setProperty('--start', start + 'px');
    road.world.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
    road.lane.style.backgroundPositionX = `${(x * 1.15).toFixed(1)}px`;
    road.far.style.transform = `translate3d(${(x * 0.16).toFixed(1)}px,0,0)`;
    road.near.style.transform = `translate3d(${(x * 0.4).toFixed(1)}px,0,0)`;
    const k = Math.round(q);
    if (k !== road.last) {
      road.last = k;
      road.flys.forEach((f, i) => { f.classList.toggle('on', i === k); f.classList.toggle('past', i < k); });
      road.yrs.forEach((b, i) => { b.classList.toggle('on', i === k); b.classList.toggle('past', i < k); if (i === k) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    }
    road.sec.style.setProperty('--p', p.toFixed(4));
    const moving = Math.abs(p - road.p) > 0.0004; road.p = p;
    road.truck.classList.toggle('moving', moving);
  }

  /* ---------- 3. Who we are ---------- */
  function pageWho76() {
    const vals = [['Own', 'We take responsibility, act like owners and keep our promises.', '#F50002'], ['Grow', 'We keep learning and help our people, partners and communities grow with us.', '#FD6310'], ['Win', 'We win together, with superlative execution in every market.', '#2F9E52']];
    const bh = [['Act like owners', 'Fix the small thing on the line before it becomes a big thing.'], ['Be curious', 'Ask why twice, then try a better way.'], ['Empower people', 'Give your team the call, and back them when they make it.'], ['Win together', 'Share the credit across plants, sales and support teams.']];
    return `${crumbs('Our HCC', 'Who we are')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'Who we are', 'Our vision, our values and how we behave every day.')}
    <section class="wh76-vis"><div class="ab76-in wh76-vis-g"><span class="ab76-eyb">Our vision</span><blockquote>To be India’s most <em>celebrated</em> beverage company</blockquote><p>Providing access to all refreshing moments for our consumers while creating sustainable value for our employees, customers and stakeholders through superlative execution.</p></div></section>
    <section class="wh76-val"><div class="ab76-in"><span class="ab76-eyb">Our values</span><h2>Three words we live by</h2>
      <ol class="wh76-vl">${vals.map((v, i) => `<li style="--c:${v[2]}"><span class="wh76-n">0${i + 1}</span><b>${v[0]}<i>.</i></b><p>${v[1]}</p></li>`).join('')}</ol></div></section>
    <section class="wh76-bh"><div class="ab76-in wh76-bh-g"><div class="wh76-bh-h"><span class="ab76-eyb">Our behaviours</span><h2>What it looks like, day to day</h2></div>
      <ol class="wh76-bl">${bh.map((b, i) => `<li><span class="wh76-n">0${i + 1}</span><h3>${b[0]}</h3><p><span>What it looks like</span>${b[1]}</p></li>`).join('')}</ol></div></section>
    <section class="wh76-vb"><div class="ab76-in"><span class="ab76-eyb">Video bytes</span><h2>Hear it from our people</h2>
      <div class="wh76-vg">${(window.V103_VB || []).map((v) => `<a class="wh76-v" href="${v.href}" target="_blank" rel="noopener noreferrer" aria-label="Open in a new tab: ${v.t}"><span class="wh76-vi"><img src="${v.img}" alt="${v.t}" data-v81="1" style="object-position:${v.pos}" loading="lazy"><i>${ic('play', 22)}</i></span><strong>${v.t}</strong></a>`).join('')}</div></div></section>
    <section class="wh76-cta"><div class="ab76-in wh76-cta-g"><div><span class="ab76-eyb">Assets for associates</span><h3>Every collateral on our values and behaviours, in one place.</h3></div><a class="bt bt-k" href="#/assets">Open Brand Assets ${ic('arrow', 16)}</a></div></section>`;
  }
  ROUTES.who = pageWho76;

  /* ---------- 4. Organisation structure: the full tree ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  function orgDraw() {
    const h = document.querySelector('.nhorg [data-br-cols]'); if (!h) return;
    const fn = [...h.querySelectorAll('.br47-col[data-lv="1"] .br47-n')];
    const fi = fn.findIndex((n) => n.classList.contains('on')); if (fi > -1) h.dataset.fi = fi; else delete h.dataset.fi;
    const wrap = h.parentElement; let svg = wrap.querySelector(':scope > .v62-ln');
    if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'v62-ln'); svg.setAttribute('aria-hidden', 'true'); wrap.insertBefore(svg, wrap.firstChild); }
    if (!matchMedia('(min-width: 900px)').matches || h.closest('[hidden]')) { svg.innerHTML = ''; return; }
    const col = (lv) => h.querySelector(`.br47-col[data-lv="${lv}"]`);
    const nodes = (lv) => { const c = col(lv); return c ? [...c.querySelectorAll('.br47-list > .br47-n')] : []; };
    const leaders = nodes(2), pOn = leaders.find((n) => n.classList.contains('on')), teams = nodes(3), tOn = teams.find((n) => n.classList.contains('on')), locs = nodes(4);
    const align = (lv, from) => { const c = col(lv); if (!c) return; c.style.marginTop = '0px'; if (!from) return; const first = c.querySelector('.br47-list > .br47-n'); if (!first) return; c.style.marginTop = Math.max(0, from.getBoundingClientRect().top - first.getBoundingClientRect().top) + 'px'; };
    align(3, pOn); if (h.dataset.fi !== '1') align(4, tOn); else { const c4 = col(4); if (c4) c4.style.marginTop = '0px'; }
    const r0 = wrap.getBoundingClientRect(); const W = wrap.offsetWidth, HH = wrap.offsetHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', HH); svg.setAttribute('viewBox', `0 0 ${W} ${HH}`);
    const R = (el) => { const b = el.getBoundingClientRect(); return { l: b.left - r0.left, r: b.right - r0.left, t: b.top - r0.top, b: b.bottom - r0.top, cx: b.left - r0.left + b.width / 2, cy: b.top - r0.top + b.height / 2 }; };
    const f = (v) => v.toFixed(1); let d = '', don = ''; const dots = [];
    const fan = (p, kids, onKid) => { if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const top = Math.min(...K.map((k) => k.t)); const by = P.b + (top - P.b) / 2; const xs = K.map((k) => k.cx).concat(P.cx); d += `M${f(P.cx)} ${f(P.b)}V${f(by)}M${f(Math.min(...xs))} ${f(by)}H${f(Math.max(...xs))}`; K.forEach((k, i) => { if (kids[i] === onKid) don += `M${f(P.cx)} ${f(P.b)}V${f(by)}H${f(k.cx)}V${f(k.t)}`; else d += `M${f(k.cx)} ${f(by)}V${f(k.t)}`; dots.push([k.cx, k.t, kids[i] === onKid]); }); dots.push([P.cx, P.b, !!onKid]); };
    const stack = (p, kids) => { if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const x = K[0].cx; don += `M${f(P.cx)} ${f(P.b)}V${f(K[0].t)}`; dots.push([P.cx, P.b, true], [x, K[0].t, true]); for (let i = 0; i < K.length - 1; i++) d += `M${f(x)} ${f(K[i].b)}V${f(K[i + 1].t)}`; };
    const across = (p, kids, onKid) => { if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const right = K[0].l > P.r; const ex = right ? P.r : P.l, kx = right ? K[0].l : K[0].r, gx = ex + (kx - ex) / 2; const ys = K.map((k) => k.cy).concat(P.cy); don += `M${f(ex)} ${f(P.cy)}H${f(gx)}`; dots.push([ex, P.cy, true]); d += `M${f(gx)} ${f(Math.min(...ys))}V${f(Math.max(...ys))}`; K.forEach((k, i) => { const nx = right ? k.l : k.r; if (kids[i] === onKid) don += `M${f(gx)} ${f(P.cy)}V${f(k.cy)}H${f(nx)}`; else d += `M${f(gx)} ${f(k.cy)}H${f(nx)}`; dots.push([nx, k.cy, kids[i] === onKid]); }); };
    fan(nodes(0)[0], fn, fn[fi]);
    if (fn[fi]) stack(fn[fi], leaders);
    if (pOn) across(pOn, teams, tOn);
    if (tOn && locs.length) { const T = R(tOn), L = R(locs[0]); if (L.l > T.r || L.r < T.l) across(tOn, locs, null); else { const K = locs.map(R), gx = T.r + 22; don += `M${f(T.r)} ${f(T.cy)}H${f(gx)}V${f(K[0].cy)}`; dots.push([T.r, T.cy, true]); d += `M${f(gx)} ${f(K[0].cy)}V${f(K[K.length - 1].cy)}`; K.forEach((k) => { d += `M${f(gx)} ${f(k.cy)}H${f(k.r)}`; dots.push([k.r, k.cy, false]); }); } }
    svg.innerHTML = `<path d="${d}"/><path class="on" d="${don}"/>` + dots.map(([x, y, on]) => `<circle class="${on ? 'on' : ''}" cx="${f(x)}" cy="${f(y)}" r="3.5"/>`).join('');
  }

  /* ---------- 4b. Organisation structure: every branch open at once ---------- */
  const FN76 = [['isc', 'Integrated Supply Chain', 'Factories, procurement and operations', '#F50002'], ['commercial', 'Commercial', 'Commercial and Modern Trade', '#FD6310'], ['enabling', 'Enabling Functions', 'Legal, PACs, Finance, HR and Digital', '#2F9E52']];
  const ph76 = (x, big) => `<span class="v76o-ph${big ? ' big' : ''}">${x.src ? `<img src="${x.src}" alt="" loading="lazy" onerror="this.remove()">` : (x.img && typeof IMG !== 'undefined' && IMG[x.img] ? `<img src="${IMG[x.img]}" alt="">` : '')}<i>${H(x.ini || '')}</i></span>`;
  function orgTree76() {
    const ceo = LEAD[0];
    return `<div class="v76o" data-v76o>
      <div class="v76o-in">
        <svg class="v76o-ln" aria-hidden="true"></svg>
        <div class="v76o-ceo"><button class="v76o-n ceo" data-nh-prof="${ceo.id}" aria-label="Contact card for ${H(ceo.n)}" data-q="${H((ceo.n + ' ' + ceo.desig + ' ' + ceo.dept).toLowerCase())}">${ph76(ceo, 1)}<span class="v76o-tx"><b>${H(ceo.n)}</b><small>${H(ceo.desig)}</small></span><svg class="v76o-ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div>
        <div class="v76o-fns">${FN76.map((f) => { const ppl = LEAD.filter((x) => x.f === f[0]); return `<div class="v76o-col" data-f="${f[0]}" style="--c:${f[3]}">
          <div class="v76o-n fn"><i class="v76o-dot"></i><span class="v76o-tx"><b>${f[1]}</b><small>${f[2]}</small><em>${ppl.length} ${ppl.length === 1 ? 'leader' : 'leaders'}</em></span></div>
          <ul class="v76o-ppl">${ppl.map((x) => `<li class="v77-li" data-lid="${x.id}"><div class="v76o-n pp" data-q="${H((x.n + ' ' + x.desig + ' ' + x.dept).toLowerCase())}"><button class="v77-ph" data-nh-prof="${x.id}" aria-label="Contact card for ${H(x.n)}">${ph76(x)}</button><button class="v77-tg" data-v77-lead="${x.id}" aria-expanded="false" aria-controls="v77b-${x.id}"><span class="v76o-tx"><b>${H(x.n)}</b><small>${H(x.desig)}</small><span class="v76o-dp">${H(x.dept)}</span></span><svg class="v76o-ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button></div><div class="v77-br" id="v77b-${x.id}" hidden></div></li>`).join('')}</ul></div>`; }).join('')}</div>
      </div>
      <p class="v76o-ft">Every function is open. Select a leader to see the people in their branch; select a photo for the contact card. <a href="#/leadTeam">Meet the leadership team ${ic('arrow', 15)}</a></p>
    </div>`;
  }

  /* which departments each leader looks after (from the portal's organisation data) */
  const OWN77 = { csco: [['isc', '*']], cco: [['commercial', 'Sales, General Trade'], ['commercial', 'Modern Trade'], ['commercial', 'Key Accounts'], ['commercial', 'Customer Service']], cgs: [['commercial', 'Marketing Activation'], ['commercial', 'Route to Market']], cfo: [['enabling', 'Finance']], chro: [['enabling', 'Human Resources']], gc: [['enabling', 'Legal']], pac: [['enabling', 'Public Affairs and Communications']], cdo: [['enabling', 'Digital and IT']] };
  function depts77(id) {
    const out = []; (OWN77[id] || []).forEach(([fid, dn]) => { const f = ORG.fns.find((z) => z.id === fid); if (!f) return; f.depts.forEach((d) => { if (dn === '*' || d[0] === dn) out.push({ f, d }); }); }); return out;
  }
  const chev77 = '<svg class="v76o-ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  /* v94: a branch holds people only: department heads, then area managers, then team leads */
  const av94 = (n) => `<span class="v94-av" aria-hidden="true">${H(typeof ini === 'function' ? ini(n) : String(n).split(' ').map((w) => w[0]).join('').slice(0, 2))}</span>`;
  function branch77(id) {
    const ds = depts77(id);
    if (!ds.length) return `<p class="v77-none">No one listed yet. Select the photo for the contact card.</p>`;
    return `<ol class="v77-deps">${ds.map(({ f, d }, k) => { const key = id + '-' + k; const hd = orgName(f.id + d[0]); return `<li><button class="v77-row dep" data-v77-dep="${key}" aria-expanded="false">${av94(hd)}<span class="v77-tx"><b>${H(hd)}</b><small>Head of ${H(d[0])}</small></span>${chev77}</button>
      <ol class="v77-locs" hidden>${d[1].map((l, j) => { const am = orgName(f.id + d[0] + l); return `<li><button class="v77-row loc" data-v77-loc="${key}-${j}" aria-expanded="false">${av94(am)}<span class="v77-tx"><b>${H(am)}</b><small>${H(d[2])}, ${H(l)}</small></span>${chev77}</button>
        <ul class="v77-teams" hidden>${d[3].map((tm) => { const tl = orgName(f.id + d[0] + l + tm); return `<li>${av94(tl)}<span class="v77-tm"><b>${H(tl)}</b><small>Team lead, ${H(tm)}</small></span></li>`; }).join('')}</ul></li>`; }).join('')}</ol></li>`; }).join('')}</ol>`;
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest && e.target.closest('.nhorg [data-v77-lead], .nhorg [data-v77-dep], .nhorg [data-v77-loc]'); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    const open = t.getAttribute('aria-expanded') !== 'true';
    if (t.dataset.v77Lead) {
      const li = t.closest('.v77-li'); const br = li.querySelector('.v77-br');
      if (open && !br.dataset.ok) { br.innerHTML = branch77(t.dataset.v77Lead); br.dataset.ok = '1'; }
      br.hidden = !open; li.classList.toggle('open', open);
    } else { const nx = t.nextElementSibling; if (nx) nx.hidden = !open; t.parentElement.classList.toggle('open', open); }
    t.setAttribute('aria-expanded', open); orgLater(); setTimeout(orgLater, 320);
  }, true);
  function orgFull() {
    const root = document.querySelector('.nhorg'); if (!root || S.route !== 'leadOrg') return;
    if (!root.querySelector('[data-v76o]')) {
      const box = root.querySelector('.br47'); const host = document.createElement('div'); host.innerHTML = orgTree76();
      const el = host.firstElementChild; if (box) box.parentNode.insertBefore(el, box); else root.appendChild(el);
      orgFilter();
    }
    const box = root.querySelector('.br47'); if (box) box.classList.add('v76-hide');
  }
  function orgFilter() {
    const root = document.querySelector('.nhorg [data-v76o]'); if (!root) return;
    const q = ((document.querySelector('.nhorg #nhpq') || {}).value || '').trim().toLowerCase();
    const sel = document.querySelector('.nhorg #nhpf'); let fsel = '';
    if (sel && sel.value !== '') { const opt = sel.options[sel.selectedIndex]; const t = (opt ? opt.textContent : '').toLowerCase(); const hit = FN76.find((f) => t.indexOf(f[1].toLowerCase()) > -1 || sel.value === f[0]); fsel = hit ? hit[0] : ''; }
    root.querySelectorAll('.v76o-col').forEach((c) => c.classList.toggle('dim', !!fsel && c.dataset.f !== fsel));
    root.querySelectorAll('[data-q]').forEach((n) => { const m = !!q && n.dataset.q.indexOf(q) > -1; n.classList.toggle('hl', m); n.classList.toggle('dim', !!q && !m); });
    orgLater();
  }
  document.addEventListener('input', (e) => { if (e.target.closest && e.target.closest('.nhorg')) setTimeout(orgFilter, 0); }, true);
  document.addEventListener('change', (e) => { if (e.target.closest && e.target.closest('.nhorg')) setTimeout(orgFilter, 0); }, true);
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.nhorg') && /clear/i.test((e.target.closest('button') || {}).textContent || '')) setTimeout(orgFilter, 30); }, true);
  function orgLines76() {
    const root = document.querySelector('.nhorg [data-v76o]'); if (!root) return; const wrap = root.querySelector('.v76o-in'); const svg = root.querySelector('.v76o-ln');
    if (!matchMedia('(min-width: 900px)').matches) { svg.innerHTML = ''; return; }
    const r0 = wrap.getBoundingClientRect(); svg.setAttribute('width', wrap.offsetWidth); svg.setAttribute('height', wrap.offsetHeight); svg.setAttribute('viewBox', `0 0 ${wrap.offsetWidth} ${wrap.offsetHeight}`);
    const R = (el) => { const b = el.getBoundingClientRect(); return { t: b.top - r0.top, b: b.bottom - r0.top, cx: b.left - r0.left + b.width / 2 }; };
    const f = (v) => v.toFixed(1); let d = ''; const dots = [];
    const ceo = R(root.querySelector('.v76o-n.ceo')); const fns = [...root.querySelectorAll('.v76o-n.fn')].map(R);
    const by = ceo.b + (Math.min(...fns.map((k) => k.t)) - ceo.b) / 2; const xs = fns.map((k) => k.cx);
    d += `M${f(ceo.cx)} ${f(ceo.b)}V${f(by)}M${f(Math.min(...xs))} ${f(by)}H${f(Math.max(...xs))}`; dots.push([ceo.cx, ceo.b]);
    fns.forEach((k) => { d += `M${f(k.cx)} ${f(by)}V${f(k.t)}`; dots.push([k.cx, k.t]); });
    root.querySelectorAll('.v76o-col').forEach((c) => { const fn = R(c.querySelector('.v76o-n.fn')); const cards = [...c.querySelectorAll('.v76o-ppl > li > .v76o-n.pp')]; if (!cards.length) return; const pp = cards.map(R); const ax = (el) => { const b = el.querySelector('.v77-ph').getBoundingClientRect(); return b.left - r0.left + b.width / 2; }; const sx = ax(cards[0]); const mid = fn.b + (pp[0].t - fn.b) / 2; d += `M${f(fn.cx)} ${f(fn.b)}V${f(mid)}H${f(sx)}V${f(pp[0].t)}`; dots.push([fn.cx, fn.b], [sx, pp[0].t]); for (let i = 0; i < pp.length - 1; i++) d += `M${f(sx)} ${f(pp[i].b)}V${f(pp[i + 1].t)}`; });
    svg.innerHTML = `<path d="${d}"/>` + dots.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.5"/>`).join('');
  }
  let oRaf = 0; const orgLater = () => { if (!oRaf) oRaf = requestAnimationFrame(() => { oRaf = 0; orgDraw(); orgLines76(); }); };
  const orgBurst = () => { orgFull(); orgLater(); setTimeout(orgLater, 180); setTimeout(orgLater, 560); };

  /* ---------- 5. type: calmer weights, nothing below 12px ---------- */
  function typeTidy(root) {
    (root || document.body).querySelectorAll('h1,h2,h3,h4,h5,b,strong,span,em,small,dt,a,button,label,p,li,div').forEach((e) => {
      if (e.dataset.t76 || e.closest('svg') || e.closest('.login')) return;
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      e.dataset.t76 = '1'; const cs = getComputedStyle(e); const w = +cs.fontWeight, z = parseFloat(cs.fontSize);
      if (z < 12) e.style.setProperty('font-size', '12px', 'important');
      if (w >= 800 && z >= 56) e.style.setProperty('font-weight', '500', 'important');
      else if (w >= 800) e.style.setProperty('font-weight', '700', 'important');
      else if (w >= 700 && z >= 64) e.style.setProperty('font-weight', '500', 'important');
    });
  }
  let tT = 0; const typeLater = () => { clearTimeout(tT); tT = setTimeout(() => typeTidy(), 120); };

  /* ---------- 6. inner pages: inertia scroll ---------- */
  let tY = scrollY, cY = scrollY, run = false, lastSet = -1;
  const scrollableUp = (el) => { for (let n = el; n && n !== document.body && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 2) return true; } return false; };
  addEventListener('wheel', (e) => {
    if (S.route === 'home' || S.route === 'login' || e.defaultPrevented || e.ctrlKey || e.metaKey || reduce() || !matchMedia('(pointer: fine)').matches) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || getComputedStyle(document.body).overflow === 'hidden' || scrollableUp(e.target)) return;
    if (document.querySelector('.scrim, .modal, .drawer.on')) return;
    e.preventDefault();
    const dd = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (!run) { tY = cY = scrollY; }
    tY = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, tY + dd));
    if (!run) { run = true; requestAnimationFrame(loop); }
  }, { passive: false });
  function loop() {
    if (lastSet >= 0 && Math.abs(scrollY - lastSet) > 3) { run = false; lastSet = -1; return; }
    cY += (tY - cY) * 0.11;
    if (Math.abs(tY - cY) < 0.5) { cY = tY; window.scrollTo({ top: cY, behavior: 'instant' }); run = false; lastSet = -1; return; }
    window.scrollTo({ top: cY, behavior: 'instant' }); lastSet = Math.round(scrollY); requestAnimationFrame(loop);
  }
  addEventListener('keydown', () => { run = false; lastSet = -1; });

  /* inner-page sections that carry their own colour keep it; the rest join the home page's tinted panels */
  function markOwn() { document.querySelectorAll('main.pg4 > section:not(.bn)').forEach((s) => { if (s.dataset.v76) return; s.dataset.v76 = '1'; if ([...s.classList].some((c) => /^(ab76|ab78|wh76)/.test(c))) { s.classList.add('v70-own', 'v76-own'); return; } const cs = getComputedStyle(s); if (cs.backgroundImage !== 'none' || !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(cs.backgroundColor)) s.classList.add('v70-own'); }); }
  /* sections rise in once, the first time they come into view */
  let io = null;
  function reveal() {
    if (io) io.disconnect(); if (reduce() || !window.IntersectionObserver) return;
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v76-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    document.querySelectorAll('main.pg4 > section:not(.bn):not(.ab76-road), .ab76-fly-tx, .ab76-aw-g > li, .wh76-vl > li, .wh76-bl > li').forEach((el) => { if (!el.classList.contains('v76-in')) { el.classList.add('v76-rv'); io.observe(el); } });
  }


  /* ---------- v77: photographs where the pages still had initials ---------- */
  function decorate77() {
    if (V7.ceo) document.querySelectorAll('main.pg4 .lf48-por').forEach((p) => { if (p.dataset.v78) return; p.dataset.v78 = '1'; p.classList.add('v78-por'); p.innerHTML = `<img class="v78-ceo" src="${V7.ceo}" alt="Hemant Rupani, Chief Executive Officer">`; });
    const r = typeof S !== 'undefined' ? S.route : '';
    if (V7.team && /^(leadTeam|leadMsg|leadership)$/.test(r) && !(window.__bn86 && window.__bn86[r] && window.__bn86[r][0])) { const i = document.querySelector('main.pg4 .bn-r img'); if (i && i.getAttribute('src') !== V7.team) { i.setAttribute('src', V7.team); i.setAttribute('alt', 'Colleagues working together in a lounge'); } }
    const swap = (span, src, alt, cls) => { if (!span || !src || span.dataset.v77) return; span.dataset.v77 = '1'; span.classList.add(cls); const t0 = span.textContent; span.innerHTML = `<img src="${src}" alt="${H(alt)}">`; const im0 = span.querySelector('img'); im0.onerror = () => { span.textContent = t0; span.classList.remove(cls); }; };
    document.querySelectorAll('main.pg4 .mcard').forEach((c) => { if (/Hemant Rupani/.test(c.textContent)) swap(c.querySelector('.avatar'), V7.ceo, 'Hemant Rupani', 'v77-mav'); });
    document.querySelectorAll('main.pg4 .fx-msg').forEach((c) => { const t = c.textContent; const L = /Avinash/.test(t) ? LEAD.find((x) => x.id === 'csco') : /Vinay/.test(t) ? LEAD.find((x) => x.id === 'cco') : null; if (L && L.src) swap(c.querySelector('.fx-by .avatar'), L.src, L.n, 'v77-fav'); });
  }
  /* ---------- after every page render ---------- */
  let lastRoute = null;
  function after() {
    const r = typeof S !== 'undefined' ? S.route : null;
    document.documentElement.classList.toggle('v76-inner', !!r && r !== 'home' && r !== 'login');
    markOwn(); roadInit(); reveal(); orgBurst(); typeLater(); loginPhoto(); decorate77();
    if (r !== lastRoute) { lastRoute = r; tY = cY = scrollY; run = false; }
  }
  const baseRender = window.renderMain;
  window.renderMain = function () { baseRender.apply(this, arguments); after(); };
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(() => { markOwn(); orgBurst(); typeLater(); decorate77(); if (!road || !road.sec.isConnected) roadInit(); }, 60); }).observe(document.body, { childList: true, subtree: true });
  addEventListener('scroll', () => { if (road) requestAnimationFrame(roadFrame); }, { passive: true });
  addEventListener('resize', () => { orgBurst(); if (road) roadRender(road.gsap ? road.p : roadP()); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { orgBurst(); typeLater(); });
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); else after(); } catch (e) { console.error(e); }
})();

