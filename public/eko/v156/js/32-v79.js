
/* =====================================================================
   v79: intranet section wording supplied by HCC
   ===================================================================== */
(function () {
  const T = (el, txt) => { if (el && el.textContent !== txt) el.textContent = txt; };
  const Q = (s, r) => (r || document).querySelector(s);
  const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'; };
  const sub = (after, cls, txt) => { if (!after) return; let p = after.parentElement.querySelector(':scope > .' + cls); if (!p) { p = document.createElement('p'); p.className = cls; after.insertAdjacentElement('afterend', p); } T(p, txt); };

  /* Across the Map: the map headline no longer rotates through other wordings */
  try { Object.keys(PLANTS71).forEach((k) => { PLANTS71[k] = 'Presence in India'; }); } catch (e) { /* ignore */ }

  function home79() {
    if (typeof S === 'undefined' || S.route !== 'home') return;
    /* hero: Hello (rotating language) Name, good morning! */
    const h1 = Q('.hs47 .hs47-t');
    if (h1) {
      const w = h1.querySelector('.hs70-w'); const name = ((h1.getAttribute('aria-label') || '').match(/,\s*([^.,!]+)/) || [])[1] || EKO_ME.first;
      const want = `${greet()}!`; const tail = h1.querySelector('.v79-g');
      if (!tail || tail.textContent !== want || !h1.dataset.v79) { h1.dataset.v79 = name; h1.innerHTML = ''; h1.appendChild(w || Object.assign(document.createElement('span'), { className: 'hs70-w', textContent: 'Hello' })); h1.insertAdjacentHTML('beforeend', ` ${name}, <span class="v79-g">${want}</span>`); h1.setAttribute('aria-label', `Hello ${name}, ${want}`); }
    }
    T(Q('.hs47 .hs47-ask'), 'How can we help you today?');
    /* section heads */
    const news = Q('.nh-news h2.nhn-dh'); if (news && news.textContent !== 'News that moved HCC') { news.textContent = 'News that moved HCC'; } sub(news, 'v79-sub', 'Catch up on the latest stories and updates here.');
    { const ey = Q('.nh-news .nhn-dl .nh-eyb'); if (ey) ey.remove(); }
    { const ey = Q('.hl52 .nh-eyb'); if (ey) ey.classList.add('v79-hide'); const gh = Q('.hl52 h2.hl52-t'); T(gh, 'At a glimpse'); sub(gh, 'v79-sub', 'What’s happening?'); }
    const cal = Q('.f-cal h2'); T(cal, 'Upcoming holidays and events'); { const ce = Q('.f-cal .eyb'); if (ce) ce.remove(); } { const cp = Q('.f-cal .fh .fsub'); if (cp) T(cp, 'Dates That Matter'); else if (cal) sub(cal, 'fsub', 'Dates That Matter'); }
    T(Q('.f-lead .eyb'), 'The Leader’s Lens');
    const life = Q('.nh-life'); if (life) {
      const ey = Q('.nh-eyb', life); if (ey) ey.classList.add('v79-hide'); const lh = Q('h2.nh-h2', life); T(lh, 'Looking for someone?'); sub(lh, 'v79-sub', 'Search by name, department or designation.');
      const n = Q('.nhf-n', life); if (n) n.classList.add('v79-hide');
    }
    { const kh = Q('.nhk7 h2.nh-h2'); T(kh, 'Employee Tool Kit'); { const ke = Q('.nhk7 .nh-eyb'); if (ke) ke.remove(); } { const kp = Q('.nhk7 .nh-sub'); if (kp) T(kp, 'Everything you will need'); else if (kh) sub(kh, 'nh-sub', 'Everything you will need'); } }
    T(Q('.f-conv h2'), 'On the Conveyor'); T(Q('.f-conv .fsub'), 'Birthdays, work anniversaries, events and more');
    { const eh = Q('.f-eng h2'); T(eh, 'Refresh corner'); { const ee = Q('.f-eng .eyb'); if (ee) ee.remove(); } { const ep = Q('.f-eng .fh .fsub'); if (ep) T(ep, 'Your go-to fun zone'); else if (eh) sub(eh, 'fsub', 'Your go-to fun zone'); } }
    { const bh = Q('.f-brands h2'); T(bh, 'On the Shelves & Screens'); { const be = Q('.f-brands .eyb'); if (be) be.remove(); } { const bp = Q('.f-brands .fh .fsub'); if (bp) T(bp, 'Our Brands in the Market'); else if (bh) sub(bh, 'fsub', 'Our Brands in the Market'); } }
    { const ih = Q('.f-india h2'); T(ih, 'Presence in India'); { const ie = Q('.f-india .eyb'); if (ie) ie.remove(); } { const ip = Q('.f-india .fh .fsub'); if (ip) T(ip, 'Across the Map'); else if (ih) sub(ih, 'fsub', 'Across the Map'); } }
  }

  /* hamburger menu: heading, and a Volunteer CSR shortcut */
  function side79() {
    const rail = Q('#rail'); if (!rail) return;
    T(Q('.side-k .kd', rail), 'Your essentials are here'); T(Q('.side-k .km', rail), 'Your essentials are here');
    if (!Q('.v79-csr', rail)) {
      const top = Q('.side-top', rail); if (top) top.insertAdjacentHTML('afterend', '<a class="v79-csr" href="#/home" data-v79-csr title="Volunteer CSR"><span class="v79-csr-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></span><span class="v79-csr-t"><b>Volunteer CSR</b><small>Sign up for this month’s activities</small></span></a>');
    }
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('[data-v79-csr]'); if (!a) return; e.preventDefault();
    try { document.body.classList.remove('side-open'); } catch (x) { /* ignore */ }
    const scrollTo = () => { const t = Q('.f-eng .csr-l, .f-eng .csr, .f-eng'); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' }); };
    if (S.route !== 'home') { go('/home'); setTimeout(scrollTo, 900); } else scrollTo();
  });

  /* transition window: the line under the eKO cap */
  function tw79(root) { (root || document).querySelectorAll('.fzt .fz52-cap').forEach((c) => { if (c.parentElement.querySelector('.v79-tw')) return; c.insertAdjacentHTML('afterend', '<h2 class="v79-tw">Where HCC learns, connects and celebrates</h2>'); }); }

  /* scroller bottle */
  function btl79() { T(Q('#btlw .btl-tip'), 'Time for a Refill?'); }

  let t = 0; const run = () => { clearTimeout(t); t = setTimeout(() => { home79(); side79(); btl79(); }, 40); };
  new MutationObserver((ms) => { ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1 && n.classList && n.classList.contains('fzt')) tw79(n); })); run(); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; if (typeof base === 'function') window.renderMain = function () { base.apply(this, arguments); home79(); side79(); btl79(); };
  setInterval(() => { const g = Q('.hs47 .v79-g'); if (g && g.textContent !== greet() + '!') { g.textContent = greet() + '!'; } }, 60000);
  tw79(); run();
})();

