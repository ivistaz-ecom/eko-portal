
/* v114: Brand Assets page, rebuilt as full-width bands (same content, links and actions) */
(function () {
  if (typeof ROUTES === 'undefined' || typeof pageAssets === 'undefined') return;
  const ink = (hex) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#16120F' : '#FFFFFF'; };
  function pageAssets114() {
    setTimeout(() => { const n = S.q.s && document.getElementById('ba-' + S.q.s); if (n) n.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 120);
    const bg = [['b1', 'Colour bar'], ['b2', 'Charcoal'], ['b3', 'Sunrise'], ['b4', 'Clean white']];
    const fonts = [['Headline Regular', 400], ['Headline Bold', 800], ['Text Regular', 400], ['Text Bold', 700]];
    const tpls = [['PowerPoint template', '16:9 widescreen', 'PPTX'], ['Word document header', 'For reports and memos', 'DOCX'], ['Letterhead', 'For official letters', 'DOCX']];
    const head = (n, t, sub) => `<header class="bx-h"><span class="bx-n" aria-hidden="true">${n}</span><div><h2>${t}</h2>${sub ? `<p class="bx-sub">${sub}</p>` : ''}</div></header>`;
    const list = (a) => a.map((x) => `<li>${x}</li>`).join('');
    return `${crumbs('Brand Assets')}${pageHero('gptw', 'Colleagues celebrating together', 'Brand Assets', 'Represent HCC with confidence', 'Official logos, fonts, colour palettes, templates, an email signature generator, virtual backgrounds and guidelines.')}
  <nav class="bx-nav" aria-label="Brand Assets sections"><div class="bx-in">${BA_SEC.map((s, i) => `<a href="#/assets?s=${s[0]}" ${S.q.s === s[0] ? 'aria-current="true"' : ''}><i>0${i + 1}</i>${s[1]}</a>`).join('')}</div></nav>
  <section class="bx bx-guide" id="ba-guide"><div class="bx-in">${head('01', 'Official logos, fonts, colour palettes and brand guidelines')}
    <div class="bx-row"><div><h3>Logos</h3><button class="bx-btn" data-act="toast" data-m="Logo pack download starts">${ic('download', 16)} Download the logo pack</button></div>
      <div class="bx-logos"><span class="dk"><img src="${LOGO_WHITE}" alt="Coca-Cola logo, white"></span><span class="lt"><img src="${LOGO_BLACK}" alt="Hindustan Coca-Cola logo" onerror="this.replaceWith(document.createTextNode('HCC logo'))"></span></div></div>
    <div class="bx-row"><div><h3>Fonts</h3><p>TCCC Unity, The Coca-Cola Company typeface. Web fallback: Poppins, then Arial.</p><button class="bx-btn" data-act="toast" data-m="Font family download starts">${ic('download', 16)} Download the full font family</button></div>
      <div><div class="bx-spec">Aa Bb Cc Dd Ee</div><ul class="bx-fonts">${fonts.map((f) => `<li><span style="font-weight:${f[1]}">Ag</span><strong>TCCC Unity ${f[0]}</strong><button class="bx-lnk" data-act="toast" data-m="TCCC Unity ${f[0]} download starts">${ic('download', 14)} OTF</button></li>`).join('')}</ul></div></div>
    <div class="bx-pal"><div class="bx-pal-h"><h3>Colour bar and palette</h3><p>Tap a colour to copy its code. Our colour bar reflects the depth of our beverage brand portfolio, and the diversity of our talent.</p></div>
      <div class="cbar" aria-hidden="true"></div>
      <div class="bx-sw">${PAL.map((p) => `<button class="bx-s" style="--c:${p[1]};--t:${ink(p[1])}" data-act="copyText" data-txt="${p[1]}" data-m="${p[0]} ${p[1]} copied" aria-label="Copy ${p[0]} ${p[1]}"><strong>${p[0]}</strong><span>${p[1]}</span></button>`).join('')}</div>
      <button class="bx-btn" data-act="toast" data-m="Brand guidelines PDF download starts">${ic('download', 16)} Download the brand guidelines</button></div></div></section>
  <section class="bx bx-tpl" id="ba-templates"><div class="bx-in">${head('02', 'Corporate templates', 'Corporate PowerPoint templates (16:9), Word document headers and letterheads.')}
    <ol class="bx-list">${tpls.map((x, i) => `<li><span class="bx-i">0${i + 1}</span><span class="bx-th ${i === 0 ? 'w16' : 'a4'}" aria-hidden="true"><i></i><i></i><i></i></span><div class="bx-t"><h3>${x[0]}</h3><p>${x[1]}</p></div><span class="bx-ft">${x[2]}</span><button class="bx-btn light" data-act="toast" data-m="${x[0]} download starts">${ic('download', 16)} Download</button></li>`).join('')}</ol></div></section>
  <section class="bx bx-sig" id="ba-signature"><div class="bx-in">${head('03', 'Official email signature generator', 'Fill in your details and copy a signature that follows the brand rules.')}
    <div class="bx-sg"><div class="bx-f">${[['sigName', 'Name'], ['sigRole', 'Designation, function'], ['sigPhone', 'Phone'], ['sigMail', 'Email']].map((f) => `<label>${f[1]}<input data-in2="sig" data-f="${f[0]}" value="${esc(S[f[0]])}" aria-label="${f[1]}"></label>`).join('')}</div>
      <div class="bx-pv"><span class="chip k">Preview</span><div class="sig-prev" id="sig-prev">${sigHtml()}</div><div class="bx-act"><button class="bx-btn" data-act="sigCopy">${ic('link', 16)} Copy the signature</button><button class="bx-btn ghost" data-act="toast" data-m="Standard template download starts">Use the standard template</button></div></div></div></div></section>
  <section class="bx bx-bg" id="ba-backgrounds"><div class="bx-in">${head('04', 'Virtual background collection', 'Meeting backgrounds for Teams and Zoom.')}</div>
    <div class="bx-strip" tabindex="0" aria-label="Virtual backgrounds, scroll sideways">${bg.map((b) => `<figure><div class="vb-im ${b[0]}"><span>HCC</span></div><figcaption><div><strong>${b[1]}</strong><span>Teams and Zoom · 1920 x 1080</span></div><button class="bx-lnk" data-act="toast" data-m="${b[1]} background download starts">${ic('download', 16)} Download</button></figcaption></figure>`).join('')}</div></section>
  <section class="bx bx-amb" id="ba-ambassador"><div class="bx-in">${head('05', 'Brand Ambassador Program')}
    <div class="bx-am"><span class="bx-ico">${ic('award', 46)}</span><div><h3>Become a brand ambassador</h3><p>Represent HCC on your plant, in your team and online. Ambassadors get early access to news and brand toolkits. Ambassadors meet once a month and get a toolkit each quarter.</p></div><button class="bx-btn light" data-act="join" data-id="amb" aria-pressed="${!!S.joined.amb}">${S.joined.amb ? 'You are in' : 'Join the programme'}</button></div></div></section>
  <section class="bx bx-soc" id="ba-social"><div class="bx-in">${head('06', 'Social media guidelines for employees', 'How to share HCC updates on LinkedIn safely.')}
    <div class="bx-dd"><div class="bx-do"><h3>${ic('check', 22)} Do</h3><ul>${list(['Share news that HCC has already published', 'Use the official hashtags and tag the HCC page', 'Be respectful and add your own view', 'Check facts and figures before you post'])}</ul></div>
      <div class="bx-dont"><h3>${ic('x', 22)} Do not</h3><ul>${list(['Share confidential or unreleased information', 'Post photos of plants or products that are not public', 'Speak on behalf of HCC unless you are authorised', 'Reply to media or legal questions yourself'])}</ul></div></div>
    <div class="bx-steps"><h3>Share on LinkedIn, step by step</h3><ol>${list(['Open the HCC post you want to share', 'Choose Repost with your thoughts', 'Add one or two lines in your own words', 'Check the do and do not list, then post'])}</ol></div></div></section>`;
  }
  pageAssets = pageAssets114; ROUTES.assets = pageAssets114;
  try { if (S.route === 'assets' && typeof renderMain === 'function') renderMain(); } catch (e) { /* ignore */ }
})();

