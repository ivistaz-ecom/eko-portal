
/* =====================================================================
   v87: CSR as a pop-up from the menu, a bigger memory game, the home
   map card like the Locations page, About "Who we are" redesign
   ===================================================================== */
(function () {
  const V = window.EKO_V85 || {};
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const route = () => (typeof S !== 'undefined' ? S.route : '');

  /* ---------- CSR: opens from "Volunteer CSR" in the menu ---------- */
  function csrCards() {
    return CSR.map((c, i) => { const on = S.csr && S.csr[i]; return `<article class="v87-cc"><div class="v87-cc-im">${im(c.img, c.alt)}</div><div class="v87-cc-b"><h3>${c.t}</h3><p>${c.w}</p><small>${c.n + (on ? 1 : 0)} registered</small><button class="bt ${on ? 'bt-o' : 'bt-k'} sm" data-v87-csr="${i}" aria-pressed="${!!on}">${on ? ic('check', 15) + ' Going' : 'Register'}</button></div></article>`; }).join('');
  }
  let lastFocus = null;
  function csrOpen() {
    try { document.body.classList.remove('side-open'); } catch (e) { /* ignore */ }
    let m = Q('#v87-csr');
    if (!m) { m = document.createElement('div'); m.id = 'v87-csr'; m.className = 'v87-modal'; document.body.appendChild(m); }
    lastFocus = document.activeElement;
    m.innerHTML = `<div class="v87-scrim" data-v87-close></div><div class="v87-dlg" role="dialog" aria-modal="true" aria-labelledby="v87-csr-h"><button class="v87-x" data-v87-close aria-label="Close">${ic('x', 20)}</button><span class="v87-eyb">CSR · Community impact</span><h2 id="v87-csr-h">Upcoming Events</h2><p class="v87-sub">Join HCCB’s community initiatives and events.</p><div class="v99-csr-events v101-pop-ev"><div class="v99-csr-event-grid">${(window.V99_EVTS || []).map((e) => `<article class="v99-csr-event"><a class="v99-csr-event-img" href="https://www.hindustancoca-cola.com/events" target="_blank" rel="noopener" aria-label="View event details: ${e.title}"><img src="${e.image}" alt="${e.alt}" loading="lazy"></a><div class="v99-csr-event-copy"><time>${e.date}</time><h3>${e.title}</h3><p>${e.place}</p><a class="v99-csr-event-link" href="https://www.hindustancoca-cola.com/events" target="_blank" rel="noopener">View event details →</a></div></article>`).join('')}</div></div></div>`;
    m.classList.add('on'); document.documentElement.classList.add('v87-lock');
    setTimeout(() => { const b = Q('.v87-x', m); if (b) b.focus(); }, 30);
  }
  function csrClose() { const m = Q('#v87-csr'); if (!m) return; m.classList.remove('on'); document.documentElement.classList.remove('v87-lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('[data-v79-csr]');
    if (a) { e.preventDefault(); e.stopImmediatePropagation(); csrOpen(); return; }
    if (e.target.closest('[data-v87-close]')) { csrClose(); return; }
    const r = e.target.closest('[data-v87-csr]');
    if (r) { S.csr = S.csr || {}; const k = r.dataset.v87Csr; S.csr[k] = !S.csr[k]; try { toast(S.csr[k] ? 'You are registered. A calendar invite is on its way.' : 'Registration cancelled'); } catch (x) { /* ignore */ } const g = Q('#v87-csr .v87-cg'); if (g) g.innerHTML = csrCards(); const nb = Q(`#v87-csr [data-v87-csr="${k}"]`); if (nb) nb.focus(); }
  }, true);
  document.addEventListener('keydown', (e) => {
    const m = Q('#v87-csr.on'); if (!m) return;
    if (e.key === 'Escape') { csrClose(); return; }
    if (e.key === 'Tab') { const f = QA('button, a[href], input', m).filter((x) => x.offsetParent); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });

  /* ---------- memory game: more cards, three levels ---------- */
  const LEVELS = [['Easy', 6], ['Medium', 9], ['Hard', 12]];
  const pairs = () => Math.min((typeof S !== 'undefined' && S.memPairs) || 9, Object.keys(MEM_BRANDS).length);
  window.memInit = function () {
    const pool = Object.keys(MEM_BRANDS).sort(() => Math.random() - 0.5).slice(0, pairs());
    MEM_ICONS.length = 0; MEM_ICONS.push(...pool);
    const a = MEM_ICONS.concat(MEM_ICONS).map((k) => ({ k }));
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    S.mem = { cards: a, open: [], matched: [], moves: 0, lock: false };
  };
  function game87() {
    const art = QA('.f-eng .eng4 > article').find((a) => a.querySelector('.mem')); if (!art) return;
    art.classList.add('v87-mem');
    if (S.mem && S.mem.cards.length !== pairs() * 2 && !S.mem.moves) { memInit(); renderMain(); return; }
    if (!Q('.v87-lv', art)) {
      const h = Q('h3', art);
      if (h) h.insertAdjacentHTML('afterend', `<div class="v87-lv" role="group" aria-label="Choose a level">${LEVELS.map((l) => `<button data-v87-lv="${l[1]}" aria-pressed="${pairs() === l[1]}">${l[0]} <small>${l[1] * 2} cards</small></button>`).join('')}</div>`);
    }
    const g = Q('.mem', art); if (g) g.dataset.n = g.children.length;
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-v87-lv]'); if (!b) return; S.memPairs = +b.dataset.v87Lv; S.mem = null; memInit(); renderMain(); });

  /* ---------- About: a different "Who we are" ---------- */
  const baseAbout = ROUTES.about;
  ROUTES.about = function () {
    const h = baseAbout.apply(this, arguments);
    const pic = V.about || '';
    const who = `<section class="ab78-who ab76-sec ab87-who" aria-labelledby="ab78-who-h"><div class="ab76-in ab87-g">
      <figure class="ab87-fig">${pic ? `<img src="${pic}" alt="A Coca-Cola mural on an HCC building">` : ''}<figcaption><b>1997</b><span>Incorporated</span></figcaption></figure>
      <div class="ab87-tx">
        <span class="ab76-eyb">Who we are</span>
        <h2 id="ab78-who-h">We are the largest <em>pure-play non-alcoholic ready-to-drink beverage company</em> in India<sup>*</sup> and a key bottling partner within The Coca-Cola System</h2>
        <p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, &amp; Stills (Including Juices). Our portfolio includes iconic brands from The Coca-Cola Company and Monster</p>
        <dl class="ab87-st">${[['1997', 'Incorporated', '#F50002'], ['37', 'Products', '#FD6310'], ['4', 'Beverage categories', '#F49900'], ['25+', 'Years in India', '#2F9E52']].map((x) => `<div style="--c:${x[2]}"><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
        <button class="bt bt-o sm ab78-copy" data-act="copyText" data-txt="${(typeof BOILER !== 'undefined' ? BOILER : '').replace(/"/g, '&quot;')}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button>
      </div></div></section>`;
    return h.replace(/<section class="ab78-who ab76-sec"[\s\S]*?<\/section>/, who);
  };

  /* ---------- after each render ---------- */
  let mt = 0;
  const pass = () => { clearTimeout(mt); mt = setTimeout(() => { if (route() === 'home') game87(); }, 60); };
  new MutationObserver(pass).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); pass(); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

/* banner photo for About: people, not the building */
(function(){ const V = window.EKO_V85 || {}; const fix = () => { return; document.body.dataset.bnw = 'narrow'; const i = document.querySelector('main.pg4 > .bn .bn-r img'); if (i && V.commercial && i.getAttribute('src') !== V.commercial) { i.setAttribute('src', V.commercial); i.style.setProperty('object-position', '55% 28%', 'important'); } };
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(fix, 90); };
  new MutationObserver(() => setTimeout(fix, 100)).observe(document.body, { childList: true, subtree: true }); setTimeout(fix, 300); })();

