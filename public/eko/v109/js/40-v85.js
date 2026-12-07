
/* =====================================================================
   v85: the HCC review round
   home: search button and hover prompt, news without dates, leader
   contrast, handwritten captions, Employee Resource Groups as its own
   fold, conveyor copy, CSR as its own fold, a poll that comes and goes,
   map clean-up. Inner pages: brand-coloured banners with new photos,
   no breadcrumbs, Who we are values and behaviours, What we do wheel,
   About content.
   ===================================================================== */
(function () {
  const V = window.EKO_V85 || {}, V7 = window.EKO_V77 || {};
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const H = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const route = () => (typeof S !== 'undefined' ? S.route : '');
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } } };

  /* ---------- 1. hero search: button wording and the hover prompt ---------- */
  function search85() {
    const f = Q('#hz-search'); if (!f) return;
    const b = Q('.hs48-b', f); if (b && b.textContent.trim() !== 'Refresh and Explore') b.textContent = 'Refresh and Explore';
    if (b && !Q('.v85-tip', f)) {
      b.setAttribute('aria-describedby', 'v85-tip');
      b.insertAdjacentHTML('afterend', '<span class="v85-tip" id="v85-tip" role="tooltip">How can we help you today?</span>');
    }
  }

  /* ---------- 2. news: no dates, no "All press releases" ---------- */
  function news85() {
    const n = Q('.nh-news'); if (!n) return;
    QA('.nhn-txt .no', n).forEach((s) => { const t = s.textContent; if (/ · /.test(t)) s.textContent = t.split(' · ')[0]; });
    const e = Q('.nhn-dl .nh-eyb', n); if (e && / · /.test(e.textContent)) e.textContent = e.textContent.split(' · ')[0];
    QA('a', n).forEach((a) => { if (/All press releases/i.test(a.textContent)) a.classList.add('v85-hide'); });
  }

  /* ---------- 5. Employee Resource Groups: a fold of its own ---------- */
  const ERG85 = [
    { id: 'e1', t: 'Book Club', vid: 'https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/MYSURU%202026%20Finale.mp4', img: 'team', alt: 'Colleagues chatting and laughing', icon: 'book', d: 'Pick a title, share a take, meet fellow readers.', next: 'Next meetup, 15 October, 5:30 PM', c: '#F49900' },
    { id: 'e2', t: 'Inclusion and Accessibility', vid: 'https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Project%20SHINE.mp4', img: 'diverse', alt: 'Disabilities are diverse campaign', icon: 'hand', d: 'Conversations and actions for a workplace that works for everyone.', next: 'Campaign month, October', c: '#00A19A' },
    { id: 'e3', t: 'Green Team', vid: 'https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Velankanni.mp4', img: 'sustain', alt: 'Colleagues planting saplings', icon: 'leaf', d: 'Plantation drives, plant clean ups and small habits that add up.', next: 'Next drive, 5 November', c: '#2F9E52' }
  ];
  function erg85() {
    const lifeW = Q('.nh-life') && Q('.nh-life').closest('[class*="mixk-"]'); if (!lifeW) return;
    if (Q('.v85-erg-w')) return;
    const joined = (typeof S !== 'undefined' && S.joined) || {};
    const html = `<div class="v85-erg-w"><section class="v85-erg" aria-labelledby="v85-erg-h"><div class="fw">
      <div class="v85-head"><span class="v85-eyb">Want to join a new community?</span><h2 id="v85-erg-h">Employee Resource Groups</h2><p>Join communities and connect with people across HCC</p><p class="v85-note">Every group has its own page and a Viva Engage community. Join on request, and a moderator approves.</p></div>
      <div class="v85-erg-g">${ERG85.map((e) => { const j = !!joined[e.id]; return `<article class="v85-ec" style="--c:${e.c}"><div class="v85-ec-im"${e.vid ? ` role="button" tabindex="0" data-eko-video="${e.vid}" data-eko-title="${esc(e.t)}" aria-label="Play video: ${esc(e.t)}"` : ''}>${e.vid ? `<video class="im eko-vid" src="${e.vid}#t=1" muted playsinline preload="metadata" aria-hidden="true"></video><span class="eko-play" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span>` : im(e.img, e.alt)}<span class="v85-ec-ic" aria-hidden="true">${ic(e.icon, 22)}</span></div><div class="v85-ec-b"><h3>${e.t}</h3><p>${e.d}</p><p class="v85-ec-nx">${ic('calendar', 15)} ${e.next}</p><button class="bt sm ${j ? 'bt-o' : 'bt-k'}" data-act="join" data-id="${e.id}" aria-pressed="${j}">${j ? 'Joined ' + ic('check', 16) : 'Join the group'}</button></div></article>`; }).join('')}</div>
      <a class="v85-lnk" href="#/community">All groups ${ic('arrow', 16)}</a>
    </div></section></div>`;
    lifeW.insertAdjacentHTML('beforebegin', html);
  }

  /* ---------- 7. CSR: its own fold, in a grid; the poll comes and goes ---------- */
  function csr85() {
    const eng = Q('.f-eng'); if (!eng) return;
    const art = QA('.eng4 > article', eng).find((a) => a.querySelector('.csr-l'));
    const wrap = eng.closest('[class*="mixk-"]') || eng;
    if (art) {
      const old = Q('.v85-csr-w'); if (old) old.remove();
      const box = document.createElement('div'); box.className = 'v85-csr-w v99-csr-events';
      const evts = window.V99_EVTS || [];
      box.innerHTML = `<section class="v85-csr v99-csr-events" aria-labelledby="v99-csr-events-title"><div class="fw">
        <div class="v85-head"><span class="v85-eyb">CSR · Community impact</span><h2 id="v99-csr-events-title">Upcoming Events</h2><p>Join HCCB’s community initiatives and events.</p></div>
        <div class="v99-csr-event-grid">${evts.map((e,i)=>`<article class="v99-csr-event"><a class="v99-csr-event-img" href="https://www.hindustancoca-cola.com/events" target="_blank" rel="noopener" aria-label="View event details: ${e.title}"><img src="${e.image}" alt="${e.alt}" loading="lazy"></a><div class="v99-csr-event-copy"><time>${e.date}</time><h3>${e.title}</h3><p>${e.place}</p><a class="v99-csr-event-link" href="https://www.hindustancoca-cola.com/events" target="_blank" rel="noopener">View event details ↗</a></div></article>`).join('')}</div>
      </div></section>`;
      wrap.insertAdjacentElement('afterend', box);
      art.remove();
    }
    /* poll: shows only while you have not voted, and not again for 3 days after "Not now" */
    const poll = QA('.eng4 > article', eng).find((a) => a.querySelector('[data-act="sayPoll"]'));
    if (poll) {
      const voted = store.get('eko_poll_th_voted'); const snooze = +(store.get('eko_poll_th_snooze') || 0);
      if (voted || Date.now() < snooze) { poll.remove(); }
      else if (!Q('.v85-later', poll)) { poll.insertAdjacentHTML('beforeend', '<button class="v85-later" type="button" data-v85-later>Not now</button>'); }
    }
    const g4 = Q('.eng4', eng); if (g4) g4.dataset.n = g4.children.length;
  }
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-act="sayPoll"]')) store.set('eko_poll_th_voted', '1');
    const l = e.target.closest('[data-v85-later]'); if (l) { store.set('eko_poll_th_snooze', String(Date.now() + 3 * 864e5)); const a = l.closest('article'); if (a) { a.classList.add('v85-out'); setTimeout(() => { a.remove(); const g4 = Q('.f-eng .eng4'); if (g4) g4.dataset.n = g4.children.length; }, 350); } }
  });

  /* ---------- home pass ---------- */
  function home85() {
    if (route() !== 'home') return;
    search85(); news85(); erg85(); csr85();
  }

  /* ---------- 10, 11, 15. banners: photos and brand colours per page ---------- */
  const BN = {
    about: ['about', 'red'], ourHccb: ['about', 'red'], who: ['who', 'orange'], what: ['what', 'amber'],
    leadership: [null, 'teal'], leadTeam: [null, 'teal'], leadMsg: [null, 'teal'], leadOrg: [null, 'teal'],
    functions: ['functions', 'green'], isc: ['isc', 'red'], commercial: ['commercial', 'orange'], enabling: ['enabling', 'teal'],
    hr: ['hr', 'green'], toolkit: ['toolkit', 'amber'], news: ['news', 'red'], assets: ['assets', 'green'], locations: [null, 'teal'],
    community: ['news', 'green'], life: ['who', 'orange'], say: [null, 'amber'], games: [null, 'orange'], calendar: [null, 'teal'], svc: [null, 'green'], kitMsg: [null, 'amber'], acronyms: [null, 'red'], local: [null, 'teal'], search: [null, 'red']
  };
  function banner85() {
    const r = route(); const cfg = BN[r] || [null, 'red'];
    document.body.dataset.bn = cfg[1];
    const img = Q('main.pg4 > .bn .bn-r img');
    let src = cfg[0] ? V[cfg[0]] : null;
    if (r === 'locations' && V7.m2022) src = V7.m2022;
    if (img && src && img.getAttribute('src') !== src) { img.setAttribute('src', src); img.removeAttribute('srcset'); }
  }

  /* ---------- 9, 12. Who we are: one vision statement; values with their behaviours ---------- */
  const VALS = [
    { k: 'Own', c: '#F50002', d: 'We take responsibility, act like owners and keep our promises.', bh: [['Act like owners', 'Fix the small thing on the line before it becomes a big thing.'], ['Be curious', 'Ask why twice, then try a better way.'], ['Empower people', 'Give your team the call, and back them when they make it.'], ['Win together', 'Share the credit across plants, sales and support teams.']] },
    { k: 'Grow', c: '#FD6310', d: 'We keep learning and help our people, partners and communities grow with us.', bh: [] },
    { k: 'Win', c: '#2F9E52', d: 'We win together, with superlative execution in every market.', bh: [] }
  ];
  function valsHtml(i) {
    const v = VALS[i];
    const cards = v.bh.length ? v.bh.map((b, j) => `<li><button class="v85-flip" style="--c:${v.c}" aria-pressed="false" aria-label="${H(b[0])}: show what it looks like"><span class="v85-fr"><b>0${j + 1}</b><strong>${b[0]}</strong><small>Tap to turn over</small></span><span class="v85-bk"><small>What it looks like</small><strong>${b[1]}</strong></span></button></li>`).join('')
      : `<li class="v85-wait" style="--c:${v.c}"><strong>${v.k} behaviours are on their way</strong><span>The behaviours for ${v.k} will appear here once HCC shares them.</span></li>`;
    return `<div class="v85-vtabs" role="tablist" aria-label="Our values">${VALS.map((x, j) => `<button role="tab" aria-selected="${j === i}" data-v85-val="${j}" style="--c:${x.c}"><span class="v85-vn">0${j + 1}</span><b>${x.k}<i>.</i></b><span class="v85-vd">${x.d}</span></button>`).join('')}</div>
      <div class="v85-bh-h"><span class="v85-eyb">Behaviours that bring ${v.k} to life</span></div>
      <ul class="v85-flips" role="tabpanel">${cards}</ul>`;
  }
  const baseWho = ROUTES.who;
  ROUTES.who = function () {
    let h = baseWho.apply(this, arguments);
    h = h.replace(/<blockquote>To be India’s most <em>celebrated<\/em> beverage company<\/blockquote><p>[\s\S]*?<\/p>/, '<blockquote class="v85-vq">To be India’s most <em>celebrated</em> beverage company, providing access to all refreshing moments for our consumers while creating sustainable value for our employees, customers and stakeholders through superlative execution.</blockquote>');
    h = h.replace(/<section class="wh76-val">[\s\S]*?<\/section>\s*<section class="wh76-bh">[\s\S]*?<\/section>/, `<section class="wh76-val v85-vals"><div class="ab76-in"><span class="ab76-eyb">Our values and behaviours</span><h2>Three words we live by</h2><p class="v85-vsub">Pick a value to see the behaviours behind it, then turn a card over.</p><div class="v85-vwrap" data-v85-vals>${valsHtml(0)}</div></div></section>`);
    return h;
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-v85-val]'); if (t) { const w = t.closest('[data-v85-vals]'); if (w) { w.innerHTML = valsHtml(+t.dataset.v85Val); const s = w.querySelector(`[data-v85-val="${t.dataset.v85Val}"]`); if (s) s.focus(); } return; }
    const f = e.target.closest('.v85-flip'); if (f) { const on = f.getAttribute('aria-pressed') !== 'true'; f.setAttribute('aria-pressed', on); }
  });

  /* ---------- 14. What we do: an interactive value-chain wheel ---------- */
  function wheelSvg(n) {
    const R = 150, cx = 180, cy = 180, gap = 4; let out = '';
    for (let i = 0; i < n; i++) {
      const a0 = (-90 + i * 360 / n + gap) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n - gap) * Math.PI / 180;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      out += `<path class="v85-arc" data-i="${i}" d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" style="stroke:${VC[i][4]}"/>`;
    }
    return `<svg viewBox="0 0 360 360" class="v85-wheel-svg" aria-hidden="true"><circle cx="180" cy="180" r="150" class="v85-ring"/>${out}<circle cx="180" cy="180" r="112" class="v85-hub"/></svg>`;
  }
  function wdHtml(i) {
    const x = VC[i];
    return `<div class="v85-wd-panel" style="--c:${x[4]}" aria-live="polite"><span class="v85-wd-step">Step 0${i + 1} of 0${VC.length}</span><span class="v85-wd-k">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p><div class="v85-wd-nav"><button class="v85-wd-b" data-v85-wd="${(i + VC.length - 1) % VC.length}" aria-label="Previous step">${ic('arrow', 18)}</button><button class="v85-wd-b nx" data-v85-wd="${(i + 1) % VC.length}" aria-label="Next step">${ic('arrow', 18)}</button></div></div>`;
  }
  ROUTES.what = function () {
    return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Diet Coke cans moving along the production line', 'Our business', 'Serving consumers across India', 'We are one of India’s leading non-alcoholic ready-to-drink beverage companies and a key bottling partner within The Coca-Cola System, serving consumers across Southern and Western India through a strong manufacturing and distribution network.')}
    <section class="wd85" aria-labelledby="wd85-h"><div class="ab76-in">
      <div class="wd85-h"><span class="ab76-eyb">Strategic core drivers</span><h2 id="wd85-h">How we deliver across the value chain</h2><p>Our integrated approach brings together manufacturing, distribution, customer service and in-market execution to ensure our beverages are always within easy reach of consumers across the markets we serve.</p></div>
      <div class="wd85-g" data-v85-wheel data-i="0">
        <div class="v85-wheel">${wheelSvg(VC.length)}
          ${VC.map((x, i) => { const a = (-90 + (i + .5) * 360 / VC.length) * Math.PI / 180; const px = 50 + 41.6 * Math.cos(a), py = 50 + 41.6 * Math.sin(a); return `<button class="v85-seg" data-v85-wd="${i}" aria-pressed="${i === 0}" style="--c:${x[4]};left:${px.toFixed(2)}%;top:${py.toFixed(2)}%"><b>0${i + 1}</b></button>`; }).join('')}
          <div class="v85-hub-tx" aria-hidden="true"><span>Value chain</span><b data-v85-hubk>${VC[0][0]}</b></div>
        </div>
        <div data-v85-panel>${wdHtml(0)}</div>
      </div>
      <ol class="v85-wd-legend">${VC.map((x, i) => `<li><button data-v85-wd="${i}" style="--c:${x[4]}"><i></i>${x[0]}</button></li>`).join('')}</ol>
    </div></section>`;
  };
  let wdT = 0;
  function wdSet(i, user) {
    const g = Q('[data-v85-wheel]'); if (!g) return; g.dataset.i = i;
    QA('.v85-arc', g).forEach((p) => p.classList.toggle('on', +p.dataset.i === i));
    QA('.v85-seg', g).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v85Wd === i));
    QA('.v85-wd-legend button').forEach((b) => b.classList.toggle('on', +b.dataset.v85Wd === i));
    const k = Q('[data-v85-hubk]', g); if (k) k.textContent = VC[i][0];
    const p = Q('[data-v85-panel]', g); if (p) p.innerHTML = wdHtml(i);
    if (user) { clearInterval(wdT); wdT = 0; }
  }
  function wdInit() {
    const g = Q('[data-v85-wheel]'); clearInterval(wdT); wdT = 0; if (!g) return;
    wdSet(0, false);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) wdT = setInterval(() => { const gg = Q('[data-v85-wheel]'); if (!gg) { clearInterval(wdT); return; } wdSet((+gg.dataset.i + 1) % VC.length, false); }, 5200);
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-v85-wd]'); if (b) wdSet(+b.dataset.v85Wd, true); });
  document.addEventListener('mouseover', (e) => { const b = e.target.closest('.v85-seg'); if (b) wdSet(+b.dataset.v85Wd, true); });

  /* ---------- 16. About: the Who we are copy ---------- */
  const baseAbout = ROUTES.about;
  ROUTES.about = function () {
    let h = baseAbout.apply(this, arguments);
    h = h.replace(/<h2 id="ab78-who-h">[\s\S]*?<\/h2>/, '<h2 id="ab78-who-h">We are the largest pure-play non-alcoholic ready-to-drink beverage company in India<sup>*</sup> and a key bottling partner within The Coca-Cola System</h2>');
    h = h.replace(/(<div class="ab78-who-r"><p>)[\s\S]*?(<\/p>)/, '$1As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, &amp; Stills (Including Juices). Our portfolio includes iconic brands from The Coca-Cola Company and Monster$2');
    return h;
  };

  /* ---------- run after every render ---------- */
  let mt = 0;
  const pass = () => { clearTimeout(mt); mt = setTimeout(() => { home85(); banner85(); }, 60); };
  new MutationObserver(pass).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain;
  window.renderMain = function () { base.apply(this, arguments); banner85(); setTimeout(() => { home85(); wdInit(); }, 40); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); else pass(); } catch (e) { pass(); }
})();

