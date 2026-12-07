
/* v106: mobile hero rows + video strip, news deck, weights, card swap, journey side-scroll (smooth), map centring */
(function () {
  const Q = (s, r) => (r || document).querySelector(s), QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const phone = () => matchMedia('(max-width:700px)').matches;
  const small = () => matchMedia('(max-width:600px)').matches;
  const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---- hero: top searches as two marquee rows ---- */
  function topSearch() {
    const l = Q('.hs47 .hz-top .ts-l'); if (!l) return;
    const mine = Q('.v106-ts', l);
    if (!phone()) { if (mine) mine.remove(); return; }
    if (mine) return;
    const pills = QA('.v99-ts-track .pill', l).filter((p, i, a) => i < a.length / 2 || !l.querySelector('.v99-ts-track').children.length % 2);
    const src = QA('.v99-ts-track > .pill', l); if (!src.length) return;
    const uniq = []; const seen = new Set(); src.forEach((p) => { const k = p.dataset.i; if (!seen.has(k)) { seen.add(k); uniq.push(p); } });
    const rows = [[], []]; uniq.forEach((p, i) => rows[i % 2].push(p));
    const wrap = document.createElement('div'); wrap.className = 'v106-ts';
    rows.forEach((r, ri) => {
      const tr = document.createElement('div'); tr.className = 'v106-tr' + (ri ? ' r' : ''); tr.style.setProperty('--d', (ri ? 36 : 30) + 's');
      for (let k = 0; k < 2; k++) { const set = document.createElement('div'); set.className = 'v106-set'; if (k) set.setAttribute('aria-hidden', 'true'); r.forEach((p) => { const c = p.cloneNode(true); if (k) c.tabIndex = -1; set.appendChild(c); }); tr.appendChild(set); }
      wrap.appendChild(tr);
    });
    l.appendChild(wrap);
    wrap.addEventListener('touchstart', () => { wrap.classList.add('pz'); clearTimeout(wrap._t); wrap._t = setTimeout(() => wrap.classList.remove('pz'), 4000); }, { passive: true });
  }
  /* ---- hero: video strip needs both cards reachable ---- */
  function heroVideo() {
    if (!phone()) return;
    QA('.hv48 .hv48-s').forEach((b) => { b.removeAttribute('aria-hidden'); b.removeAttribute('tabindex'); });
  }

  /* ---- news that moved HCC: deck for phones ---- */
  const nws = { cur: 0, t: 0, pause: 0 };
  function newsApply(root) {
    const cards = QA('.nhn-card', root), n = cards.length;
    cards.forEach((c, i) => {
      const k = i - nws.cur;
      c.dataset.k = k; c.style.setProperty('--k', Math.min(Math.max(k, 0), 3));
      if (k < -1) c.dataset.h = '1'; else c.removeAttribute('data-h');
      if (k > 2) c.dataset.h = '1';
      c.setAttribute('aria-hidden', k === 0 ? 'false' : 'true'); c.tabIndex = k === 0 ? 0 : -1;
    });
    const ctl = Q('.nhn106-ctl', root); if (!ctl) return;
    QA('.nhn106-bars i', ctl).forEach((b, i) => b.classList.toggle('on', i === nws.cur));
    Q('.nhn106-n', ctl).textContent = String(nws.cur + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
  }
  function newsGo(root, d, manual) {
    const n = QA('.nhn-card', root).length; if (!n) return;
    const nx = nws.cur + d;
    if (nx < 0) return;
    if (nx >= n) { nws.cur = 0; } else nws.cur = nx;
    newsApply(root);
    if (manual) { nws.pause = Date.now() + 7000; }
  }
  function news_old() {
    const root = Q('.nhn-deck'); if (!root) return;
    if (!small()) { root.classList.remove('nhn106'); const c = Q('.nhn106-ctl', root); if (c) c.remove(); QA('.nhn-card', root).forEach((x) => { x.removeAttribute('data-k'); x.removeAttribute('data-h'); x.style.removeProperty('--k'); x.removeAttribute('aria-hidden'); x.removeAttribute('tabindex'); }); clearInterval(nws.t); nws.t = 0; return; }
    root.classList.add('nhn106');
    const wrap = Q('.nhn-cards', root), n = QA('.nhn-card', root).length;
    if (!Q('.nhn106-ctl', root)) {
      const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
      const ctl = document.createElement('div'); ctl.className = 'nhn106-ctl'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'News navigation');
      ctl.innerHTML = `<button class="nb" data-n106="-1" aria-label="Previous story">${ic('M15 6l-6 6 6 6')}</button><span class="nhn106-bars" aria-hidden="true">${Array.from({ length: n }, () => '<i></i>').join('')}</span><button class="nb" data-n106="1" aria-label="Next story">${ic('M9 6l6 6-6 6')}</button><span class="nhn106-n" aria-live="polite"></span>`;
      wrap.insertAdjacentElement('afterend', ctl);
      ctl.addEventListener('click', (e) => { const b = e.target.closest('[data-n106]'); if (b) newsGo(root, +b.dataset.n106, true); });
      let sx = 0, sy = 0, st = 0;
      wrap.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
      wrap.addEventListener('touchend', (e) => { const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) newsGo(root, dx < 0 ? 1 : -1, true); }, { passive: true });
      wrap.addEventListener('click', (e) => { if (e.target.closest('.nhn-card') && Date.now() - st < 0) e.preventDefault(); });
    }
    if (!nws.t && !reduce()) nws.t = setInterval(() => { if (document.hidden || Date.now() < nws.pause) return; const r = Q('.nhn-deck'); if (r && r.classList.contains('nhn106')) newsGo(r, 1, false); }, 5500);
    newsApply(root);
  }

  /* ---- v108: news deck on phones is pinned and driven by scroll, like New Joiners ---- */
  const n107 = { v: 0, t: 0, raf: 0, bound: false };
  function newsLayout107(root) {
    const cards = QA('.nhn-card', root), n = cards.length, v = n107.v;
    cards.forEach((c, k) => {
      const d = k - v; let y, sc, r, o;
      if (d < 0) { const tt = Math.min(1, -d); y = -tt * 120; sc = 1 - tt * 0.04; r = -10 * tt; o = Math.max(0, 1 - tt * 1.8); }
      else { const dd = Math.min(d, 3); y = dd * 5; sc = 1 - dd * 0.05; r = 0; o = d > 2.6 ? 0 : 1; }
      const S_ = (p, v) => c.style.setProperty(p, v, 'important');
      if (!c._f107) { c._f107 = 1; S_('position', 'absolute'); S_('left', '0'); S_('top', '0'); S_('width', '100%'); S_('height', '100%'); S_('margin', '0'); S_('translate', 'none'); S_('rotate', 'none'); S_('scale', 'none'); }
      S_('transform', `translateY(${y}%) scale(${sc}) rotate(${r}deg)`); S_('opacity', String(o)); S_('z-index', String(100 - k));
      const act = Math.round(v) === k; c.style.pointerEvents = act ? 'auto' : 'none'; c.tabIndex = act ? 0 : -1; c.setAttribute('aria-hidden', act ? 'false' : 'true');
    });
    const i = Math.max(0, Math.min(n - 1, Math.round(v)));
    QA('.nhn-dr .nhn-txt', root).forEach((x, k) => x.classList.toggle('on', k === i));
    const ctl = Q('.nhn106-ctl', root);
    if (ctl) { QA('.nhn106-bars i', ctl).forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('p', k < i); }); const cnt = Q('.nhn106-n', ctl); if (cnt) cnt.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'); }
  }
  function newsTarget107(root) {
    const n = QA('.nhn-card', root).length; if (n < 2) return 0;
    const range = Math.max(1, root.offsetHeight - innerHeight), p = Math.min(1, Math.max(0, -root.getBoundingClientRect().top / range));
    return p * (n - 1);
  }
  function newsLoop107() {
    const root = Q('.nhn-deck.nhn107'); if (!root) { n107.raf = 0; return; }
    n107.t = newsTarget107(root);
    n107.v = reduce() ? n107.t : n107.v + (n107.t - n107.v) * 0.16;
    if (Math.abs(n107.t - n107.v) < 0.002) { n107.v = n107.t; n107.raf = 0; } else n107.raf = requestAnimationFrame(newsLoop107);
    newsLayout107(root);
  }
  function newsGo107(root, i) {
    const n = QA('.nhn-card', root).length; i = Math.max(0, Math.min(n - 1, i));
    const top = root.getBoundingClientRect().top + scrollY, range = Math.max(1, root.offsetHeight - innerHeight);
    window.scrollTo({ top: top + range * (i / (n - 1)) + 2, behavior: reduce() ? 'auto' : 'smooth' });
  }
  function news() {
    const root = Q('.nhn-deck'); if (!root) return;
    if (!small()) {
      root.classList.remove('nhn107'); const c = Q('.nhn106-ctl', root); if (c) c.remove();
      QA('.nhn-card', root).forEach((x) => { ['transform', 'opacity', 'z-index', 'pointer-events', 'position', 'left', 'top', 'width', 'height', 'margin', 'translate', 'rotate', 'scale'].forEach((p) => x.style.removeProperty(p)); x._f107 = 0; x.removeAttribute('aria-hidden'); x.removeAttribute('tabindex'); });
      root.style.removeProperty('--n'); return;
    }
    const n = QA('.nhn-card', root).length; if (!n) return;
    root.classList.add('nhn107'); root.style.setProperty('--n', n);
    if (!Q('.nhn106-ctl', root)) {
      const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
      const ctl = document.createElement('div'); ctl.className = 'nhn106-ctl'; ctl.setAttribute('role', 'group'); ctl.setAttribute('aria-label', 'News navigation');
      ctl.innerHTML = `<button class="nb" data-n107="-1" aria-label="Previous story">${ic('M15 6l-6 6 6 6')}</button><span class="nhn106-bars" aria-hidden="true">${Array.from({ length: n }, () => '<i></i>').join('')}</span><button class="nb" data-n107="1" aria-label="Next story">${ic('M9 6l6 6-6 6')}</button><span class="nhn106-n" aria-live="polite"></span>`;
      Q('.nhn-dg', root).appendChild(ctl);
      ctl.addEventListener('click', (e) => { const b = e.target.closest('[data-n107]'); if (b) newsGo107(root, Math.round(n107.v) + +b.dataset.n107); });
      const wrap = Q('.nhn-cards', root); let sx = 0, sy = 0;
      wrap.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
      wrap.addEventListener('touchend', (e) => { const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.2) newsGo107(root, Math.round(n107.v) + (dx < 0 ? 1 : -1)); }, { passive: true });
      Q('.nhn-dr', root).addEventListener('click', () => { const c = QA('.nhn-card', root)[Math.round(n107.v)]; if (c && c.href) window.open(c.href, '_blank', 'noopener'); });
    }
    if (!n107.bound) { n107.bound = true; addEventListener('scroll', () => { if (!n107.raf && Q('.nhn-deck.nhn107')) n107.raf = requestAnimationFrame(newsLoop107); }, { passive: true }); }
    n107.v = n107.t = newsTarget107(root); newsLayout107(root);
  }

  /* ---- body-size text gets a slightly heavier weight on phones ---- */
  const done = new WeakSet();
  function weights() {
    const on = phone();
    if (!on) { QA('.v106w').forEach((e) => e.classList.remove('v106w')); return; }
    QA('body *').forEach((e) => {
      if (done.has(e)) return; done.add(e);
      if (/^(H[1-6]|SVG|PATH|SCRIPT|STYLE|VIDEO|IMG|BUTTON|B|STRONG|I)$/i.test(e.tagName) || e.closest('svg,#imw-stage .imw-pan,.fzt')) return;
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
      const cs = getComputedStyle(e); if (parseFloat(cs.fontSize) <= 18 && +cs.fontWeight < 500) e.classList.add('v106w');
    });
  }

  /* ---- Highlights: the sixth card gets its own photo and caption on phones ---- */
  function glimpse() {
    if (!window.V107_IMG) return;
    QA('.hl52 a.it').forEach((a) => {
      if (a.dataset.v107 === '1' || !/Inclusion month/i.test(a.textContent)) return;
      const im = Q('.ph img', a), cap = Q(':scope > b', a); if (!im || !cap) return;
      a.dataset.v107 = '1'; im.removeAttribute('srcset'); im.src = window.V107_IMG.truck; im.style.objectPosition = '50% 30%';
      cap.textContent = 'A colleague with the vintage Coca-Cola truck at the office';
    });
  }

  /* ---- journey: native side scroll, eased, with the play button speeding it up ---- */
  function journey() {
    const pin = Q('.jy94-pin'); if (!pin) return;
    const old = Q('.jy106-sc', pin);
    if (!phone()) { if (old) old.remove(); return; }
    if (old) return;
    const fr = Q('.jy94-if', pin); if (!fr) return;
    const sc = document.createElement('div'); sc.className = 'jy102-sc jy106-sc'; sc.setAttribute('role', 'group'); sc.setAttribute('aria-label', 'Scroll sideways to move along the journey'); sc.tabIndex = 0;
    sc.innerHTML = '<div class="jy102-sp"></div>'; pin.appendChild(sc);
    const win = () => fr.contentWindow, doc = () => fr.contentDocument;
    const maxY = () => { const d = doc(); return d && d.documentElement ? d.documentElement.scrollHeight - win().innerHeight : 0; };
    const range = () => Math.max(1, sc.scrollWidth - sc.clientWidth);
    let target = 0, cur = 0, raf = 0, ext = false;
    const loop = () => {
      const m = maxY(); if (m <= 0) { raf = 0; return; }
      cur += (target - cur) * 0.16;
      if (Math.abs(target - cur) < 0.6) { cur = target; raf = 0; } else raf = requestAnimationFrame(loop);
      try { ext = true; win().scrollTo(0, cur); } catch (e) { /* ignore */ }
      requestAnimationFrame(() => { ext = false; });
    };
    sc.addEventListener('scroll', () => { if (sc._lock) return; const m = maxY(); if (m <= 0) return; target = (sc.scrollLeft / range()) * m; if (!raf) { cur = win().scrollY; raf = requestAnimationFrame(loop); } }, { passive: true });
    sc.addEventListener('touchstart', () => { try { win().dispatchEvent(new Event('wheel')); } catch (e) { /* ignore */ } }, { passive: true });
    const follow = () => { try { const w = win(); if (!w || w.__jy106) return; w.__jy106 = 1; w.addEventListener('scroll', () => { if (ext) return; const m = maxY(); if (m <= 0) return; sc._lock = true; cur = target = w.scrollY; sc.scrollLeft = (w.scrollY / m) * range(); requestAnimationFrame(() => { sc._lock = false; }); }, { passive: true }); } catch (e) { /* ignore */ } };
    fr.addEventListener('load', follow); if (doc() && doc().readyState === 'complete') follow();
  }

  /* ---- map: selected location is zoomed and centred on phones ---- */
  const flyOrig = window.imFly;
  if (typeof flyOrig === 'function' && !window.__imFly106) {
    window.__imFly106 = 1;
    window.imFly = function (i) {
      if (!phone() || typeof locPos !== 'function' || typeof HCCB_LOCS === 'undefined') return flyOrig.apply(this, arguments);
      const p = locPos(HCCB_LOCS[i]), s = S.im, z = Math.max(s.z, 3.2);
      s.z = z; s.tx = 0.5 - (p[0] / 100) * z; s.ty = 0.5 - (p[1] / 100) * z;
    };
  }

  /* ---- display-size paragraphs (statements, big quotes) keep their size; only body copy follows the 16px scale ---- */
  function markDisplay() {
    if (!phone()) return;
    const ts = document.getElementById('v106-type'); if (!ts) return;
    const els = QA('#main :is(p,li,dd,blockquote), main :is(p,li,dd,blockquote)').filter((e) => !e._d106);
    if (!els.length) return;
    ts.disabled = true;
    els.forEach((e) => { e._d106 = 1; if (parseFloat(getComputedStyle(e).fontSize) >= 22) e.classList.add('v106-disp'); });
    ts.disabled = false;
  }
  const pass = () => { topSearch(); heroVideo(); news(); glimpse(); journey(); };
  let mt = 0, wt = 0;
  const later = () => { clearTimeout(mt); mt = setTimeout(pass, 90); clearTimeout(wt); wt = setTimeout(weights, 400); };
  new MutationObserver(() => { markDisplay(); later(); }).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', () => { later(); });
  addEventListener('hashchange', () => setTimeout(later, 60));
  markDisplay(); pass(); setTimeout(pass, 500); setTimeout(weights, 900);
})();

