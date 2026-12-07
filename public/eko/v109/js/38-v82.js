
/* =====================================================================
   v82: home-style banners on every page, rotating search line, Who we
   are vision, What we do redesign, highlight photos, footer cap
   ===================================================================== */
(function () {
  const V82 = window.EKO_V82 || {};
  const Q = (s, r) => (r || document).querySelector(s);

  /* ---------- banners: the header sits over the photo, as on the home page ---------- */
  function hdr82() {
    const inner = typeof S !== 'undefined' && S.route !== 'home' && S.route !== 'login' && !!Q('main.pg4 > .bn');
    document.body.classList.toggle('v82-tr', inner);
    if (inner && window.scrollY <= 40) document.body.classList.remove('hdr-solid');
  }
  addEventListener('scroll', hdr82, { passive: true });

  /* ---------- search line: rotates through what you can find ---------- */
  const ROT = ['Refresh and Explore', 'Discover people', 'Discover places', 'Discover policies', 'Discover possibilities'];
  let rotI = 0, rotT = 0;
  function search82() {
    const ph = Q('#hz-search .hs48-ph'); if (!ph || ph.dataset.v82) return;
    ph.dataset.v82 = '1'; ph.innerHTML = `<span class="hs48-k">Search:</span> <span class="v82-rot" aria-hidden="true"><span class="v82-w">${ROT[0]}</span></span>`;
    const hs = Q('#hs'); if (hs) hs.setAttribute('aria-label', 'Search: discover people, places, policies and possibilities');
    clearInterval(rotT);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotT = setInterval(() => {
      const box = Q('#hz-search .v82-rot'); if (!box) { clearInterval(rotT); return; }
      rotI = (rotI + 1) % ROT.length; const old = box.querySelector('.v82-w'); const nw = document.createElement('span'); nw.className = 'v82-w in'; nw.textContent = ROT[rotI];
      box.appendChild(nw); if (old) { old.classList.add('out'); setTimeout(() => old.remove(), 520); }
    }, 2600);
  }

  /* ---------- home: highlight photos, leader quote ---------- */
  function home82() {
    if (typeof S === 'undefined' || S.route !== 'home') return;
    const cols = Q('.hl52') ? [...Q('.hl52').querySelectorAll('a.it')] : [];
    const set = (match, src) => { const a = cols.find((x) => match.test(x.textContent)); const im = a && (a.querySelector(':scope > span:nth-of-type(2) > img') || a.querySelector('img')); if (im && src && im.dataset.v82 !== '1') { im.dataset.v82 = '1'; im.removeAttribute('srcset'); im.src = src; } };
    set(/Inclusion month/, V82.incl);
  }

  /* ---------- footer: the eKO cap ---------- */
  function ftr82() {
    const w = Q('#ftr .ft59-lg .wordmark'); const cap = Q('.hdr59-cap');
    if (w && cap && !Q('#ftr .v82-cap')) { const img = document.createElement('img'); img.className = 'v82-cap'; img.src = cap.getAttribute('src'); img.alt = 'eKO, the Hindustan Coca-Cola employee portal'; w.replaceWith(img); }
  }

  /* ---------- What we do: the value chain on a conveyor ---------- */
  ROUTES.what = function () {
    return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Employees outside the HCC plant', 'Our business', 'Serving consumers across India', 'We are one of India’s leading non-alcoholic ready-to-drink beverage companies and a key bottling partner within The Coca-Cola System, serving consumers across Southern and Western India through a strong manufacturing and distribution network.')}
    <section class="wd82" aria-labelledby="wd82-h"><div class="ab76-in">
      <div class="wd82-h"><span class="ab76-eyb">Strategic core drivers</span><h2 id="wd82-h">How we deliver across the value chain</h2><p>Our integrated approach brings together manufacturing, distribution, customer service and in-market execution to ensure our beverages are always within easy reach of consumers across the markets we serve.</p></div>
      <div class="wd82-belt" aria-hidden="true"><i class="wd82-track"></i>${VC.map((x, i) => `<span class="wd82-stop" style="--c:${x[4]};--i:${i}"><b>0${i + 1}</b></span>`).join('')}</div>
      <ol class="wd82-grid">${VC.map((x, i) => `<li style="--c:${x[4]};--i:${i}"><span class="wd82-wm" aria-hidden="true">0${i + 1}</span><span class="wd82-k"><i aria-hidden="true"></i>${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></li>`).join('')}</ol>
    </div></section>`;
  };

  let mt = 0; const run = () => { clearTimeout(mt); mt = setTimeout(() => { hdr82(); home82(); ftr82(); }, 50); };
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); hdr82(); setTimeout(() => { home82(); ftr82(); }, 30); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); else run(); } catch (e) { run(); }
})();

