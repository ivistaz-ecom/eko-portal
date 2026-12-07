
/* v102: Hemant's quotes, native side scroll for the mobile journey */
(function () {
  const Q = (s, r) => (r || document).querySelector(s);
  const route = () => (typeof S !== 'undefined' ? S.route : '');
  const LENS_Q = 'What we achieve in the coming year will depend not just on the goals we set, but on the ownership we demonstrate, the way we grow together and our determination to win as one team.';
  const VIS_Q = 'Our vision is our North Star as we work towards becoming India’s most celebrated beverage company. OWN, GROW and WIN define how we work, make decisions and recognise contributions.';
  function quotes() {
    const tx = Q('.f-lead .ld-tx');
    if (tx) {
      [...tx.querySelectorAll('p')].filter((p) => /Every bottle we ship/.test(p.textContent)).forEach((p) => p.remove());
      [...tx.querySelectorAll('.v102-by')].forEach((x) => x.remove());
      if (!Q('.v102-q', tx)) { const role = Q('.ld-role', tx); if (role) role.insertAdjacentHTML('afterend', `<p class="v102-q">“${LENS_Q}”</p>`); }
    }
    const vg = Q('.wh76-vis .wh76-vis-g');
    if (vg && !Q('.v102-q', vg)) vg.insertAdjacentHTML('beforeend', `<p class="v102-q">“${VIS_Q}”</p><span class="v102-by">Hemant Rupani, Chief Executive Officer</span>`);
  }
  function journey() { /* v106 handles this */ }
  const pass = () => { quotes(); journey(); };
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(pass, 90); }).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', () => { clearTimeout(mt); mt = setTimeout(pass, 120); }); addEventListener('hashchange', () => setTimeout(pass, 60));
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(pass, 60); };
  pass(); setTimeout(pass, 400);
})();

