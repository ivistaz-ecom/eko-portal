
/* =====================================================================
   v98: news category carousel, ERG mobile slider, spacing rhythm
   ===================================================================== */
(function () {
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const ARR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ARL = '<svg viewBox="0 0 24 24" aria-hidden="true" style="transform:rotate(180deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const vis = new WeakMap();

  /* ---------- 2. news: working carousel for the category buttons ---------- */
  const N = { i: 0, t: 0, root: null, idle: 0, cards: null, segs: [], io: null, ses: 0 };
  const staticDeck = (cards) => { const o = getComputedStyle(cards).overflowX; return o !== 'visible' && o !== 'clip' && cards.scrollWidth > cards.clientWidth + 4; };
  function nSet(i, scroll) {
    const cs = [...N.cards.children]; if (!cs.length) return; N.i = (i + cs.length) % cs.length;
    N.segs.forEach((b, k) => { const on = k === N.i; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
    if (scroll) N.cards.scrollTo({ left: cs[N.i].offsetLeft - cs[0].offsetLeft, behavior: reduce() ? 'auto' : 'smooth' });
    const seg = Q('.nhn-seg', N.root), b = N.segs[N.i];
    if (seg && b) seg.scrollTo({ left: b.offsetLeft - (seg.clientWidth - b.offsetWidth) / 2, behavior: reduce() ? 'auto' : 'smooth' });
  }
  function nRestart() { N.segs.forEach((b) => { if (b.classList.contains('on')) { b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); } }); }
  function nPause() { if (!N.root) return; N.root.classList.add('paused'); clearTimeout(N.idle); N.idle = setTimeout(() => { if (N.root) { N.root.classList.remove('paused'); nRestart(); } }, 6000); }
  function nTick() { if (!N.root || !N.root.isConnected || N.root.classList.contains('paused') || !vis.get(N.root) || document.hidden || reduce()) return; nSet(N.i + 1, true); nRestart(); }
  function newsInit() {
    const root = Q('#nh-news.nhn-deck'); if (!root) { clearInterval(N.t); N.t = 0; N.root = null; return; }
    const cards = Q('.nhn-cards', root), seg = Q('.nhn-seg', root); if (!cards || !seg) return;
    const st = staticDeck(cards); root.classList.toggle('nhn98', st);
    if (!st) { clearInterval(N.t); N.t = 0; return; }
    if (root.dataset.n98) { if (!N.t) N.t = setInterval(nTick, 5000); return; }
    root.dataset.n98 = '1'; Object.assign(N, { root, cards, segs: QA('[data-nh-seg]', seg) });
    const bar = document.createElement('div'); bar.className = 'nhn98-bar';
    const pv = document.createElement('button'), nx = document.createElement('button');
    pv.type = nx.type = 'button'; pv.setAttribute('aria-label', 'Previous story'); nx.setAttribute('aria-label', 'Next story'); pv.innerHTML = ARL; nx.innerHTML = ARR;
    seg.parentNode.insertBefore(bar, seg); bar.append(pv, seg, nx);
    pv.addEventListener('click', () => { nSet(N.i - 1, true); nPause(); }); nx.addEventListener('click', () => { nSet(N.i + 1, true); nPause(); });
    ['pointerdown', 'touchstart', 'focusin', 'mouseenter'].forEach((ev) => root.addEventListener(ev, nPause, { passive: true }));
    let sc = 0; cards.addEventListener('scroll', () => { clearTimeout(sc); sc = setTimeout(() => { const cs = [...cards.children]; if (cs.length < 2) return; const step = cs[1].offsetLeft - cs[0].offsetLeft; const k = Math.max(0, Math.min(cs.length - 1, Math.round(cards.scrollLeft / step))); if (k !== N.i) { nSet(k, false); nRestart(); } }, 120); }, { passive: true });
    if ('IntersectionObserver' in window) { N.io = new IntersectionObserver((es) => es.forEach((en) => vis.set(en.target, en.isIntersecting)), { threshold: 0.35 }); N.io.observe(root); } else vis.set(root, true);
    nSet(0, false); nRestart(); clearInterval(N.t); N.t = setInterval(nTick, 5000);
  }
  document.addEventListener('click', (e) => {
    const sg = e.target.closest && e.target.closest('[data-nh-seg]'); if (!sg) return; const root = sg.closest('#nh-news'); if (!root || !root.classList.contains('nhn98')) return;
    e.stopImmediatePropagation(); e.preventDefault(); nSet(+sg.dataset.nhSeg, true); nRestart(); nPause();
  }, true);

  /* ---------- 8. Employee Resource Groups: mobile slider ---------- */
  const E = { i: 0, t: 0, g: null, resume: 0, bars: [], cnt: null };
  const mobile = () => matchMedia('(max-width:900px)').matches;
  function eSet(i, scroll) {
    const cs = QA('.v85-ec', E.g); if (!cs.length) return; E.i = (i + cs.length) % cs.length;
    E.bars.forEach((b, k) => b.setAttribute('aria-current', k === E.i ? 'true' : 'false'));
    if (E.cnt) E.cnt.textContent = '0' + (E.i + 1) + ' / 0' + cs.length;
    if (scroll) E.g.scrollTo({ left: cs[E.i].offsetLeft - cs[0].offsetLeft, behavior: reduce() ? 'auto' : 'smooth' });
  }
  const ePause = () => { E.resume = Date.now() + 6000; };
  function eTick() { if (!E.g || !E.g.isConnected || !mobile() || Date.now() < E.resume || !vis.get(E.g) || document.hidden || reduce()) return; eSet(E.i + 1, true); }
  function ergInit() {
    const g = Q('.v85-erg .v85-erg-g'); if (!g) { clearInterval(E.t); E.t = 0; E.g = null; return; }
    if (g.dataset.ergOn) return; g.dataset.ergOn = '1'; E.g = g; const cs = QA('.v85-ec', g);
    const ctl = document.createElement('div'); ctl.className = 'erg98-ctl'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'Employee Resource Groups slider');
    ctl.innerHTML = `<button type="button" data-e98="-1" aria-label="Previous group">${ARL}</button><span class="erg98-bars">${cs.map((c, i) => `<button type="button" data-e98-to="${i}" aria-label="Group ${i + 1}" aria-current="${!i}"></button>`).join('')}</span><button type="button" data-e98="1" aria-label="Next group">${ARR}</button><span class="erg98-cnt" aria-live="polite">01 / 0${cs.length}</span>`;
    g.insertAdjacentElement('afterend', ctl); E.bars = QA('[data-e98-to]', ctl); E.cnt = Q('.erg98-cnt', ctl);
    ctl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; ePause(); if (b.dataset.e98) eSet(E.i + +b.dataset.e98, true); else if (b.dataset.e98To) eSet(+b.dataset.e98To, true); });
    ['pointerdown', 'touchstart', 'focusin', 'mouseenter', 'wheel'].forEach((ev) => { g.addEventListener(ev, ePause, { passive: true }); ctl.addEventListener(ev, ePause, { passive: true }); });
    let sc = 0; g.addEventListener('scroll', () => { clearTimeout(sc); sc = setTimeout(() => { const c2 = QA('.v85-ec', g); if (c2.length < 2) return; const step = c2[1].offsetLeft - c2[0].offsetLeft; const k = Math.max(0, Math.min(c2.length - 1, Math.round(g.scrollLeft / step))); if (k !== E.i) eSet(k, false); }, 100); }, { passive: true });
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => es.forEach((en) => vis.set(en.target, en.isIntersecting)), { threshold: 0.4 }); io.observe(g); } else vis.set(g, true);
    clearInterval(E.t); E.t = setInterval(eTick, 5000);
  }

  let mt = 0; const pass = () => { clearTimeout(mt); mt = setTimeout(() => { newsInit(); ergInit(); }, 90); };
  new MutationObserver(pass).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', pass); addEventListener('hashchange', pass); addEventListener('load', pass);
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); pass(); };
  pass(); setTimeout(pass, 400);
})();

