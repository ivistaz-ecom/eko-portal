
/* v88: About "Who we are" as a bento of statement, story, photo and figures */
(function () {
  const V = window.EKO_V85 || {};
  const baseAbout = ROUTES.about;
  ROUTES.about = function () {
    const h = baseAbout.apply(this, arguments);
    const bp = (typeof BOILER !== 'undefined' ? BOILER : '').replace(/"/g, '&quot;');
    const who = `<section class="ab78-who ab76-sec ab88-who" aria-labelledby="ab78-who-h"><div class="ab76-in"><div class="ab88-g">
      <div class="ab88-t ab88-st"><span class="ab76-eyb">Who we are</span><h2 id="ab78-who-h">We are the largest <em>pure-play non-alcoholic ready-to-drink beverage company</em> in India<sup>*</sup> and a key bottling partner within The Coca-Cola System</h2></div>
      <figure class="ab88-t ab88-img" style="margin:0">${V.about ? `<img src="${V.about}" alt="A Coca-Cola mural on an HCC building" loading="lazy">` : ''}</figure>
      ${[['1997', 'Incorporated', '#F50002'], ['37', 'Products', '#FD6310'], ['4', 'Beverage categories', '#F49900'], ['29+', 'Years in India', '#2F9E52']].map((x, i) => `<dl class="ab88-t ab88-s ab88-s${i + 1}" style="--c:${x[2]};margin:0"><dt>${x[0]}</dt><dd>${x[1]}</dd></dl>`).join('')}
      <div class="ab88-t ab88-pa"><p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, &amp; Stills (Including Juices). Our portfolio includes iconic brands from The Coca-Cola Company and Monster</p><button class="bt bt-k sm ab78-copy" data-act="copyText" data-txt="${bp}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button></div>
    </div></div></section>`;
    return h.replace(/<section class="ab78-who ab76-sec ab87-who"[\s\S]*?<\/section>/, who);
  };
  try { if (typeof S !== 'undefined' && S.route === 'about') renderMain(); } catch (e) { /* ignore */ }
})();

