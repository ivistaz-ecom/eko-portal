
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
const BN_MQ = matchMedia('(max-width: 760px)'); const bnPic = (d, dp, m, mp, w) => ({ get 0() { return BN_MQ.matches && m ? m : d; }, get 1() { return BN_MQ.matches && m ? (mp || dp) : dp; }, 2: w }); PIC["about"] = bnPic("/eko/content/banners/about-us.webp", "center center", "/eko/content/banners/about-us-m.webp", "70% center", "narrow"); PIC["who"] = bnPic("/eko/content/banners/who-we-are.webp", "right center", "/eko/content/banners/who-we-are-m.webp", "62% center", "narrow"); PIC["what"] = bnPic("/eko/content/banners/what-we-do.webp", "center center", "/eko/content/banners/what-we-do-m.webp", "45% center", "narrow"); PIC["leadOrg"] = bnPic("/eko/content/banners/organisation-structure.webp", "right center", "/eko/content/banners/organisation-structure-m.webp", "72% center", "narrow"); PIC["toolkit"] = bnPic("/eko/content/banners/employee-toolkit.webp", "center center", "/eko/content/banners/employee-toolkit-m.webp", "40% center", "narrow"); PIC["assets"] = bnPic("/eko/content/banners/brand-assets.webp", "right center", "/eko/content/banners/brand-assets-m.webp", "65% center", "narrow"); BN_MQ.addEventListener && BN_MQ.addEventListener('change', () => { try { banner86(); } catch (e) { /* ignore */ } }); window.__bn86 = PIC;
  // Draw each page's own banner photo in the first HTML (no old photo first, then a swap),
  // and fetch them all early so moving between pages shows the photo straight away.
  if (typeof pageHero === 'function' && !pageHero.__eko) {
    const basePH = pageHero;
    pageHero = function () {
      const html = basePH.apply(this, arguments); const c = PIC[route()];
      if (!c || !c[0]) return html;
      return html.replace(/(<figure class="bn-r"><img class="[^"]*") src="[^"]*"/, '$1 src="' + c[0] + '" style="object-position:' + c[1] + ' !important"');
    };
    pageHero.__eko = 1; window.pageHero = pageHero;
  }
  const preload = () => Object.keys(PIC).forEach((k) => { if (PIC[k][0]) { const i = new Image(); i.decoding = 'async'; i.src = PIC[k][0]; } });
  if ('requestIdleCallback' in window) requestIdleCallback(preload, { timeout: 4000 }); else setTimeout(preload, 1500);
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
  const VALS = [{"k": "Own", "c": "#F50002", "d": "Act Like an Owner", "img": "/eko/content/values/own.webp", "t": "rgba(240,70,20,.62)", "n": "#E8501C", "bh": [["WOW our Consumers", ""], ["Ambition > Resources [A>R]", ""], ["Own the Short and the Long-term", ""]]}, {"k": "Grow", "c": "#F49900", "d": "Courage to Grow", "img": "/eko/content/values/grow.webp", "t": "rgba(240,160,50,.62)", "n": "#E89A2E", "bh": [["Think Big, Act Fast", ""], ["Express Authentically", ""], ["Champion Change", ""]]}, {"k": "Win", "c": "#00A19A", "d": "Win Together", "img": "/eko/content/values/win.webp", "t": "rgba(106,198,205,.6)", "n": "#4FB3BA", "bh": [["Excel in Execution", ""], ["Develop and Care for Each Other", ""], ["Benefit Stakeholders and Society", ""]]}];
  function valDetail(i) {
    const v = VALS[i];
    const bh = v.bh.map((b, j) => `<li style="--j:${j}"><b>${j + 1}</b><span>${H(b[0])}</span></li>`).join('');
    return `<div class="eko-vstage eko-vslide" style="--c:${v.c};--n:${v.n};--t:${v.t}"><figure class="eko-vph"><img src="${v.img}" alt="" loading="lazy"><span class="eko-vtint" aria-hidden="true"></span><figcaption class="eko-vhead"><div class="eko-vword" role="heading" aria-level="3">${v.k.toUpperCase()}</div><p class="eko-vtag">${H(v.d)}</p></figcaption></figure><div class="eko-vbh"><span class="eko-vbh-k">Behaviours</span><ol>${bh}</ol></div></div>`;
  }
  function valsHtml() {
    return `<div class="v86-vals eko-vscroll" data-v86-vals><div class="eko-vpin"><div class="v86-pick" role="tablist" aria-label="Our values" aria-orientation="vertical">${VALS.map((v, i) => `<button role="tab" aria-selected="${i === 0}" data-v86-val="${i}" style="--c:${v.c}"><span>0${i + 1}</span><b>${v.k}<i>.</i></b></button>`).join('')}</div><div data-v86-det aria-live="polite">${valDetail(0)}</div><span class="eko-vprog" aria-hidden="true"><i></i></span></div></div>`;
  }
  const WHO_EXTRA_HTML = "<section class=\"eko-why\"><div class=\"ab76-in eko-why-g\"><figure><img src=\"/eko/content/values/why.webp\" alt=\"A colleague standing beside a Sprite cooler in a store\"></figure><div><span class=\"ab76-eyb\">Why now</span><h2>Why we are updating our values now</h2><ol><li><b>01</b><div><h3>Higher ambition</h3><p>Our goal has moved beyond being just the best sales and distribution company.</p></div></li><li><b>02</b><div><h3>More eyes on us</h3><p>How we perform, decide &amp; behave will be seen by more people, and judged more closely, than ever before.</p></div></li><li><b>03</b><div><h3>A changing workforce</h3><p>Younger, more diverse teams expect clear values and leaders who model them.</p></div></li></ol></div></div></section><section class=\"eko-vvb\"><div class=\"ab76-in\"><span class=\"ab76-eyb\">Vision, values and behaviours</span><h2>Vision, values and behaviours serve different purposes</h2><div class=\"eko-vvb-g\"><article><div class=\"eko-vvb-t\" role=\"heading\" aria-level=\"3\">Vision</div><b>Where we are going</b><p>Our long-term destination. It does not change frequently.</p></article><article><div class=\"eko-vvb-t\" role=\"heading\" aria-level=\"3\">Values</div><b>What we stand for</b><p>The principles we hold to, including under pressure.</p></article><article><div class=\"eko-vvb-t\" role=\"heading\" aria-level=\"3\">Behaviours</div><b>How we act</b><p>Observable, day-to-day actions. What we are measured on.</p></article></div><div class=\"eko-vvb-line\"><span>Long-term, rarely changes</span><span>Lived every day</span></div></div></section>";
  const WHO_STORIES_HTML = "<section class=\"eko-vs\"><div class=\"ab76-in\"><div class=\"eko-vs-h\"><div><span class=\"ab76-eyb\">Values in action</span><h2>Our people, our values</h2></div><div class=\"eko-vs-nav\"><button type=\"button\" data-eko-scroll=\"-1\" aria-label=\"Previous stories\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 6l-6 6 6 6\"/></svg></button><button type=\"button\" data-eko-scroll=\"1\" aria-label=\"More stories\"><svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div></div><div class=\"eko-vs-row\" data-eko-row><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Hemant_Story_v1.mp4\" data-eko-title=\"Hemant Rupani\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Hemant_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Hemant Rupani</strong><small>Chief Executive Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Avinash_Leaders%20Story.mp4\" data-eko-title=\"Avinash Kant Kumar\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Avinash_Leaders%20Story.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Avinash Kant Kumar</strong><small>Head of Integrated Supply Chain</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Bratin_Story_v1.mp4\" data-eko-title=\"Bratin Roy\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Bratin_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Bratin Roy</strong><small>Chief Public Affairs, Communications & Sustainability Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Ritesh_Story_v1.mp4\" data-eko-title=\"Ritesh Pratap Singh\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Ritesh_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Ritesh Pratap Singh</strong><small>Chief Human Resources Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Harsh_Story_v1.mp4\" data-eko-title=\"Harsh Bhutani\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Harsh_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Harsh Bhutani</strong><small>Chief Financial Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Vinay_Story_v1.mp4\" data-eko-title=\"Vinay Nair\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Vinay_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Vinay Nair</strong><small>Chief Commercial Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Yogi_Story_v1.mp4\" data-eko-title=\"Yoginder Singh Grewal\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Yogi_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Yoginder Singh Grewal</strong><small>Chief Information Officer</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Pooja_Story_v1.mp4\" data-eko-title=\"Pooja Bedi\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Pooja_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Pooja Bedi</strong><small>General Counsel & Company Secretary</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Sunaina_Story_v1.mp4\" data-eko-title=\"Sunaina Dhanuka\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Sunaina_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Sunaina Dhanuka</strong><small>Head of Strategy</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Girish_Story.mp4\" data-eko-title=\"Girish Sivaraman\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Girish_Story.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Girish Sivaraman</strong><small>Vice President, Commercial Transformation</small></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Himanshu_Story_v1.mp4\" data-eko-title=\"Himanshu Priyadarshi\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Himanshu_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Himanshu Priyadarshi</strong></span></button><button type=\"button\" class=\"eko-vs-c\" data-eko-video=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Shalini_Story_v1.mp4\" data-eko-title=\"Shalini\"><span class=\"eko-vs-im\"><video src=\"https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/values/HCCB_Shalini_Story_v1.mp4#t=2\" muted playsinline preload=\"metadata\" tabindex=\"-1\" aria-hidden=\"true\"></video><span class=\"eko-vs-play\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" aria-hidden=\"true\"><path d=\"M8 5.5v13l11-6.5z\" fill=\"currentColor\"/></svg></span></span><span class=\"eko-vs-n\"><strong>Shalini</strong></span></button></div></div></section>";
  const baseWho = ROUTES.who;
  ROUTES.who = function () {
    return baseWho.apply(this, arguments).replace(/<p class="v85-vsub">[\s\S]*?<\/p><div class="v85-vwrap" data-v85-vals>[\s\S]*?<\/ul><\/div>/, `<p class="v85-vsub">Choose a value to see the behaviours that bring it to life.</p>${valsHtml()}`).replace('<section class="wh76-val v85-vals">', WHO_EXTRA_HTML + '<section class="wh76-val v85-vals">').replace('<section class="wh76-cta">', WHO_STORIES_HTML + '<section class="wh76-cta">');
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

