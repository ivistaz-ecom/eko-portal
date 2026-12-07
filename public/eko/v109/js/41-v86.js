
/* =====================================================================
   v86: banners chosen so no face sits under the colour wash or gets
   cropped; Strategic core drivers as expanding panels; values and
   behaviours as an editorial selector
   ===================================================================== */
(function () {
  const V = window.EKO_V85 || {}, V7 = window.EKO_V77 || {}, V8 = window.EKO_V80 || {};
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const H = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const route = () => (typeof S !== 'undefined' ? S.route : '');

  /* ---------- banners: photo, focal point, and how far the colour reaches ---------- */
  /* [image, object-position, wash] — "narrow" keeps the colour to the left third */
  const PIC = {
    about: [V7.m2022, 'center 40%', 'wide'], ourHccb: [V7.m2022, 'center 40%', 'wide'],
    who: [V.commercial, '55% 28%', 'narrow'],
    what: [V7.m2000, 'center 50%', 'wide'],
    functions: [V.isc, '70% 25%', 'wide'],
    isc: [V7.m2016, 'center 55%', 'wide'],
    commercial: [V.serve, '70% 22%', 'wide'],
    enabling: [(window.EKO_V76 || {}).login, 'center 45%', 'wide'],
    hr: [V.hr, '50% 18%', 'narrow'],
    toolkit: [V.about, 'center 45%', 'wide'],
    news: [V7.m2023, 'center 35%', 'wide'],
    locations: [V7.m2014, 'center 50%', 'wide'],
    community: [V.toolkit, '45% 22%', 'narrow'], life: [V.toolkit, '45% 22%', 'narrow'],
    leadership: [V8.team, '55% 30%', 'narrow'], leadTeam: [(typeof IMG !== 'undefined' && IMG.qupid) || V8.team, 'center 30%', 'narrow'], leadMsg: [null, 'center', 'wide'], leadOrg: [V.enabling, '60% 22%', 'wide'],
    assets: [V.assets, '60% 40%', 'wide']
  };
  function banner86() {
    const r = route(); const cfg = PIC[r];
    document.body.dataset.bnw = cfg ? cfg[2] : 'wide';
    const img = Q('main.pg4 > .bn .bn-r img'); if (!img || !cfg || !cfg[0]) return;
    if (img.getAttribute('src') !== cfg[0]) { img.setAttribute('src', cfg[0]); img.removeAttribute('srcset'); }
    img.style.setProperty('object-position', cfg[1], 'important');
  }

  /* ---------- Strategic core drivers: four panels that open one at a time ---------- */
  function drivers86() {
    return `<div class="wd86-acc" data-wd86 role="tablist" aria-label="The value chain, step by step">${VC.map((x, i) => `<button class="wd86-p" role="tab" aria-selected="${i === 0}" data-wd86-i="${i}" style="--c:${x[4]}">
        <span class="wd86-top"><b class="wd86-n">0${i + 1}</b><span class="wd86-ic" aria-hidden="true">${ic(x[3], 26)}</span></span>
        <span class="wd86-v" aria-hidden="true">${x[0]}</span>
        <span class="wd86-body"><span class="wd86-k">${x[0]}</span><strong>${x[1]}</strong><span class="wd86-t">${x[2]}</span></span>
        
      </button>`).join('')}</div>`;
  }
  const baseWhat = ROUTES.what;
  ROUTES.what = function () {
    return baseWhat.apply(this, arguments).replace(/<div class="wd85-g"[\s\S]*?<\/ol>/, drivers86()).replace('class="wd85"', 'class="wd85 wd86"');
  };
  let wT = 0;
  function wdSet(i, user) {
    QA('[data-wd86] .wd86-p').forEach((p) => p.setAttribute('aria-selected', +p.dataset.wd86I === i));
    if (user) { clearInterval(wT); wT = 0; }
  }
  function wdInit() {
    clearInterval(wT); wT = 0; const a = Q('[data-wd86]'); if (!a) return;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) wT = setInterval(() => { const b = Q('[data-wd86]'); if (!b) { clearInterval(wT); return; } const cur = QA('.wd86-p', b).findIndex((p) => p.getAttribute('aria-selected') === 'true'); wdSet((cur + 1) % VC.length, false); }, 6000);
  }
  document.addEventListener('click', (e) => { const p = e.target.closest('.wd86-p'); if (p) wdSet(+p.dataset.wd86I, true); });
  document.addEventListener('mouseover', (e) => { const p = e.target.closest('.wd86-p'); if (p && matchMedia('(hover: hover) and (min-width: 901px)').matches) wdSet(+p.dataset.wd86I, true); });
  document.addEventListener('keydown', (e) => { const p = e.target.closest && e.target.closest('.wd86-p'); if (!p || !/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); const n = (+p.dataset.wd86I + (e.key === 'ArrowRight' ? 1 : VC.length - 1)) % VC.length; wdSet(n, true); const t = Q(`.wd86-p[data-wd86-i="${n}"]`); if (t) t.focus(); });

  /* ---------- values and behaviours: pick a value, read its behaviours ---------- */
  const VALS = [
    { k: 'Own', c: '#F50002', d: 'We take responsibility, act like owners and keep our promises.', bh: [['Act like owners', 'Fix the small thing on the line before it becomes a big thing.'], ['Be curious', 'Ask why twice, then try a better way.'], ['Empower people', 'Give your team the call, and back them when they make it.'], ['Win together', 'Share the credit across plants, sales and support teams.']] },
    { k: 'Grow', c: '#FD6310', d: 'We keep learning and help our people, partners and communities grow with us.', bh: [] },
    { k: 'Win', c: '#2F9E52', d: 'We win together, with superlative execution in every market.', bh: [] }
  ];
  function valDetail(i) {
    const v = VALS[i];
    const list = v.bh.length ? `<ol class="v86-bl">${v.bh.map((b, j) => `<li><span class="v86-bn">0${j + 1}</span><div><h3>${b[0]}</h3><p><span>What it looks like</span>${b[1]}</p></div></li>`).join('')}</ol>`
      : `<p class="v86-wait">The behaviours for ${v.k} will appear here once HCC shares them.</p>`;
    return `<div class="v86-det" style="--c:${v.c}"><p class="v86-vd">${v.d}</p><span class="v86-bh">Behaviours</span>${list}</div>`;
  }
  function valsHtml() {
    return `<div class="v86-vals" data-v86-vals><div class="v86-pick" role="tablist" aria-label="Our values" aria-orientation="vertical">${VALS.map((v, i) => `<button role="tab" aria-selected="${i === 0}" data-v86-val="${i}" style="--c:${v.c}"><span>0${i + 1}</span><b>${v.k}<i>.</i></b></button>`).join('')}</div><div data-v86-det aria-live="polite">${valDetail(0)}</div></div>`;
  }
  const baseWho = ROUTES.who;
  ROUTES.who = function () {
    return baseWho.apply(this, arguments).replace(/<p class="v85-vsub">[\s\S]*?<\/p><div class="v85-vwrap" data-v85-vals>[\s\S]*?<\/ul><\/div>/, `<p class="v85-vsub">Choose a value to see the behaviours that bring it to life.</p>${valsHtml()}`);
  };
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-v86-val]'); if (!t) return;
    const w = t.closest('[data-v86-vals]'); const i = +t.dataset.v86Val;
    QA('[data-v86-val]', w).forEach((b) => b.setAttribute('aria-selected', b === t));
    const d = Q('[data-v86-det]', w); if (d) d.innerHTML = valDetail(i);
  });

  /* ---------- after every render ---------- */
  let mt = 0;
  new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(banner86, 70); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain;
  window.renderMain = function () { base.apply(this, arguments); banner86(); setTimeout(() => { banner86(); wdInit(); }, 60); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

