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

  /* Functions (and its three group pages) are off the menu, the search index, and the URL. */
  var FN_OFF = { functions: 1, isc: 1, commercial: 1, enabling: 1 };
  function fnPath(h) { return String(h || '').replace(/^#/, '').replace(/^\//, '').split('?')[0]; }
  if (typeof NAVX !== 'undefined') {
    for (var ni = NAVX.length - 1; ni >= 0; ni--) if (NAVX[ni].id === 'func' || FN_OFF[NAVX[ni].route]) NAVX.splice(ni, 1);
  }
  if (typeof PAGES !== 'undefined') {
    for (var pi = PAGES.length - 1; pi >= 0; pi--) if (FN_OFF[fnPath(PAGES[pi].go)]) PAGES.splice(pi, 1);
  }
  if (typeof ROUTES !== 'undefined') Object.keys(FN_OFF).forEach(function (k) { delete ROUTES[k]; });
  if (typeof window.go === 'function') {
    var baseGo = window.go;
    window.go = function (to) { if (FN_OFF[fnPath(to)]) to = '/home'; return baseGo(to); };
  }
  window.addEventListener('hashchange', function (e) {
    if (FN_OFF[fnPath(location.hash.slice(1))]) { e.stopImmediatePropagation(); location.replace('#/home'); }
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !FN_OFF[fnPath(a.getAttribute('href'))]) return;
    e.preventDefault(); e.stopPropagation(); location.replace('#/home');
  }, true);
  if (FN_OFF[fnPath(location.hash.slice(1))]) location.replace('#/home');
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
  function noDemoLogin() { if (/^#\/?login/.test(location.hash)) location.replace('#/home'); }
  addEventListener('hashchange', noDemoLogin);
  noDemoLogin();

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
  // capture phase, so the design's own click handlers (deck, belts) don't also react
  document.addEventListener('click', trigger, true);
  document.addEventListener('keydown', function (e) { if (e.target.matches && e.target.matches('[data-eko-read][role="button"], [data-eko-video][role="button"]')) trigger(e); }, true);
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
  if (ACT.join) {
    var baseJoin = ACT.join;
    ACT.join = function (el) {
      var card = el && el.closest && el.closest('.v85-ec');
      if (!card) return baseJoin.apply(this, arguments); // other "join" buttons (e.g. brand ambassador) unchanged
      var id = el.dataset.id, h = card.querySelector('h3'), name = h ? h.textContent.trim() : 'this group';
      var about = (card.querySelector('.v85-ec-b p:not(.v85-ec-tg)') || card.querySelector('.v85-ec-b p') || {}).textContent || '';
      if (ERG_REQ[id]) { toast(ERG_REQ[id] === 'approved' ? 'You’re already a member of ' + name : 'Your request to join ' + name + ' is with the moderator'); return; }
      var p = openPop('form', 'Request to join ' + name,
        '<form class="eko-form" novalidate><div class="eko-pop-scroll"><div class="eko-pop-head"><span class="eko-pop-k">Employee Resource Group</span><h2>Join ' + esc2(name) + '</h2>' +
        (about ? '<p class="eko-pop-sub">' + esc2(about) + '</p>' : '') + '</div><div class="eko-pop-body">' +
        '<p class="eko-note">Every group has a moderator who approves new members. You’ll hear back by email.</p>' +
        '<dl class="eko-who"><div><dt>Name</dt><dd>' + esc2(ME.name) + '</dd></div><div><dt>Email</dt><dd>' + esc2(ME.email) + '</dd></div>' +
        (ME.department ? '<div><dt>Department</dt><dd>' + esc2(ME.department) + '</dd></div>' : '') + '</dl>' +
        '<label class="eko-lbl" for="eko-msg">Why would you like to join? <span>(optional)</span></label>' +
        '<textarea id="eko-msg" maxlength="500" rows="4" placeholder="A line about what you’d like to get from, or bring to, the group"></textarea>' +
        '<p class="eko-err" role="alert" hidden></p></div></div>' +
        '<div class="eko-pop-foot"><button type="button" class="eko-pop-btn" data-eko-close>Cancel</button><button type="submit" class="eko-pop-btn pri">Send request</button></div></form>');
      var form = p.querySelector('form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var btn = form.querySelector('[type=submit]'), err = form.querySelector('.eko-err');
        btn.disabled = true; btn.textContent = 'Sending…'; err.hidden = true;
        api('/api/erg/requests', { method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ groupId: id, groupName: name, message: form.querySelector('textarea').value.trim() }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
          .then(function (j) {
            ERG_REQ[id] = (j && j.status) || 'pending'; ergPaint();
            form.innerHTML = '<div class="eko-pop-scroll"><div class="eko-pop-head eko-done"><span class="eko-tick" aria-hidden="true">✓</span><h2>Request sent</h2>' +
              '<p class="eko-pop-sub">The ' + esc2(name) + ' moderator will review it. You’ll get an email once you’re in.</p></div></div>' +
              '<div class="eko-pop-foot"><button type="button" class="eko-pop-btn pri" data-eko-close>Done</button></div>';
            var d = form.querySelector('[data-eko-close]'); if (d) d.focus();
          })
          .catch(function () { btn.disabled = false; btn.textContent = 'Send request'; err.textContent = 'We couldn’t send your request. Please try again in a minute.'; err.hidden = false; });
      });
      setTimeout(function () { var t = form.querySelector('textarea'); if (t) t.focus(); }, 60);
    };
  }

  // duplicated (hidden) copies on the moving conveyor shouldn't be tab stops
  var hideDupes = function () { document.querySelectorAll('[aria-hidden="true"] [data-eko-read]').forEach(function (b) { b.tabIndex = -1; }); ergPaint(); };
  var ht; new MutationObserver(function () { clearTimeout(ht); ht = setTimeout(hideDupes, 400); }).observe(document.body, { childList: true, subtree: true });
  hideDupes();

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
  }
  if (ME.welcome) history.replaceState(null, '', location.pathname + (location.hash || '#/home'));
})();
