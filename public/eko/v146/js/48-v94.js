
(function () {
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const route = () => (typeof S !== 'undefined' ? S.route : '');
  const A = window.EKO_V94 || {};

  /* ---------- Gurugram corporate office: photo and address ---------- */
  try { if (A.guru) (window.PLANT_IMG = window.PLANT_IMG || {})['Corporate office'] = A.guru; } catch (e) { /* ignore */ }
  try { SITE_ADDR['Corporate office'] = 'Baani Corporate Suites Tower, Vigyan Vihar, Sector 56, Ghata, Haryana 122011'; } catch (e) { /* ignore */ }

  /* ---------- About: the new journey replaces the highway, no boilerplate button ---------- */
  const JY = '<section class="ab81-hw jy94" aria-label="Journey of Happiness: milestones that shaped our growth"><div class="jy94-run"><div class="jy94-pin"><iframe class="jy94-if" title="Journey of Happiness: milestones that shaped our growth" tabindex="0"></iframe></div></div></section>';
  try {
    const baseAbout = ROUTES.about;
    ROUTES.about = function () {
      let h = baseAbout.apply(this, arguments);
      h = h.replace(/<section class="ab81-hw"[\s\S]*?<\/section>/, JY);
      h = h.replace(/<button[^>]*ab78-copy[^>]*>[\s\S]*?<\/button>/g, '');
      return h;
    };
  } catch (e) { /* ignore */ }

  let JT = null;
  const jtpl = () => { if (JT == null) { try { const b = atob(A.jy || ''); JT = new TextDecoder('utf-8').decode(Uint8Array.from(b, (c) => c.charCodeAt(0))); } catch (e) { JT = ''; } } return JT; };
  const jy = { run: null, fr: null, pin: null, max: 0 };
  const jyWin = () => { try { return jy.fr && jy.fr.contentWindow; } catch (e) { return null; } };
  const pinTop = () => parseFloat(getComputedStyle(jy.pin).top) || 0;
  const span = () => Math.max(1, jy.run.offsetHeight - jy.pin.offsetHeight);
  function jyMeasure() {
    if (!jy.run || !jy.run.isConnected) return; const w = jyWin();
    let d; try { d = w && w.document && w.document.documentElement; } catch (e) { d = null; } if (!d) return;
    const m = Math.max(0, d.scrollHeight - w.innerHeight);
    if (m > 0 && Math.abs(m - jy.max) > 2) { jy.max = m; if (!matchMedia('(max-width:760px)').matches) { jy.run.style.height = (jy.pin.offsetHeight + m) + 'px'; jySync(true); } }
  }
  function jySync(force) {
    if (matchMedia('(max-width:760px)').matches) return;
    if (!jy.run || !jy.run.isConnected || !jy.max) return; const w = jyWin(); if (!w) return;
    try {
      if (!force && w.__jyInner && performance.now() - w.__jyInner < 220) return;
      const p = Math.max(0, Math.min(1, (pinTop() - jy.run.getBoundingClientRect().top) / span()));
      const y = Math.round(p * jy.max); if (Math.abs(w.scrollY - y) < 1) return;
      w.__jyExpect = y; w.scrollTo({ top: y, behavior: 'instant' }); w.__jyExpect = w.scrollY;
    } catch (e) { /* ignore */ }
  }
  /* the journey asks the page to follow when it moves itself (play button, route stops, keys) */
  let jyIn = 0, jyLast = 0;
  const jyMark = () => { jyIn = performance.now(); };
  window.__jy94Follow = function (y) {
    const now = performance.now();
    if (now - jyIn > 2000 && now - jyLast > 350) { jySync(true); return; }
    jyLast = now;
    if (matchMedia('(max-width:760px)').matches) return;
    if (!jy.run || !jy.run.isConnected || !jy.max) return;
    const top = scrollY + jy.run.getBoundingClientRect().top - pinTop() + (y / jy.max) * span();
    window.scrollTo({ top, behavior: 'instant' });
  };
  function jyInit() {
    const run = Q('.jy94-run'); if (!run) { jy.run = null; return; }
    if (jy.run === run) return;
    const fr = Q('iframe', run), pin = Q('.jy94-pin', run);
    Object.assign(jy, { run, fr, pin, max: 0 });
    const doc = jtpl(); if (!doc) return;
    fr.addEventListener('load', () => { try { const w = fr.contentWindow; ['pointerdown', 'keydown', 'touchstart'].forEach((t) => w.addEventListener(t, jyMark, true)); try { const EP = w.Element.prototype, HP = w.HTMLElement.prototype, of = HP.focus; EP.scrollIntoView = function (o) { try { const r = this.getBoundingClientRect(), blk = (o && o.block) || 'start'; const top = w.scrollY + r.top - (blk === 'center' ? (w.innerHeight - r.height) / 2 : blk === 'end' ? w.innerHeight - r.height : 0); w.scrollTo({ top, behavior: (o && o.behavior) || 'auto' }); } catch (er) { /* ignore */ } }; HP.focus = function (o) { return of.call(this, Object.assign({}, o || {}, { preventScroll: true })); }; } catch (er) { /* ignore */ } } catch (e) { /* ignore */ } jyMeasure(); let n = 0; const t = setInterval(() => { jyMeasure(); if (++n > 16 || !run.isConnected) clearInterval(t); }, 500); });
    fr.srcdoc = doc;
  }
  addEventListener('scroll', () => { if (jy.run) jySync(false); }, { passive: true });
  addEventListener('resize', () => { if (jy.run) setTimeout(jyMeasure, 450); });

  /* ---------- homepage: ERG icons on the brand gradient ---------- */
  const ERG_IC = [
    '<path d="M3 5.5C5.5 4.6 8.6 4.7 12 6.6c3.4-1.9 6.5-2 9-1.1v13c-2.5-.9-5.6-.8-9 1.1-3.4-1.9-6.5-2-9-1.1z"/><path d="M12 6.6v13"/>',
    '<circle cx="12" cy="4.6" r="1.9"/><path d="M5 8.6l7 1.6 7-1.6"/><path d="M12 10.2v5L9 21M12 15.2l3 5.8"/>',
    '<path d="M12 21v-8"/><path d="M12 13c0-4.2 3-7.2 8-7.2 0 4.2-3 7.2-8 7.2z"/><path d="M12 15.4c0-3.2-2.5-5.8-7-5.8 0 3.2 2.5 5.8 7 5.8z"/>'
  ];
  function erg() {
    QA('.v85-ec').forEach((c, i) => { const s = Q('.v85-ec-ic svg', c); if (s && !s.dataset.v94 && ERG_IC[i]) { s.dataset.v94 = '1'; s.setAttribute('viewBox', '0 0 24 24'); s.innerHTML = ERG_IC[i]; } });
  }

  /* ---------- homepage: Presence in India head copy and counter ---------- */
  function india() {
    const s = Q('.f-india'); if (!s) return;
    const fh = Q('.in-tx .fh-t', s) || Q('.in-tx', s);
    if (fh && !Q('.in94-net', s)) fh.insertAdjacentHTML('beforeend', '<div class="in94-net"><h3>A network built to reach far and wide</h3><p>Our bottling and distribution network gives us the scale to serve markets across India while staying close to the communities we operate in.</p></div>');
    const head = Q('.in-head', s);
    if (head && !Q('.in94-stats', head)) {
      let rows = []; try { rows = HCC_FOOT; } catch (e) { rows = []; }
      if (rows.length) { const cell = (x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`; const r1 = rows.slice(0, 3), r2 = rows.slice(3, 6);
        head.insertAdjacentHTML('beforeend', `<div class="in94-stats" role="group" aria-label="HCC in numbers"><div class="in94-row">${r1.map(cell).join('')}</div>${r2.length ? `<hr class="in94-rule"><div class="in94-row">${r2.map(cell).join('')}</div>` : ''}</div>`); }
    }
  }

  /* ---------- Leadership team: the ticket card from the homepage ---------- */
  document.addEventListener('click', (e) => {
    if (route() !== 'leadTeam' || typeof window.profOpen94 !== 'function') return;
    const b = e.target.closest && e.target.closest('#main [data-act="pcard"]'); if (!b) return;
    const v = b.dataset.v || ''; let id = null;
    try { if (v === 'ceo') id = 'ceo'; else if (/^top:\d+$/.test(v)) { const L = LEAD[+v.slice(4) + 1]; id = L && L.id; } } catch (er) { id = null; }
    if (!id) return;
    e.preventDefault(); e.stopImmediatePropagation(); window.profOpen94(id, b);
  }, true);
  function leadTeam() {
    if (route() !== 'leadTeam') return; const h = Q('#hdr');
    if (h) document.documentElement.style.setProperty('--hdr94', h.offsetHeight + 'px');
  }

  function about() {
    if (route() !== 'about') return;
    QA('#main .ab78-copy').forEach((b) => b.remove());
  }

  function pass() {
    document.documentElement.dataset.r94 = route() || '';
    erg(); india(); jyInit(); leadTeam(); about();
  }
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(pass, 60); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(pass, 40); };
  window.addEventListener('hashchange', () => setTimeout(pass, 0));
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
  pass(); setTimeout(pass, 300);
})();
