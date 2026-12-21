
/* =====================================================================
   v80: remaining leadership portraits, About without the corporate
   film, and sections that meet edge to edge like the home page
   ===================================================================== */
(function () {
  const V8 = window.EKO_V80 || {};
  /* leadership portraits (order from the HCCB leadership page) */
  try { ['cfo', 'csco', 'pac', 'cdo', 'strat'].forEach((id) => { const x = LEAD.find((z) => z.id === id); if (x && V8[id]) x.src = V8[id]; }); } catch (e) { /* ignore */ }
  if (V8.team && window.EKO_V77) window.EKO_V77.team = V8.team;
  /* About: the corporate film is no longer part of the page */
  const baseAbout = ROUTES.about;
  ROUTES.about = function () { return baseAbout.apply(this, arguments).replace(/<div class="ab76-in"><button class="ab76-film ab78-film"[\s\S]*?<\/button><\/div>/, ''); };
  /* sections stay put; their contents rise in instead, so no gap opens between panels */
  let io = null; const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rise() {
    if (io) io.disconnect(); if (reduce() || !window.IntersectionObserver) return;
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v80-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main.pg4 > section:not(.bn):not(.ab76-road) > *').forEach((el) => { if (!el.classList.contains('v80-in')) { el.classList.add('v80-rv'); io.observe(el); } });
  }
  const base = window.renderMain;
  window.renderMain = function () { base.apply(this, arguments); if (typeof S !== 'undefined' && S.route !== 'home') setTimeout(rise, 60); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

