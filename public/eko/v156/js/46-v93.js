
/* =====================================================================
   v93: layered brand bottles, map tour, leadership/message heroes,
   footer, ERG header, portraits at full quality, journey cap logo
   ===================================================================== */
(function () {
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const route = () => (typeof S !== 'undefined' ? S.route : '');
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  /* ---------- leaders: the uploaded portraits, not the compressed ones ---------- */
  const LP = window.EKO_LP || {};
  try { LEAD.forEach((l) => { if (LP[l.id]) l.src = LP[l.id]; }); } catch (e) { /* ignore */ }
  try { const pac = LEAD.find((l) => l.id === 'pac'); if (pac) { pac.src = "/eko/content/joiners/bratin-roy.webp"; pac.img = ''; } } catch (e) { /* ignore */ }
  if (LP.ceo) { window.LEAD_G9 = LP.ceo; try { (window.EKO_V77 = window.EKO_V77 || {}).ceo = LP.ceo; } catch (e) { /* ignore */ } }

  /* =================================================================
     1. SCROLL BOTTLE: separate liquid, label, glass and cap layers
     ================================================================= */
  const BR = window.EKO_BR2 || {};
  const MAP = { home: 'coke', about: 'thumsup', ourHccb: 'thumsup', who: 'sprite', what: 'fanta', leadership: 'maaza', leadOrg: 'limca', leadTeam: 'diet', leadMsg: 'rimzim', functions: 'tuc', isc: 'fanta', commercial: 'thumsup', enabling: 'limca', hr: 'maaza', toolkit: 'sprite', news: 'coke', locations: 'rimzim', assets: 'diet', community: 'tuc', life: 'tuc' };
  const KEYS = ['coke', 'diet', 'fanta', 'limca', 'maaza', 'rimzim', 'sprite', 'thumsup', 'tuc'];
  const NAMES = { coke: 'Coca-Cola', diet: 'Diet Coke', fanta: 'Fanta', limca: 'Limca', maaza: 'Maaza', rimzim: 'RimZim Jeera', sprite: 'Sprite', thumsup: 'Thums Up', tuc: 'Thums Up Charged' };
  const brandFor = (r) => { if (MAP[r]) return MAP[r]; let h = 0; for (const ch of String(r)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return KEYS[h % KEYS.length]; };
  const bt = { k: '', b: null, els: null, fill: 1, open: false, amp: 0.3, ph: 0, vel: 0, tilt: 0, lastY: 0, raf: 0 };
  const rnd = (seed) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const surface = (y, A, ph, tilt) => { const p = []; for (let i = 0; i <= 12; i++) { const x = i / 12 * 100; p.push([x, y + A * Math.sin(ph + i * 0.62) + tilt * (x - 50) / 50]); } return p; };
  const pstr = (a) => a.map((p) => p[0].toFixed(1) + '% ' + p[1].toFixed(2) + '%').join(',');
  function buildBottle() {
    const btn = document.getElementById('btl'); if (!btn) return;
    const k = brandFor(route() || 'home'); const b = BR[k]; if (!b) return;
    if (btn.dataset.brand === k && bt.els && btn.contains(bt.els.liq)) return;
    bt.k = k; bt.b = b; btn.dataset.brand = k;
    const r = rnd(7 + k.length * 13); let bub = '';
    for (let i = 0; i < 26; i++) bub += `<i style="--x:${(24 + r() * 52).toFixed(0)}%;--s:${(2 + r() * 3).toFixed(1)}px;--t:${(1.5 + r() * 1.8).toFixed(2)}s;--d:-${(r() * 3).toFixed(2)}s"></i>`;
    btn.innerHTML = `<img class="b93 b93-liq" src="${b.liq}" alt=""><span class="b93 b93-foam" aria-hidden="true"></span><span class="b93 b93-fz btl55-fz" id="btlFz" aria-hidden="true">${bub}</span><img class="b93 b93-lab" src="${b.lab}" alt=""><img class="b93 b93-gls" src="${b.gls}" alt=""><img class="btl55-cap b93 b93-cap" id="btlCap" src="${b.cap}" alt=""><img class="btl60-cc b93-cc" src="${b.cc}" alt="">`;
    btn.style.setProperty('--btl-ar', b.w + ' / ' + b.h);
    btn.style.setProperty('--dx', '-148%'); btn.style.setProperty('--dy', Math.round(170 * b.h / b.w) + '%');
    btn.style.setProperty('--foam', b.foam); btn.style.setProperty('--fzc', b.fz);
    const liq = Q('.b93-liq', btn), foam = Q('.b93-foam', btn), fz = Q('.b93-fz', btn);
    [foam, fz].forEach((e) => { e.style.webkitMaskImage = e.style.maskImage = `url(${b.liq})`; });
    bt.els = { liq, foam, fz }; btn.setAttribute('title', NAMES[k] + ' · back to top');
    paint(); window.dispatchEvent(new Event('scroll'));
  }
  function paint() {
    const b = bt.b, e = bt.els; if (!b || !e) return;
    const has = bt.fill > 0.01, y = has ? b.top + (1 - bt.fill) * (b.bot - b.top) : 101;
    const A = bt.open && has ? bt.amp : 0, pts = surface(y, A, bt.ph, bt.tilt);
    const top = pstr(pts), cp = `polygon(${top},100% 101%,0% 101%)`;
    const w = document.getElementById('btlw'), th = w && w.classList.contains('fizzing') ? 3.6 : 2.1;
    const lo = pts.slice().reverse().map((p) => [p[0], p[1] + th]);
    const bp = `polygon(${top},${pstr(lo)})`, show = bt.open && has && bt.fill > 0.03;
    [e.liq, e.fz].forEach((x) => { x.style.clipPath = x.style.webkitClipPath = cp; });
    e.foam.style.clipPath = e.foam.style.webkitClipPath = bp;
    e.foam.style.opacity = show ? '1' : '0'; e.fz.style.opacity = show ? '1' : '0';
  }
  function loop(ts) {
    bt.raf = 0; if (!(bt.open && bt.fill > 0.02) || document.hidden || reduce()) { paint(); return; }
    bt.ph = ts / 1000 * 3.1; bt.vel *= 0.93;
    const base = 0.32 + Math.min(1.5, Math.abs(bt.vel) * 0.03); bt.amp += (base - bt.amp) * 0.12;
    bt.tilt = Math.max(-1.3, Math.min(1.3, bt.vel * 0.02)); paint(); bt.raf = requestAnimationFrame(loop);
  }
  window.bt93 = { set(fill, open, y) {
    const v = y - bt.lastY; bt.lastY = y; bt.vel = bt.vel * 0.6 + Math.max(-80, Math.min(80, v)) * 0.4;
    bt.fill = fill; bt.open = open; if (bt.els) { paint(); if (open && fill > 0.02 && !bt.raf && !reduce()) bt.raf = requestAnimationFrame(loop); }
  }, build: buildBottle };

  /* =================================================================
     2. MAP: markers appear one by one, five seconds apart
     ================================================================= */
  const IM = { n: 0, done: false, user: false, playing: true, timer: 0, io: null, obs: null };
  const pins = () => QA('#imw .impin');
  const all = () => IM.done || IM.user || route() !== 'home' || reduce();
  function syncPins() { const p = pins(), a = all(); p.forEach((el, i) => el.classList.toggle('im93-h', !a && i >= IM.n)); const b = Q('[data-im93="pp"]'); if (b) { b.setAttribute('aria-pressed', !IM.playing); b.setAttribute('aria-label', (IM.playing ? 'Pause' : 'Play') + ' the location tour (' + Math.min(IM.n, HCCB_LOCS.length) + ' of ' + HCCB_LOCS.length + ')'); b.dataset.on = IM.playing ? '1' : '0'; } }
  function stopT() { clearInterval(IM.timer); IM.timer = 0; }
  function finish() { IM.done = true; stopT(); try { S.im.sel = -1; imApply(); } catch (e) { /* ignore */ } syncPins(); }
  function step() {
    if (route() !== 'home' || !Q('#imw')) { stopT(); return; }
    if (IM.n >= HCCB_LOCS.length) { finish(); return; }
    IM.n++; const i = IM.n - 1; syncPins(); const el = pins()[i];
    if (el) { el.classList.remove('im93-new'); void el.offsetWidth; el.classList.add('im93-new'); }
    try { S.im.sel = i; imApply(); } catch (e) { /* ignore */ }
    syncPins();
  }
  function startT() { if (IM.timer || IM.done || IM.user || !IM.playing || reduce() || route() !== 'home') return; if (IM.n === 0) step(); IM.timer = setInterval(step, 5000); }
  function userTook() { if (IM.user || IM.done) return; IM.user = true; stopT(); syncPins(); }
  document.addEventListener('pointerdown', (e) => { if (route() === 'home' && e.target.closest && e.target.closest('#imw') && !e.target.closest('[data-im93]')) userTook(); }, true);
  document.addEventListener('input', (e) => { if (route() === 'home' && e.target.closest && e.target.closest('#imw')) userTook(); }, true);
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-im93="pp"]'); if (!b) return;
    IM.playing = !IM.playing; if (IM.playing) { IM.user = false; startT(); } else stopT(); syncPins();
  });
  function mapPass() {
    const w = Q('#imw'); if (!w || route() !== 'home') return;
    const ctl = Q('.imw-ctl', w);
    if (ctl && !Q('[data-im93]', ctl) && !reduce()) ctl.insertAdjacentHTML('beforeend', '<button type="button" data-im93="pp" data-on="1" aria-pressed="false" aria-label="Pause the location tour"><svg class="ico i-pause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><svg class="ico i-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>');
    syncPins();
    if (w !== IM.obs) {
      IM.obs = w; if (IM.io) IM.io.disconnect(); const tgt = w.closest('.f-india') || Q('.imw-stage', w) || w;
      if ('IntersectionObserver' in window) { IM.io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) startT(); else stopT(); }), { threshold: [0], rootMargin: '0px 0px -30% 0px' }); IM.io.observe(tgt); }
      else startT();
    }
  }

  /* =================================================================
     3. PAGE PASSES
     ================================================================= */
  const capSrc = () => { const c = Q('.hdr59-cap'); return c ? c.getAttribute('src') : ''; };
  function journeyCap() {
    QA('iframe.ab81-if').forEach((fr) => {
      if (fr.dataset.v93) return; const go = () => {
        try {
          const d = fr.contentDocument, cap = capSrc(); if (!d || !cap || !d.body) return;
          const badge = QA('span', d).find((s) => s.textContent.trim() === 'HCC');
          if (badge) badge.outerHTML = `<img src="${cap}" alt="eKO" style="height:34px;width:auto;display:block;flex:none">`;
          QA('text', d).filter((t) => t.textContent.trim() === 'HCC').forEach((t) => {
            const x = +t.getAttribute('x') || 140, y = +t.getAttribute('y') || 140;
            t.outerHTML = `<image href="${cap}" x="${x - 21}" y="${y - 26}" width="42" height="42" preserveAspectRatio="xMidYMid meet"/>`;
          });
          fr.setAttribute('title', 'Milestones That Shaped Our Growth: a drive through our journey');
        } catch (e) { /* ignore */ }
      };
      fr.dataset.v93 = '1'; fr.addEventListener('load', go); if (fr.contentDocument && fr.contentDocument.readyState === 'complete' && fr.contentDocument.body && fr.contentDocument.body.children.length) go();
    });
  }
  function footer93() {
    const f = Q('#ftr'); if (!f) return; const l = Q('.fx-l', f), s = Q('.fx-s', f);
    if (l && s && s.parentElement !== l) { l.appendChild(s); s.classList.add('ft93-soc'); }
    const bt_ = Q('.bt', f); if (bt_) bt_.classList.add('ft93-copy');
  }
  function erg93() {
    const hd = Q('.v85-erg .v85-head'), lk = Q('.v85-erg .v85-lnk'); if (hd && lk && lk.parentElement !== hd) hd.appendChild(lk);
  }
  function leadTeam93() {
    if (route() !== 'leadTeam') return; const lf = Q('main.pg4>section.lf48'); if (!lf || lf.dataset.v93) return; lf.dataset.v93 = '1';
    const bn = Q('main.pg4>.bn'); if (bn) bn.remove();
    const h = document.createElement('div'); h.className = 'lt93-hero';
    h.innerHTML = '<div class="lt93-in"><span class="lt93-eyb">Our Leadership</span><h1>Leadership team</h1><p>The people steering HCC, with their department and designation.</p></div>';
    lf.insertBefore(h, lf.firstChild);
  }
  function msg93() {
    if (route() !== 'leadMsg') return; const bl = Q('main.pg4>.bn .bn-l'); if (!bl || bl.dataset.v93) return; bl.dataset.v93 = '1';
    const html = `<div class="lm93-msg"><span class="lm93-eyb">Message of the month · October</span><blockquote><span class="lm93-q" aria-hidden="true">“</span>Every bottle we ship starts with someone on this team. Let’s keep raising the bar, together.</blockquote><p class="lm93-by"><b>Hemant Rupani</b><span>Chief Executive Officer</span></p><div class="lm93-act"><button class="bt bt-k" data-act="toast" data-m="The full message opens here">Read the full message ${typeof ic === 'function' ? ic('arrow', 16) : ''}</button><button class="bt bt-o" data-act="toast" data-m="The short video opens here">${typeof ic === 'function' ? ic('play', 16) : ''} Watch</button></div></div>`;
    const p = Q('p', bl); if (p) p.insertAdjacentHTML('afterend', html), p.remove(); else bl.insertAdjacentHTML('beforeend', html);
  }
  function crop93() {
    QA('.hl52 a').forEach((a) => { if (/Inclusion month/i.test(a.textContent)) { const i = Q('span.ph img, .ph img', a) || a.querySelector('img:last-of-type'); if (i && i.naturalWidth > 300) i.style.objectPosition = '43% 22%'; } });
  }
  function news93() {
    const i = Q('[data-nh-fb="sustain"]'); if (i) i.classList.add('v93-enh');
  }
  function pass() { crop93(); buildBottle(); mapPass(); journeyCap(); footer93(); erg93(); leadTeam93(); msg93(); news93(); }
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(pass, 70); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(pass, 50); };
  window.addEventListener('hashchange', () => setTimeout(pass, 0));
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
  pass(); setTimeout(pass, 300);
})();

