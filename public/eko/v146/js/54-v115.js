
(() => {
  const CEO_IMG = '/eko/img/08c72d7b9a.webp', CHRO_IMG = '/eko/img/ca962a3703.webp';
  /* Email signature is not part of the Toolkit; Know your acronyms stays a Guide download */
  for (let i = KIT_ASSETS.length - 1; i >= 0; i--) if (KIT_ASSETS[i][0] === 'Email signature') KIT_ASSETS.splice(i, 1);
  KIT_ASSETS.forEach((x) => { if (x[0] === 'Know your acronyms') x[2] = 'file'; });
  const _pt = pageToolkit;
  pageToolkit = function () {
    let h = _pt();
    const cut = (id) => { h = h.replace(new RegExp('<section class="rv tk-sec" id="tk-' + id + '">[\\s\\S]*?</section>'), ''); };

    const sec = [['videos', 'Induction videos'], ['docs', 'Documents and assets'], ['welcome', 'Welcome message'], ['acronyms', 'Know your acronyms'], ['locations', 'Location guide'], ['visit', 'Plan a visit'], ['addresses', 'Addresses'], ['linkedin', 'LinkedIn banners'], ['newsletters', 'Newsletters']];
    h = h.replace(/<nav class="ba-nav"[\s\S]*?<\/nav>/, '<nav class="ba-nav tk-tabs" aria-label="Toolkit sections">' + sec.map((x) => `<a class="pill" href="#/toolkit?s=${x[0]}" ${S.q.s === x[0] ? 'aria-current="true"' : ''}>${x[1]}</a>`).join('') + '</nav>');
    const i = S.kitMsgTab || 0, nm = i ? ORG.top[3].n : ORG.ceo.n;
    h = h.replace(/<span class="avatar">[^<]*<\/span>/, `<img class="wp" src="${i ? CHRO_IMG : CEO_IMG}" alt="Portrait of ${esc(nm)}" width="200" height="250">`);
    h = h.replace(/<section class="rv tk-sec" id="tk-(acronyms|locations|visit|addresses|linkedin|videos-s)">/g, (m0, id) => '<section class="rv tk-sec tkn' + (id === 'acronyms' || id === 'linkedin' ? ' tkn-bleed' : '') + '" id="tk-' + id + '">');
    const NLS = [["q", "Quality Chronicles", "Issue 2", "How Goblej cut consumer complaints by more than 70%", "1fQTkqpf8Aei_C2GQrawpUhsUNCkWNpm0"], ["s", "She Thrives", "Newsletter 2026", "Women in Supply Chain: cover story, frontline stories and women leads", "14FxGXMPXW1KZwZiY1-QLmVBNYpnhX9n1"], ["s", "She Thrives", "Q2 2026", "Quarterly edition celebrating women across our integrated supply chain", "1ANeRdqqx64-ggQ_FjZg8QBVGei4pnmGo"], ["s", "She Thrives", "Warehouse Champion", "Women in Supply Chain: on the warehouse floor", "1AspZg3nuB9dm8cdLCNKtt1lmdTaByLft"], ["q", "Quality Chronicles", "Issue 3", "How Avinya improved pulp quality and consistency in Minute Maid Pulpy Orange", "1_Fjbvd7GylXYnsdlFvBe-1Em3wreorvN"], ["q", "Quality Chronicles", "Closure mold", "How Vijayawada fixed the closure mold issue", "1M42L8tLfLlnkDJfy9FDPE9Q7P7k5-sbv"]];
    h += '<section class="rv tk-sec tkn" id="tk-newsletters"><div class="sec-h"><h2>Newsletters</h2><span class="chip k">6 issues</span><p class="sub">Quality Chronicles and She Thrives. Each opens on Google Drive.</p></div><div class="nl-g">' + NLS.map((n) => `<a class="nl-c ${n[0]}" href="https://drive.google.com/file/d/${n[4]}/view" target="_blank" rel="noopener"><span class="nl-cv"><small>${n[1]}</small><b>${n[2]}</b></span><span class="nl-b"><strong>${n[3]}</strong><span class="nl-go">Read on Google Drive <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span></a>`).join('') + '</div></section>';
    return h;
  };
  ROUTES.toolkit = pageToolkit;
  try { if (S.route === 'toolkit' && typeof renderMain === 'function') renderMain(); } catch (e) { /* ignore */ }
})();
