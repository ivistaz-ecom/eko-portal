
/* v62: draw the Find your people tree top-down. The app still builds the
   same nodes; this only places the chosen function's leaders under it and
   draws the connecting lines. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  let raf = 0;
  function host() { return document.querySelector('.mixk-life [data-br-cols]'); }
  function draw() {
    raf = 0; const h = host(); if (!h) return;
    const fn = [...h.querySelectorAll('.br47-col[data-lv="1"] .br47-n')];
    const fi = fn.findIndex((n) => n.classList.contains('on')); if (fi > -1) h.dataset.fi = fi; else delete h.dataset.fi;
    const wrap = h.parentElement; let svg = wrap.querySelector(':scope > .v62-ln');
    if (!svg) { svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'v62-ln'); svg.setAttribute('aria-hidden', 'true'); wrap.insertBefore(svg, wrap.firstChild); }
    if (!window.matchMedia('(min-width: 900px)').matches || h.closest('[hidden]')) { svg.innerHTML = ''; return; }
    let r0 = wrap.getBoundingClientRect();
    const R = (el) => { const b = el.getBoundingClientRect(); return { l: b.left - r0.left, r: b.right - r0.left, t: b.top - r0.top, b: b.bottom - r0.top, cx: b.left - r0.left + b.width / 2, cy: b.top - r0.top + b.height / 2 }; };
    const col = (lv) => h.querySelector(`.br47-col[data-lv="${lv}"]`);
    const nodes = (lv) => { const c = col(lv); return c ? [...c.querySelectorAll('.br47-list > .br47-n')] : []; };
    let d = '', don = '', dots = [];
    const f = (n) => n.toFixed(1);
    /* parent above a row of children: down, across, down */
    const fan = (p, kids, onKid) => {
      if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const top = Math.min(...K.map((k) => k.t)); const by = P.b + (top - P.b) / 2;
      const xs = K.map((k) => k.cx).concat(P.cx);
      d += `M${f(P.cx)} ${f(P.b)}V${f(by)}M${f(Math.min(...xs))} ${f(by)}H${f(Math.max(...xs))}`;
      K.forEach((k, i) => { const s = `M${f(k.cx)} ${f(by)}V${f(k.t)}`; if (kids[i] === onKid) don += `M${f(P.cx)} ${f(P.b)}V${f(by)}H${f(k.cx)}V${f(k.t)}`; else d += s; dots.push([k.cx, k.t, kids[i] === onKid]); });
      dots.push([P.cx, P.b, !!onKid]);
    };
    /* parent above a stack: a spine through the gaps */
    const stack = (p, kids, onKid) => {
      if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const x = K[0].cx;
      don += `M${f(P.cx)} ${f(P.b)}V${f(K[0].t)}`; dots.push([P.cx, P.b, true], [x, K[0].t, true]);
      for (let i = 0; i < K.length - 1; i++) d += `M${f(x)} ${f(K[i].b)}V${f(K[i + 1].t)}`;
    };
    /* parent in one column, children stacked in the next column: out, along, in */
    const across = (p, kids, onKid) => {
      if (!p || !kids.length) return; const P = R(p), K = kids.map(R); const right = K[0].l > P.r;
      const ex = right ? P.r : P.l, kx = right ? K[0].l : K[0].r, gx = ex + (kx - ex) / 2;
      const ys = K.map((k) => k.cy).concat(P.cy);
      don += `M${f(ex)} ${f(P.cy)}H${f(gx)}`; dots.push([ex, P.cy, true]);
      d += `M${f(gx)} ${f(Math.min(...ys))}V${f(Math.max(...ys))}`;
      K.forEach((k, i) => { const nx = right ? k.l : k.r; if (kids[i] === onKid) don += `M${f(gx)} ${f(P.cy)}V${f(k.cy)}H${f(nx)}`; else d += `M${f(gx)} ${f(k.cy)}H${f(nx)}`; dots.push([nx, k.cy, kids[i] === onKid]); });
    };
    /* a branch starts level with the card it grew from */
    const align = (lv, from) => {
      const c = col(lv); if (!c) return; c.style.marginTop = '0px'; if (!from) return;
      const first = c.querySelector('.br47-list > .br47-n'); if (!first) return;
      const delta = from.getBoundingClientRect().top - first.getBoundingClientRect().top; c.style.marginTop = Math.max(0, delta) + 'px';
    };
    const ceo = nodes(0)[0], fOn = fn[fi], leaders = nodes(2), pOn = leaders.find((n) => n.classList.contains('on')), teams = nodes(3), tOn = teams.find((n) => n.classList.contains('on')), locs = nodes(4);
    align(3, pOn); if (!(h.dataset.fi === '1')) align(4, tOn); else { const c4 = col(4); if (c4) c4.style.marginTop = '0px'; }
    r0 = wrap.getBoundingClientRect(); const W = wrap.offsetWidth, H = wrap.offsetHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    fan(ceo, fn, fOn);
    if (fOn) stack(fOn, leaders, pOn);
    if (pOn) across(pOn, teams, tOn);
    if (tOn) { const T = R(tOn), L = locs.length ? R(locs[0]) : null;
      if (L && (L.l > T.r || L.r < T.l)) across(tOn, locs, null);
      else if (L) { /* same column, below: run down the outer edge */ const K = locs.map(R), gx = T.r + 22; don += `M${f(T.r)} ${f(T.cy)}H${f(gx)}V${f(K[0].cy)}`; dots.push([T.r, T.cy, true]); d += `M${f(gx)} ${f(K[0].cy)}V${f(K[K.length - 1].cy)}`; K.forEach((k) => { d += `M${f(gx)} ${f(k.cy)}H${f(k.r)}`; dots.push([k.r, k.cy, false]); }); } }
    svg.innerHTML = `<path d="${d}"/><path class="on" d="${don}"/>` + dots.map(([x, y, on]) => `<circle class="${on ? 'on' : ''}" cx="${f(x)}" cy="${f(y)}" r="3.5"/>`).join('');
  }
  const later = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const burst = () => { later(); setTimeout(later, 180); setTimeout(later, 560); };
  let mo = null, watched = null;
  function watch() {
    const h = host(); if (!h || h === watched) return; watched = h;
    if (mo) mo.disconnect(); mo = new MutationObserver(burst); mo.observe(h, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    const box = h.closest('.br47'); if (box) mo.observe(box, { attributes: true, attributeFilter: ['hidden'] });
    burst();
  }
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', burst);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(burst);
  watch();
})();
