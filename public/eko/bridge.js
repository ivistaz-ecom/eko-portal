/*
 * eKO bridge: connects the approved design (public/eko/<version>/js) to the real portal.
 * Loaded by components/eko/EkoApp.tsx after the design's own scripts, so it can
 * replace a few of the design's demo actions. Hand-written; the importer never touches it.
 *
 *  - Sign-in is Microsoft only: the design's demo sign-in screen is never shown.
 *  - Sign out ends the real session (POST /api/auth/logout).
 *  - The first-visit popup saves details, photo and language to the user's profile.
 *  - A language picked in the header is saved too.
 *  - Coming back from Microsoft plays the design's fizzy welcome.
 *  - HCC content: menu links open the third-party sites, "Coming soon" items say so, and
 *    "Read more" / video buttons open popups (content in public/eko/content).
 */
(function () {
  'use strict';
  if (typeof ACT === 'undefined' || typeof S === 'undefined') { console.error('[eKO] design scripts did not load'); return; }
  var ME = window.EKO_ME || {};

  /* ---------- induction player: one video means no chapter strip or progress ring ---------- */
  try { if (typeof KIT_VIDEOS !== 'undefined' && KIT_VIDEOS.length < 2) document.documentElement.dataset.kit1 = '1'; } catch (e) { /* ignore */ }

  /* ---------- every page opens at its top ---------- */
  // The browser must not put back an old scroll position (reload, Back, reopening a tab):
  // the portal decides, and each page starts at the top unless the link names a section (?s=).
  try { history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
  if (!/[?&]s=/.test(location.search)) scrollTo(0, 0);

  /* ---------- clean URLs: /about-us, /who-we-are, /toolkit ... (no #) ---------- */
  var SLUG = window.EKO_SLUG || {}, ROUTE = window.EKO_ROUTE || {};
  function toUrl(h) { return typeof window.ekoUrl === 'function' ? window.ekoUrl(h) : String(h || '').replace(/^#/, ''); }
  function routeOf(h) {
    var s = String(h || '').replace(/^#/, '').replace(/^\/+/, '').split('?')[0].replace(/\/+$/, '');
    return ROUTE[s] || s;
  }
  // Anything that still sets #/x (old bookmarks, design code) becomes /x before the router runs.
  window.addEventListener('hashchange', function () {
    if (location.hash.indexOf('#/') === 0) history.replaceState(null, '', /^#\/?login/.test(location.hash) ? '/home' : toUrl(location.hash.slice(1)));
  }, true);
  function isPortalPath(href) {
    if (!href) return false;
    if (href.indexOf('#/') === 0) return true;
    if (href.charAt(0) !== '/' || href.indexOf('//') === 0) return false;
    var r = routeOf(href);
    return !!(r && (r === 'home' || (typeof ROUTES !== 'undefined' && ROUTES[r])));
  }
  // Show real slugs in links (hover, open in new tab) ...
  function fixLinks(root) {
    var as = (root || document).querySelectorAll('a[href^="#/"]');
    for (var i = 0; i < as.length; i++) as[i].setAttribute('href', toUrl(as[i].getAttribute('href').slice(1)));
  }
  var flT = 0;
  new MutationObserver(function () { clearTimeout(flT); flT = setTimeout(fixLinks, 30); }).observe(document.body, { childList: true, subtree: true });
  fixLinks();
  // ... and keep clicks inside the single-page portal (no full reload).
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (!isPortalPath(href)) return;
    e.preventDefault();
    go(href.charAt(0) === '#' ? href.slice(1) : href);
  });

  /* Functions (and its three group pages) are off the menu, the search index, and the URL. */
  var FN_OFF = { functions: 1, isc: 1, commercial: 1, enabling: 1 };
  if (typeof NAVX !== 'undefined') {
    for (var ni = NAVX.length - 1; ni >= 0; ni--) if (NAVX[ni].id === 'func' || FN_OFF[NAVX[ni].route]) NAVX.splice(ni, 1);
  }
  if (typeof PAGES !== 'undefined') {
    for (var pi = PAGES.length - 1; pi >= 0; pi--) if (FN_OFF[routeOf(PAGES[pi].go)]) PAGES.splice(pi, 1);
  }
  if (typeof ROUTES !== 'undefined') Object.keys(FN_OFF).forEach(function (k) { delete ROUTES[k]; });
  if (typeof window.go === 'function') {
    var baseGo = window.go;
    window.go = function (to) { if (FN_OFF[routeOf(to)]) to = '/home'; return baseGo(to); };
  }
  window.addEventListener('hashchange', function (e) {
    if (FN_OFF[routeOf(location.pathname)]) { e.stopImmediatePropagation(); history.replaceState(null, '', '/home'); route(); }
  }, true);
  if (FN_OFF[routeOf(location.pathname)]) { history.replaceState(null, '', '/home'); route(); }
  else { if (typeof renderHeader === 'function') renderHeader(); if (typeof renderRail === 'function') renderRail(); }

  function api(url, opts) {
    return fetch(url, Object.assign({ credentials: 'same-origin', cache: 'no-store' }, opts || {})).then(function (r) {
      if (r.status === 401) location.assign('/login?error=session_expired');
      return r;
    });
  }

  function saveLanguage(lang) {
    if (!lang || lang === ME.lang) return;
    api('/api/users/me/language', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: lang })
    }).then(function (r) { if (r.ok) ME.lang = lang; }).catch(function () { /* retried next time */ });
  }

  function after(name, fn) {
    var base = ACT[name];
    ACT[name] = function () {
      var out = base ? base.apply(this, arguments) : undefined;
      try { fn.apply(this, arguments); } catch (e) { console.error(e); }
      return out;
    };
  }

  /* ---------- sign-in: Microsoft only ---------- */
  ACT.sso = ACT.signin = function () { location.assign('/login'); };

  /* ---------- sign out: end the real session ---------- */
  ACT.signout = function () {
    S.menu = null;
    try { sessionStorage.removeItem('eko_in'); } catch (e) { /* ignore */ }
    fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function (j) { location.assign((j && j.redirect) || '/login?signed_out=1'); })
      .catch(function () { location.assign('/login?signed_out=1'); });
  };

  /* ---------- first-visit popup: details, photo, language ---------- */
  var FN = { isc: 'Integrated Supply Chain', commercial: 'Commercial', enabling: 'Enabling Functions' };
  var FN_ID = {}; Object.keys(FN).forEach(function (k) { FN_ID[FN[k].toLowerCase()] = k; });
  try {
    S.onb.name = ME.name || S.onb.name;
    if (ME.lang) S.onb.lang = ME.lang;
    if (ME.jobTitle) S.onb.desig = ME.jobTitle;
    var fnId = FN_ID[String(ME.jobFunction || ME.department || '').toLowerCase()];
    if (fnId) S.onb.fn = fnId;
    if (ME.workLocation) S.onb.loc = ME.workLocation;
    if (ME.photo && !S.onb.photo) S.onb.photo = ME.photo;
    if (ME.firstLogin) S.onb.done = false; // no language saved yet: show it once more
  } catch (e) { /* ignore */ }

  var savedDetails = '';
  function saveDetails() {
    var o = S.onb || {};
    var body = { name: String(o.name || ME.name || '').trim(), designation: String(o.desig || '').trim(), function: FN[o.fn] || '', location: o.loc || '' };
    if (!body.name) return;
    var sig = JSON.stringify(body);
    if (sig === savedDetails) return;
    savedDetails = sig;
    if (body.location && typeof holUse === 'function') holUse(body.location);
    api('/api/users/me/profile', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: sig })
      .then(function (r) { if (!r.ok) savedDetails = ''; }).catch(function () { savedDetails = ''; });
  }
  // The design reads the chosen photo into S.onb.photo; also upload the file itself.
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || !el.dataset || el.dataset.inFile !== 'photo' || !el.files || !el.files[0]) return;
    var fd = new FormData(); fd.append('file', el.files[0]);
    api('/api/users/me/photo', { method: 'POST', body: fd }).then(function (r) {
      if (!r.ok && typeof toast === 'function') toast('We couldn’t save that photo. Please try another one.');
    }).catch(function () { /* ignore */ });
  });
  after('onbNext', function () { if (S.onb.step === 1) saveDetails(); }); // left the details step
  after('onbDone', function () { saveDetails(); saveLanguage(S.onb.lang || S.lang); });
  after('onbSkip', function () { saveLanguage(S.lang || 'en'); }); // skipping keeps English and stops asking

  /* ---------- header language menu ---------- */
  after('lang', function (el) {
    var id = el && el.dataset && el.dataset.v;
    if (id && id === S.lang) saveLanguage(id); // only languages that switched (have interface text)
  });

  /* ---------- menu: third-party links (design/overrides.py) and "Coming soon" ---------- */
  function openExt(url) { var w = window.open(url, '_blank', 'noopener'); if (w) w.opener = null; }
  function soonToast(t) { if (typeof toast === 'function') toast((t ? t + ' is ' : '') + 'coming soon'); }
  if (ACT.sideGo) {
    var baseSide = ACT.sideGo;
    ACT.sideGo = function (el) {
      var g = (typeof SIDE !== 'undefined' ? SIDE : []).find(function (x) { return x.id === el.dataset.g; });
      var x = g && g.items[+el.dataset.i];
      if (x && x.href) { if (typeof sideClose === 'function') sideClose(); openExt(x.href); return; }
      if (x && x.soon && !x.go) { if (typeof sideClose === 'function') sideClose(); soonToast(x.t); return; }
      return baseSide.apply(this, arguments);
    };
  }
  if (ACT.deptGo) {
    var baseDept = ACT.deptGo;
    ACT.deptGo = function (el) {
      var g = DEPTS.find(function (x) { return x.id === el.dataset.g; }); var x = g && g.items[+el.dataset.i];
      if (x && x.href) { openExt(x.href); return; }
      if (x && x.soon && !x.go) { soonToast(x.t); return; }
      return baseDept.apply(this, arguments);
    };
  }
  if (ACT.qlGo) {
    var baseQl = ACT.qlGo;
    ACT.qlGo = function (el) { var q = QL_ALL[el.dataset.k]; if (q && q.href) { S.qlMega = false; if (typeof renderHeader === 'function') renderHeader(); openExt(q.href); return; } return baseQl.apply(this, arguments); };
  }
  var SHORTCUTS = { leave: 'https://app.beeforce.in/landing-page', pay: 'https://ess.dayforce.com/ACS' };
  if (ACT.sc) {
    var baseSc = ACT.sc;
    ACT.sc = function (el) {
      var k = el.dataset.k;
      if (SHORTCUTS[k]) { document.body.classList.remove('fab-open'); openExt(SHORTCUTS[k]); return; }
      if (k === 'hr' || k === 'it') { document.body.classList.remove('fab-open'); soonToast(k === 'hr' ? 'HR Helpdesk' : 'IT Support'); return; }
      return baseSc.apply(this, arguments);
    };
  }

  /* ---------- popups: "Read more" stories and videos ---------- */
  var ICX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ARTS = null, lastFocus = null, pop = null;
  function esc2(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function articles() {
    if (!ARTS) ARTS = fetch('/eko/content/articles.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { ARTS = null; return {}; });
    return ARTS;
  }
  function closePop() {
    if (!pop) return;
    var v = pop.querySelector('video'); if (v) v.pause();
    pop.remove(); pop = null;
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', popKeys, true);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function popKeys(e) {
    if (!pop) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePop(); return; }
    if (e.key === 'Tab') { // keep focus inside the popup
      var f = pop.querySelectorAll('button, a[href], video[controls], [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }
  function openPop(cls, label, inner) {
    closePop();
    lastFocus = document.activeElement;
    pop = document.createElement('div');
    pop.className = 'eko-pop ' + cls;
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', label);
    pop.innerHTML = '<div class="eko-pop-card"><button class="eko-pop-x" type="button" aria-label="Close">' + ICX + '</button>' + inner + '</div>';
    pop.addEventListener('click', function (e) { if (e.target === pop || e.target.closest('[data-eko-close]') || e.target.closest('.eko-pop-x')) closePop(); });
    document.body.appendChild(pop);
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', popKeys, true);
    setTimeout(function () { var x = pop && pop.querySelector('.eko-pop-x'); if (x) x.focus(); }, 30);
    return pop;
  }
  function articleHero(a) {
    if (!a.image && !a.imageDesktop) return '';
    var mob = a.image || a.imageDesktop;
    if (a.imageDesktop && a.imageDesktop !== mob) {
      return '<picture class="eko-pop-hero-w"><source media="(min-width: 641px)" srcset="' + esc2(a.imageDesktop) + '"><img class="eko-pop-hero" src="' + esc2(mob) + '" alt=""></picture>';
    }
    return '<img class="eko-pop-hero" src="' + esc2(mob) + '" alt="">';
  }
  function showArticle(id) {
    openPop('art', 'Story', '<div class="eko-pop-load">Loading…</div>');
    articles().then(function (all) {
      var a = all && all[id];
      if (!pop) return;
      if (!a) { pop.querySelector('.eko-pop-card').insertAdjacentHTML('beforeend', ''); pop.querySelector('.eko-pop-load').textContent = 'This story isn’t available right now.'; return; }
      pop.setAttribute('aria-label', a.title);
      var card = pop.querySelector('.eko-pop-card');
      card.innerHTML = '<button class="eko-pop-x" type="button" aria-label="Close">' + ICX + '</button>' +
        '<div class="eko-pop-scroll">' + articleHero(a) +
        '<div class="eko-pop-head">' + (a.kicker ? '<span class="eko-pop-k">' + esc2(a.kicker) + '</span>' : '') + '<h2 id="eko-pop-t">' + esc2(a.title) + '</h2>' +
        (a.sub ? '<p class="eko-pop-sub">' + esc2(a.sub) + '</p>' : '') + '</div>' +
        '<div class="eko-pop-body">' + a.html + '</div></div>' +
        '<div class="eko-pop-foot">' + (a.ref ? '<a class="eko-pop-btn pri" href="' + esc2(a.ref) + '" target="_blank" rel="noopener">Visit website <span aria-hidden="true">↗</span></a>' : '') +
        '<button class="eko-pop-btn" type="button" data-eko-close>Close</button></div>';
      card.querySelectorAll('.eko-pop-body a[href^="http"]').forEach(function (l) { l.target = '_blank'; l.rel = 'noopener'; });
      var x = card.querySelector('.eko-pop-x'); if (x) x.focus();
    });
  }
  function showVideo(url, title) {
    var p = openPop('vid', title || 'Video', '<video src="' + esc2(url) + '" controls autoplay playsinline></video>' + (title ? '<div class="eko-pop-cap">' + esc2(title) + '</div>' : ''));
    var v = p.querySelector('video'); var pr = v.play(); if (pr && pr.catch) pr.catch(function () { /* user can press play */ });
  }
  function trigger(e) {
    var r = e.target.closest && e.target.closest('[data-eko-read], [data-eko-video]');
    if (!r) return;
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault(); e.stopPropagation();
    if (r.dataset.ekoRead) showArticle(r.dataset.ekoRead); else showVideo(r.dataset.ekoVideo, r.dataset.ekoTitle);
  }
  // "Read more" (story pages) and film clicks are handled by the design itself since v146
  // (script eko-home-port-js), so they are not bound here as well.
  void trigger;
  /* ---------- Employee Resource Groups: "Join the group" sends a request to the moderator ---------- */
  var ERG_REQ = {}; // group id -> pending | approved | declined
  function ergLabel(st) { return st === 'approved' ? 'Member' : st === 'declined' ? 'Request declined' : 'Request sent'; }
  function ergPaint() {
    document.querySelectorAll('.v85-ec [data-act="join"][data-id]').forEach(function (b) {
      var st = ERG_REQ[b.dataset.id];
      if (!st || b.dataset.ekoSt === st) return;
      b.dataset.ekoSt = st; b.textContent = ergLabel(st);
      b.classList.remove('bt-k'); b.classList.add('bt-o'); b.setAttribute('aria-pressed', 'true');
    });
  }
  fetch('/api/erg/requests/mine', { credentials: 'same-origin', cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { (j && j.requests || []).forEach(function (x) { ERG_REQ[x.groupId] = x.status; }); ergPaint(); })
    .catch(function () { /* backend without the ERG module yet */ });
  // v146 opens "Join the group" on its own page (#/erg-join, form #ej-form). The request goes to the
  // backend here (window capture runs before the design's own handler, which then shows "Request sent").
  window.addEventListener('submit', function (e) {
    var f = e.target; if (!f || f.id !== 'ej-form') return;
    var id = String((S.q && S.q.id) || ''), g = window.__ekoErg && window.__ekoErg.id === id ? window.__ekoErg : (typeof ERGS !== 'undefined' && ERGS.filter(function (x) { return x.id === id; })[0]) || {};
    var m = f.querySelector('#ej-m');
    ERG_REQ[id] = 'pending';
    api('/api/erg/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ groupId: id, groupName: g.t || id, message: m ? m.value.trim() : '' }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.status) ERG_REQ[id] = j.status; ergPaint(); })
      .catch(function () { /* the request is kept in this browser; the moderator list catches up */ });
  }, true);

  // "Join the group" sends the request straight away: no pop-up and no form page
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-act="join"][data-id]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var id = b.dataset.id, card = b.closest('.v85-ec, .ec4, article'), h = card && card.querySelector('h3');
    var name = h ? h.textContent.trim() : ((typeof ERGS !== 'undefined' && (ERGS.filter(function (x) { return x.id === id; })[0] || {}).t) || 'the group');
    if (ERG_REQ[id]) { if (typeof toast === 'function') toast(ERG_REQ[id] === 'approved' ? 'You are a member of ' + name : 'Your request to join ' + name + ' is with the moderator'); return; }
    ERG_REQ[id] = 'pending'; ergPaint();
    try { var R = JSON.parse(localStorage.getItem('eko_erg_req') || '{}'); R[id] = 'pending'; localStorage.setItem('eko_erg_req', JSON.stringify(R)); } catch (x) { /* ignore */ }
    if (typeof toast === 'function') toast('Request sent. The ' + name + ' moderator will add you.');
    api('/api/erg/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ groupId: id, groupName: name, message: '' }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.status) { ERG_REQ[id] = j.status; ergPaint(); } })
      .catch(function () { /* kept in this browser; the moderator list catches up */ });
  }, true);

  // duplicated (hidden) copies on the moving conveyor shouldn't be tab stops
  // conveyor: cards and ribs move at the same speed (px per second), whatever the length of the belt
  function cvbSpeed() {
    document.querySelectorAll('.cvb-track').forEach(function (t) {
      var half = t.scrollWidth / 2, v = 46; if (half < 200 || t.dataset.cvbw == Math.round(half)) return;
      t.dataset.cvbw = Math.round(half); t.style.setProperty('--dur', (half / v).toFixed(1) + 's');
      var bl = t.closest('.cvb-belt'); if (bl) bl.style.setProperty('--rib', (22 / v).toFixed(3) + 's');
    });
  }
  var hideDupes = function () { document.querySelectorAll('[aria-hidden="true"] [data-eko-read]').forEach(function (b) { b.tabIndex = -1; }); ergPaint(); cvbSpeed(); };
  var ht; new MutationObserver(function () { clearTimeout(ht); ht = setTimeout(hideDupes, 400); }).observe(document.body, { childList: true, subtree: true });
  hideDupes();

  /* ---------- preloader: the design's own eKO intro (v146, script eko-intro-js) ---------- */
  // The server draws a plain cover in the intro's colours from the first paint (#eko-pre-boot),
  // so Home never flashes between sign-in and the intro. It is removed once the intro covers the screen.
  function dropBoot(ms) { var b = document.getElementById('eko-pre-boot'); if (b) setTimeout(function () { b.remove(); }, ms || 0); }

  /* ---------- scroll rows with ‹ › buttons (values stories) ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-eko-scroll]'); if (!b) return;
    var sec = b.closest('section'), row = sec && sec.querySelector('[data-eko-row]'); if (!row) return;
    var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    row.scrollBy({ left: (+b.dataset.ekoScroll) * (row.clientWidth + gap), behavior: 'smooth' });
  });

  /* ---------- Who we are: Own / Grow / Win follow the scroll ---------- */
  var valAuto = false, valIdx = -1, valRaf = 0;
  function valsEl() { return document.querySelector('.eko-vscroll'); }
  function valsGeom(w) {
    var pin = w.querySelector('.eko-vpin'), top = parseFloat(getComputedStyle(pin).top) || 0;
    var span = w.offsetHeight - pin.offsetHeight;
    return { pin: pin, top: top, span: span, sticky: getComputedStyle(pin).position === 'sticky' && span > 40 };
  }
  function valsTick() {
    valRaf = 0;
    var w = valsEl(); if (!w) { valIdx = -1; return; }
    var g = valsGeom(w); if (!g.sticky) return;
    var r = w.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, (g.top - r.top) / g.span));
    var idx = Math.min(2, Math.floor(p * 3)), local = p * 3 - idx;
    g.pin.style.setProperty('--p', p.toFixed(4));
    g.pin.style.setProperty('--pp', (Math.min(1, local) - 0.5).toFixed(4));
    if (idx !== valIdx) {
      var btn = w.querySelector('[data-v86-val="' + idx + '"]');
      if (btn && btn.getAttribute('aria-selected') !== 'true') { valAuto = true; btn.click(); valAuto = false; }
      valIdx = idx;
    }
  }
  addEventListener('scroll', function () { if (!valRaf) valRaf = requestAnimationFrame(valsTick); }, { passive: true });
  addEventListener('resize', function () { if (!valRaf) valRaf = requestAnimationFrame(valsTick); });
  // A click on Own / Grow / Win scrolls to that part of the section, so the scroll and the tab agree.
  document.addEventListener('click', function (e) {
    if (valAuto) return;
    var t = e.target.closest && e.target.closest('.eko-vscroll [data-v86-val]'); if (!t) return;
    var w = valsEl(), g = valsGeom(w); if (!g.sticky) return;
    var i = +t.dataset.v86Val; valIdx = i;
    var y = scrollY + w.getBoundingClientRect().top - g.top + g.span * (i / 3 + 0.04);
    scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
  new MutationObserver(function () { if (valsEl() && !valRaf) valRaf = requestAnimationFrame(valsTick); }).observe(document.body, { childList: true, subtree: false });

  /* ---------- welcome back from Microsoft ---------- */
  if (ME.welcome && typeof fizzTransition === 'function' && S.motion !== false &&
      !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    // As in the design: the fizz plays first, then the first-visit popup (if any) opens.
    var realOnb = typeof onbMaybe === 'function' ? onbMaybe : null;
    var hadPopup = S.xo === 'onb';
    if (realOnb) { onbMaybe = function () {}; }
    if (hadPopup) { S.xo = null; renderOverlay(); }
    fizzTransition(innerWidth / 2, innerHeight / 2, function () { window.scrollTo(0, 0); }, function () {
      if (realOnb) { onbMaybe = realOnb; setTimeout(function () { onbMaybe(true); }, 400); }
    });
    dropBoot(480); // the intro's opening circle has filled the screen by then
  }
  // No animation (reduced motion) or not a fresh sign-in: drop the cover the server drew.
  var bootLeft = document.getElementById('eko-pre-boot'); if (bootLeft) bootLeft.remove();
  /* ---------- downloads: every file button downloads a real file (no copy buttons) ---------- */
  var DLX = null;
  fetch('/eko/content/downloads/index.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { DLX = j; }).catch(function () { /* buttons say the file is not ready */ });
  function saveFile(href, name) {
    var a = document.createElement('a'); a.href = href; a.download = name || ''; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 0);
  }
  function saveCanvas(cv, name) {
    if (cv.toBlob) cv.toBlob(function (b) { var u = URL.createObjectURL(b); saveFile(u, name); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }, 'image/png');
    else saveFile(cv.toDataURL('image/png'), name);
  }
  function dlKey(m) { return String(m || '').replace(/\s+(download starts|is downloading)\s*\.?$/i, '').trim().toLowerCase(); }
  function fontStack() { try { return getComputedStyle(document.body).fontFamily || 'Arial, sans-serif'; } catch (e) { return 'Arial, sans-serif'; } }
  function slug(s) { return String(s).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function hexRgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(', '); }

  function downloadSwatch(name, hex) {
    var cv = document.createElement('canvas'); cv.width = 1200; cv.height = 900;
    var c = cv.getContext('2d'), f = fontStack();
    c.fillStyle = hex; c.fillRect(0, 0, 1200, 660);
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 660, 1200, 240);
    c.fillStyle = '#16120F'; c.font = '700 56px ' + f; c.fillText(name, 60, 750);
    c.fillStyle = '#4a4542'; c.font = '500 34px ' + f; c.fillText('HEX ' + hex.toUpperCase() + '     RGB ' + hexRgb(hex), 60, 815);
    c.fillStyle = '#8a8480'; c.font = '500 22px ' + f; c.fillText('Hindustan Coca-Cola Beverages · Brand palette', 60, 862);
    saveCanvas(cv, 'HCC-Colour-' + slug(name) + '-' + hex.replace('#', '').toUpperCase() + '.png');
  }

  function downloadSignature() {
    var name = S.sigName || ME.name || '', role = S.sigRole || '', phone = S.sigPhone || '', mail = S.sigMail || ME.email || '';
    var cv = document.createElement('canvas'); cv.width = 1400; cv.height = 360;
    var c = cv.getContext('2d'), f = fontStack();
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 1400, 360);
    var draw = function (img) {
      if (img) { var w = 300, h = Math.round(img.naturalHeight * w / img.naturalWidth); c.drawImage(img, 50, Math.round(180 - h / 2), w, h); }
      var g = c.createLinearGradient(0, 40, 0, 320);
      [['#F50002', 0], ['#FD6310', .34], ['#FFB655', .56], ['#6BCE7F', .84], ['#6AC6CD', 1]].forEach(function (s) { g.addColorStop(s[1], s[0]); });
      c.fillStyle = g; c.fillRect(395, 50, 6, 260);
      c.fillStyle = '#16120F'; c.font = '700 46px ' + f; c.fillText(name, 440, 112);
      c.fillStyle = '#343434'; c.font = '500 30px ' + f; c.fillText(role, 440, 162);
      c.fillStyle = '#F50002'; c.font = '700 28px ' + f; c.fillText('Hindustan Coca-Cola Beverages Pvt Ltd', 440, 222);
      c.fillStyle = '#343434'; c.font = '500 28px ' + f; c.fillText([phone, mail].filter(Boolean).join('  ·  '), 440, 276);
      saveCanvas(cv, 'HCC-Email-Signature-' + (slug(name) || 'Signature') + '.png');
      if (typeof toast === 'function') toast('Signature downloaded. Add the image to your email signature settings.');
    };
    var img = new Image(); img.onload = function () { draw(img); }; img.onerror = function () { draw(null); };
    img.src = typeof LOGO_BLACK !== 'undefined' ? LOGO_BLACK : '';
  }
  ACT.sigCopy = downloadSignature;

  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-act="toast"][data-m], [data-act="copyText"][data-txt]');
    if (!t) return;
    if (t.dataset.act === 'copyText') {
      var hex = t.dataset.txt || '';
      if (!/^#[0-9a-f]{6}$/i.test(hex)) return;       // only colour swatches
      e.preventDefault(); e.stopImmediatePropagation();
      downloadSwatch((t.dataset.m || '').replace(/\s*#.*$/, '') || 'Colour', hex);
      return;
    }
    var m = t.dataset.m;
    if (!/download starts|is downloading/i.test(m)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var key = dlKey(m), file = DLX && DLX.map && DLX.map[key];
    if (file && DLX.files.indexOf(file) >= 0) { saveFile('/eko/content/downloads/' + file, file); return; }
    if (typeof toast === 'function') toast(String(m).replace(/\s+(download starts|is downloading)\s*\.?$/i, '') + ' will be available to download soon.');
  }, true);

  /* ---------- holidays for the employee's office (Azure "Office", e.g. "Bangalore - FH") ---------- */
  var HOL = { office: null, holidays: [], offices: [], matched: false, year: new Date().getFullYear() };
  window.EKO_HOL = HOL;
  var HOL_KEY = 'eko_hol_office_' + (ME.id || 'me');
  var HOL_ALIAS = { bengaluru: 'bangalore', 'head office': 'bangalore support center', 'bengaluru head office': 'bangalore support center', 'bangalore head office': 'bangalore support center', mysuru: 'mysore depot', mysore: 'mysore depot',
    belagavi: 'belgaum', hubballi: 'hubli', kalaburagi: 'gulbarga depot', davanagere: 'devenegere', mangaluru: 'mangalore depot',
    vadodara: 'baroda', visakhapatnam: 'vizag sales office', vizag: 'vizag sales office', thiruvananthapuram: 'trivandrum depot',
    kochi: 'cochin sales office', cochin: 'cochin sales office', kozhikode: 'calicut depot', puducherry: 'pondicherry depot',
    thanjavur: 'tanjore', tiruchirappalli: 'trichy depot', trichy: 'trichy depot', verna: 'goa plant', pirangut: 'pune plant', bhubaneswar: 'bhubaneshwar' };
  function holNorm(v) { return String(v || '').trim().replace(/\s*-\s*(FH|NH)\s*$/i, '').replace(/[\s\-_,]+/g, ' ').trim().toLowerCase(); }
  function holMatch(raw, offices) {
    var by = {}; offices.forEach(function (o) { by[holNorm(o)] = o; });
    var n = holNorm(raw); if (!n) return null; n = HOL_ALIAS[n] || n;
    if (by[n]) return by[n];
    var f = n.split(' ')[0]; f = HOL_ALIAS[f] || f; if (by[f]) return by[f];
    var st = Object.keys(by).filter(function (k) { return k.indexOf(n + ' ') === 0 || k.indexOf(f + ' ') === 0; }).sort(function (a, b) { return a.length - b.length; });
    return st.length ? by[st[0]] : null;
  }
  function holApply(j) {
    HOL.office = j.office; HOL.holidays = j.holidays || []; HOL.offices = j.offices || HOL.offices; HOL.matched = !!j.office; HOL.year = j.year || HOL.year;
    HOL.types = j.types || { FH: 'Festival holiday', NH: 'National holiday' };
    if (typeof EVENTS !== 'undefined') {
      for (var i = EVENTS.length - 1; i >= 0; i--) if (EVENTS[i].k === 'holiday') EVENTS.splice(i, 1);
      HOL.holidays.forEach(function (h) { EVENTS.push({ d: h.date, t: h.name, k: 'holiday', time: 'All day', place: HOL.office + ' · ' + (HOL.types[h.type] || h.type), hol: h.type }); });
      EVENTS.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    }
    if (typeof renderMain === 'function' && S.route && S.route !== 'login') { try { keep(renderMain); } catch (e) { renderMain(); } }
  }
  // Fallback when the API has no holiday endpoint yet: same data, matched in the browser.
  function holLocal(pick) {
    return fetch('/eko/content/holidays-2026.json').then(function (r) { return r.json(); }).then(function (d) {
      var offices = Object.keys(d.offices);
      var name = holMatch(pick || ME.workLocation || ME.city, offices);
      return { year: d.year, office: name, types: d.types, holidays: name ? d.offices[name] : [], offices: offices };
    });
  }
  function holLoad(pick) {
    var q = pick ? '?office=' + encodeURIComponent(pick) : '';
    return fetch('/api/holidays/me' + q, { credentials: 'same-origin', cache: 'no-store' })
      .then(function (r) { if (r.status === 401) { location.assign('/login?error=session_expired'); throw 0; } if (!r.ok) throw new Error('no api'); return r.json(); })
      .catch(function (e) { if (e === 0) throw e; return holLocal(pick); })
      .then(holApply).catch(function () { /* keep the design's sample dates */ });
  }
  var holPick = null; try { holPick = localStorage.getItem(HOL_KEY); } catch (e) { /* ignore */ }
  // One location everywhere: the welcome form, the profile and the holidays all use the PDF's office names.
  var AZ_OFFICE = ME.workLocation || ME.city || '';
  var HAS_LOCS = typeof ONB_LOCS !== 'undefined';
  var MY_OFFICE = HAS_LOCS ? holMatch(AZ_OFFICE, ONB_LOCS) : null;
  window.EKO_MY_OFFICE = MY_OFFICE || '';
  if (HAS_LOCS && typeof S !== 'undefined' && S.onb && ONB_LOCS.indexOf(S.onb.loc) < 0) S.onb.loc = MY_OFFICE || '';
  if (holPick && HAS_LOCS && ONB_LOCS.indexOf(holPick) < 0) holPick = null;
  if (!holPick && HAS_LOCS && S.onb && S.onb.loc && S.onb.loc !== MY_OFFICE) holPick = S.onb.loc;
  function holUse(office) {
    holPick = office && office !== MY_OFFICE ? office : null;
    try { if (holPick) localStorage.setItem(HOL_KEY, holPick); else localStorage.removeItem(HOL_KEY); } catch (er) { /* ignore */ }
    if (office !== HOL.office) holLoad(holPick);
  }
  holLoad(holPick);

  function holFmt(iso) { var d = parseISO(iso); return { d: d.getDate(), m: MON[d.getMonth()], dow: DOW[dowOf(d)] }; }
  ROUTES.holidays = function () {
    var today = iso(TODAY), list = HOL.holidays || [];
    var next = list.filter(function (h) { return h.date >= today; })[0];
    var months = {}; list.forEach(function (h) { var k = h.date.slice(0, 7); (months[k] = months[k] || []).push(h); });
    var opts = (HOL.offices || []).map(function (o) { return '<option value="' + esc(o) + '"' + (o === HOL.office ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
    var prof = S.onb && S.onb.loc;
    var head = HOL.office
      ? '<p class="eko-hol-at">Showing the ' + HOL.year + ' holidays for <b>' + esc(HOL.office) + '</b>.</p>'
      : '<p class="eko-hol-at">We couldn’t match your office to the holiday list. Pick your office below.</p>';
    head += '<p class="eko-hol-chk">Location in your profile: <b>' + (prof ? esc(prof) : 'not set') + '</b> · Office in Microsoft 365: <b>' + (AZ_OFFICE ? esc(AZ_OFFICE) : 'not set') + '</b>' +
      (AZ_OFFICE ? (MY_OFFICE ? ' (matches “' + esc(MY_OFFICE) + '” in the holiday list)' : ' (not in the holiday list)') : '') + '</p>';
    var body = HOL.office ? Object.keys(months).map(function (k) {
      var y = +k.slice(0, 4), m = +k.slice(5, 7) - 1;
      return '<div class="eko-hol-m"><h3>' + MON[m] + ' <span>' + y + '</span></h3><ul>' + months[k].map(function (h) {
        var f = holFmt(h.date), past = h.date < today;
        return '<li class="' + (past ? 'past' : '') + (next && h === next ? ' next' : '') + '"><span class="eko-hol-d"><b>' + f.d + '</b><small>' + f.dow + '</small></span><span class="eko-hol-n"><strong>' + esc(h.name) + '</strong><small>' + esc((HOL.types || {})[h.type] || h.type) + '</small></span><span class="eko-hol-t t-' + h.type + '">' + h.type + '</span></li>';
      }).join('') + '</ul></div>';
    }).join('') : '';
    return crumbs('Holidays') + pageHero('team', 'Colleagues celebrating together', 'Your calendar', 'Holidays ' + HOL.year, HOL.office ? 'Festival and national holidays for ' + esc(HOL.office) + '.' : 'Festival and national holidays for your office.') +
      '<section class="rv eko-hol"><div class="eko-hol-top">' + head +
      '<label class="eko-hol-pick">Office <select data-eko-hol-office aria-label="Office">' + (HOL.office ? '' : '<option value="">Choose your office</option>') + opts + '</select></label>' +
      (holPick ? '<button class="lnk" data-eko-hol-reset>Use my Microsoft 365 office</button>' : '') + '</div>' +
      (next ? '<div class="eko-hol-next"><span>Next holiday</span><strong>' + esc(next.name) + '</strong><small>' + holFmt(next.date).dow + ', ' + holFmt(next.date).d + ' ' + holFmt(next.date).m + '</small></div>' : '') +
      '<div class="eko-hol-g">' + body + '</div><p class="eko-hol-src">FH: festival holiday · NH: national holiday · Source: HCCB Holiday list – ' + HOL.year + '</p></section>';
  };
  document.addEventListener('change', function (e) {
    var sel = e.target.closest && e.target.closest('[data-eko-hol-office]'); if (!sel || !sel.value) return;
    if (S.onb) S.onb.loc = sel.value;
    holUse(sel.value); saveDetails();
  });
  document.addEventListener('click', function (e) {
    if (!(e.target.closest && e.target.closest('[data-eko-hol-reset]'))) return;
    if (S.onb && MY_OFFICE) S.onb.loc = MY_OFFICE;
    holUse(null); if (MY_OFFICE) saveDetails();
  });
  if (typeof PAGES !== 'undefined') PAGES.push({ t: 'Holiday list', go: '/holidays', icon: 'calendar', col: 'b-red', d: 'Festival and national holidays for your office' });
  if (S.route === 'holidays' || (typeof parseHash === 'function' && parseHash().p === 'holidays')) { try { route(); } catch (e) { /* ignore */ } }


  /* ---- Home: each section's rounded top corners show the section above it. The sections are stacked in page order
     (later on top) and their wrappers are transparent, so no white or straight edge shows where two sections meet. ---- */
  var stackQ = 0;
  function stackFix() {
    stackQ = 0;
    var root = document.querySelector('[data-nh-root]'); if (!root) return;
    var list = root.querySelectorAll(':scope > * > section, :scope > * > * > section, :scope > .v85-erg-w'), z = 10;
    for (var i = 0; i < list.length; i++) {
      var e = list[i]; if (e.closest('.v85-erg-w') && e.closest('.v85-erg-w') !== e) continue;
      if (getComputedStyle(e).position === 'static') continue;
      var v = String(z++); if (e.style.zIndex !== v) e.style.zIndex = v;
    }
  }
  new MutationObserver(function () { if (!stackQ) stackQ = requestAnimationFrame(stackFix); }).observe(document.body, { childList: true, subtree: true });
  stackFix();

  /* ---- Dates That Matter: month arrows, from three months back to twelve months ahead ---- */
  if (typeof ACT !== 'undefined') ACT.calMo = function (el) {
    S.calOff = Math.max(-3, Math.min(12, (S.calOff || 0) + (+el.dataset.v || 0)));
    if (typeof keep === 'function') keep(renderMain); else renderMain();
  };

  /* ---- back-to-top bottle: a mute button for its pop and fizz sound (remembered in this browser) ---- */
  var SND_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var SND_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M16 9l6 6M22 9l-6 6"/></svg>';
  /* Home: sound on by default, with the mute button (the choice holds for this visit).
     Inner pages: always muted, and the button is hidden. */
  var homeMute = false;
  try { homeMute = sessionStorage.getItem('eko_mute_home') === '1'; } catch (e) { /* private mode */ }
  function isHome() { return !S.route || S.route === 'home'; }
  function muteSync() {
    var home = isHome(); S.mute = home ? homeMute : true;
    var b = document.querySelector('#btlw .eko-mute');
    if (b) { b.hidden = !home; b.style.display = home ? '' : 'none'; mutePaint(b); }
  }
  S.mute = isHome() ? homeMute : true;
  function mutePaint(b) {
    b.innerHTML = S.mute ? SND_OFF : SND_ON;
    b.setAttribute('aria-pressed', String(!!S.mute));
    b.setAttribute('aria-label', S.mute ? 'Turn the bottle sound on' : 'Mute the bottle sound');
    b.title = S.mute ? 'Sound off' : 'Sound on';
  }
  function muteBtn() {
    var w = document.getElementById('btlw'); if (!w) return;
    if (w.querySelector('.eko-mute')) { muteSync(); return; }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'eko-mute'; mutePaint(b);
    b.addEventListener('click', function (e) {
      e.stopPropagation(); if (!isHome()) return;
      homeMute = !homeMute; S.mute = homeMute;
      try { sessionStorage.setItem('eko_mute_home', homeMute ? '1' : '0'); } catch (x) { /* ignore */ }
      mutePaint(b); if (typeof toast === 'function') toast(S.mute ? 'Bottle sound off' : 'Bottle sound on');
    });
    w.appendChild(b); muteSync();
  }
  muteBtn(); setTimeout(muteBtn, 1500);
  new MutationObserver(muteBtn).observe(document.body, { childList: true }); // the bottle is added or redrawn later
  var lastRoute = S.route;
  setInterval(function () { if (S.route !== lastRoute) { lastRoute = S.route; muteSync(); } }, 300);
  window.addEventListener('popstate', function () { setTimeout(muteSync, 50); });
  window.addEventListener('hashchange', function () { setTimeout(muteSync, 50); });

  /* ---- header height (mobile header is shorter, so banners must not slide over the ticker) ---- */
  function hdrSync() {
    var h = document.querySelector('header.hdr'); if (!h) return;
    var v = Math.round(h.getBoundingClientRect().height); if (v > 0) document.documentElement.style.setProperty('--hdr-h', v + 'px');
  }
  /* ---- footer corners take the colour of the last section above them ---- */
  function bgOf(e, pseudo) { var c = getComputedStyle(e, pseudo || null); return (pseudo && c.content === 'none') ? '' : c.backgroundColor; }
  function solid(c) { return c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c) ? c : ''; }
  function ftrSync() {
    var f = document.querySelector('footer.ftr'); if (!f) return;
    var r = f.getBoundingClientRect(); document.documentElement.style.setProperty('--ftr-h', Math.ceil(f.offsetHeight) + 'px');
    if (r.top < 4 || r.top > innerHeight) return;
    var top = r.top, e = f.previousElementSibling, c = '', guard = 0;
    while (e && !c && guard++ < 12) {
      c = solid(bgOf(e, '::before')) || solid(bgOf(e, '::after')) || solid(bgOf(e));
      if (c) break;
      var kids = [].slice.call(e.children).filter(function (k) {
        var s = getComputedStyle(k), b = k.getBoundingClientRect();
        return s.position !== 'fixed' && s.position !== 'absolute' && s.display !== 'none' && b.height > 0 && b.bottom >= top - 8 && b.top < top;
      });
      e = kids[kids.length - 1];
    }
    document.documentElement.style.setProperty('--ftr-under', c || '#fff');
  }
  var lsT = 0;
  function layoutSync() { hdrSync(); ftrSync(); }
  window.addEventListener('scroll', function () { if (lsT) return; lsT = requestAnimationFrame(function () { lsT = 0; ftrSync(); }); }, { passive: true });
  window.addEventListener('resize', layoutSync);
  window.addEventListener('hashchange', function () { [60, 400, 1200].forEach(function (t) { setTimeout(layoutSync, t); }); });
  [0, 300, 1500].forEach(function (t) { setTimeout(layoutSync, t); });


  /* ---- re-renders: the design's small after-render fixes run in the same frame, so the old layout never flashes ---- */
  (function () {
    var base = window.renderMain; if (typeof base !== 'function' || base.__ekoSync) return;
    var wrapped = function () {
      var st = window.setTimeout, ct = window.clearTimeout, q = [], seq = 0, depth = 0;
      window.setTimeout = function (fn, ms) {
        if (typeof fn === 'function' && (ms || 0) <= 120) { var id = -(++seq); q.push({ id: id, fn: fn, ms: ms || 0, args: [].slice.call(arguments, 2) }); return id; }
        return st.apply(window, arguments);
      };
      window.clearTimeout = function (id) { if (id < 0) { q = q.filter(function (t) { return t.id !== id; }); return; } return ct.apply(window, arguments); };
      try {
        base.apply(this, arguments);
        while (q.length && depth++ < 300) {
          q.sort(function (a, b) { return a.ms - b.ms; });
          var t = q.shift(); try { t.fn.apply(window, t.args); } catch (e) { setTimeout(function () { throw e; }); }
        }
      } finally { window.setTimeout = st; window.clearTimeout = ct; }
    };
    wrapped.__ekoSync = true; window.renderMain = wrapped;
  })();


  /* ---- section headings: the last word in the brand gradient ---- */
  var GW_SKIP = '.eko-ll,.tkp,.bn,.lf48,.eko-wl,.ld-tx,.ld,.modal,.side,.eko-pop,.pop,[class*="hero"],.login,footer';
  function bgTone(el) {
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      var cs = getComputedStyle(e), c = cs.backgroundColor, im = cs.backgroundImage, m = null, hex = false;
      if (im && im !== 'none' && !/url\(/.test(im)) { m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(im) || ((hex = true) && /#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i.exec(im)); }
      if (!m && solid(c)) { hex = false; m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c); }
      if (m) {
        var R = parseInt(m[1], hex ? 16 : 10), G = parseInt(m[2], hex ? 16 : 10), B = parseInt(m[3], hex ? 16 : 10), L = (0.2126 * R + 0.7152 * G + 0.0722 * B) / 255;
        if (R > 170 && G < 90) return 'red';
        if (L < 0.82 && G > R + 30) return 'cool';
        return '';
      }
    }
    return '';
  }
  function gwApply() {
    var hs = document.querySelectorAll('#main h2, main h2');
    for (var k = 0; k < hs.length; k++) {
      var h = hs[k];
      if (h.closest(GW_SKIP) || h.querySelector('em,.grad,.eko-gw')) continue;
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), n, last = null;
      while ((n = w.nextNode())) if (/\S/.test(n.data)) last = n;
      if (!last) continue;
      var m = /(\S+)(\s*)$/.exec(last.data); if (!m) continue;
      var par = last.parentElement;
      if (par !== h && par.children.length === 0 && par.textContent.trim() === m[1]) { par.classList.add('eko-gw'); par.style.setProperty('font-weight', '700', 'important'); }
      else {
        var word = last.splitText(m.index); if (m[2]) word.splitText(m[1].length);
        var sp = document.createElement('span'); sp.className = 'eko-gw'; sp.style.setProperty('font-weight', '700', 'important'); word.parentNode.insertBefore(sp, word); sp.appendChild(word);
      }
      var tone = bgTone(h); h.classList.toggle('eko-gw-lt', tone === 'red'); h.classList.toggle('eko-gw-wm', tone === 'cool');
    }
  }
  var gwT = 0;
  new MutationObserver(function () { if (gwT) return; gwT = requestAnimationFrame(function () { gwT = 0; gwApply(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  gwApply();


  /* ---- video rows: how many cards, so ‹ › show only when there are more than fit ---- */
  function vrowCount() {
    document.querySelectorAll('#main .f-brands, #main .eko-vs').forEach(function (sec) {
      var row = sec.querySelector('.sl-track, [data-eko-row]'); if (!row) return;
      var n = row.children.length, per = innerWidth <= 760 ? 1 : 3;
      sec.setAttribute('data-eko-more', n > per ? '1' : '0');
    });
  }
  window.addEventListener('resize', vrowCount);
  new MutationObserver(function () { requestAnimationFrame(vrowCount); }).observe(document.getElementById('main') || document.body, { childList: true });
  [0, 400, 1500].forEach(function (t) { setTimeout(vrowCount, t); });
  window.addEventListener('hashchange', function () { setTimeout(vrowCount, 300); });


  /* ---- a page opens at the top: for a few seconds after opening, a scroll the person did not make is undone ---- */
  var topGuard = 0, userMoved = false;
  function armTop() { if (/[?&]s=/.test(location.search) || location.hash.length > 1 && !/^#\//.test(location.hash)) return; topGuard = performance.now() + 3000; userMoved = false; }
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) { window.addEventListener(t, function () { userMoved = true; }, { capture: true, passive: true }); });
  // capture phase: runs before the design's own listener, which puts Home back where it was after a story
  window.addEventListener('hashchange', function () {
    var st = window.__ekoStory, home = routeOf(location.pathname) === 'home' || /^#\/?home/.test(location.hash);
    if (st && st.y && home) { topGuard = 0; return; }
    armTop();
  }, true);
  // input inside an embedded page (the Journey of Happiness frame) counts as the person moving too
  function hookFrames() {
    document.querySelectorAll('iframe').forEach(function (f) {
      if (f.__ekoHooked) return;
      var hook = function () { try { var w = f.contentWindow; if (!w || w.__ekoHooked) return; w.__ekoHooked = 1; ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) { w.addEventListener(t, function () { userMoved = true; }, { capture: true, passive: true }); }); } catch (e) { /* other origin */ } };
      f.__ekoHooked = 1; f.addEventListener('load', hook); hook();
    });
  }
  new MutationObserver(function () { hookFrames(); }).observe(document.body, { childList: true, subtree: true });
  hookFrames();
  window.addEventListener('scroll', function () {
    if (!topGuard || userMoved || performance.now() > topGuard || scrollY < 2) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, { passive: true });
  armTop();

  if (ME.welcome) history.replaceState(null, '', location.pathname === '/' ? '/home' : location.pathname);
})();
