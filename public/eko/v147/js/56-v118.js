
(() => {
  const IMG = {"boat": "/eko/img/584625a782.jpg", "woman": "/eko/img/fe0f280700.jpg", "man": "/eko/img/fff5c395c8.jpg", "red": "/eko/img/72b603f69d.jpg"};

  /* route -> [selector, image key, desktop position, mobile position, alt] */
  const MAP = {
    about: [
      ['.bn-r img.im', 'boat', '55% 72%', '84% 72%', 'HCC colleagues rowing a Kerala boat on the backwaters'],
      ['.ab89-ph img', 'woman', '60% 30%', '60% 30%', 'An HCC colleague holding a plant layout document']
    ],
    who: [['.bn-r img.im', 'man', '64% 30%', '63% 30%', 'An HCC colleague smiling in a plant corridor']],
    what: [['.bn-r img.im', 'red', '62% 58%', '60% 58%', 'HCC colleagues rowing a red boat past a Coca-Cola ferry']]
  };
  const route = () => (location.hash.replace(/^#\/?/, '').split(/[?\/]/)[0] || 'home');
  function apply() {
    const jobs = MAP[route()]; if (!jobs) return;
    const mobile = matchMedia('(max-width: 760px)').matches;
    jobs.forEach(([sel, key, pd, pm, alt]) => {
      document.querySelectorAll('#main ' + sel).forEach((im) => {
        if (im.dataset.v118 !== key) { im.dataset.v118 = key; im.src = IMG[key]; im.removeAttribute('srcset'); im.alt = alt; }
        else if (im.src !== IMG[key]) im.src = IMG[key];
        im.style.setProperty('object-position', mobile ? pm : pd, 'important');
      });
    });
  }
  const mo = new MutationObserver(apply);
  const boot = () => { const m = document.getElementById('main'); if (m) { mo.observe(m, { childList: true, subtree: true }); apply(); } };
  boot(); window.addEventListener('hashchange', () => setTimeout(apply, 60)); window.addEventListener('resize', apply);
  setInterval(apply, 1000);
})();
