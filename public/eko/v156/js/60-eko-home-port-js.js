
/* eKO Home port: gradient headings, film popup, "Read more" stories as their own page.
   Everything here is scoped to the Home page and to the new #/story route. */
(function () {
  'use strict';
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [].slice.call((r || document).querySelectorAll(s));
  const ARTS = window.EKO_ARTS || {};
  const NEWS_IDS = ['news-1', 'know-your-leader-sasidhar', 'unsung-kanchana', 'news-2', 'news-3'];
  const AWARD_IDS = ['award-top-employer', 'award-et-shark', 'award-pro-mfg', 'award-bidadi-boiler'];
  const esc2 = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- 1. Home headings: the last word in the brand gradient ---------- */
  const GW_SKIP = '.bn,.lf48,.ld-tx,.ld,.modal,.side,.eko-pop,.pop,[class*="hero"],.login,footer';
  const solid = (c) => (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c) ? c : '');
  function bgTone(el) {
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e), c = cs.backgroundColor, im = cs.backgroundImage; let m = null, hex = false;
      if (im && im !== 'none' && !/url\(/.test(im)) { m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(im) || ((hex = true) && /#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(im)); }
      if (!m && solid(c)) { hex = false; m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c); }
      if (m) {
        const R = parseInt(m[1], hex ? 16 : 10), G = parseInt(m[2], hex ? 16 : 10), B = parseInt(m[3], hex ? 16 : 10), L = (0.2126 * R + 0.7152 * G + 0.0722 * B) / 255;
        if (R > 170 && G < 90) return 'red';
        if (L < 0.82 && G > R + 30) return 'cool';
        return '';
      }
    }
    return '';
  }
  function gwApply() {
    QA('#main.home4 h2').forEach((h) => {
      if (h.closest(GW_SKIP) || h.querySelector('em,.grad,.eko-gw')) return;
      const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null); let n, last = null;
      while ((n = w.nextNode())) if (/\S/.test(n.data)) last = n;
      if (!last) return;
      const m = /(\S+)(\s*)$/.exec(last.data); if (!m) return;
      const par = last.parentElement;
      if (par !== h && par.children.length === 0 && par.textContent.trim() === m[1]) { par.classList.add('eko-gw'); par.style.setProperty('font-weight', '700', 'important'); }
      else {
        const word = last.splitText(m.index); if (m[2]) word.splitText(m[1].length);
        const sp = document.createElement('span'); sp.className = 'eko-gw'; sp.style.setProperty('font-weight', '700', 'important'); word.parentNode.insertBefore(sp, word); sp.appendChild(word);
      }
      const tone = bgTone(h); h.classList.toggle('eko-gw-lt', tone === 'red'); h.classList.toggle('eko-gw-wm', tone === 'cool');
    });
  }
  let gwT = 0;
  const sched = () => { if (gwT) return; gwT = requestAnimationFrame(() => { gwT = 0; gwApply(); vrowCount(); }); };

  /* ---------- 2. Film row: show the arrows only when there is more than fits ---------- */
  function vrowCount() {
    QA('#main .f-brands').forEach((sec) => {
      const row = Q('.sl-track', sec); if (!row) return;
      sec.setAttribute('data-eko-more', row.children.length > (innerWidth <= 760 ? 1 : 3) ? '1' : '0');
    });
  }

  /* ---------- 3. Film popup ---------- */
  const ICX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  let pop = null, lastFocus = null;
  function closePop() {
    if (!pop) return;
    const v = Q('video', pop); if (v) v.pause();
    pop.remove(); pop = null; document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', popKeys, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function popKeys(e) {
    if (!pop) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePop(); return; }
    if (e.key === 'Tab') { const f = QA('button, a[href], video[controls]', pop); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  }
  function showVideo(url, title) {
    closePop(); lastFocus = document.activeElement;
    pop = document.createElement('div'); pop.className = 'eko-pop vid'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', title || 'Video');
    pop.innerHTML = '<div class="eko-pop-card"><button class="eko-pop-x" type="button" aria-label="Close">' + ICX + '</button><video src="' + esc2(url) + '" controls autoplay playsinline></video>' + (title ? '<div class="eko-pop-cap">' + esc2(title) + '</div>' : '') + '</div>';
    pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('.eko-pop-x')) closePop(); });
    document.body.appendChild(pop); document.documentElement.style.overflow = 'hidden'; document.addEventListener('keydown', popKeys, true);
    setTimeout(() => { const x = pop && Q('.eko-pop-x', pop); if (x) x.focus(); }, 30);
    const v = Q('video', pop); const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
  }

  /* ---------- 4. "Read more" opens the story on its own page ---------- */
  function openStory(id) {
    if (!ARTS[id] && !/^cat-/.test(id)) return;
    window.__ekoStory = { from: location.hash || '#/home', y: window.scrollY || 0 };
    location.hash = '#/story?id=' + encodeURIComponent(id);
  }
  function trigger(e) {
    const r = e.target.closest && e.target.closest('[data-eko-read], [data-eko-video]');
    if (!r) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); e.stopPropagation();
    if (r.dataset.ekoRead) openStory(r.dataset.ekoRead); else showVideo(r.dataset.ekoVideo, r.dataset.ekoTitle);
  }
  document.addEventListener('click', trigger, true);
  document.addEventListener('keydown', (e) => { if (e.target.matches && e.target.matches('[data-eko-read][role="button"], [data-eko-video][role="button"]')) trigger(e); }, true);
  // duplicated (hidden) copies on the moving conveyor are not tab stops
  const hideDupes = () => QA('[aria-hidden="true"] [data-eko-read]').forEach((b) => { b.tabIndex = -1; });

  /* ---------- 5. The story page ---------- */
  const ARR_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const ARR_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const EXT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const group = (id) => (NEWS_IDS.indexOf(id) >= 0 ? NEWS_IDS : AWARD_IDS);

  function pageStory() {
    const sid = String((S.q && S.q.id) || '');
    const a = ARTS[sid];
    const from = window.__ekoStory && window.__ekoStory.from;
    const backLbl = 'Back to Home';
    const backBtn = '<button class="st-back" type="button" data-act="storyBack">' + ARR_L + '<span>' + backLbl + '</span></button>';
    if (!a) {
      document.title = 'Story | eKO, HCC Employee Portal';
      return '<article class="st"><div class="st-bar">' + backBtn + '</div><div class="st-nf"><h1>We couldn’t find that story</h1><p>It may have moved. Head back to Home to see the latest.</p></div></article>';
    }
    document.title = a.title + ' | eKO, HCC Employee Portal';
    const g = group(sid), idx = g.indexOf(sid), isNews = g === NEWS_IDS;
    const crumbMid = isNews ? 'News that moved HCC' : 'On the Conveyor';
    const hero = a.imageDesktop
      ? '<picture><source media="(min-width: 700px)" srcset="' + a.imageDesktop + '"><img src="' + a.image + '" alt="" decoding="async"></picture>'
      : '<img src="' + a.image + '" alt="" decoding="async">';
    const next = ARTS[g[(idx + 1) % g.length]];
    const nextId = g[(idx + 1) % g.length];
    const more = g.filter((x) => x !== sid).slice(0, 4).map((x) => {
      const b = ARTS[x]; const src = b.image;
      return '<a class="st-card" href="#/story?id=' + x + '"><span class="st-card-im"><img src="' + src + '" alt="" loading="lazy" decoding="async"></span><span class="st-card-k">' + esc2(b.kicker) + '</span><strong>' + esc2(b.title) + '</strong><span class="st-card-go">Read story ' + ARR_R + '</span></a>';
    }).join('');
    return '<article class="st st-' + (isNews ? 'news' : 'award') + '" aria-labelledby="st-t">' +
      '<div class="st-bar">' + backBtn +
      '<nav class="st-crumb" aria-label="Breadcrumb"><a href="#/home">Home</a>' + CHEV + '<a href="#/home" data-act="storyBack">' + crumbMid + '</a>' + CHEV + '<span aria-current="page">' + esc2(a.kicker) + '</span></nav></div>' +
      '<header class="st-hero"><figure class="st-fig">' + hero + '<span class="st-tag">' + esc2(a.kicker) + '</span></figure>' +
      '<div class="st-hd"><span class="st-eyb">' + (isNews ? 'Top five · ' + String(idx + 1).padStart(2, '0') + ' / ' + String(g.length).padStart(2, '0') : 'On the Conveyor') + '</span>' +
      '<h1 id="st-t">' + esc2(a.title) + '</h1>' + (a.sub ? '<p class="st-sub">' + esc2(a.sub) + '</p>' : '') + '</div></header>' +
      '<div class="st-body">' + a.html + '</div>' +
      '<footer class="st-end"><div class="st-act">' + backBtn.replace('st-back', 'st-back st-back-2') +
      (a.ref ? '<a class="st-ext" href="' + esc2(a.ref) + '" target="_blank" rel="noopener">Visit website ' + EXT + '</a>' : '') +
      '<a class="st-next" href="#/story?id=' + nextId + '"><small>Next story</small><span>' + esc2(next.title) + '</span>' + ARR_R + '</a></div></footer>' +
      '<section class="st-more" aria-label="More stories"><h2>More stories</h2><div class="st-grid">' + more + '</div></section></article>';
  }
  window.pageStory = pageStory;
  if (typeof ROUTES !== 'undefined') ROUTES.story = pageStory;
  if (typeof ACT !== 'undefined') {
    ACT.storyBack = (el) => {
      const st = window.__ekoStory;
      if (st && history.length > 1) history.back(); else go('/home');
    };
  }
  // Next story / More stories replace the entry, so Back always returns to Home
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.st-card, .st-next');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); location.replace(a.getAttribute('href'));
  });
  // links inside the story body open in a new tab
  const tidy = () => QA('.st-body a[href^="http"]').forEach((l) => { l.target = '_blank'; l.rel = 'noopener'; });

  /* a story opens at its top, and coming back to Home puts the page where it was */
  window.addEventListener('hashchange', () => {
    if (S.route === 'story') { window.scrollTo(0, 0); tidy(); return; }
    const st = window.__ekoStory;
    if (S.route === 'home' && st && st.y) {
      const y = st.y; window.__ekoStory = null;
      [0, 120, 400, 900].forEach((t) => setTimeout(() => { if (S.route === 'home') window.scrollTo(0, y); }, t));
    }
  });

  new MutationObserver(() => { sched(); hideDupes(); }).observe(document.getElementById('main') || document.body, { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', vrowCount);
  [0, 400, 1500, 3500].forEach((t) => setTimeout(() => { gwApply(); vrowCount(); hideDupes(); }, t));
  if (S.route === 'story') { /* opened directly */ tidy(); }
})();


