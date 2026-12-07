
/* =====================================================================
   v81: highway milestones on About, home-like banners and section
   spacing, What we do flow, Who we are video tiles, Message from the
   leaders layout, calendar and newsroom fixes
   ===================================================================== */
(function () {
  const V7 = window.EKO_V77 || {}, V8 = window.EKO_V80 || {};
  const H = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- About: the highway journey ---------- */
  const MILES81 = [
    ['1997', 'Company incorporated', 'Our company was incorporated, marking the beginning of the The Coca-Cola Company’s re-entry journey in India', 'Re-entry begins'],
    ['2000', 'Beginning commercial production', 'Commercial production began at Khurda, Odisha. We also established a bottling unit at Wada, Maharashtra where Kinley was launched.', 'Khurda · Wada'],
    ['2014', 'Introducing Coke Zero', 'Coke Zero was launched in India. We established a new bottling unit at Bidadi, Karnataka', 'Bidadi, Karnataka'],
    ['2016', 'Innovating for greater access', 'The ASSP (Affordable Small Sparkling Package) line was established at Ameenpur, Telangana', 'Ameenpur, Telangana'],
    ['2018', 'The launch of Monster', 'Monster was launched in India, expanding the portfolio into energy under sparkling beverages', 'Energy portfolio'],
    ['2022', 'Strengthening our manufacturing network', 'We established a new bottling unit in Siddipet, Telangana', 'Siddipet, Telangana'],
    ['2023', 'Making more choices accessible', 'We marked 25 years of operations in India, with a portfolio spanning 37 products across four beverage categories', '25 years in India'],
    ['2025', 'A new chapter in our journey', 'Jubilant Beverages Limited acquired a 40% stake in the company', 'A new chapter']
  ];
  function hwData() {
    const out = MILES81.map((m, i) => { const z = 940 + i * 980; return { id: m[0], year: m[0], title: m[1], shortDesc: m[2], extendedDesc: m[2], metric: m[3], side: i % 2 ? 'right' : 'left', z, idealCamZ: z - 305, imageUrl: V7['m' + m[0]] || '', illustrationType: ['foundation', 'scale', 'distribution', 'sustainability', 'digital', 'scale', 'digital', 'distribution'][i] }; });
    const z = 940 + MILES81.length * 980 + 60;
    out.push({ id: 'today', year: 'TODAY', title: 'Today', subtitle: 'Hindustan Coca-Cola', shortDesc: 'Still on the road to making what’s next possible.', extendedDesc: 'Still on the road to making what’s next possible.', metric: 'Today', stats: [{ value: '37', label: 'Products' }, { value: '4', label: 'Beverage categories' }, { value: '25+', label: 'Years in India' }], side: 'overhead', z, idealCamZ: z - 420, isFinale: true, imageUrl: '', illustrationType: 'finale' });
    return out;
  }
  let TPL = null;
  const tpl = () => { if (TPL == null) { try { const b = atob(window.HW81_TPL || ''); TPL = new TextDecoder('utf-8').decode(Uint8Array.from(b, (c) => c.charCodeAt(0))); } catch (e) { TPL = ''; } } return TPL; };
  const HW_SECTION = `<section class="ab81-hw" aria-labelledby="ab81-h">
      <div class="ab76-in ab81-head"><span class="ab76-eyb">Our journey</span><h2 id="ab81-h">Milestones That Shaped Our Growth</h2></div>
      <div class="ab81-run" style="--n:${MILES81.length + 1}"><div class="ab81-pin"><iframe class="ab81-if" title="Milestones That Shaped Our Growth: a drive through HCC’s journey" tabindex="0"></iframe></div></div>
    </section>`;
  const baseAbout = ROUTES.about;
  ROUTES.about = function () { return baseAbout.apply(this, arguments).replace(/<section class="ab76-road"[\s\S]*?<\/section>/, HW_SECTION); };

  let hw = null;
  function hwInit() {
    const run = document.querySelector('.ab81-run'); if (!run) { hw = null; return; }
    if (hw && hw.run === run) return;
    const fr = run.querySelector('iframe');
    hw = { run, fr, pin: run.querySelector('.ab81-pin'), p: -1 };
    const doc = tpl(); if (!doc) return;
    fr.srcdoc = doc.replace('<!--HW_DATA-->', '<script>window.__HW_MILES__=' + JSON.stringify(hwData()) + ';<\/script>');
    fr.addEventListener('load', () => { hw && (hw.p = -1); hwSync(); });
  }
  function hwSpan() { return Math.max(1, hw.run.offsetHeight - hw.pin.offsetHeight); }
  function hwProgress() { const top = parseFloat(getComputedStyle(hw.pin).top) || 0; return Math.max(0, Math.min(1, (top - hw.run.getBoundingClientRect().top) / hwSpan())); }
  function hwSync() {
    if (!hw || !hw.run.isConnected) return;
    const p = hwProgress(); if (Math.abs(p - hw.p) < 0.00005) return; hw.p = p;
    try { hw.fr.contentWindow.postMessage({ hw: 'p', p }, '*'); } catch (e) { /* ignore */ }
  }
  addEventListener('scroll', () => { if (hw) requestAnimationFrame(hwSync); }, { passive: true });
  addEventListener('resize', () => { if (hw) { hw.p = -1; hwSync(); } });
  addEventListener('message', (e) => {
    if (!hw || !hw.fr || e.source !== hw.fr.contentWindow) return; const d = e.data || {};
    if (d.hw === 'go') {
      const top = parseFloat(getComputedStyle(hw.pin).top) || 0;
      const y = hw.run.getBoundingClientRect().top + scrollY - top + hwSpan() * d.p;
      if (d.smooth && window.gsap && !reduce()) { const o = { y: scrollY }; gsap.to(o, { y, duration: 1.1, ease: 'power2.inOut', onUpdate: () => window.scrollTo({ top: o.y, behavior: 'instant' }) }); }
      else window.scrollTo({ top: y, behavior: 'instant' });
    } else if (d.hw === 'wheel') {
      const dy = d.mode === 1 ? d.dy * 40 : d.mode === 2 ? d.dy * innerHeight : d.dy;
      if (!d.touch) { const ev = new WheelEvent('wheel', { deltaY: dy, deltaMode: 0, bubbles: true, cancelable: true }); window.dispatchEvent(ev); if (ev.defaultPrevented) return; }
      window.scrollBy({ top: dy, behavior: 'instant' });
    }
  });

  /* ---------- What we do: the value chain as one open flow ---------- */
  ROUTES.what = function () {
    return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Employees outside the HCC plant', 'Our business', 'Serving consumers across India', 'We are one of India’s leading non-alcoholic ready-to-drink beverage companies and a key bottling partner within The Coca-Cola System, serving consumers across Southern and Western India through a strong manufacturing and distribution network.')}
    <section class="wd81" aria-labelledby="wd81-h"><div class="ab76-in">
      <div class="wd81-h"><div><span class="ab76-eyb">Strategic core drivers</span><h2 id="wd81-h">How we deliver across the value chain</h2></div><p>Our integrated approach brings together manufacturing, distribution, customer service and in-market execution to ensure our beverages are always within easy reach of consumers across the markets we serve.</p></div>
      <ol class="wd81-flow">${VC.map((x, i) => `<li style="--c:${x[4]};--i:${i}"><div class="wd81-top"><span class="wd81-ic">${ic(x[3], 24)}</span><span class="wd81-n">0${i + 1}</span></div><span class="wd81-k">${x[0]}</span><h3>${x[1]}</h3><p>${x[2]}</p></li>`).join('')}</ol>
    </div></section>`;
  };

  /* ---------- after each render ---------- */
  function mark81() {
    document.querySelectorAll('main.pg4 > section.v70-own').forEach((s) => { if (![...s.classList].some((c) => /^(ab76|ab78|ab81|wh76|wd81|fx-msg)/.test(c))) s.classList.add('v81-box'); });
    const v3 = document.querySelector('main.pg4 .wh76-v:nth-child(3) .wh76-vi img'); if (v3 && V8.team && !v3.dataset.v81) { v3.dataset.v81 = '1'; v3.src = V8.team; }
  }
  const base = window.renderMain;
  window.renderMain = function () { base.apply(this, arguments); setTimeout(() => { mark81(); hwInit(); }, 30); };
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(() => { mark81(); if (!hw || !hw.run.isConnected) hwInit(); }, 80); }).observe(document.body, { childList: true, subtree: true });
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

