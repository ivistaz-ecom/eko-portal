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
 */
(function () {
  'use strict';
  if (typeof ACT === 'undefined' || typeof S === 'undefined') { console.error('[eKO] design scripts did not load'); return; }
  var ME = window.EKO_ME || {};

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

  /* ---------- videos added by HCC (design/overrides.py): play only while on screen ---------- */
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting && S.motion !== false) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    var watch = function () { document.querySelectorAll('video[data-eko-autoplay]:not([data-eko-seen])').forEach(function (v) { v.setAttribute('data-eko-seen', ''); vio.observe(v); }); };
    watch();
    var wt; new MutationObserver(function () { clearTimeout(wt); wt = setTimeout(watch, 400); }).observe(document.body, { childList: true, subtree: true });
  }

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
