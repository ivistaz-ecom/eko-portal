
/* =====================================================================
   v89: About "Who we are" as a photo with an overlapping card and a
   figures strip; map CTA sits under the details card; no descriptions
   in the top-menu dropdowns
   ===================================================================== */
(function () {
  const V = window.EKO_V85 || {};
  const baseAbout = ROUTES.about;
  ROUTES.about = function () {
    const h = baseAbout.apply(this, arguments);
    const bp = (typeof BOILER !== 'undefined' ? BOILER : '').replace(/"/g, '&quot;');
    const who = `<section class="ab78-who ab76-sec ab89-who" aria-labelledby="ab78-who-h"><div class="ab76-in">
      <div class="ab89-stage">
        <figure class="ab89-ph">${V.about ? `<img src="${V.about}" alt="A Coca-Cola mural on an HCC building" loading="lazy">` : ''}</figure>
        <div class="ab89-card">
          <span class="ab76-eyb">Who we are</span>
          <h2 id="ab78-who-h">We are the largest <em>pure-play non-alcoholic ready-to-drink beverage company</em> in India<sup>*</sup> and a key bottling partner within The Coca-Cola System</h2>
          <p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, &amp; Stills (Including Juices). Our portfolio includes iconic brands from The Coca-Cola Company and Monster</p>
          <button class="bt bt-k sm ab78-copy" data-act="copyText" data-txt="${bp}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button>
        </div>
      </div>
      <dl class="ab89-st">${[['1997', 'Incorporated', '#F50002'], ['37', 'Products', '#FD6310'], ['4', 'Beverage categories', '#F49900'], ['29+', 'Years in India', '#2F9E52']].map((x) => `<div style="--c:${x[2]}"><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
    </div></section>`;
    return h.replace(/<section class="ab78-who ab76-sec ab88-who"[\s\S]*?<\/section>/, who);
  };

  /* map: the CTA moves under the details card so it lines up with it */
  function mapCta() {
    const ops = document.querySelector('.f-india .in71-ops'); const side = document.querySelector('.f-india #imw-side');
    if (ops && side && ops.parentElement !== side) side.appendChild(ops);
  }
  let mt = 0;
  new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(mapCta, 80); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(mapCta, 60); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

