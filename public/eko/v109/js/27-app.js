
/* eKO homepage v36 — new homepage dropped into the v34 shell.
   Header, side rail, footer, overlays and every v34 page stay untouched; only ROUTES.home is replaced.
   window.NH_V picks the version (1–5). */
(function () {
  const V = window.NH_V || 1;
  const CFG = {
    1: { news: 'deck', leader: 'circle', brands: 'hscroll', hero: heroRituals },
    2: { news: 'hscroll', leader: 'split', brands: 'hscroll', hero: heroPour },
    3: { news: 'rows', leader: 'split', brands: 'marquee', hero: heroStack },
    4: { news: 'hscroll', leader: 'circle', brands: 'marquee', hero: heroNight },
    5: { news: 'deck', leader: 'lens', brands: 'hscroll', hero: heroLens },
    6: { news: 'deck', leader: 'lens2', brands: 'hscroll', hero: heroLens2 }
  }[V];

  const IM = (k) => (window.NH_IMG && NH_IMG[k]) ? NH_IMG[k] : (k === 'hero1' ? HERO_IMGS[0].src : k === 'hero2' ? HERO_IMGS[1].src : k === 'fizz' ? FIZZ_HERO : k === 'cap' ? CAP_IMG : IMG[k]);
  const ARW = '<svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const NE = '<svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const PLAY = '<svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
  const DL = '<svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
  const greet = () => { const h = new Date().getHours(); return h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE'); };
  const dateLine = () => `${TODAY.toLocaleDateString('en-GB', { weekday: 'long' })}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}`;
  const KIND = { holiday: ['Holiday', '#F50002'], training: ['Training', '#D7B959'], campaign: ['Campaign', '#FD6310'], event: ['Event', '#343434'], erg: ['Community', '#6BCE7F'] };
  const head = (k, title, right, sub) => `<header class="nh-head"><div><span class="nh-eyb" data-nh-rev>${k}</span><h2 class="nh-h2" data-nh-split>${title}</h2>${sub ? `<p class="nh-sub" data-nh-rev>${sub}</p>` : ''}</div>${right ? `<div class="nh-head-r" data-nh-rev>${right}</div>` : ''}</header>`;
  const lnk = (href, txt) => `<a class="nh-lnk" href="${href}">${txt} ${ARW}</a>`;
  const upNext = () => EVENTS.filter((e) => e.d >= iso(TODAY)).slice(0, 3);

  /* ================= HEROES ================= */
  function heroCtas() {
    return `<div class="nh-ctas"><button class="nh-btn" data-nh-jump="nh-news">See what's new ${ARW}</button><button class="nh-btn gh" data-act="tour:start">${PLAY} Take the tour</button></div>`;
  }
  function heroRituals() {
    const pill = (k, pos, c) => `<span class="nhp-pill" style="--pc:${c}"><img src="${IM(k)}" alt="" style="object-position:${pos}"></span>`;
    const nx = upNext()[0], nd = nx ? parseISO(nx.d) : null;
    const nP = HCCB_LOCS.filter((l) => l[4] === 'p').length;
    return `<section class="nh-hero nhh1" id="hero" aria-label="Welcome">
      <div class="nhh1-bg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i></div>
      <div class="nh-in nhh1-in">
        <div class="nhh1-top"><span class="nh-eyb">${dateLine()}</span>${nx ? `<button class="nhh1-chip" data-nh-jump="nh-cal"><i></i>Next up · ${esc(nx.t)} · ${nd.getDate()} ${MON[nd.getMonth()].slice(0, 3)}</button>` : ''}</div>
        <h1 class="nhh1-t" data-nh-herotitle><span class="ln">${greet()}, ${EKO_ME.firstH} ${pill('hero1', '45% 30%', '#6AC6CD')}</span><span class="ln">here's what's ${pill('fizz', 'center 35%', '#F49900')} fizzing</span><span class="ln">at HCC ${pill('team', 'center 40%', '#6BCE7F')} today.</span></h1>
        <div class="nhh1-row"><p>Everything that moves HCC, in one place. News, people, brands and the everyday tools for every plant and office.</p>${heroCtas()}</div>
      </div>
      <div class="nhh1-band" data-nh-band>
        <div class="nhh1-frame" data-nh-frame><img src="${IM('hero2')}" alt="Diet Coke cans moving along a production line" data-nh-bandimg>
          <div class="nhh1-stats">
            <button data-nh-jump="nh-news"><b>05</b><span>Top stories this week</span></button>
            <button data-nh-jump="nh-cal"><b>${upNext().length}</b><span>Dates coming up</span></button>
            <button data-nh-jump="nh-india"><b>${nP}</b><span>Plants across India</span></button>
            <button data-act="modal" data-type="video"><b class="pl">${PLAY}</b><span>Video of the week</span></button>
          </div></div>
      </div>
    </section>`;
  }
  function heroPour() {
    return `<section class="nh-hero nhh2" id="hero" aria-label="Welcome">
      <div class="hfizz" id="hfizz" aria-hidden="true"></div>
      <div class="nhh2-word" aria-hidden="true" data-nh-speed="-0.25">eKO</div>
      <img class="nhh2-bottle" src="${IM('fizz')}" alt="" aria-hidden="true" data-nh-bottle>
      <div class="nh-in nhh2-in">
        <span class="nh-eyb">${dateLine()}</span>
        <h1 class="nhh2-t" data-nh-herotitle>${greet()},<br>${EKO_ME.firstH}<b>.</b></h1>
        <p class="nhh2-l">Everything that moves HCC, in one place: <span class="nhh2-rot" data-nh-rot><b>news.</b><b>people.</b><b>brands.</b><b>tools.</b></span></p>
        ${heroCtas()}
      </div>
      <div class="nhh2-bar" aria-hidden="true"></div>
    </section>`;
  }
  function heroStack() {
    const sl = [['hero1', 'Colleagues in red HCC polo shirts at a laptop'], ['hero2', 'Diet Coke cans on a production line'], ['team', 'Colleagues laughing at a tiled wall']];
    return `<section class="nh-hero nhh3" id="hero" aria-label="Welcome">
      <div class="nhh3-sl" data-nh-slides>${sl.map((s, i) => `<img class="${i ? '' : 'on'}" src="${IM(s[0])}" alt="${s[1]}">`).join('')}</div>
      <div class="nhh3-shade"></div>
      <div class="nh-in nhh3-in">
        <div class="nhh3-l"><span class="nh-eyb">${dateLine()}</span><h1 class="nhh3-t" data-nh-herotitle>${greet()},<br>${EKO_ME.firstH}.</h1>${heroCtas()}</div>
        <ol class="nhh3-up" aria-label="Coming up">${upNext().map((e) => { const d = parseISO(e.d); return `<li><b>${d.getDate()} ${MON[d.getMonth()].slice(0, 3)}</b><span>${esc(e.t)}<small>${KIND[e.k][0]} · ${e.time}</small></span></li>`; }).join('')}</ol>
      </div>
      <div class="nhh3-count" aria-hidden="true"><b data-nh-slideno>01</b> / 03</div>
    </section>`;
  }
  function heroNight() {
    return `<section class="nh-hero nhh4" id="hero" aria-label="Welcome">
      <div class="nhh4-media"><img src="${IM('hero2')}" alt="Diet Coke cans moving along a production line" data-nh-speed="0.2"></div>
      <div class="nhh4-sweep" aria-hidden="true"></div>
      <div class="nh-in nhh4-in">
        <span class="nh-eyb">${dateLine()} · Night shift edition</span>
        <h1 class="nhh4-t" data-nh-herotitle><span class="o">${greet()},</span><span>${EKO_ME.firstH}.</span></h1>
        <div class="nhh4-row"><p>Everything that moves HCC, in one place. News, people, brands and your everyday tools.</p>${heroCtas()}</div>
      </div>
    </section>`;
  }
  function heroLens() {
    return `<section class="nh-hero nhh5 nh-lens" id="hero" aria-label="Welcome" data-nh-lens>
      <div class="nh-lens-st">
        <img class="nh-lens-img" src="${IM('hero1')}" alt="Colleagues in red HCC polo shirts looking at a laptop together">
        <div class="nh-lens-mask"><span class="nh-lens-w">eKO<i class="nh-lens-dot"></i></span></div>
        <div class="nh-lens-over nhh5-over"><div class="nh-in"><span class="nh-eyb">${dateLine()}</span><h1 class="nhh5-t">${greet()}, ${EKO_ME.firstH}.</h1><p>Everything that moves HCC, in one place.</p>${heroCtas()}</div></div>
        <span class="nh-lens-hint" aria-hidden="true">Scroll</span>
      </div>
    </section>`;
  }

  function lens2(o) {
    return `<section class="${o.cls} nhz ${o.tone}" id="${o.id}" aria-label="${o.label}" data-nh-lens2 data-word="${o.word}">
      <div class="nh-lens-st">
        <div class="nhz-bg" aria-hidden="true"><img src="${IM(o.bg)}" alt=""><i></i></div>
        <div class="nhz-fg" data-nh-fg><img src="${IM(o.fg)}" alt="${o.alt}" style="object-position:${o.pos || 'center'}"></div>
        <div class="nh-lens-over ${o.ocls || ''}">${o.over}</div>
        <span class="nh-lens-hint" aria-hidden="true">Scroll</span>
      </div></section>`;
  }

  /* ================= NEWS ================= */
  function news() {
    const L = V === 6 ? MEDIA.map((m) => Object.assign({ read: m.date, alt: m.t }, m, m.loc ? { src: IM(m.loc) } : {})) : NEWS.slice(0, 5);
    const k = `Top five · ${DOW[dowOf(TODAY)]} ${TODAY.getDate()} ${MON[TODAY.getMonth()].slice(0, 3)}`;
    const r = V === 6 ? `<a class="nh-lnk" href="https://www.hccb.in/media/" target="_blank" rel="noopener">All press releases ${NE}</a>` : lnk('#/news', 'All news');
    if (CFG.news === 'deck') {
      return `<section class="nh-sec nh-news nhn-deck" id="nh-news" aria-label="Top five news" style="--n:${L.length}" data-nh-deck>
        <div class="nhn-dst">
          <div class="nh-in nhn-dg">
            <div class="nhn-dl"><span class="nh-eyb">${k}</span><h2 class="nhn-dh">${V === 6 ? 'From the<br>HCC newsroom' : 'News that<br>moved HCC'}</h2>
              <div class="nhn-odo" aria-hidden="true"><span class="nhn-odo-w"><span class="nhn-odo-c" data-nh-odo>${L.map((n, i) => `<i>0${i + 1}</i>`).join('')}</span></span><span class="nhn-of">/ 0${L.length}</span></div>${r}</div>
            <div class="nhn-cards">${L.map((n, i) => `${(n.href || n.art) ? `<a class="nhn-card" ${n.art ? `role="button" tabindex="0" data-eko-read="${n.art}"` : `href="${n.href}" target="_blank" rel="noopener"`} style="--i:${i}" aria-label="${n.art ? 'Read more' : 'Read on hccb.in'}: ${esc(n.t)}"><img src="${n.src}" alt="${esc(n.alt)}" data-nh-fb="${n.fb}"><span class="nhn-tag">${esc(n.tag)}</span><span class="nhn-ct">${esc(n.t)}</span></a>` : `<button class="nhn-card" data-act="story" data-id="${n.id}" style="--i:${i}" aria-label="Open story: ${esc(n.t)}"><img src="${IM(n.img)}" alt="${esc(n.alt)}"><span class="nhn-tag">${esc(n.tag)}</span><span class="nhn-ct">${esc(n.t)}</span></button>`}`).join('')}</div>
            <div class="nhn-dr">${L.map((n, i) => `<article class="nhn-txt${i ? '' : ' on'}" data-i="${i}"><span class="no">${esc(n.tag)} · ${n.read}</span><h3>${esc(n.t)}</h3><p>${esc(n.s)}</p>${n.art ? `<button class="nh-lnk" data-eko-read="${n.art}">Read more ${ARW}</button>` : n.href ? `<a class="nh-lnk" href="${n.href}" target="_blank" rel="noopener">Read on hccb.in ${NE}</a>` : `<button class="nh-lnk" data-act="story" data-id="${n.id}">Read the story ${ARW}</button>`}</article>`).join('')}</div>
          </div>
          <div class="nh-in"><div class="nhn-seg" role="group" aria-label="Jump to a story">${L.map((n, i) => `<button data-nh-seg="${i}" aria-label="Story ${i + 1}: ${esc(n.t)}"><i><b></b></i><span>0${i + 1} ${esc(n.tag)}</span></button>`).join('')}</div></div>
        </div>
      </section>`;
    }
    if (CFG.news === 'hscroll') {
      return `<section class="nh-sec nh-news nhn-h" id="nh-news" aria-label="News that moved HCC">
        <div class="nhn-h-pin"><div class="nh-in">${head(k, 'News that moved HCC', r)}</div>
          <div class="nhn-track" data-nh-htrack>${L.map((n, i) => `<article class="nhn-it"><button class="nhn-im" data-act="story" data-id="${n.id}" aria-label="Open story: ${esc(n.t)}"><img src="${IM(n.img)}" alt="${esc(n.alt)}"></button><div class="nhn-tx"><span class="no">0${i + 1} · ${esc(n.tag)}</span><h3>${esc(n.t)}</h3><p>${esc(n.s)}</p></div></article>`).join('')}<div class="nhn-end">${r}</div></div>
          <div class="nh-in"><div class="nhn-prog"><i data-nh-hprog></i></div></div>
        </div>
      </section>`;
    }
    return `<section class="nh-sec nh-news nhn-rows" id="nh-news" aria-label="News that moved HCC"><div class="nh-in">${head(k, 'News that moved HCC', r)}
      <ol class="nhn-rl">${L.map((n, i) => `<li data-nh-rev><button data-act="story" data-id="${n.id}" data-img="${n.img}"><span class="no">0${i + 1}</span><span class="tt">${esc(n.t)}</span><span class="tg">${esc(n.tag)} · ${n.read}</span>${NE}</button></li>`).join('')}</ol></div>
      <div class="nhn-float" aria-hidden="true"><img alt=""></div></section>`;
  }
  /* ================= CALENDAR (full month) ================= */
  const CAL = { y: TODAY.getFullYear(), m: TODAY.getMonth(), sel: iso(TODAY), off: {} };
  function calendar() {
    return `<section class="nh-sec nh-cal" id="nh-cal" aria-label="${t('cal')}"><div class="nh-in">
      ${head('Your calendar · Upcoming holidays and events', 'Your calendar', lnk('#/holidays', window.EKO_HOL && EKO_HOL.office ? esc(EKO_HOL.office) + ' holidays' : 'Holiday list') + lnk('#/calendar', 'Open the calendar'), window.EKO_HOL && EKO_HOL.office ? 'Holidays shown for ' + esc(EKO_HOL.office) + ', your office.' : '')}
      <div class="nhc" data-nh-cal></div></div></section>`;
  }
  function calRender() {
    const host = document.querySelector('[data-nh-cal]'); if (!host) return;
    const { y, m } = CAL; const first = new Date(y, m, 1); const lead = dowOf(first); const dim = new Date(y, m + 1, 0).getDate();
    const evOn = (s) => EVENTS.filter((e) => e.d === s && !CAL.off[e.k]);
    let cells = '';
    for (let i = 0; i < lead; i++) { const d = new Date(y, m, 1 - lead + i); cells += `<div class="nhd out"><span class="n">${d.getDate()}</span></div>`; }
    for (let d = 1; d <= dim; d++) {
      const dt = new Date(y, m, d), s = iso(dt), ev = evOn(s), we = dowOf(dt) > 4;
      cells += `<button class="nhd${s === iso(TODAY) ? ' today' : ''}${s === CAL.sel ? ' sel' : ''}${we ? ' we' : ''}${dt < TODAY ? ' past' : ''}" data-nh-day="${s}" aria-pressed="${s === CAL.sel}" aria-label="${d} ${MON[m]}${ev.length ? ', ' + ev.map((e) => e.t).join(', ') : ''}"><span class="n">${d}</span>${ev.map((e) => `<span class="nhce" style="--c:${KIND[e.k][1]}">${esc(e.t)}</span>`).join('')}</button>`;
    }
    const tot = lead + dim; for (let i = 1; tot + i - 1 < Math.ceil(tot / 7) * 7; i++) cells += `<div class="nhd out"><span class="n">${i}</span></div>`;
    const sd = parseISO(CAL.sel), sev = evOn(CAL.sel);
    const month = EVENTS.filter((e) => e.d.startsWith(`${y}-${String(m + 1).padStart(2, '0')}`) && !CAL.off[e.k]);
    host.innerHTML = `<div class="nhc-bar"><div class="nhc-m"><button class="nhc-nav" data-nh-mon="-1" aria-label="Previous month"><svg class="nh-ic" viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><h3 aria-live="polite">${MON[m]} <span>${y}</span></h3><button class="nhc-nav" data-nh-mon="1" aria-label="Next month"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><button class="nhc-today" data-nh-mon="0">Today</button></div>
      <div class="nhc-k" role="group" aria-label="Show event types">${Object.entries(KIND).map(([k, v]) => `<button data-nh-kind="${k}" aria-pressed="${!CAL.off[k]}" style="--c:${v[1]}"><i></i>${v[0]}</button>`).join('')}</div></div>
      <div class="nhc-body"><div class="nhc-grid" role="group" aria-label="${MON[m]} ${y}">${DOW.map((d) => `<span class="nhc-h">${d}</span>`).join('')}${cells}</div>
      <aside class="nhc-side"><h4>${DOW[dowOf(sd)]}, ${sd.getDate()} ${MON[sd.getMonth()]}</h4>${sev.length ? sev.map((e) => `<p class="nhc-ev" style="--c:${KIND[e.k][1]}"><b>${esc(e.t)}</b><small>${KIND[e.k][0]} · ${e.time}${e.place ? ' · ' + esc(e.place) : ''}</small></p>`).join('') : '<p class="nhc-none">Nothing scheduled. Pick another day.</p>'}
        <h5>This month · ${month.length} ${month.length === 1 ? 'entry' : 'entries'}</h5><ul>${month.map((e) => { const d = parseISO(e.d); return `<li><button data-nh-day="${e.d}"><b>${d.getDate()}</b><span>${esc(e.t)}<small>${KIND[e.k][0]} · ${e.time}</small></span></button></li>`; }).join('') || '<li class="nhc-none">No entries this month.</li>'}</ul></aside></div>`;
  }

  /* ================= LEADER IN FOCUS ================= */
  function leader() {
    const L0 = LEAD[0];
    const quote = `Every bottle we ship starts with <em>someone on this team</em>. Let's keep <em>raising the bar</em>, together.`;
    const meta = `<p class="nhl-who"><b>${L0.n}</b>${L0.desig} · November message (sample copy)</p>`;
    const btns = `<div class="nh-ctas"><button class="nh-btn" data-act="modal" data-type="clip">Read the feature ${ARW}</button><button class="nh-btn gh" data-act="modal" data-type="video">${PLAY} Video of the week</button></div>`;
    if (CFG.leader === 'lens2') {
      return lens2({ cls: 'nh-lead', id: 'nh-lead', label: t('leader'), word: 'Leader', bg: 'factory', fg: 'ceo', pos: 'center 6%', alt: `${L0.n}, ${L0.desig}`, tone: 'tn-gold', ocls: 'nhll-over',
        over: `<div class="nh-in"><span class="nh-eyb">${t('leader')} · Monthly</span><blockquote>&ldquo;${quote}&rdquo;</blockquote>${meta}${btns}</div>` });
    }
    if (CFG.leader === 'circle') {
      return `<section class="nh-sec nh-lead nhl-circle" id="nh-lead" aria-label="${t('leader')}" data-nh-circle>
        <div class="nhlc-st">
          <div class="nhlc-word"><span data-nh-l>Leader</span><span class="nhlc-hole" data-nh-hole><img src="${IM('ceo')}" alt=""></span><span data-nh-r>in focus</span></div>
          <div class="nhlc-full" data-nh-full><img src="${IM('ceo')}" alt="${esc(L0.n)}, ${L0.desig}"></div>
          <div class="nhlc-q" data-nh-q><span class="nh-eyb">${t('leader')} · Monthly</span><blockquote>&ldquo;${quote}&rdquo;</blockquote>${meta}${btns}</div>
        </div></section>`;
    }
    if (CFG.leader === 'lens') {
      return `<section class="nh-lead nhl-lens nh-lens" id="nh-lead" aria-label="${t('leader')}" data-nh-lens>
        <div class="nh-lens-st"><img class="nh-lens-img" src="${IM('ceo')}" alt="${esc(L0.n)}, ${L0.desig}" style="object-position:center 20%">
          <div class="nh-lens-mask"><span class="nh-lens-w sm">Leader<i class="nh-lens-dot"></i></span></div>
          <div class="nh-lens-over nhll-over"><div class="nh-in"><span class="nh-eyb">${t('leader')} · Monthly</span><blockquote>&ldquo;${quote}&rdquo;</blockquote>${meta}${btns}</div></div></div></section>`;
    }
    return `<section class="nh-sec nh-lead nhl-split" id="nh-lead" aria-label="${t('leader')}"><div class="nh-in nhl-g">
      <div class="nhl-ph"><img src="${IM('ceo')}" alt="${esc(L0.n)}, ${L0.desig}" data-nh-inner></div>
      <div class="nhl-tx"><span class="nh-eyb" data-nh-rev>${t('leader')} · Monthly</span><h2 class="nh-h2" data-nh-split>${L0.n.replace(' ', '<br>')}</h2><blockquote data-nh-rev>&ldquo;${quote}&rdquo;</blockquote>${meta}${btns}</div>
    </div></section>`;
  }

  /* ================= LIFE AT HCC · CEO first, then search ================= */
  const PS = { f: '', d: '', l: '', q: '' };
  const TREE = { open: {}, s: 1, x: 0, y: 0 };
  function orgData() {
    if (orgData._c) return orgData._c;
    const ld = (id) => LEAD.find((x) => x.id === id) || {};
    const tops = ORG.top.map((t0) => ({ id: t0.id, n: ld(t0.id).n || t0.n, r: ld(t0.id).desig || t0.r, src: ld(t0.id).src, depts: [] }));
    const owner = (f, dn) => f.id === 'isc' ? 'csco' : f.id === 'commercial' ? 'cco' : /Human/i.test(dn) ? 'chro' : /Legal|Compliance/i.test(dn) ? 'gc' : /Digital|IT\b|Technology|Information/i.test(dn) ? 'cdo' : 'cfo';
    ORG.fns.forEach((f, fi) => f.depts.forEach((d) => { const o = tops.find((x) => x.id === owner(f, d[0])) || tops[0]; o.depts.push({ fi, fn: f, n: d[0], lead: d[2], locs: d[1], teams: d[3] }); }));
    return (orgData._c = tops);
  }
  function life() {
    const L0 = LEAD[0];
    return `<section class="nh-sec nh-life" id="nh-life" aria-label="Life at HCC"><div class="nh-in">
      ${head('Life at HCC · Find your people', 'Find your people', '')}
      
      <form class="nhf-f" role="search" onsubmit="return false">
        <label><span>Function</span><select id="nhpf" data-nh-p="f"><option value="">All functions</option>${ORG.fns.map((f, i) => `<option value="${i}">${f.t}</option>`).join('')}</select></label>
        <label class="q"><span>People and teams</span><input id="nhpq" data-nh-p="q" type="search" placeholder="Type a name or a role" autocomplete="off"></label>
        <button type="button" class="nhf-clr" data-nh-clear>Clear all</button>
      </form>
      <div class="nhf-res" data-nh-res hidden aria-live="polite"></div>
      <p class="nhf-n" data-nh-pres aria-live="polite"></p>
      <div class="br47" data-br47>
        <div class="br47-sc"><div class="br47-in"><svg class="br47-ln" data-br-ln aria-hidden="true"></svg><div class="br47-cols" data-br-cols></div></div></div>
        <p class="br47-hint">Pick a function to see its people. Select a person for their contact card. ${lnk('#/leadOrg', 'Open the full organisation structure')}</p>
      </div></div>
    </section>`;
  }
  function treeNode(key, o) {
    const ph = o.img ? `<img src="${o.img}" alt="" onerror="this.remove()">` : '';
    const ci = o.info ? `<dl class="ci">${o.info.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '';
    return `<button class="nht-n ${o.k}${o.hl ? ' hl' : ''}${o.open ? ' open' : ''}" ${o.prof ? `data-nh-prof="${o.prof}" ` : ''}${o.cnt ? `data-nh-node="${key}" aria-expanded="${!!o.open}"` : (o.prof ? '' : 'tabindex="-1"')} style="--c:${o.c || '#F50002'}"><span class="ph">${o.ini || ''}${ph}</span><span class="tx"><b>${esc(o.n)}</b><small>${esc(o.r)}</small></span>${ci}${o.cnt ? `<span class="cnt">${o.cnt} ${o.k.indexOf('fn') === 0 ? (o.cnt === 1 ? 'leader' : 'leaders') : o.k.indexOf('top') > -1 ? 'functions' : o.k.indexOf('p') === 0 ? (o.cnt === 1 ? 'team' : 'teams') : (o.cnt === 1 ? 'location' : 'locations')}<svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>` : ''}</button>`;
  }
  function peopleRender(focus) {
    if (V === 6) return peopleRender6(focus);
    const cv = document.querySelector('[data-nh-tcv]'); if (!cv) return;
    const dsel = document.getElementById('nhpd'), lsel = document.getElementById('nhpl'); PS.d = ''; PS.l = '';
    const fns = PS.f === '' ? ORG.fns : [ORG.fns[+PS.f]];
    const depts = []; fns.forEach((f) => f.depts.forEach((d) => depts.push(d[0])));
    if (PS.d && !depts.includes(PS.d)) PS.d = '';
    if (dsel) dsel.innerHTML = '<option value="">All departments</option>' + depts.map((d) => `<option ${d === PS.d ? 'selected' : ''}>${esc(d)}</option>`).join('');
    const locs = new Set(); fns.forEach((f) => f.depts.forEach((d) => { if (!PS.d || d[0] === PS.d) d[1].forEach((l) => locs.add(l)); }));
    if (PS.l && !locs.has(PS.l)) PS.l = '';
    if (lsel) lsel.innerHTML = '<option value="">All locations</option>' + [...locs].map((l) => `<option ${l === PS.l ? 'selected' : ''}>${esc(l)}</option>`).join('');
    const q = PS.q.trim().toLowerCase(), act = PS.f !== '' || PS.d || PS.l || q.length > 1;
    const tops = orgData(); let hits = 0;
    const mD = (t0, d) => (PS.f === '' || d.fi === +PS.f) && (!PS.d || d.n === PS.d) && (!PS.l || d.locs.includes(PS.l)) && (q.length < 2 || (d.n + ' ' + d.teams.join(' ') + ' ' + d.locs.join(' ') + ' ' + t0.n + ' ' + t0.r).toLowerCase().includes(q));
    const html = tops.map((t0) => {
      const dm = t0.depts.filter((d) => mD(t0, d)); const lhit = act && dm.length > 0;
      const open = act ? lhit : !!TREE.open['L:' + t0.id];
      const kids = open ? `<ul>${(act ? dm : t0.depts).map((d) => { hits += act ? 1 : 0; const dk = 'D:' + t0.id + ':' + d.n; const dOpen = act ? !!(PS.l || q.length > 1) || !!TREE.open[dk] : !!TREE.open[dk];
        const ls = PS.l ? d.locs.filter((x) => x === PS.l) : d.locs;
        return `<li>${treeNode(dk, { k: 'd', n: d.n, r: d.fn.t + ' · ' + d.lead, cnt: d.locs.length, c: d.fn.col, open: dOpen, hl: act, ini: '<i class="dot"></i>' })}${dOpen ? `<ul>${ls.map((l) => `<li>${treeNode('', { k: 'l', n: l, r: d.teams.slice(0, 2).join(', '), c: d.fn.col, hl: !!PS.l || (q.length > 1 && l.toLowerCase().includes(q)), ini: '<i class="pin"></i>' })}</li>`).join('')}</ul>` : ''}</li>`; }).join('')}</ul>` : '';
      return `<li>${treeNode('L:' + t0.id, { k: 'p', n: t0.n, r: t0.r, cnt: t0.depts.length, img: t0.src, ini: t0.n.split(' ').map((x) => x[0]).slice(0, 2).join(''), open, hl: lhit, c: ['#F49900', '#F50002', '#FD6310', '#6AC6CD', '#343434', '#D7B959'][tops.indexOf(t0)] })}${kids}</li>`;
    }).join('');
    cv.innerHTML = `<ul class="nht-tree${act ? ' filt' : ''}"><li>${treeNode('ceo', { k: 'p top', n: LEAD[0].n, r: LEAD[0].desig, img: IM('ceo'), ini: 'HR', cnt: tops.length, open: true, hl: false })}<ul>${html}</ul></li></ul>`;
    document.querySelector('[data-nh-pres]').innerHTML = act ? `<b>${hits}</b> ${hits === 1 ? 'team matches' : 'teams match'}${PS.f !== '' ? ' in ' + esc(ORG.fns[+PS.f].t) : ''}${PS.d ? ' · ' + esc(PS.d) : ''}${PS.l ? ' · ' + esc(PS.l) : ''}. Matches are highlighted in the chart.` : `${tops.length} leaders report to the CEO. Pick a function, a department or a location to find a team.`;
    treeFit(act || focus);
  }
  function contactOf(p, i) {
    const w = p.n.toLowerCase().replace(/[^a-z ]/g, '').trim().split(/\s+/);
    return [['Department', p.dept], ['Location', ['Bengaluru head office', 'Gurugram corporate office'][i % 2]], ['Email', `${w[0]}.${w[w.length - 1]}@hccb.in`], ['Phone', '+91 98xxx ' + String(20000 + i * 1373).slice(-5)]];
  }
  /* v47 branch tree: one branch open per level, drawn as curved lines from the chosen card to the next column */
  const BR = { f: null, p: null, d: null, init: 0, lv: 0 };
  function peopleRender6(focus) {
    const host = document.querySelector('[data-br-cols]'); if (!host) return;
    if (!BR.init) { BR.init = 1; const uf = (S.onb && S.onb.fn) || ''; BR.f = FNS3.some((x) => x.f === uf) ? uf : FNS3[0].f; }
    resRender();
    const dsel = document.getElementById('nhpd'), lsel = document.getElementById('nhpl');
    const fns = PS.f === '' ? ORG.fns : [ORG.fns[+PS.f]];
    const depts = []; fns.forEach((f) => f.depts.forEach((d) => depts.push(d[0])));
    if (PS.d && !depts.includes(PS.d)) PS.d = '';
    if (dsel) dsel.innerHTML = '<option value="">All departments</option>' + depts.map((d) => `<option ${d === PS.d ? 'selected' : ''}>${esc(d)}</option>`).join('');
    const locs = new Set(); fns.forEach((f) => f.depts.forEach((d) => { if (!PS.d || d[0] === PS.d) d[1].forEach((l) => locs.add(l)); }));
    if (PS.l && !locs.has(PS.l)) PS.l = '';
    if (lsel) lsel.innerHTML = '<option value="">All locations</option>' + [...locs].map((l) => `<option ${l === PS.l ? 'selected' : ''}>${esc(l)}</option>`).join('');
    const q = PS.q.trim().toLowerCase(), act = PS.f !== '' || PS.d || PS.l || q.length > 1, onlyF = PS.f !== '' && !PS.d && !PS.l && q.length < 2;
    const tops = orgData(), depOf = (id) => (tops.find((x) => x.id === id) || { depts: [] }).depts;
    const fIdx = (f) => ORG.fns.findIndex((x) => x.id === f);
    const fOk = (f) => PS.f === '' || +PS.f === fIdx(f);
    const mD = (p, d) => fOk(p.f) && (!PS.d || d.n === PS.d) && (!PS.l || d.locs.includes(PS.l)) && (q.length < 2 || (d.n + ' ' + d.teams.join(' ') + ' ' + d.locs.join(' ') + ' ' + p.n + ' ' + p.desig).toLowerCase().includes(q));
    const nameHit = (p) => q.length > 1 && (p.n + ' ' + p.desig + ' ' + p.dept).toLowerCase().includes(q);
    const pHit = (p) => act && fOk(p.f) && (onlyF || nameHit(p) || depOf(p.id).some((d) => mD(p, d)));
    /* a new search or filter opens the branch of the first match */
    if (focus === 'filter' && act) {
      let path = null;
      for (const F of FNS3) { if (path || !fOk(F.f)) continue;
        for (const p of LEAD.filter((x) => x.f === F.f)) { if (path) break; const d = depOf(p.id).find((x) => mD(p, x)); if (d && !onlyF && (PS.d || PS.l || !nameHit(p))) path = [F.f, p.id, d.n]; else if (nameHit(p) && !PS.d && !PS.l) path = [F.f, p.id, null]; }
        if (!path && onlyF) path = [F.f, null, null]; }
      if (path) { BR.f = path[0]; BR.p = path[1]; BR.d = path[2]; BR.lv = 1; }
    }
    const F = FNS3.find((x) => x.f === BR.f), P = F && LEAD.find((x) => x.id === BR.p && x.f === F.f), D = P && depOf(P.id).find((x) => x.n === BR.d);
    if (!P) BR.p = null; if (!D) BR.d = null;
    const ph = (p) => { const src = p.id === 'ceo' ? (window.CEO_CUT || IM('ceo')) : p.src; return `<span class="br47-av">${esc(p.ini || '')}${src ? `<img src="${src}" alt="" onerror="this.remove()">` : ''}</span>`; };
    const NE2 = '<svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    const col = (lv, label, inner, c) => `<div class="br47-col" data-lv="${lv}" style="--c:${c || '#F50002'}"><p class="br47-lb">${label}</p><div class="br47-list">${inner}</div></div>`;
    const ceo = LEAD[0];
    let h = col(0, 'Chief Executive Officer', `<div class="br47-n ceo on"><button class="br47-ph" data-nh-prof="ceo" aria-label="Contact card for ${esc(ceo.n)}">${ph(ceo)}</button><span class="br47-tx"><b>${esc(ceo.n)}</b><small>${esc(ceo.desig)}</small></span></div>`);
    h += col(1, 'Three functions report to the CEO', FNS3.map((x) => { const n = LEAD.filter((p) => p.f === x.f).length, on = BR.f === x.f, hl = act && LEAD.some((p) => p.f === x.f && pHit(p));
      return `<button class="br47-n fn${on ? ' on' : ''}${hl ? ' hl' : ''}" data-br-sel="f" data-k="${x.f}" aria-expanded="${on}" style="--c:${x.c}"><i class="br47-sw" aria-hidden="true"></i><span class="br47-tx"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><em>${n} ${n === 1 ? 'leader' : 'leaders'}</em>${NE2}</button>`; }).join(''));
    if (F) h += col(2, `People in ${esc(F.t)}`, LEAD.filter((p) => p.f === F.f).map((p) => `<button class="br47-n pp${pHit(p) ? ' hl' : ''}" data-nh-prof="${p.id}" style="--c:${F.c}" aria-label="Contact card for ${esc(p.n)}"><span class="br47-ph">${ph(p)}</span><span class="br47-tx"><b>${esc(p.n)}</b><small>${esc(p.desig)}</small></span><svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`).join(''), F.c);
    host.innerHTML = h;
    host.dataset.n = host.children.length;
    /* on the home page the branch appears only once someone searches or filters */
    const box = host.closest('.br47'), show = act || S.route === 'leadOrg' || focus === 'dgo';
    if (box) box.hidden = !show;
    if (!show) { document.querySelector('[data-nh-pres]').innerHTML = 'Search for a name, or pick a function, to see where people sit in HCC.'; return; }
    const crumbs = [ceo.n].concat(F ? [F.t] : []);
    document.querySelector('[data-nh-pres]').innerHTML = act ? `Showing the first match. Highlighted cards match your search${PS.f !== '' ? ' in ' + esc(ORG.fns[+PS.f].t) : ''}${PS.d ? ' · ' + esc(PS.d) : ''}${PS.l ? ' · ' + esc(PS.l) : ''}.` : `<span class="br47-path">${crumbs.map(esc).join('<i aria-hidden="true">›</i>')}</span>`;
    requestAnimationFrame(() => brLines(BR.lv));
    BR.lv = 99;
  }
  function brLines(fromLv) {
    const host = document.querySelector('[data-br-cols]'), svg = document.querySelector('[data-br-ln]'); if (!host || !svg) return;
    const wrap = host.parentElement, r0 = wrap.getBoundingClientRect(), W = wrap.scrollWidth, H = wrap.offsetHeight;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    if (getComputedStyle(svg).display === 'none') { svg.innerHTML = ''; return; }
    const cols = [...host.querySelectorAll('.br47-col')]; let out = '';
    for (let i = 0; i < cols.length - 1; i++) {
      const src = cols[i].querySelector('.br47-n.on'); if (!src) continue;
      const a = src.getBoundingClientRect(), x1 = a.right - r0.left, y1 = a.top + a.height / 2 - r0.top;
      cols[i + 1].querySelectorAll('.br47-n').forEach((t) => { const b = t.getBoundingClientRect(), x2 = b.left - r0.left, y2 = b.top + b.height / 2 - r0.top, mx = x1 + (x2 - x1) * 0.5;
        const c = getComputedStyle(t).getPropertyValue('--c').trim() || '#F50002';
        out += `<path class="${t.classList.contains('on') ? 'on' : ''}${i + 1 >= fromLv ? ' drw' : ''}" pathLength="1" style="--lc:${c};--dl:${(i + 1 - Math.min(fromLv, i + 1)) * 0.12}s" d="M${x1.toFixed(1)} ${y1.toFixed(1)} C${mx.toFixed(1)} ${y1.toFixed(1)} ${mx.toFixed(1)} ${y2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`; });
      out += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.5" style="--lc:${getComputedStyle(cols[i + 1]).getPropertyValue('--c').trim()}"/>`;
    }
    svg.innerHTML = out;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-br-sel]'); if (!b) return;
    const k = b.dataset.k, lv = b.dataset.brSel;
    if (lv === 'f') { const same = BR.f === k; BR.f = k; if (!same) { BR.p = null; BR.d = null; } BR.lv = 2; }
    else if (lv === 'p') { BR.p = BR.p === k ? null : k; BR.d = null; BR.lv = 3; }
    else { BR.d = BR.d === k ? null : k; BR.lv = 4; }
    peopleRender6();
    const sc = document.querySelector('.br47-sc'); if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: sc.scrollWidth, behavior: v4Reduce() ? 'auto' : 'smooth' });
    const nb = document.querySelector(`[data-br-sel="${lv}"][data-k="${CSS.escape(k)}"]`); if (nb) nb.focus({ preventScroll: true });
  });
  let brRz = 0; window.addEventListener('resize', () => { clearTimeout(brRz); brRz = setTimeout(() => brLines(99), 150); });
  function profOpen(id, from) {
    const k = LEAD.findIndex((p) => p.id === id), p = LEAD[k]; if (!p) return;
    const F = FNS3.find((x) => x.f === p.f) || { c: '#F50002', t: 'Executive Leadership' };
    const info = contactOf(p, k), email = info[2][1], code = 'HCC-' + String(1000 + k * 137).slice(-4);
    let h = 0; for (const ch of p.n) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const bars = Array.from({ length: 34 }, (_, i) => { h = (h * 1103515245 + 12345) >>> 0; return `<i style="height:${1 + (h % 4)}px;margin-bottom:${1 + ((h >> 3) % 3)}px"></i>`; }).join('');
    const img = id === 'ceo' ? IM('ceo') : p.src;
    const m = document.createElement('div'); m.className = 'nhk'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Contact card for ' + p.n);
    m.innerHTML = `<div class="nhk-t" style="--c:${F.c};--fc:${F.fc || '#fff'}">
      <div class="nhk-stub"><span class="nhk-v">eKO · People card</span><span class="nhk-bc">${bars}</span><span class="nhk-v sm">${code}</span></div>
      <div class="nhk-main">
        <button class="nhk-x" data-nh-kx aria-label="Close">${'<svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'}</button>
        <div class="nhk-top"><span class="nhk-ph">${p.ini}${img ? `<img src="${img}" alt="" onerror="this.remove()">` : ''}</span>
          <div><span class="nhk-k">${esc(F.t)}</span><h3>${esc(p.n)}</h3><p>${esc(p.desig)}</p></div></div>
        <dl class="nhk-dl">${info.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
        <div class="nhk-act"><button class="nh-btn sm" data-nh-copy="${esc(email)}">Copy email</button>${p.li ? `<a class="nh-btn sm gh" href="${p.li}" target="_blank" rel="noopener">LinkedIn ${NE}</a>` : ''}<a class="nh-btn sm gh" href="#/leadTeam">Full profile</a></div>
        <p class="nhk-note">Sample contact details. The live portal reads these from Microsoft 365.</p>
      </div></div>`;
    document.body.appendChild(m);
    const t = m.querySelector('.nhk-t'), stub = m.querySelector('.nhk-stub'), red = !window.gsap || v4Reduce();
    if (!red) { gsap.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.3 }); gsap.fromTo(t, { y: 90, rotate: -7, scale: 0.86, opacity: 0 }, { y: 0, rotate: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.5)' }); gsap.from(m.querySelectorAll('.nhk-bc i'), { scaleY: 0, duration: 0.4, stagger: 0.012, ease: 'power2.out', delay: 0.35 }); gsap.from(m.querySelectorAll('.nhk-dl div, .nhk-act'), { x: 24, opacity: 0, duration: 0.5, stagger: 0.06, delay: 0.4, ease: 'power3.out' }); }
    const close = () => { document.removeEventListener('keydown', ek); if (red) { m.remove(); from && from.focus({ preventScroll: true }); return; }
      const tl = gsap.timeline({ onComplete: () => { m.remove(); from && from.focus({ preventScroll: true }); } });
      tl.to(stub, { rotate: -14, x: -30, y: 60, opacity: 0, duration: 0.5, ease: 'power2.in', transformOrigin: '100% 0%' }, 0).to(t.querySelector('.nhk-main'), { y: 30, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0.12).to(m, { opacity: 0, duration: 0.25 }, 0.35); };
    const ek = (e) => { if (e.key === 'Escape') close(); };
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-nh-kx]')) close(); const cp = e.target.closest('[data-nh-copy]'); if (cp) { const v = cp.dataset.nhCopy; try { navigator.clipboard.writeText(v).then(() => toast('Email copied'), () => toast(v)); } catch (er) { toast(v); } } });
    document.addEventListener('keydown', ek); setTimeout(() => m.querySelector('[data-nh-kx]').focus(), 50);
  }
  window.profOpen94 = profOpen;
  function treeApply() { const cv = document.querySelector('[data-nh-tcv]'); if (cv) cv.style.transform = `translate(${TREE.x}px,${TREE.y}px) scale(${TREE.s})`; }
  function treeFit(toHit) {
    const vp = document.querySelector('[data-nh-vp]'), cv = document.querySelector('[data-nh-tcv]'); if (!vp || !cv) return;
    const W = vp.clientWidth, cw = cv.scrollWidth; TREE.s = Math.max(0.62, Math.min(1, (W - 24) / cw)); TREE.y = 0;
    TREE.x = (W - cw * TREE.s) / 2;
    const h = typeof toHit === 'string' ? cv.querySelector(`[data-nh-node="${toHit}"]`) : toHit && cv.querySelector('.nht-n.hl:not(.p)');
    if (h && cw * TREE.s > W) { const r = h.offsetLeft + h.offsetWidth / 2; let n = h.offsetParent; let off = r; while (n && n !== cv) { off += n.offsetLeft; n = n.offsetParent; } TREE.x = W / 2 - off * TREE.s; }
    treeApply();
  }
  const JOINERS = [{"n": "Anil Kumar Singh", "r": "Factory Manager – Vijayawada", "l": "", "d": "", "c": "#F49900", "q": "Takes on the role of Factory Manager at Vijayawada, leading the plant team with a focus on operational excellence and strengthening manufacturing performance.", "p": "/eko/content/joiners/anil-kumar-singh.webp"}, {"n": "Bratin Roy", "r": "Chief Public Affairs, Communications & Sustainability Officer", "l": "", "d": "", "c": "#F50002", "q": "Joins HCC to lead the PACS function, focusing on strengthening corporate reputation, shaping the public policy agenda and advancing sustainability priorities.", "p": "/eko/content/joiners/bratin-roy.webp"}, {"n": "Ankita Bagga", "r": "Head of Demand Planning – HCC (Former Role)", "l": "", "d": "", "c": "#6AC6CD", "q": "Transitions to a new role within the Coca-Cola Operating Unit (OU) – TISC, focusing on IBP and NPD implementation.", "p": "/eko/content/joiners/ankita-bagga.webp"}];
  const JN = { i: 0 };
  function joiners() {
    const names = ["Welcome, Anil Kumar Singh · Factory Manager, Vijayawada", "Welcome, Bratin Roy · Chief Public Affairs, Communications & Sustainability Officer", "All the best, Ankita Bagga · new role in the Coca-Cola Operating Unit – TISC"];
    const tr = names.concat(names).map((x, i) => `<span ${i >= names.length ? 'aria-hidden="true"' : ''}>${x}</span>`).join('<i aria-hidden="true">✦</i>');
    return `<section class="nh-sec nh-join" id="nh-join" aria-label="New joiners"><div class="nh-in nhj-g">
      <div class="nhj-l">
        <span class="nh-eyb" data-nh-rev>New joiners</span>
        <h2 class="nh-h2" data-nh-split>Say hello to our newest faces</h2>
        <p class="nh-sub" data-nh-rev>Every month new colleagues join our plants, zone offices and teams. Send a welcome, or ask them about their first week.</p>
        <div class="nh-ctas" data-nh-rev><button class="nh-btn" data-act="toast" data-m="Your welcome note opens in Viva Engage">Send a welcome ${ARW}</button></div>
      </div>
      <div class="nhj-r" data-nh-jr>
        <span class="nhj-qm" aria-hidden="true">&ldquo;</span>
        <div class="nhj-qs">${JOINERS.map((j, i) => `<figure class="nhj-q${i ? '' : ' on'}" data-i="${i}"><blockquote>${esc(j.q)}</blockquote><figcaption><b>${esc(j.n)}</b>${esc(j.r)} · ${esc(j.l)} · Joined ${j.d}</figcaption></figure>`).join('')}</div>
        <div class="nhj-av" role="tablist" aria-label="Choose a new joiner">${JOINERS.map((j, i) => `<button role="tab" aria-selected="${!i}" data-nh-jn="${i}" style="--c:${j.c}" aria-label="${esc(j.n)}"><span>${j.n.split(' ').map((x) => x[0]).join('')}</span></button>`).join('')}<span class="nhj-bar"><i data-nh-jbar></i></span></div>
      </div></div>
      <div class="nhj-mq" aria-label="This month's new joiners"><div class="nhj-mq-t">${tr}</div></div>
    </section>`;
  }
  /* ================= CONVEYOR ================= */
  function conveyor() {
    const row = (arr) => arr.concat(arr).map((s, i) => `<span class="nhcv-i" ${i >= arr.length ? 'aria-hidden="true"' : ''}>${s.html}<em>${s.tag}</em></span>`).join('<i class="nhcv-s" aria-hidden="true">✦</i>');
    return `<section class="nh-sec nh-conv" aria-label="On the conveyor"><div class="nh-in">${head('Shoutouts and milestones', 'On the conveyor', `<button class="nh-btn gh sm" data-nh-pp aria-pressed="false">Pause</button>`, 'Moments from the eKO community, rolling past.')}</div>
      <div class="nhcv" data-nh-cv><div class="nhcv-r"><div class="nhcv-t">${row(SHOUTS)}</div></div><div class="nhcv-r rev"><div class="nhcv-t">${row(SHOUTS.slice().reverse())}</div></div></div></section>`;
  }

  /* ================= HAVE YOUR SAY ================= */
  const SAY = { p: null, q: null };
  function say() {
    return `<section class="nh-sec nh-say" aria-label="Have your say"><div class="nh-in">${head('Have your say', 'Quizzes and polls', '', 'A live poll and a quick quiz. Results update instantly.')}
      <div class="nhsy" data-nh-say></div></div></section>`;
  }
  function sayRender() {
    const host = document.querySelector('[data-nh-say]'); if (!host) return;
    const c = SAY_POLL.base.map((x, i) => x + (SAY.p === i ? 1 : 0)), tot = c.reduce((a, b) => a + b, 0);
    host.innerHTML = `<div class="nhsy-b"><span class="nh-eyb">Live poll · ${tot} responses</span><h3>${SAY_POLL.q}</h3><div class="nhsy-o">${SAY_POLL.opts.map((o, i) => { const p = Math.round(c[i] / tot * 100); return SAY.p == null ? `<button data-nh-poll="${i}"><span>${o}</span>${ARW}</button>` : `<div class="nhsy-r${SAY.p === i ? ' me' : ''}"><i style="width:${p}%"></i><span>${o}</span><b>${p}%</b></div>`; }).join('')}</div>${SAY.p != null ? '<p class="nhsy-n">Thanks for voting.</p>' : ''}</div>
      <div class="nhsy-b"><span class="nh-eyb">Quick quiz · Safety Champion series</span><h3>${SAY_QUIZ.q}</h3><div class="nhsy-o q">${SAY_QUIZ.opts.map((o, i) => `<button data-nh-quiz="${i}" class="${SAY.q == null ? '' : i === SAY_QUIZ.ans ? 'ok' : i === SAY.q ? 'no' : ''}" ${SAY.q != null ? 'disabled' : ''}><span>${o}</span></button>`).join('')}</div>${SAY.q != null ? `<p class="nhsy-n">${SAY.q === SAY_QUIZ.ans ? 'Correct. ' : 'Not quite. '}${SAY_QUIZ.why}</p>` : '<p class="nhsy-n">Pick an answer to check it.</p>'}</div>`;
  }

  /* ================= TOOL KIT ================= */
  function kit() {
    const fv = KIT_VIDEOS[0];
    return `<section class="nh-sec nh-kit" aria-label="Employee Tool Kit"><div class="nh-in">
      ${head('Employee Tool Kit', 'Everything from your induction', `<span class="nh-meta">${KIT_VIDEOS.length} videos · ${KIT_DOCS.length} documents · ${KIT_ASSETS.length} assets</span>`)}
      <div class="nhkt">
        <div class="nhkt-v"><button class="nhkt-main" data-act="modal" data-type="video" aria-label="Play: ${esc(fv.t)}"><img src="${IM(fv.img)}" alt="${esc(fv.alt)}" data-nh-kv data-nh-inner><span class="nhkt-pl">${PLAY}</span><span class="nhkt-cap" data-nh-kc><b>${esc(fv.t)}</b>${fv.d} · Induction call</span></button>
          <ol class="nhkt-vl">${KIT_VIDEOS.map((x, i) => `<li><button data-nh-kvid="${i}" aria-pressed="${!i}"><span class="no">0${i + 1}</span><span>${esc(x.t)}</span><small>${x.d}</small></button></li>`).join('')}</ol></div>
        <div class="nhkt-d"><h3>Read and keep</h3><ul>${KIT_DOCS.map((x) => `<li><button data-act="toast" data-m="${esc(x[0])} is downloading"><span class="nhft">${x[1]}</span><span class="tt">${esc(x[0])}</span><small>${x[2]}</small>${DL}</button></li>`).join('')}</ul>
          <h3>Templates and guides</h3><ul>${KIT_ASSETS.map((x) => { const go = x[2].startsWith('go:') ? x[2].slice(3) : null; const inner = `<span class="nhft">${x[1]}</span><span class="tt">${esc(x[0])}</span><small>${esc(x[3])}</small>${go ? NE : DL}`; return `<li>${go ? `<a href="#${go}">${inner}</a>` : `<button data-act="toast" data-m="${esc(x[0])} is downloading">${inner}</button>`}</li>`; }).join('')}</ul></div>
      </div></div></section>`;
  }

  /* ================= ERGs ================= */
  const JOIN = {};
  function ergs() {
    const all = ERGS.concat([{ id: 'e4', t: 'Social feed', img: 'qupid', alt: 'HCC team on stage at the QuPID Manufacturing Confluence', d: POSTS[0].txt, next: POSTS[0].who + ' · ' + POSTS[0].when }]);
    const EIMG = V === 6 ? { e1: 'z2T3A9119', e2: 'zDSC02763', e3: 'sustain', e4: 'zDSC06598' } : {};
    return `<section class="nh-sec nh-erg" aria-label="${t('erg')}"><div class="nh-in">${head('Want to join a new community?', 'Employee resource groups', lnk('#/community', 'All groups'), 'Every group has its own page and a Viva Engage community. Join on request, and a moderator approves.')}</div>
      <div class="nheg">${all.map((e, i) => `<article class="nheg-p${i ? '' : ' on'}" tabindex="0" data-nh-erg><img src="${IM(EIMG[e.id] || e.img)}" alt="${esc(e.alt)}"><div class="nheg-t"><span class="no">0${i + 1}</span><h3>${esc(e.t)}</h3><div class="nheg-more"><p>${esc(e.d)}</p><p class="nx">${esc(e.next)}</p>${e.id === 'e4' ? `<a class="nh-btn sm" href="#/community">Open the feed ${ARW}</a>` : `<button class="nh-btn sm" data-nh-join="${e.id}" aria-pressed="false">Join the group</button>`}</div></div></article>`).join('')}</div></section>`;
  }

  /* ================= BRANDS ================= */
  function brands() {
    const words = ['Coca-Cola', 'Sprite', 'Fanta', 'Thums Up', 'Schweppes', 'Limca', 'Maaza', 'Kinley'];
    const mq = `<div class="nhb-mq" aria-hidden="true"><div class="nhb-mq-t">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>`;
    const list = BRANDS.concat([{ img: 'thumsup', alt: 'Thums Up XFORCE can with lightning', t: 'Thums Up XFORCE', tag: 'New launch' }]);
    if (CFG.brands === 'hscroll') {
      return `<section class="nh-sec nh-brands nhb-h" aria-label="Our brands in the market"><div class="nhn-h-pin">${mq}<div class="nh-in">${head('Our brands in the market', 'On shelves, screens and the street', lnk('#/assets', 'Open Brand Assets'))}</div>
        <div class="nhb-track" data-nh-htrack>${list.map((b) => `<a class="nhb-it" href="#/assets" aria-label="${esc(b.t)}"><img src="${IM(b.img)}" alt="${esc(b.alt)}" data-nh-inner><span><small>${b.tag}</small>${esc(b.t)}</span></a>`).join('')}</div><div class="nh-in"><div class="nhn-prog"><i data-nh-hprog></i></div></div></div></section>`;
    }
    return `<section class="nh-sec nh-brands nhb-m" aria-label="Our brands in the market">${mq}<div class="nh-in">${head('Our brands in the market', 'On shelves, screens and the street', lnk('#/assets', 'Open Brand Assets'))}</div>
      <div class="nhb-belt"><div class="nhb-belt-t">${list.concat(list).map((b, i) => `<a class="nhb-it" href="#/assets" ${i >= list.length ? 'aria-hidden="true" tabindex="-1"' : ''} aria-label="${esc(b.t)}"><img src="${IM(b.img)}" alt="${esc(b.alt)}"><span><small>${b.tag}</small>${esc(b.t)}</span></a>`).join('')}</div></div></section>`;
  }

  /* ================= INDIA ================= */
  const GEO = ['28.46°N 77.03°E', '12.97°N 77.59°E', '17.52°N 78.33°E', '18.05°N 78.62°E', '19.65°N 73.14°E', '18.51°N 73.68°E', '15.36°N 73.93°E', '12.80°N 77.39°E', '13.05°N 80.05°E', '13.75°N 79.70°E', '16.43°N 80.57°E', '22.80°N 72.68°E', '23.57°N 77.05°E', '26.72°N 88.40°E', '26.50°N 88.75°E'];
  const SHOWLB = [0, 1, 4, 6, 8, 10, 11, 12, 13];
  const MAPS = { sel: 1, f: 'all', img: 0 };
  function india() {
    const nP = HCCB_LOCS.filter((l) => l[4] === 'p').length, nO = HCCB_LOCS.length - nP;
    return `<section class="nh-sec nh-india" id="nh-india" aria-label="${t('india')}"><div class="nh-in">
      ${head(t('india'), 'Our people, our plants', `<div class="nhi-f" role="group" aria-label="Show">${[['all', 'All ' + HCCB_LOCS.length], ['p', 'Plants ' + nP], ['o', 'Offices ' + nO]].map(([k, l]) => `<button data-nh-mf="${k}" aria-pressed="${k === 'all'}">${l}</button>`).join('')}</div>`, 'Select a city to see the site, its address and photos.')}
      <div class="nhi-g">
        <div class="nhi-mapw"><div class="nhi-m" data-nh-map><canvas data-nh-dots aria-hidden="true"></canvas>
          ${HCCB_LOCS.map((l, i) => `<button class="nhi-p ${l[4]}${SHOWLB.includes(i) ? ' lb' : ''}${l[2] > 45 ? ' r' : ''}" data-nh-pin="${i}" style="left:${l[2]}%;top:${l[3]}%;--i:${i}" aria-label="${l[0]}, ${l[1]}"><i></i><span>${cityOf(l)}</span></button>`).join('')}</div>
          <div class="nhi-lg"><span><i class="o"></i>Office</span><span><i class="p"></i>Plant</span></div></div>
        <aside class="nhi-card" data-nh-site aria-live="polite"></aside>
      </div></div></section>`;
  }
  function siteRender() {
    const host = document.querySelector('[data-nh-site]'); if (!host) return;
    const i = MAPS.sel, l = HCCB_LOCS[i], pl = l[4] === 'p';
    const imgs = V === 6 ? (pl ? [['zDSC03133', 'At the plant entrance'], ['zDSC06697', 'On the production floor'], ['zDSC06598', 'Quality checks on the line'], ['hero2', 'Cans on the production line']] : [['zDSC02763', 'Colleagues at the office'], ['z2T3A9119', 'Colleagues meeting'], ['zDSC06950', 'At the cooler display'], ['team', 'Colleagues at the office']]) : pl ? [['factory', 'Colleagues outside the plant'], ['hero2', 'Cans on the production line'], ['sustain', 'Green Team at the site'], ['qupid', 'The plant team on stage']] : [['team', 'Colleagues at the office'], ['hero1', 'Colleagues working together'], ['gptw', 'Team celebration'], ['qupid', 'Colleagues at an award event']];
    MAPS.img = 0;
    const addr = `Hindustan Coca-Cola, ${l[0]}, ${l[1]}, India`;
    host.innerHTML = `<div class="nhi-sl" data-nh-sl><div class="nhi-slt">${imgs.map((x) => `<img src="${IM(x[0])}" alt="${x[1]}">`).join('')}</div>
      <button class="nhi-sb pv" data-nh-sli="-1" aria-label="Previous photo"><svg class="nh-ic" viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><button class="nhi-sb nx" data-nh-sli="1" aria-label="Next photo">${ARW}</button>
      <div class="nhi-sd">${imgs.map((x, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>${V === 6 ? '' : '<span class="nhi-sc">Photos to be supplied by site</span>'}</div>
      <div class="nhi-cb"><span class="nhi-ty ${l[4]}">${pl ? 'Plant' : 'Office'}</span><h3>${esc(l[0])}</h3>
        <dl><dt>Address</dt><dd>${esc(addr)}<small>Full postal address to be confirmed by the site admin</small></dd><dt>Site contact</dt><dd>To be supplied</dd></dl>
        <div class="nhi-act"><button class="nh-btn sm" data-nh-copy="${esc(addr)}">Copy address</button><a class="nh-btn sm gh" href="#/toolkit">Plan a visit</a></div>
        <div class="nhi-nv"><button data-nh-snav="-1">${'← Previous site'}</button><span>${i + 1} / ${HCCB_LOCS.length}</span><button data-nh-snav="1">${'Next site →'}</button></div></div>`;
    document.querySelectorAll('.nhi-p').forEach((p) => p.classList.toggle('on', +p.dataset.nhPin === i));
  }
  let dotsDone = 0;
  function dotsDraw(reveal) {
    const cvs = document.querySelector('[data-nh-dots]'); if (!cvs) return;
    const box = cvs.parentElement, W = box.clientWidth, H = box.clientHeight; if (!W) return;
    const dpr = Math.min(2, devicePixelRatio || 1); cvs.width = W * dpr; cvs.height = H * dpr; cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
    const im = new Image(); im.onload = () => {
      const s = document.createElement('canvas'); s.width = W; s.height = H; const sx = s.getContext('2d'); sx.drawImage(im, 0, 0, W, H);
      const a = sx.getImageData(0, 0, W, H).data, step = Math.max(6, Math.round(W / 70)), pts = [];
      for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) { if (a[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 110) pts.push([x, y]); }
      const cx = W * 0.4, cy = H * 0.6, maxd = Math.hypot(W, H) * 0.7, x = cvs.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const col = getComputedStyle(cvs).color, r = step * 0.3;
      const paint = (p) => { x.clearRect(0, 0, W, H); x.fillStyle = col; pts.forEach(([px, py]) => { const d = Math.hypot(px - cx, py - cy) / maxd; const k = Math.min(1, Math.max(0, (p - d) * 4)); if (k <= 0) return; x.globalAlpha = 0.25 + 0.75 * k * (0.55 + 0.45 * Math.sin(px * 0.07 + py * 0.05)); x.beginPath(); x.arc(px, py, r * (0.6 + 0.4 * k), 0, 6.283); x.fill(); }); x.globalAlpha = 1; };
      if (!reveal || dotsDone) { paint(2); return; }
      dotsDone = 1; const t0 = performance.now(); const tick = (n) => { const p = Math.min(1.4, (n - t0) / 1400); paint(p); if (p < 1.4) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    }; im.src = MAP_FILL;
  }
  /* ---- Lens Daylight content ---- */
  const MEDIA = [
    { id: 'm1', tag: "OWN. GROW. WIN.", date: '', t: "The people who shaped the way we own", s: "For this edition of OWN. GROW. WIN., we asked HCC leaders who their role models were growing up, and why.", src: '/eko/content/top-news-01.webp', fb: 'clip', art: 'news-1' },
    { id: 'm2', tag: "Know Your Leader", date: '', t: "N Sasidhar", s: "N Sasidhar, VP – Capex, Engineering & Packaging, Supply Chain: “Safety, quality, and integrity are not targets – they are our foundation.”", src: '/eko/content/top-news-sasidhar.webp', fb: 'clip', art: 'know-your-leader-sasidhar' },
    { id: 'm3', tag: "Unsung Hero on the Ground", date: '', t: "Growing up with Hindustan Coca-Cola and finding a place to belong", s: "Meet Kanchana Raviteja, Sales Executive – Metro at Moula-Ali Depot, carrying forward a three-generation association with HCC.", src: '/eko/content/top-news-kanchana.webp', fb: 'clip', art: 'unsung-kanchana' },
    { id: 'm4', tag: "Beyond the Desk", date: '', t: "The courage to keep growing, no matter the odds", s: "Meet Prashant Kumar, National Manager – Strategy, whose journey back to sport is one of patience, determination and an ambition he never gave up on.", src: '/eko/content/top-news-02.webp', fb: 'clip', art: 'news-2' },
    { id: 'm5', tag: "NextGen Story", date: '', t: "Meet Ansu – a Quality Assurance Team Lead committed to continuous learning and growth", s: "Following the footsteps of her heroes to new heights: meet Ansu Varghese, Team Lead, Quality Assurance at HCCB Greenfield.", src: '/eko/content/top-news-03.webp', fb: 'clip', art: 'news-3' }
  ];
  const HERO_VIDS = [
    { src: 'https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Home%20page.mp4', poster: 'hero2', t: 'Inside HCC, on film', k: 'Featured video 01' }
  ];
  const BVIDS = [
    { id: 'Yy6fByUmPuE', st: 60, b: 'Coca-Cola', t: 'Holidays Are Coming', fb: 'cokeTime' },
    { id: 'KFB03K6shJo', b: 'Fanta', t: 'Bas Fanta Mangta, with Kartik Aaryan', fb: 'fanta' },
    { id: 'FkUgGxdgQiY', b: 'Campaign film', t: 'Brand film', fb: 'halftimeSurprise' },
    { id: 'RvGOTeJsZb8', b: 'Maaza', t: 'Additional Day', fb: 'fanta' },
    { id: 'mqbBSrjGfqc', b: 'Schweppes', t: 'Schweppes Indian Tonic', fb: 'schweppes' },
    { id: 'uGkYHvyarD4', b: 'Limca', t: 'Feel the Taazgi, with Ananya Panday', fb: 'sprite' },
    { id: 'VuGjzbUyq_s', b: 'Maaza', t: 'Additional Day, second cut', fb: 'fanta' },
    { id: 'WNRuxOL81hg', b: 'Monster', t: 'Monster Energy product film', fb: 'thumsup' }
  ];
  const FNS3 = [
    { f: 'isc', t: 'Integrated Supply Chain', d: 'Factories, procurement and operations', c: '#F50002' },
    { f: 'commercial', t: 'Commercial', d: 'Commercial and Modern Trade', c: '#FD6310' },
    { f: 'enabling', t: 'Enabling Functions', d: 'Legal, PACs, Finance, HR and Digital', c: '#6BCE7F', fc: '#16120F' }
  ];
  const cityOf = (l) => (l[4] === 'o' ? l[1].split(',')[0] : l[0].replace(/ plant$/i, ''));
  function qlMarquee() {
    const cols = [['#F50002', '#fff'], ['#FD6310', '#fff'], ['#6AC6CD', '#16120F'], ['#6BCE7F', '#16120F'], ['#F49900', '#16120F'], ['#343434', '#fff'], ['#D7B959', '#16120F'], ['#E48040', '#fff']];
    const item = (k, i, dup) => { const q = QL_ALL[k], c = cols[i % cols.length]; const inner = `<span class="cap" style="--c:${c[0]};--f:${c[1]};--r:${(i % 2 ? 1 : -1) * (8 + i * 3)}deg"><span class="ic">${ic(q.icon, 20)}</span></span><span class="tl">${q.t}</span>`; const ex = dup ? ' tabindex="-1" aria-hidden="true"' : ''; return q.href ? `<a href="${q.href}" target="_blank" rel="noopener"${ex}>${inner}</a>` : q.go ? `<a href="#${q.go}"${ex}>${inner}</a>` : `<button data-act="toast" data-m="${esc(q.m)}"${ex}>${inner}</button>`; };
    const one = QL_DEFAULT.map((k, i) => item(k, i, false)).join(''), two = QL_DEFAULT.map((k, i) => item(k, i, true)).join('');
    return `<nav class="nhqm" aria-label="Your shortcuts" data-nh-qm><div class="nhqm-h"><b>Your shortcuts</b><button data-nh-qmt aria-expanded="false"><span>Show all</span><svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></button></div>
      <div class="nhqm-v" data-nh-qmv><div class="nhqm-t">${one}<span class="nhqm-d">${two}</span></div></div></nav>`;
  }
  /* v47 hero: full-width photo slider, a quieter greeting, and the featured videos rolling in a small box at the top right */
  const HS_SLIDES = ((s) => matchMedia('(max-width: 760px)').matches ? s.map((x) => [x[3] || x[0], x[1], x[4] || x[2]]) : s)([["/eko/content/banners/home-1.webp", "HCC banner 1 of 4", "72% center", "/eko/content/banners/home-1-m.webp", "68% center"], ["/eko/content/banners/home-2.webp", "HCC banner 2 of 4", "72% center", "/eko/content/banners/home-2-m.webp", "70% center"], ["/eko/content/banners/home-3.webp", "HCC banner 3 of 4", "72% center", "/eko/content/banners/home-3-m.webp", "68% center"], ["/eko/content/banners/home-4.webp", "HCC banner 4 of 4", "62% center", "/eko/content/banners/home-4-m.webp", "56% center"]]);
  /* halftone ribbon of dots: biggest along the centre line, shrinking to nothing at the edges, red at the top to orange and gold lower down */
  function hsDots() {
    if (hsDots.c) return hsDots.c;
    const W = 1440, H = 900, st = 14, hw = 82; let out = '';
    for (let y = -st; y <= H + st; y += st) {
      const cx = 700 + 34 * Math.sin((y / H) * Math.PI * 1.4) - (y - 450) * .3;
      for (let x = cx - hw; x <= cx + hw; x += st) {
        const gx = Math.round(x / st) * st + ((y / st) % 2 ? st / 2 : 0), d = Math.abs(gx - cx) / hw;
        const r = Math.max(0, 3.9 * (1 - Math.pow(d, 1.6)) * (0.6 + 0.4 * Math.sin((y / H) * Math.PI)));
        if (r > .5) out += `<circle cx="${gx}" cy="${y}" r="${r.toFixed(2)}"/>`;
      }
    }
    return (hsDots.c = `<svg class="hs60-dots" viewBox="0 0 1440 900" preserveAspectRatio="xMinYMid slice"><defs><linearGradient id="hs60g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F50002"/><stop offset=".55" stop-color="#FD6310"/><stop offset="1" stop-color="#F49900"/></linearGradient></defs><g fill="url(#hs60g)">${out}</g></svg>`);
  }
  function heroLens2() {
    const SND = '<svg class="nh-ic" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="x" d="M17 9l4 6M21 9l-4 6"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
    const PZ = '<svg class="nh-ic f" viewBox="0 0 24 24"><rect class="pa" x="6" y="5" width="4" height="14" rx="1"/><rect class="pa" x="14" y="5" width="4" height="14" rx="1"/><path class="pl" d="M8 5l11 7-11 7z"/></svg>';
    const LFT = '<svg class="nh-ic" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', RGT = '<svg class="nh-ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
    const n = HS_SLIDES.length;
    const slides = HS_SLIDES.map((x, i) => `<figure class="hs47-s${i ? '' : ' on'}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${n}" ${i ? 'aria-hidden="true"' : ''}><img src="${x[0]}" alt="${esc(x[1])}" style="object-position:${x[2]}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join('');
    const vids = HERO_VIDS.map((v, i) => `<figure class="nhv2-s hv47-s${i ? '' : ' on'}" ${i ? 'aria-hidden="true"' : ''}><div class="nhv2-v"><video src="${v.src}" poster="${IM(v.poster)}" muted loop playsinline ${i ? '' : 'autoplay'} preload="metadata" aria-label="${v.t}"></video></div><figcaption><span class="hv47-t"><small>Featured video ${i + 1} of ${HERO_VIDS.length}</small>${v.t}</span><button data-nh-vpp="${i}" aria-pressed="false" aria-label="Pause ${v.t}">${PZ}</button><button data-nh-vsnd2="${i}" aria-pressed="false" aria-label="Turn sound on for ${v.t}">${SND}</button></figcaption></figure>`).join('');
    return `<section class="nh-hero hs47" id="hero" aria-label="Welcome" data-hs47>
      <div class="hs47-stage">
      <div class="hs47-media" data-nh-heromedia aria-roledescription="carousel" aria-label="Photos of HCC colleagues">${slides}</div>
      <div class="hs47-shade" aria-hidden="true"></div>
      <div class="hs52-fx" aria-hidden="true"><div class="hs60-k"></div>${hsDots()}<div class="hs60-bands"><i class="b1"></i><i class="b2"></i></div></div>
      <div class="hs47-in">
        <div class="hs47-greet"><div data-nh-herotitle><span class="nh-eyb">${dateLine()}</span><h1 class="hs47-t" aria-label="Hello, ${EKO_ME.firstH}."><span class="hs70-w" aria-hidden="true">Hello</span>, ${EKO_ME.firstH}.</h1><p class="hs47-ask">How can we help you today?</p></div>
          <form class="hs48-s" id="hz-search" role="search" data-form="hsearch" autocomplete="off"><span class="hs48-i"><svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></span><span class="hs48-f"><input id="hs" data-in2="hs" type="search" placeholder=" " aria-label="Search the buzz: news, people, policies, templates and locations" aria-describedby="hz-sugs"><span class="hs48-ph" aria-hidden="true"><span class="hs48-k">Search the buzz:</span><span class="hs48-w"><span class="hs48-wl"><i>news</i><i>people</i><i>policies</i><i>templates</i><i>locations</i><i>news</i></span></span></span></span><button class="hs48-b" type="submit">Find the fizz</button></form>
          <div class="hz-sugs" id="hz-sugs" aria-live="polite"></div>
          ${topChips('hz-top hs47-top')}</div>
        <div class="hs47-ctl" role="group" aria-label="Photo slider controls">
          <button class="hs47-b" data-hs-go="-1" aria-label="Previous photo">${LFT}</button>
          <span class="hs47-dots">${HS_SLIDES.map((x, i) => `<button data-hs-to="${i}" aria-label="Show photo ${i + 1}" aria-current="${!i}"><i></i></button>`).join('')}</span>
          <button class="hs47-b" data-hs-go="1" aria-label="Next photo">${RGT}</button>
          <button class="hs47-b" data-hs-pp aria-pressed="false" aria-label="Pause the slider">${PZ}</button>
        </div>
      </div>
      </div>
      <aside class="hv48" aria-label="Featured videos" data-hv47>
        <div class="hv48-box">${HERO_VIDS.map((v, i) => `<button class="hv47-s hv48-s${i ? '' : ' on'}" data-act="modal" data-type="hvid" data-id="${i}" ${i ? 'aria-hidden="true" tabindex="-1"' : ''} aria-label="Play ${esc(v.t)} with sound"><span class="hv48-th"><video src="${v.src}" poster="${IM(v.poster)}" muted loop playsinline preload="metadata" aria-hidden="true"></video><span class="hv48-pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></span></span><span class="hv48-tx"><small>${HERO_VIDS.length > 1 ? `Video ${i + 1}/${HERO_VIDS.length}` : 'Video'}</small><b>Watch the video</b><span class="hv48-r"><svg class="nh-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>Play with sound</span></span></button>`).join('')}</div>
        <div class="hv47-d"${HERO_VIDS.length > 1 ? '' : ' hidden'} role="group" aria-label="Choose a video">${HERO_VIDS.map((v, i) => `<button data-hv-to="${i}" aria-current="${!i}" aria-label="Show ${esc(v.t)}"><i></i></button>`).join('')}</div>
      </aside>
    </section>`;
  }
  /* slider and video box behaviour; timers stop when the hero leaves the page or the tab is hidden */
  let hsT = null, hvT = null;
  function hs47Wire(root) {
    clearInterval(hsT); clearInterval(hvT);
    const hero = root.querySelector('[data-hs47]'); if (!hero) return;
    const red = v4Reduce();
    const sl = [...hero.querySelectorAll('.hs47-s')], dots = [...hero.querySelectorAll('[data-hs-to]')], pp = hero.querySelector('[data-hs-pp]');
    const H = { i: 0, paused: red, hold: false };
    const show = (i) => { H.i = (i + sl.length) % sl.length; sl.forEach((x, k) => { const on = k === H.i; x.classList.toggle('on', on); if (on) x.removeAttribute('aria-hidden'); else x.setAttribute('aria-hidden', 'true'); }); dots.forEach((d, k) => d.setAttribute('aria-current', k === H.i)); };
    const setP = (p) => { H.paused = p; pp.setAttribute('aria-pressed', p); pp.setAttribute('aria-label', p ? 'Play the slider' : 'Pause the slider'); hero.classList.toggle('hs-paused', p); };
    setP(red);
    hsT = setInterval(() => { if (H.paused || H.hold || document.hidden || !hero.isConnected) return; show(H.i + 1); }, 6000);
    [hero.querySelector('.hs47-ctl'), hero.querySelector('.hs47-greet')].forEach((media) => { ['mouseenter', 'focusin'].forEach((ev) => media.addEventListener(ev, () => { H.hold = true; })); ['mouseleave', 'focusout'].forEach((ev) => media.addEventListener(ev, () => { H.hold = false; })); });
    let sx = null;
    hero.addEventListener('touchstart', (e) => { if (e.target.closest('.hv48, form, .hz-top, .hz-sugs')) return; sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 50) show(H.i + (dx < 0 ? 1 : -1)); }, { passive: true });
    hero.addEventListener('click', (e) => {
      const g = e.target.closest('[data-hs-go]'); if (g) { show(H.i + +g.dataset.hsGo); return; }
      const t = e.target.closest('[data-hs-to]'); if (t) { show(+t.dataset.hsTo); return; }
      if (e.target.closest('[data-hs-pp]')) { setP(!H.paused); return; }
      const v = e.target.closest('[data-hv-to]'); if (v) V2.show(+v.dataset.hvTo);
    });
    /* video tile: one preview at a time, rolls every 7 seconds unless the pointer or focus is on it */
    const box = hero.querySelector('[data-hv47]'), vs = [...box.querySelectorAll('.hv48-s')], vd = [...box.querySelectorAll('[data-hv-to]')];
    const V2 = { i: 0 };
    V2.show = (i) => { V2.i = (i + vs.length) % vs.length; vs.forEach((x, k) => { const on = k === V2.i, v = x.querySelector('video'); x.classList.toggle('on', on); if (on) { x.removeAttribute('aria-hidden'); x.removeAttribute('tabindex'); if (!red) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } } else { x.setAttribute('aria-hidden', 'true'); x.setAttribute('tabindex', '-1'); v.pause(); } }); vd.forEach((d, k) => d.setAttribute('aria-current', k === V2.i)); };
    vs.forEach((x, k) => { const v = x.querySelector('video'); v.muted = true; if (k || red) v.pause(); else { const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
    hvT = setInterval(() => { if (red || document.hidden || !box.isConnected || box.matches(':hover') || box.contains(document.activeElement)) return; V2.show(V2.i + 1); }, 7000);
  }

  function fnPeople() {
    return `<div class="nhs" data-nh-fns>
      <div class="nhs-tabs" role="tablist" aria-label="Choose a function">${FNS3.map((x) => { const n = LEAD.filter((p) => p.f === x.f).length; return `<button role="tab" aria-selected="false" data-nh-fn="${x.f}" style="--c:${x.c}"><span class="nhs-n">${n} ${n === 1 ? 'leader' : 'leaders'}</span><b>${x.t}</b><small>${x.d}</small><span class="nhs-arw">${ARW}</span></button>`; }).join('')}</div>
      <div class="nhs-panel" data-nh-ppl><p class="nhs-hint">Choose a function to meet the people who lead it. Peel a card to read their profile.</p></div>
    </div>`;
  }
  function fnRender(f) {
    const host = document.querySelector('[data-nh-ppl]'); if (!host) return;
    const x = FNS3.find((y) => y.f === f), L = LEAD.filter((p) => p.f === f);
    host.innerHTML = `<div class="nhs-grid">${L.map((p, i) => `<article class="nhs-p" data-nh-peel style="--c:${x.c};--fc:${x.fc || '#fff'};--i:${i}">
      <div class="nhs-coupon"><span class="nhs-ck">${esc(p.dept)}</span><h4>${esc(p.n)}</h4><p class="r">${esc(p.desig)}</p><p class="d">${esc(p.d)}</p>
        <div class="nhs-ca"><a href="${p.li}" target="_blank" rel="noopener">LinkedIn ${NE}</a><a href="#/leadTeam">Full profile ${ARW}</a></div>
        <button class="nhs-x" data-nh-unpeel aria-label="Close the profile of ${esc(p.n)}"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <button class="nhs-front" data-nh-peelbtn aria-label="Open the profile of ${esc(p.n)}"><span class="ph">${p.ini}${p.src ? `<img src="${p.src}" alt="" onerror="this.remove()">` : ''}</span><b>${esc(p.n)}</b><small>${esc(p.desig)}</small><span class="nhs-peel">Peel to open</span></button>
      <div class="nhs-flapw" aria-hidden="true"><div class="nhs-flap"></div></div>
    </article>`).join('')}</div>`;
    if (window.gsap && !v4Reduce()) gsap.from(host.querySelectorAll('.nhs-p'), { y: 40, opacity: 0, rotate: () => gsap.utils.random(-4, 4), duration: 0.7, stagger: 0.07, ease: 'back.out(1.6)' });
  }
  /* peel: the label lifts from the bottom right corner and folds back over itself */
  function clipPoly(pts, keepLE, c) { const out = []; const f = (p) => p[0] + p[1] - c; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b), ina = keepLE ? fa <= 0 : fa >= 0, inb = keepLE ? fb <= 0 : fb >= 0; if (ina) out.push(a); if (ina !== inb) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return out; }
  function peelDraw(card, p) {
    const fr = card.querySelector('.nhs-front'), fl = card.querySelector('.nhs-flap'), W = card.offsetWidth, H = card.offsetHeight;
    if (p <= 0.001) { fr.style.clipPath = ''; fl.style.clipPath = 'polygon(0 0,0 0,0 0)'; card.classList.remove('peeled'); return; }
    const c = (W + H) * (1 - p), R = [[0, 0], [W, 0], [W, H], [0, H]];
    const front = clipPoly(R, true, c), back = clipPoly(R, false, c).map(([x, y]) => [c - y + W, c - x + H]);
    fr.style.clipPath = front.length > 2 ? `polygon(${front.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)';
    fl.style.clipPath = back.length > 2 ? `polygon(${back.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})` : 'polygon(0 0,0 0,0 0)';
    fl.parentElement.style.opacity = p > 0.82 ? Math.max(0, (1 - p) / 0.18) : 1;
    card.classList.toggle('peeled', p > 0.6);
  }
  function peel(card, open) {
    const st = card._pl || (card._pl = { p: 0 });
    if (!window.gsap || v4Reduce()) { st.p = open ? 1 : 0; peelDraw(card, st.p); return; }
    gsap.to(st, { p: open ? 1 : 0, duration: open ? 1 : 0.85, ease: open ? 'power2.inOut' : 'power3.inOut', overwrite: true, onUpdate: () => peelDraw(card, st.p) });
    if (open) { const x = card.querySelector('.nhs-x'); setTimeout(() => x && x.focus({ preventScroll: true }), 700); }
  }
  function joiners6() {
    const names = ["Welcome, Anil Kumar Singh · Factory Manager, Vijayawada", "Welcome, Bratin Roy · Chief Public Affairs, Communications & Sustainability Officer", "All the best, Ankita Bagga · new role in the Coca-Cola Operating Unit – TISC"];
    const tr = names.concat(names).map((x, i) => `<span ${i >= names.length ? 'aria-hidden="true"' : ''}>${x}</span>`).join('<i aria-hidden="true">✦</i>');
    const cols = ['#F49900', '#F50002', '#6AC6CD', '#6BCE7F'];
    const JP = ['z2T3A9137', 'zDSC03133', 'zDSC07029', 'zDSC06950'];
    const J6 = JOINERS;
    return `<section class="nh-sec nh-join nhj6" id="nh-join" aria-label="New joiners" style="--n:${JOINERS.length}" data-nh-jdeck>
      <div class="nhj6-pin"><div class="nhj6-st"><div class="nh-in nhj-g">
        <div class="nhj-l">
          <span class="nh-eyb">New joiners</span>
          <h2 class="nh-h2">Say hello to our newest faces</h2>
          <p class="nh-sub">Every month new colleagues join our plants, zone offices and teams. Send a welcome, or ask them about their first week.</p>
          <div class="nh-ctas"><button class="nh-btn" data-act="toast" data-m="Your welcome note opens in Viva Engage">Send a welcome ${ARW}</button></div>
        </div>
        <div class="nhj6-r">
          <div class="nhj6-deck">${J6.map((j, i) => `<figure class="nhj6-c" style="--jc:${cols[i % cols.length]}" data-i="${i}"><span class="nhj6-ini" aria-hidden="true">${j.n[0]}</span><span class="nhj6-ph has" aria-hidden="true"><img src="${j.p}" alt=""></span><blockquote class="eko-nj-t">${esc(j.q)}</blockquote><figcaption><b>${esc(j.n)}</b>${esc(j.r)}</figcaption></figure>`).join('')}</div>
          <div class="nhj6-ctl"><button data-nh-jgo="-1" aria-label="Previous new joiner"><svg class="nh-ic" viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><span class="nhj6-dots">${J6.map((j, i) => `<button data-nh-jto="${i}" aria-label="${esc(j.n)}" aria-current="${!i}"></button>`).join('')}</span><button data-nh-jgo="1" aria-label="Next new joiner">${ARW}</button><span class="nhj6-cnt" data-nh-jcnt>01 / 0${JOINERS.length}</span></div>
        </div>
      </div></div></div>
      <div class="nhj-mq" aria-label="This month's new joiners"><div class="nhj-mq-t">${tr}</div></div>
    </section>`;
  }
  function brands6() {
    const words = ['Coca-Cola', 'Sprite', 'Fanta', 'Thums Up', 'Schweppes', 'Limca', 'Maaza', 'Kinley'];
    const mq = `<div class="nhb-mq" aria-hidden="true"><div class="nhb-mq-t">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>`;
    return `<section class="nh-sec nh-brands nhb-h nhb6" id="nh-brands" aria-label="Our brands in the market"><div class="nhn-h-pin">${mq}<div class="nh-in">${head('Our brands in the market', 'On shelves, screens and the street', lnk('#/assets', 'Open Brand Assets'))}</div>
      <div class="nhb-track" data-nh-htrack>${BVIDS.map((v) => `<button class="nhb-it nhb-v" data-nh-yt="${v.id}" data-st="${v.st || 0}" data-t="${esc(v.b + ' · ' + v.t)}" aria-label="Play ${esc(v.b)}: ${esc(v.t)}"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" data-nh-fb="${v.fb}"><span class="nhb-pl">${PLAY}</span><span class="nhb-cap"><small>${esc(v.b)}</small>${esc(v.t)}</span></button>`).join('')}</div><div class="nh-in"><div class="nhn-prog"><i data-nh-hprog></i></div></div></div></section>`;
  }
  function ytOpen(b) {
    const id = b.dataset.nhYt, st = +b.dataset.st || 0, url = `https://www.youtube.com/watch?v=${id}${st ? '&t=' + st + 's' : ''}`;
    document.querySelectorAll('[data-nh-vs] video').forEach((v) => v.pause());
    const m = document.createElement('div'); m.className = 'nhy'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', b.dataset.t);
    m.innerHTML = `<div class="nhy-in"><div class="nhy-f"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${st}" title="${esc(b.dataset.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="nhy-b"><span>${esc(b.dataset.t)}</span><a href="${url}" target="_blank" rel="noopener">Open on YouTube ${NE}</a><button data-nh-yx aria-label="Close the video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>`;
    document.body.appendChild(m); requestAnimationFrame(() => m.classList.add('on'));
    const close = () => { m.classList.remove('on'); setTimeout(() => m.remove(), 350); document.removeEventListener('keydown', esc2); b.focus({ preventScroll: true }); };
    const esc2 = (e) => { if (e.key === 'Escape') close(); };
    m.addEventListener('click', (e) => { if (e.target === m || e.target.closest('[data-nh-yx]')) close(); });
    document.addEventListener('keydown', esc2); m.querySelector('[data-nh-yx]').focus();
  }
  /* ================= v37 / v38: collage of v36_7, v34 and v20 sections ================= */
  const MIX = !!window.NH_MIX, DRILL = window.NH_TREE === 'drill';
  const V34F = () => ({ cal: v4Cal, kit: v4Kit, conv: v4Conveyor, say: engageZone, games: v4Games, lead: leaderYellow, comm: () => withImgs(COMM_IMG, v4Comm), india: () => withImgs(INDIA_IMG, v4India) });
  function brands20() {
    const words = ['Coca-Cola', 'Sprite', 'Fanta', 'Thums Up', 'Schweppes', 'Limca', 'Maaza', 'Kinley'];
    return `<section class="fold f-brands rv" id="nh-brands" aria-label="Our brands in the market">
      <div class="mq" aria-hidden="true"><div class="mq-tr">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>
      <div class="fw">${fhead('Our brands in the market', 'On shelves, screens and the street.', { light: 1, right: slNav('bs') })}</div>
      <div class="sl" data-slider id="bs" tabindex="0" aria-label="Brand films. Drag, or use the arrow keys"><div class="sl-track"><a class="bc4 bcv eko-bv" href="https://next.frame.io/share/b7d12e85-d3ab-45d2-82b6-c08b9c3d87db/view/40523e68-1966-4ea7-a2c6-8ff27179006c" target="_blank" rel="noopener" draggable="false" aria-label="Watch Third episode: Uncap the story (opens in a new tab)"><img class="im" src="/eko/content/films/uncap-the-story.webp" alt="" draggable="false"><span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="bc-l"><span>Third episode</span><strong>Uncap the story</strong></span></a><button class="bc4 bcv eko-bv" data-eko-video="https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/MYSURU%202026%20Finale.mp4" data-eko-title="Mysuru 2026 Finale" draggable="false" aria-label="Play HCC film: Mysuru 2026 Finale"><img class="im" src="/eko/content/films/mysuru-2026-finale.webp" alt="" draggable="false"><span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="bc-l"><span>HCC film</span><strong>Mysuru 2026 Finale</strong></span></button><button class="bc4 bcv eko-bv" data-eko-video="https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Project%20SHINE.mp4" data-eko-title="Project SHINE" draggable="false" aria-label="Play HCC film: Project SHINE"><img class="im" src="/eko/content/films/project-shine.webp" alt="" draggable="false"><span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="bc-l"><span>HCC film</span><strong>Project SHINE</strong></span></button><button class="bc4 bcv eko-bv" data-eko-video="https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Velankanni.mp4" data-eko-title="Velankanni" draggable="false" aria-label="Play HCC film: Velankanni"><img class="im" src="/eko/content/films/velankanni.webp" alt="" draggable="false"><span class="bcv-pl" aria-hidden="true"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="bc-l"><span>HCC film</span><strong>Velankanni</strong></span></button></div></div>
      <div class="fw"><div class="sl-prog l" data-for="bs"><i></i></div></div>
    </section>`;
  }
  const MIX_KEYS = ['news', 'lead', 'cal', 'high', 'kit', 'life', 'join', 'conv', 'say', 'brands', 'india'];
  const MIX_NAMES = { news: 'Top five news', cal: 'Your calendar', high: 'Highlights', kit: 'Employee Tool Kit', lead: 'Leader in focus', life: 'Life at HCC', join: 'New joiners', conv: 'Shoutouts and milestones', say: 'Engagement zone', comm: 'Employee resource groups', brands: 'Our brands in the market', india: 'Presence in India' };
  if (MIX) {
    /* the Arrange page and Settings panels list this page's own sections */
    HOME_KEYS.splice(0, HOME_KEYS.length, ...MIX_KEYS);
    Object.keys(ARR_NAMES).forEach((k) => delete ARR_NAMES[k]); Object.assign(ARR_NAMES, MIX_NAMES);
    Object.keys(ARR_FOLD).forEach((k) => delete ARR_FOLD[k]); MIX_KEYS.forEach((k) => { ARR_FOLD[k] = 'mixk-' + k; });
    SD_SECTIONS.splice(0, SD_SECTIONS.length, ...MIX_KEYS.map((k) => [k, MIX_NAMES[k]]));
  }
  try { if (MIX && localStorage.getItem('eko_order_v44') !== '1') { S.order = null; localStorage.setItem('eko_order_v44', '1'); save(); } } catch (er) { /* ignore */ }
  function mixSig() { return JSON.stringify([homeOrder(), MIX_KEYS.filter((k) => !secOn(k))]); }
  /* ================= v41: Leader in Focus, the original yellow fold (no video) ================= */
  function leaderYellow() {
    const L0 = LEAD[0];
    const mon = MON[TODAY.getMonth()].toUpperCase(), yr = TODAY.getFullYear();
    return `<section class="fold f-lead rv" aria-label="${t('leader')}"><div class="fw">
      <div class="ld">
        <div class="ld-ph ld49 up"><img src="${window.LEAD_G9 || window.LEAD_IMG || IMG.ceo}" alt="${esc(`${L0.n}, ${L0.desig}`)}"></div>
        <div class="ld-tx"><span class="eyb up">${t('leader')} · Monthly</span><h2 class="up" style="--d:1">${L0.n.replace(' ', '<br>')}</h2><p class="ld-role up" style="--d:2">${L0.desig}</p><p class="up" style="--d:2">&ldquo;Every bottle we ship starts with someone on this team. Let's keep raising the bar, together.&rdquo;</p><button class="bt bt-k up" style="--d:3" data-act="modal" data-type="clip">Read the feature ${ic('ext', 18)}</button></div>
      </div>
    </div></section>`;
  }
  /* ================= v41: one Engagement zone (CSR, feedback, quiz, game) in boxes ================= */
  function engageZone() {
    const pv = S.say.poll; const counts = SAY_POLL.base.map((c, i) => c + (pv === i ? 1 : 0)); const tot = counts.reduce((a, b) => a + b, 0);
    const poll = pv == null ? SAY_POLL.opts.map((o, i) => `<button class="op" data-act="sayPoll" data-v="${i}" data-fk="sp${i}">${o}</button>`).join('') + '<p class="note">Tap an option to vote</p>'
      : SAY_POLL.opts.map((o, i) => { const p = Math.round((counts[i] / tot) * 100); return `<div class="op res ${pv === i ? 'me' : ''}"><span class="fill" style="width:${p}%"></span>${pv === i ? ic('check', 18) : ''}<span>${o}</span><span class="pcp">${p}%</span></div>`; }).join('') + `<p class="note" aria-live="polite">Thanks for voting. ${tot} responses so far.</p>`;
    const z = S.qz; const q = QUIZ[z.i]; if (!S.mem) memInit(); const m = S.mem; const won = m.matched.length === MEM_ICONS.length;
    const quiz = z.done ? `<div class="qz-end"><span class="qz-sc">${z.score}<small>/${QUIZ.length}</small></span><p>${z.score === QUIZ.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-act="qzReset">Play again</button></div>`
      : `<div class="qz-p" aria-label="Question ${z.i + 1} of ${QUIZ.length}">${QUIZ.map((x, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${q.q}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => { const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : ''; return `<button class="op ${c}" data-act="qzPick" data-v="${i}" data-fk="qz${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('')}</div><p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + q.why}</p>${z.pick != null ? `<button class="bt bt-k sm" data-act="qzNext">${z.i >= QUIZ.length - 1 ? 'See my score' : 'Next question'} ${ic('arrow', 16)}</button>` : ''}`;
    const game = `<div class="mem" role="group" aria-label="Memory game">${m.cards.map((c, i) => { const on = m.open.includes(i) || m.matched.includes(c.k); return `<button class="mc ${on ? 'on' : ''} ${m.matched.includes(c.k) ? 'ok' : ''}" data-act="memFlip" data-v="${i}" aria-label="${on ? c.k : 'Hidden card ' + (i + 1)}" aria-pressed="${on}">${on ? `<span class="mb" style="--bc:${MEM_BRANDS[c.k][0]};--bt:${MEM_BRANDS[c.k][1]}"><b>${c.k}</b></span>` : `<span>${ic('sparkle', 22)}</span>`}</button>`; }).join('')}</div><div class="row" style="justify-content:space-between"><span class="note" aria-live="polite">${won ? 'All matched in ' + m.moves + ' moves.' : 'Moves: ' + m.moves}</span><button class="bt bt-o sm" data-act="memReset">Shuffle</button></div>`;
    const csr = `<div class="csr-l">${CSR.map((c, i) => { const on = S.csr && S.csr[i]; return `<div class="csr-r"><span class="csr-t">${im(c.img, c.alt)}</span><span class="csr-b"><strong>${c.t}</strong><span>${c.w}</span><small>${c.n + (on ? 1 : 0)} registered</small></span><button class="bt ${on ? 'bt-o' : 'bt-k'} sm" data-act="csrJoin" data-v="${i}" aria-pressed="${!!on}">${on ? ic('check', 15) + ' Going' : 'Register'}</button></div>`; }).join('')}</div>`;
    return `<section class="fold f-games f-eng rv" id="games-f" aria-label="Engagement zone: CSR, feedback, quizzes and games"><div class="fw">
      ${fhead('Engagement zone', 'Give back, play and <em>have your say.</em>', { light: 1, sub: 'CSR activities every month, a live poll, a quick quiz and a brand memory game, all in one place.' })}
      <div class="eng4">
        <article class="gm up"><span class="kk">${ic('leaf', 16)} CSR · This month</span><h3>CSR activities</h3>${csr}</article>
        <article class="gm up" style="--d:1"><span class="kk">${ic('poll', 16)} Feedback · Live poll</span><h3>${SAY_POLL.q}</h3><div class="o4" role="group" aria-label="Poll options">${poll}</div></article>
        <article class="gm up" style="--d:2"><span class="kk">${ic('target', 16)} Quick quiz · ${QUIZ.length} questions</span>${quiz}</article>
        <article class="gm up" style="--d:3"><span class="kk">${ic('sparkle', 16)} Match the brands</span><h3>Memory game</h3>${game}</article>
      </div>
    </div></section>`;
  }
  /* v52: highlights of the week as a scrolling carousel (photo, caption, link) */
  const HL52 = () => [
    [(window.V104_GL || {}).pro || IMG.qupid, 'Our teams were honoured at the QuPID Manufacturing Confluence', '#/news', 'Awards'],
    [(window.V104_GL || {}).sas || IM('z2T3A9137'), 'Behind the scenes at this month’s brand shoot', '#/news', 'Brand'],
    [(window.V104_GL || {}).own || IMG.gptw, 'HCC is certified a Great Place to Work again', '#/news', 'Culture'],
    [(window.V104_GL || {}).zone || IM('zDSC06598'), 'A day with the quality team on the line', '#/news', 'Operations'],
    [(window.V104_GL || {}).kids || IM('zDSC07029'), 'Sprite’s new look lands in stores across the South', '#/news', 'Brand'],
    [IMG.diverse, 'Inclusion month: disabilities are diverse', '#/news', 'Inclusion']
  ];
  /* the leader's message leads only while it is fresh (30 days from publishing); after that Highlights move up into its place */
  const LEAD_PUB = '2026-11-01';
  const leadFresh = () => (TODAY - new Date(LEAD_PUB + 'T00:00:00')) / 864e5 <= 30;
  function highlights52() {
    const card = (x, i, dup) => `<a class="hl59-c v${i % 3}" href="${x[2]}" ${dup ? 'tabindex="-1" aria-hidden="true"' : ''}><img src="${x[0]}" alt="" loading="lazy"><span class="hl59-cap">${esc(x[1])}</span></a>`;
    const L = HL52();
    return `<section class="nh-sec hl52 hl59" aria-label="Highlights"><div class="nh-in"><header class="hl52-h"><div><span class="nh-eyb">Highlights · This week</span><h2 class="hl52-t">What’s been happening</h2></div></header></div>
      <div class="nh-in"><div class="hl61m">${[[0, 1], [2, 3], [4, 5]].map((c, ci) => `<div class="col">${c.filter((i) => L[i]).map((i, k) => { const x = L[i]; const PL = window.PIN_LOGOS || {}, pin = [['coke', 'Coca-Cola'], ['tu', 'Thums Up'], ['fanta', 'Fanta'], ['maaza', 'Maaza'], ['sprite', 'Sprite'], [PL.monster ? 'monster' : 'limca', PL.monster ? 'Monster Energy' : 'Limca']][i];
            return `<a class="it" href="${x[2]}"><span class="pin74 ${pin[0]}" aria-hidden="true">${PL[pin[0]] ? `<img src="${PL[pin[0]]}" alt="">` : `<b>${pin[1]}</b>`}</span><span class="ph" style="--ar:${[['4/2.25', '4/5'], ['4/3.2', '4/2.6'], ['4/2.6', '4/6']][ci][k]}"><img src="${x[0]}" alt="" loading="lazy"></span><b>${esc(x[1])}</b><small>${esc(x[3] || '')}</small></a>`; }).join('')}</div>`).join('')}</div></div>
    </section>`;
  }

  document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-hl-go]'); if (!b) return; const tr = document.querySelector('[data-hl52]'); if (!tr) return; const c = tr.querySelector('.hl52-c'); tr.scrollBy({ left: (+b.dataset.hlGo) * ((c ? c.offsetWidth : 300) + 20), behavior: v4Reduce() ? 'auto' : 'smooth' }); });
  setInterval(() => { const tr = document.querySelector('[data-hl52]'); if (!tr || v4Reduce() || document.hidden || tr.matches(':hover') || tr.contains(document.activeElement)) return; const r = tr.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const end = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4; const c = tr.querySelector('.hl52-c'); tr.scrollTo({ left: end ? 0 : tr.scrollLeft + (c ? c.offsetWidth : 300) + 20, behavior: 'smooth' }); }, 4500);
  /* v61 Presence in India: heading and filters, a map, and a card that slides through the plants by itself and lights up each pin in turn */
  const IN61 = { i: 0, f: 'all', sel: -1, t: 0 };
  const in61Slides = () => HCCB_LOCS.map((l, i) => i).filter((i) => (window.PLANT_IMG || {})[HCCB_LOCS[i][0]]);
  const PIN61 = '<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0z"/><circle cx="12" cy="12" r="4.6" fill="#FFFFFF"/></svg>';
  function in61Card(li) {
    const l = HCCB_LOCS[li], isP = l[4] === 'p', ph = (window.PLANT_IMG || {})[l[0]];
    const name = isP ? l[0].replace(' plant', ' Manufacturing Plant') : l[0];
    return `<article class="in61-cd"><div class="in65-nv"><button data-in61-go="-1" aria-label="Previous plant"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button data-in61-go="1" aria-label="Next plant"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>
      <header><span class="in61-pi" aria-hidden="true">${PIN61}</span><div><h3>${esc(name)}</h3><p>${esc(l[1])}${l[5] ? ` <span class="in64-y">Since ${l[5]}</span>` : ''}</p></div></header>
      ${ph ? `<div class="in64-ph"><img src="${ph}" alt="${esc(name)}, ${esc(l[1])}"></div>` : `<p class="in61-np">Photos of this site will be added soon.</p>`}</article>`;
  }



  function india61() {
    const L = HCCB_LOCS, nP = L.filter((l) => l[4] === 'p').length, sl = in61Slides(), cur = IN61.sel >= 0 ? IN61.sel : sl[IN61.i % sl.length];
    const actSt = ST_ID[stOf(L[cur][1])];
    return `<section class="nh-sec in61" id="nh-india" aria-label="Presence in India">
      <svg class="in62-sw" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true"><path d="M-40 300C300 120 700 80 1500 -40" /><path d="M780 960C1000 700 1200 560 1500 520" /><path d="M-60 620C200 520 360 520 520 560" /></svg>
      <img class="in61-art" src="${window.GATE_ART2 || window.GATE_ART || ''}" alt="" aria-hidden="true">
      <div class="nh-in in61-g">
        <div class="in61-l"><span class="in61-k">Presence in India</span><h2 class="in61-t">Our people,<br><span>our plants.</span></h2><p class="in61-s">Select a city to see its site, address and photos.</p>
          <div class="in61-f" role="group" aria-label="Show">${[['all', 'All', L.length], ['p', 'Plants', nP], ['o', 'Offices', L.length - nP]].map((x) => `<button data-in61-f="${x[0]}" aria-pressed="${IN61.f === x[0]}"><i class="${x[0]}"></i>${x[1]} <b>${x[2]}</b></button>`).join('')}</div></div>
        <div class="in61-map"><div class="in61-mi"><svg viewBox="${-IM_P} ${-IM_P} ${IM_VW} ${IM_VH}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${IN_ST.map((s) => `<path class="${s.id === actSt ? 'act' : L.some((l) => ST_ID[stOf(l[1])] === s.id) ? 'has' : ''}" d="${s.d}"/>`).join('')}</svg>
          ${L.map((l, i) => { const p = locPos(l); return `<button class="in61-p ${l[4]} ${i === cur ? 'on' : ''} ${IN61.f !== 'all' && IN61.f !== l[4] ? 'dim' : ''}" style="left:${p[0].toFixed(2)}%;top:${p[1].toFixed(2)}%" data-in61-p="${i}" aria-label="${esc(l[0])}, ${esc(l[1])}" aria-pressed="${i === cur}">${PIN61}</button>`; }).join('')}${(() => { const p = locPos(KERALA_PT); return `<span class="kp64" style="left:${p[0].toFixed(2)}%;top:${p[1].toFixed(2)}%" aria-hidden="true"></span>`; })()}</div></div>
        <div class="in61-r" aria-live="polite"><div class="in61-stk" aria-hidden="true"></div>${in61Card(cur)}</div>
      </div></section>`;
  }
  function in61Update() {
    const sec = document.querySelector('.in61'); if (!sec) return;
    const html = india61(), tmp = document.createElement('div'); tmp.innerHTML = html;
    sec.querySelector('.in61-r').innerHTML = tmp.querySelector('.in61-r').innerHTML;
    sec.querySelector('.in61-mi').innerHTML = tmp.querySelector('.in61-mi').innerHTML;
    sec.querySelector('.in61-f').innerHTML = tmp.querySelector('.in61-f').innerHTML;
    const th = sec.querySelector('.in62-th'), on = th && th.querySelector('.on'); if (on) th.scrollTo({ left: on.offsetLeft - (th.clientWidth - on.offsetWidth) / 2, behavior: v4Reduce() ? 'auto' : 'smooth' });
  }
  document.addEventListener('click', (e) => {
    if (!e.target.closest) return;
    const g = e.target.closest('[data-in61-go]'); if (g) { const n = in61Slides().length; const cur = IN61.sel >= 0 ? in61Slides().indexOf(IN61.sel) : IN61.i; IN61.i = ((cur < 0 ? IN61.i : cur) + (+g.dataset.in61Go) + n) % n; IN61.sel = -1; IN61.t = Date.now(); in61Update(); return; }
    const p = e.target.closest('[data-in61-p]'); if (p) { const i = +p.dataset.in61P, k = in61Slides().indexOf(i); if (k >= 0) { IN61.i = k; IN61.sel = -1; } else IN61.sel = i; IN61.t = Date.now(); in61Update(); return; }
    const f = e.target.closest('[data-in61-f]'); if (f) { IN61.f = f.dataset.in61F; in61Update(); }
  });
  /* automatic slider: every 5 s, unless the pointer or focus is on the card, a pin was just chosen, or motion is reduced */
  setInterval(() => {
    const sec = document.querySelector('.in61'); if (!sec || document.hidden || v4Reduce()) return;
    const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    if (sec.querySelector('.in61-r:hover, .in61-map:hover') || sec.contains(document.activeElement) || Date.now() - IN61.t < 9000) return;
    IN61.sel = -1; IN61.i = (IN61.i + 1) % in61Slides().length; in61Update();
  }, 5000);
  function mixPage() {
    const seg = (k, h) => `<div class="nh nh-v6 nhseg mixk-${k}">${h}</div>`, w = (k, h, v20) => { const x = `<div class="nhv34 mixk-${k}" data-v34="${k}">${h}</div>`; return v20 ? `<div class="v20s">${x}</div>` : x; }, F = V34F();
    const B = {
      news: () => seg('news', news()),
      cal: () => w('cal', F.cal(), DRILL),
      high: () => (leadFresh() ? seg('high', highlights52()) : ''),
      kit: () => seg('kit', kit7()),
      lead: () => (leadFresh() ? w('lead', F.lead()) : seg('high', highlights52())),
      life: () => seg('life', life()),
      join: () => seg('join', joiners6()),
      conv: () => w('conv', F.conv()),
      say: () => w('say', F.say(), true),
      comm: () => '',
      games: () => w('games', F.games(), true),
      brands: () => `<div class="v20s mixk-brands">${brands20()}</div>`,
      india: () => (DRILL ? w('india', F.india()) : seg('india', india()))
    };
    mixPage._sig = mixSig();
    return `<div class="nhmix${DRILL ? ' curvy' : ''}" data-nh-root>${seg('hero', CFG.hero())}${homeOrder().filter((k) => B[k] && secOn(k)).map((k) => B[k]()).join('')}</div>`;
  }


  /* v34 actions (poll, quiz, memory game, sliders) re-render only their own section, so the pinned animations above them never reset */
  function mixPartial() {
    const F = V34F();
    document.querySelectorAll('[data-v34]').forEach((el) => { const h = F[el.dataset.v34](); if (el._h === h) return; el._h = h; el.classList.add('nh-instant'); el.innerHTML = h;
      el.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); el.querySelectorAll('[data-slider]').forEach((s) => { try { initSlider(s); } catch (er) { /* ignore */ } });
      el.querySelectorAll('[data-count]').forEach((c) => { c.textContent = fmtN(+c.dataset.count) + (c.dataset.suf || ''); }); });
  }
  if (MIX) { const _rm = renderMain; renderMain = function () { const r = document.querySelector('#main [data-nh-root]'); if (S.route === 'home' && r && mixPage._sig === mixSig()) { mixPartial(); return; } _rm(); }; }

  /* ================= v37/v38 round 2 ================= */
  const V37 = MIX && !DRILL;
  function withImgs(map, fn) { const keep = {}; Object.keys(map).forEach((k) => { keep[k] = IMG[k]; if (window.NH_IMG && NH_IMG[map[k]]) IMG[k] = NH_IMG[map[k]]; }); try { return fn(); } finally { Object.assign(IMG, keep); } }
  const COMM_IMG = { team: 'z2T3A9119', diverse: 'zDSC02763', sustain: 'zDSC06697', qupid: 'zDSC06598' };
  const INDIA_IMG = { factory: 'zDSC03133', team: 'zDSC02763' };
  /* Employee Tool Kit: a player with chapters and a shelf of documents */
  const K7 = { v: 0, tab: window.NH_TREE === 'drill' ? 'docs' : 'videos', seen: [0] };
  function kit7() { return "<section class=\"nh-sec eko-wl\" id=\"nh-kit\" aria-label=\"Employee Tool Kit: A message for new joiners\"><div class=\"eko-wl-in\"><div class=\"eko-wl-tx\"><span class=\"eko-wl-k\">Employee Tool Kit</span><h2 class=\"eko-wl-h\">Welcome to HCCB<b aria-hidden=\"true\">.</b></h2><span class=\"eko-wl-m\">A message for new joiners</span><blockquote class=\"eko-wl-bq\"><span class=\"eko-wl-q\" aria-hidden=\"true\">“</span><p class=\"eko-wl-p1\">A very warm welcome to HCCB!</p><p>You are now part of a 29-year-old legacy and we look forward to the fresh perspectives, ideas and experiences you bring to our journey. At HCCB, we’re people-centric at heart: every voice matters, and we achieve execution excellence by building on each other’s strengths.</p><p>I wish you a fulfilling and rewarding journey with us. Together, let’s achieve excellence!</p></blockquote><div class=\"eko-wl-by\"><b>Ritesh Pratap Singh</b><span>Chief Human Resources Officer</span></div><div class=\"eko-wl-ctas\"><a class=\"eko-wl-b\" href=\"#/toolkit\">Open the Employee Toolkit <svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a></div></div><figure class=\"eko-wl-ph\"><span class=\"eko-wl-disc\" aria-hidden=\"true\"></span><img src=\"/eko/content/toolkit/ritesh-cutout.webp\" alt=\"Ritesh Pratap Singh, Chief Human Resources Officer, holding a can of Coca-Cola\" loading=\"lazy\"></figure></div></section>"; }
  function kit7Before() {
    const fv = KIT_VIDEOS[K7.v], n = KIT_VIDEOS.length, pct = Math.round(K7.seen.length / n * 100);
    const ring = `<span class="nhk7-ring" style="--p:${pct}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><b>${K7.seen.length}/${n}</b></span>`;
    return `<section class="nh-sec nhk7" id="nh-kit" aria-label="Employee Tool Kit"><div class="nh-in">
      ${head('Employee Tool Kit', 'Everything from your induction', '')}
      <div class="nhk7-g">
        <div class="nhk7-pl eko-wc-wrap"><article class="eko-wc"><figure class="eko-wc-im"><img src="/eko/content/toolkit/ceo-welcome.webp" alt="Hemant Rupani, Chief Executive Officer, holding a can of Coca-Cola" style="object-position:center 22%" loading="lazy"></figure><div class="eko-wc-b"><span class="eko-wc-k">Welcome to HCC</span><h3>Welcome to the HCC family!</h3><p>You’re now part of a team that refreshes millions of lives every day. At HCC we are guided by our values—<b class="eko-wc-hl">OWN. GROW. WIN.</b>—this is a place where your curiosity is celebrated, mentors are ready to guide you, and your fresh ideas help shape our future. Dive into the Employee Toolkit to get started—we’re excited to grow and win together!</p><footer>— <b>Hemant Rupani</b>, Chief Executive Officer</footer></div></article></div>
        <div class="nhk7-sh">
          <div class="nhk7-tabs" role="tablist" aria-label="Induction files">${DRILL ? '' : `<button role="tab" data-nh-k7tab="videos" aria-selected="${K7.tab === 'videos'}">Induction videos <i>${KIT_VIDEOS.length}</i></button>`}<button role="tab" data-nh-k7tab="docs" aria-selected="${K7.tab === 'docs'}">Read and keep <i>${KIT_DOCS.length}</i></button><button role="tab" data-nh-k7tab="assets" aria-selected="${K7.tab === 'assets'}">Templates and guides <i>${KIT_ASSETS.length}</i></button></div>
          <div class="nhk7-files" data-nh-k7files>${kit7Files()}</div>
          ${lnk('#/toolkit', 'Access the complete Toolkit')}
        </div>
      </div></div></section>`;
  }
  function kit7Files() {
    if (K7.tab === 'videos') return KIT_VIDEOS.map((x, i) => `<button class="nhk7-v" data-nh-k7ch="${i}" aria-pressed="${i === K7.v}" style="--i:${i}"><span class="k7th"><img src="${IM(x.img)}" alt=""><i>${PLAY}</i></span><span class="k7tt"><small>Chapter 0${i + 1} · ${x.d}</small>${esc(x.t)}<span class="k7bar"><b style="width:${K7.seen.includes(i) ? 100 : 0}%"></b></span></span><span class="k7st">${i === K7.v ? 'Playing' : K7.seen.includes(i) ? 'Watched' : 'New'}</span></button>`).join('');
    const col = { PDF: '#F50002', PPTX: '#FD6310', XLSX: '#6BCE7F', ZIP: '#6AC6CD', TOOL: '#D7B959', GUIDE: '#FFB655' };
    const L = K7.tab === 'docs' ? KIT_DOCS.map((x) => ({ t: x[0], ty: x[1], m: x[2] })) : KIT_ASSETS.map((x) => ({ t: x[0], ty: x[1], m: x[3], go: x[2].startsWith('go:') ? x[2].slice(3) : null }));
    return L.map((f, i) => { const inner = `<span class="doc" data-ty="${f.ty.toLowerCase()}" style="--c:${col[f.ty.toUpperCase()] || '#343434'}"><b>${esc(f.ty)}</b></span><span class="tt">${esc(f.t)}<small>${esc(f.m)}</small></span><span class="dl">${f.go ? NE : DL}</span>`; return f.go ? `<a class="nhk7-f" href="#${f.go}" style="--i:${i}">${inner}</a>` : `<button class="nhk7-f" style="--i:${i}" data-act="toast" data-m="${esc(f.t)} is downloading">${inner}</button>`; }).join('');
  }
  /* v37 Leader in focus: arch portrait, overlapping quote card, highlight sweep */
  function leader37() {
    const L0 = LEAD[0];
    return `<section class="nh-sec nhl7" id="nh-lead" aria-label="${t('leader')}"><div class="nhl7-word" aria-hidden="true" data-nh-speed="-0.12">Leader in focus</div><div class="nh-in nhl7-g">
      <div class="nhl7-vis">
        <div class="nhl7-arch"><img src="${IM('ceo')}" alt="${esc(L0.n)}, ${L0.desig}" data-nh-inner></div>
        <span class="nhl7-cap" aria-hidden="true"><b>Monthly</b></span>
        <button class="nhl7-vid" data-act="modal" data-type="video"><span class="th"><img src="${IM('video')}" alt=""><i>${PLAY}</i></span><span><b>Video of the week</b>In conversation with our leaders</span></button>
      </div>
      <div class="nhl7-tx">
        <span class="nh-eyb" data-nh-rev>${t('leader')} · Monthly</span>
        <h2 class="nh-h2" data-nh-split>${L0.n}</h2>
        <p class="nhl7-role" data-nh-rev>${L0.desig}</p>
        <figure class="nhl7-q" data-nh-hlq><span class="qm" aria-hidden="true">&ldquo;</span><blockquote>Every bottle we ship starts with <span class="hl">someone on this team</span>. Let's keep <span class="hl g">raising the bar</span>, together.</blockquote><figcaption>November message · sample copy</figcaption></figure>
        <div class="nh-ctas" data-nh-rev><button class="nh-btn nhl7-b" data-act="modal" data-type="clip">Read the full message ${ARW}</button><a class="nh-btn gh" href="#/leadTeam">Meet the leadership team</a></div>
      </div></div></section>`;
  }
  /* ================= v38: click-to-expand organisation tree ================= */
  const DR = { p: [] };
  function drillRender() {
    const host = document.querySelector('[data-nh-drill]'); if (!host) return;
    if (!DR.p.length && !DR._init) { DR._init = 1; const uf = (S.onb && S.onb.fn) || ''; if (FNS3.some((x) => x.f === uf)) DR.p = [uf]; }
    resRender();
    const dsel = document.getElementById('nhpd'), lsel = document.getElementById('nhpl');
    const fns = PS.f === '' ? ORG.fns : [ORG.fns[+PS.f]];
    const depts = []; fns.forEach((f) => f.depts.forEach((d) => depts.push(d[0])));
    if (PS.d && !depts.includes(PS.d)) PS.d = '';
    if (dsel) dsel.innerHTML = '<option value="">All departments</option>' + depts.map((d) => `<option ${d === PS.d ? 'selected' : ''}>${esc(d)}</option>`).join('');
    const locs = new Set(); fns.forEach((f) => f.depts.forEach((d) => { if (!PS.d || d[0] === PS.d) d[1].forEach((l) => locs.add(l)); }));
    if (PS.l && !locs.has(PS.l)) PS.l = '';
    if (lsel) lsel.innerHTML = '<option value="">All locations</option>' + [...locs].map((l) => `<option ${l === PS.l ? 'selected' : ''}>${esc(l)}</option>`).join('');
    const tops = orgData(), depOf = (id) => (tops.find((x) => x.id === id) || { depts: [] }).depts;
    const [pf, pl, pd] = DR.p, F = FNS3.find((x) => x.f === pf), P = LEAD.find((x) => x.id === pl), D = P && depOf(P.id).find((x) => x.n === pd);
    const q = PS.q.trim().toLowerCase();
    const ph = (p) => `<span class="ph">${p.ini}${(p.id === 'ceo' ? IM('ceo') : p.src) ? `<img src="${p.id === 'ceo' ? IM('ceo') : p.src}" alt="" onerror="this.remove()">` : ''}</span>`;
    const card = (lv, key, o) => `<div class="nhx-c ${o.k || ''}${o.on ? ' on' : ''}${o.hl ? ' hl' : ''}" style="--c:${o.c || '#F50002'};--i:${o.i || 0}"><button class="nhx-b" ${o.leaf ? 'tabindex="-1"' : `data-nh-dsel="${lv}" data-k="${esc(key)}" aria-expanded="${!!o.on}"`}>${o.ph || ''}<b>${esc(o.n)}</b><small>${esc(o.r)}</small>${o.cnt != null ? `<span class="nhx-n">${o.cnt} ${o.unit}${o.cnt === 1 ? '' : 's'}<svg class="nh-ic" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg></span>` : ''}</button>${o.prof ? `<button class="nhx-ct" data-nh-prof="${o.prof}" aria-label="Contact card for ${esc(o.n)}"><svg class="nh-ic" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>Contact</button>` : ''}</div>`;
    const row = (lv, lbl, inner, c) => `<div class="nhx-r" data-lv="${lv}" style="--c:${c || '#F50002'}"><span class="nhx-l">${lbl}</span><div class="nhx-cs">${inner}</div></div>`;
    /* v45: people explorer (functions as tabs, leaders as cards, then teams, then locations) */
    const sec = (lbl, inner, c, cls) => `<section class="ox-sec ${cls || ''}" style="--c:${c || '#000000'}"><h4 class="ox-h">${lbl}</h4>${inner}</section>`;
    const ceo = LEAD[0];
    let h = `<div class="ox-ceo"><span class="ox-k">Chief Executive Officer</span><strong>${esc(ceo.n)}</strong><button class="ox-ct" data-nh-prof="ceo" aria-label="Contact card for ${esc(ceo.n)}">Contact card</button></div>`;
    h += `<div class="ox-tabs" role="tablist" aria-label="Three functions report to the CEO">${FNS3.map((x) => { const n = LEAD.filter((p) => p.f === x.f).length; const on = pf === x.f; return `<button class="ox-tab ox-i" role="tab" aria-selected="${on}" data-nh-dsel="1" data-k="${x.f}" style="--c:${x.c}"><i aria-hidden="true"></i><span><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><em>${n} ${n === 1 ? 'leader' : 'leaders'}</em></button>`; }).join('')}</div>`;
    if (!F) h += `<p class="ox-hint">Pick a function above to see its leaders, their teams and where they work.</p>`;
    if (F) { const L = LEAD.filter((p) => p.f === F.f); h += sec(`Leaders in ${F.t}`, `<div class="ox-lead">${L.map((p) => { const nt = depOf(p.id).length; const on = pl === p.id; const hl = q.length > 1 && (p.n + ' ' + p.desig).toLowerCase().includes(q); return `<article class="ox-pc ox-i ${on ? 'on' : ''} ${hl ? 'hl' : ''}">${ph(p)}<div class="ox-pt"><b>${esc(p.n)}</b><small>${esc(p.dept)} · ${esc(p.desig)}</small></div><div class="ox-pa"><button class="ox-ct" data-nh-prof="${p.id}" aria-label="Contact card for ${esc(p.n)}">Contact card</button>${nt ? `<button class="ox-go" data-nh-dsel="2" data-k="${esc(p.id)}" aria-expanded="${on}">${on ? 'Hide teams' : `See ${nt} ${nt === 1 ? 'team' : 'teams'}`}</button>` : '<span class="ox-none">No teams listed yet</span>'}</div></article>`; }).join('')}</div>`, F.c); }
    if (P) { const ds = depOf(P.id); if (ds.length) h += sec(`Teams led by ${P.n}`, `<div class="ox-teams">${ds.map((d) => { const on = pd === d.n; const hl = (PS.d && d.n === PS.d) || (PS.l && d.locs.includes(PS.l)); return `<button class="ox-tm ox-i ${on ? 'on' : ''} ${hl ? 'hl' : ''}" data-nh-dsel="3" data-k="${esc(d.n)}" aria-expanded="${on}"><b>${esc(d.n)}</b><small>${esc(d.lead)}</small><em>${d.locs.length} ${d.locs.length === 1 ? 'location' : 'locations'}</em></button>`; }).join('')}</div>`, F.c); }
    if (D) h += sec(`Where ${D.n} works`, `<ul class="ox-locs">${D.locs.map((l) => `<li class="ox-i ${PS.l === l ? 'hl' : ''}"><b>${esc(l)}</b><small>${esc(D.teams.slice(0, 3).join(', '))}</small></li>`).join('')}</ul>`, F.c);
    const prevN = host.querySelectorAll('.ox-sec').length; host.innerHTML = h; host.classList.add('ox');
    const crumbs = [['CEO', 0]].concat(F ? [[F.t, 1]] : [], P ? [[P.n, 2]] : [], D ? [[D.n, 3]] : []);
    document.querySelector('[data-nh-pres]').innerHTML = `<span class="nhx-crumb">${crumbs.map(([t, lv], i) => i < crumbs.length - 1 ? `<button data-nh-dup="${lv}">${esc(t)}</button><i>›</i>` : `<b>${esc(t)}</b>`).join('')}</span>${F ? '' : '<span class="nhx-tip">Select a function to open it.</span>'}`;
    const rows = host.querySelectorAll('.ox-sec');
    if (rows.length > prevN && window.gsap && !v4Reduce()) { const nw = [...rows].slice(prevN); nw.forEach((r) => gsap.from(r.querySelectorAll('.ox-i'), { y: 26, opacity: 0, scale: 0.94, duration: 0.55, stagger: 0.05, ease: 'back.out(1.6)' })); const last = rows[rows.length - 1], b = last.getBoundingClientRect(); if (b.bottom > innerHeight - 40) window.scrollBy({ top: b.bottom - innerHeight + 60, behavior: 'smooth' }); }
    if (window.ScrollTrigger) { clearTimeout(drillRender._t); drillRender._t = setTimeout(() => ScrollTrigger.refresh(), 400); }
  }
  function drillFromFilters() {
    const tops = orgData(), q = PS.q.trim().toLowerCase();
    if (PS.f !== '') { const f = ORG.fns[+PS.f].id; DR.p = [f]; }
    const find = (pred) => { for (const F of FNS3) for (const p of LEAD.filter((x) => x.f === F.f)) { const ds = (tops.find((t) => t.id === p.id) || { depts: [] }).depts; for (const d of ds) if (pred(F, p, d)) return [F.f, p.id, d.n]; } return null; };
    if (PS.d || PS.l) { const r = find((F, p, d) => (PS.f === '' || F.f === ORG.fns[+PS.f].id) && (!PS.d || d.n === PS.d) && (!PS.l || d.locs.includes(PS.l))); if (r) DR.p = r; }
    else if (q.length > 1) { const pp = LEAD.find((p) => p.id !== 'ceo' && (p.n + ' ' + p.desig + ' ' + p.dept).toLowerCase().includes(q)); if (pp) DR.p = [pp.f, pp.id]; else { const r = find((F, p, d) => (d.n + ' ' + d.teams.join(' ') + ' ' + d.locs.join(' ')).toLowerCase().includes(q)); if (r) DR.p = r; } }
    drillRender();
  }
  /* ================= v44: people search results, clear all, default function ================= */
  const phX = (p) => `<span class="ph">${p.ini || ''}${(p.id === 'ceo' ? IM('ceo') : p.src) ? `<img src="${p.id === 'ceo' ? IM('ceo') : p.src}" alt="" onerror="this.remove()">` : ''}</span>`;
  function resRender() {
    const box = document.querySelector('[data-nh-res]'); if (!box) return;
    const raw = PS.q.trim(), q = raw.toLowerCase();
    if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
    const ppl = LEAD.filter((p) => (p.n + ' ' + p.desig + ' ' + p.dept).toLowerCase().includes(q));
    const teams = [];
    const n = ppl.length, m = teams.length;
    box.hidden = false;
    box.innerHTML = `<p class="nhf-rk" role="status"><b>${n}</b> ${n === 1 ? 'person matches' : 'people match'} &ldquo;${esc(raw)}&rdquo;</p>` + (n || m
      ? `<div class="nhf-rl">${ppl.slice(0, 8).map((p) => `<button type="button" class="nhf-r" data-nh-prof="${p.id}">${phX(p)}<span class="nhf-rt"><b>${esc(p.n)}</b><small>${esc(p.dept)} · ${esc(p.desig)}</small></span><em>Contact card</em></button>`).join('')}${teams.slice(0, 8).map((x) => `<button type="button" class="nhf-r tm" data-nh-dgo="${x.F.f}|${x.p.id}|${esc(x.d.n)}" style="--c:${x.F.c}"><span class="ph fn"><i></i></span><span class="nhf-rt"><b>${esc(x.d.n)}</b><small>${esc(x.F.t)} · led by ${esc(x.p.n)}</small></span><em>Show in the chart</em></button>`).join('')}</div>`
      : `<p class="nhf-none">No matches yet. Try a first name or a role.</p>`);
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest && e.target.closest('[data-nh-dgo]');
    if (g) { const [f, p, d] = g.dataset.nhDgo.split('|'); const fi = ORG.fns.findIndex((x) => x.id === f); PS.f = fi > -1 ? String(fi) : ''; PS.d = d; PS.q = ''; const qi = document.getElementById('nhpq'); if (qi) qi.value = ''; const fs = document.getElementById('nhpf'); if (fs) fs.value = PS.f; BR.f = f; BR.p = p; BR.d = d; BR.lv = 1; peopleRender6('dgo'); const host = document.querySelector('.br47'); if (host) host.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'start' }); return; }
    const c = e.target.closest && e.target.closest('[data-nh-clear]');
    if (c) { PS.q = ''; PS.f = ''; PS.d = ''; PS.l = ''; ['nhpq', 'nhpf', 'nhpd', 'nhpl'].forEach((id) => { const el = document.getElementById(id); if (el) el.value = ''; }); DR.p = []; DR._init = 1; BR.lv = 1; peopleRender6(); const q = document.getElementById('nhpq'); if (q) q.focus(); }
  });
  /* ================= PAGE ================= */
  function page() {
    if (MIX) return mixPage();
    return `<div class="nh nh-v${V}" data-nh-root>${CFG.hero()}${V === 6 ? qlMarquee() : ''}${news()}${calendar()}${leader()}${life()}${V === 6 ? joiners6() : joiners()}${conveyor()}${say()}${kit()}${ergs()}${V === 6 ? brands6() : brands()}${india()}</div>`;
  }

  /* ================= BEHAVIOUR ================= */
  let mm = null, rotT = null, slT = null, jT = null, sT = null, dIO = null;
  const VS = { i: 0 }, JD = { v: 0 }, QM = { open: false, raf: 0 };
  function wire(root) {
    calRender(); peopleRender(); sayRender();
    root.addEventListener('click', (e) => {
      const j = e.target.closest('[data-nh-jump]'); if (j) { const el = document.getElementById(j.dataset.nhJump); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); return; }
      const mon = e.target.closest('[data-nh-mon]'); if (mon) { const d = +mon.dataset.nhMon; if (!d) { CAL.y = TODAY.getFullYear(); CAL.m = TODAY.getMonth(); CAL.sel = iso(TODAY); } else { const n = new Date(CAL.y, CAL.m + d, 1); CAL.y = n.getFullYear(); CAL.m = n.getMonth(); } calRender(); return; }
      const day = e.target.closest('[data-nh-day]'); if (day) { CAL.sel = day.dataset.nhDay; const d = parseISO(CAL.sel); CAL.y = d.getFullYear(); CAL.m = d.getMonth(); calRender(); return; }
      const kd = e.target.closest('[data-nh-kind]'); if (kd) { CAL.off[kd.dataset.nhKind] = !CAL.off[kd.dataset.nhKind]; calRender(); return; }
      const pl = e.target.closest('[data-nh-poll]'); if (pl) { SAY.p = +pl.dataset.nhPoll; sayRender(); return; }
      const qz = e.target.closest('[data-nh-quiz]'); if (qz) { SAY.q = +qz.dataset.nhQuiz; sayRender(); return; }
      const kv = e.target.closest('[data-nh-kvid]'); if (kv) { const x = KIT_VIDEOS[+kv.dataset.nhKvid]; root.querySelector('[data-nh-kv]').src = IM(x.img); root.querySelector('[data-nh-kc]').innerHTML = `<b>${esc(x.t)}</b>${x.d} · Induction call`; root.querySelectorAll('[data-nh-kvid]').forEach((b) => b.setAttribute('aria-pressed', b === kv)); return; }
      const jn = e.target.closest('[data-nh-join]'); if (jn) { const on = !JOIN[jn.dataset.nhJoin]; JOIN[jn.dataset.nhJoin] = on; jn.setAttribute('aria-pressed', on); jn.textContent = on ? 'Request sent' : 'Join the group'; if (on) toast('Request sent. A moderator will approve it.'); return; }
      const pp = e.target.closest('[data-nh-pp]'); if (pp) { const cv = root.querySelector('[data-nh-cv]'); const on = cv.classList.toggle('paused'); pp.setAttribute('aria-pressed', on); pp.textContent = on ? 'Play' : 'Pause'; return; }
      const fnb = e.target.closest('[data-nh-fn]'); if (fnb) { const on = fnb.getAttribute('aria-selected') !== 'true'; root.querySelectorAll('[data-nh-fn]').forEach((b) => b.setAttribute('aria-selected', on && b === fnb)); if (on) fnRender(fnb.dataset.nhFn); else root.querySelector('[data-nh-ppl]').innerHTML = '<p class="nhs-hint">Choose a function to meet the people who lead it. Peel a card to read their profile.</p>'; if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 60); return; }
      const pb = e.target.closest('[data-nh-peelbtn]'); if (pb) { peel(pb.closest('[data-nh-peel]'), true); return; }
      const up = e.target.closest('[data-nh-unpeel]'); if (up) { const c = up.closest('[data-nh-peel]'); peel(c, false); setTimeout(() => c.querySelector('[data-nh-peelbtn]').focus({ preventScroll: true }), 800); return; }
      const yt = e.target.closest('[data-nh-yt]'); if (yt) { ytOpen(yt); return; }
      const vg = e.target.closest('[data-nh-vgo]'); if (vg) { VS.go && VS.go(VS.i + +vg.dataset.nhVgo); return; }
      const vpp = e.target.closest('[data-nh-vpp]'); if (vpp) { const v = root.querySelectorAll('[data-nh-vs2] video')[+vpp.dataset.nhVpp]; const paused = vpp.getAttribute('aria-pressed') !== 'true'; if (paused) v.pause(); else { const p = v.play(); if (p && p.catch) p.catch(() => {}); } vpp.setAttribute('aria-pressed', paused); vpp.setAttribute('aria-label', (paused ? 'Play ' : 'Pause ') + v.getAttribute('aria-label')); return; }
      const vs2 = e.target.closest('[data-nh-vsnd2]'); if (vs2) { const vids = root.querySelectorAll('[data-nh-vs2] video'), k = +vs2.dataset.nhVsnd2, on = vs2.getAttribute('aria-pressed') !== 'true'; vids.forEach((v, n) => { v.muted = n === k ? !on : true; }); root.querySelectorAll('[data-nh-vsnd2]').forEach((b, n) => { const st = n === k && on; b.setAttribute('aria-pressed', st); b.setAttribute('aria-label', (st ? 'Turn sound off for ' : 'Turn sound on for ') + vids[n].getAttribute('aria-label')); }); return; }
      const v2 = e.target.closest('[data-nh-v2]'); if (v2) { const box = root.querySelector('[data-nh-vs2]'), sl = box.querySelectorAll('.nhv2-s'); VS.j = ((VS.j || 0) + +v2.dataset.nhV2 + sl.length) % sl.length; box.style.setProperty('--k', VS.j); sl.forEach((x, k) => { const vd = x.querySelector('video'); if (k === VS.j) { const p = vd.play(); if (p && p.catch) p.catch(() => {}); } else vd.pause(); }); root.querySelectorAll('.nhv2-d i').forEach((d, k) => d.classList.toggle('on', k === VS.j)); return; }
      const kc = e.target.closest('[data-nh-k7ch]'); if (kc) { K7.v = +kc.dataset.nhK7ch; if (!K7.seen.includes(K7.v)) K7.seen.push(K7.v); const x = KIT_VIDEOS[K7.v], im = root.querySelector('[data-nh-k7img]'); im.src = IM(x.img); im.alt = x.alt; im.style.objectPosition = x.pos || 'center 25%'; const scr = root.querySelector('.nhk7-scr'); scr.dataset.id = K7.v; scr.setAttribute('aria-label', 'Play: ' + x.t); root.querySelector('[data-nh-k7cap]').innerHTML = `<b>${esc(x.t)}</b>${x.d} · From your induction call`; root.querySelector('.nhk7-now').textContent = `Now playing · 0${K7.v + 1} / 0${KIT_VIDEOS.length}`; if (K7.tab === 'videos') root.querySelector('[data-nh-k7files]').innerHTML = kit7Files(); root.querySelectorAll('.nhk7-strip [data-nh-k7ch]').forEach((b, k) => { b.setAttribute('aria-selected', k === K7.v); b.querySelector('.pb').style.setProperty('--w', K7.seen.includes(k) ? '100%' : '0%'); if (k === K7.v) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }); const n = KIT_VIDEOS.length, pct = Math.round(K7.seen.length / n * 100), rg = root.querySelector('.nhk7-ring'); rg.style.setProperty('--p', pct); rg.querySelector('b').textContent = `${K7.seen.length}/${n}`; root.querySelector('.nhk7-prog > span').innerHTML = `<b>Your induction</b>${K7.seen.length} of ${n} videos watched`; if (window.gsap && !v4Reduce()) gsap.fromTo(im, { scale: 1.12, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }); return; }
      const kg = e.target.closest('[data-nh-k7go]'); if (kg) { const n = KIT_VIDEOS.length, nx = (K7.v + +kg.dataset.nhK7go + n) % n; const b = root.querySelector(`.nhk7-strip [data-nh-k7ch="${nx}"]`); if (b) b.click(); return; }
      const kt = e.target.closest('[data-nh-k7tab]'); if (kt) { K7.tab = kt.dataset.nhK7tab; root.querySelectorAll('[data-nh-k7tab]').forEach((b) => b.setAttribute('aria-selected', b === kt)); const fl = root.querySelector('[data-nh-k7files]'); fl.innerHTML = kit7Files(); if (window.gsap && !v4Reduce()) gsap.from(fl.children, { y: 18, opacity: 0, rotate: -2, duration: 0.45, stagger: 0.04, ease: 'back.out(1.7)' }); return; }
      const qt = e.target.closest('[data-nh-qmt]'); if (qt) { QM.toggle && QM.toggle(); return; }
      const vsn = e.target.closest('[data-nh-vsnd]'); if (vsn) { const on = vsn.getAttribute('aria-pressed') !== 'true'; vsn.setAttribute('aria-pressed', on); vsn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on'); root.querySelectorAll('[data-nh-vs] video').forEach((v) => { v.muted = !on; }); return; }
      const jg = e.target.closest('[data-nh-jgo]'); if (jg) { JD.go && JD.go(Math.round(JD.v) + +jg.dataset.nhJgo); return; }
      const jt = e.target.closest('[data-nh-jto]'); if (jt) { JD.go && JD.go(+jt.dataset.nhJto); return; }
      const pin = e.target.closest('[data-nh-pin]'); if (pin) { MAPS.sel = +pin.dataset.nhPin; siteRender(); return; }
      const sn = e.target.closest('[data-nh-snav]'); if (sn) { const vis = HCCB_LOCS.map((l, k) => k).filter((k) => MAPS.f === 'all' || HCCB_LOCS[k][4] === MAPS.f); let p = vis.indexOf(MAPS.sel); p = (p + +sn.dataset.nhSnav + vis.length) % vis.length; MAPS.sel = vis[p]; siteRender(); return; }
      const mf = e.target.closest('[data-nh-mf]'); if (mf) { MAPS.f = mf.dataset.nhMf; root.querySelectorAll('[data-nh-mf]').forEach((b) => b.setAttribute('aria-pressed', b === mf)); root.querySelectorAll('.nhi-p').forEach((p) => p.classList.toggle('hide', MAPS.f !== 'all' && HCCB_LOCS[+p.dataset.nhPin][4] !== MAPS.f)); if (MAPS.f !== 'all' && HCCB_LOCS[MAPS.sel][4] !== MAPS.f) { MAPS.sel = HCCB_LOCS.findIndex((l) => l[4] === MAPS.f); siteRender(); } return; }
      const sli = e.target.closest('[data-nh-sli]'); if (sli) { slGo(+sli.dataset.nhSli); return; }
      const cp = e.target.closest('[data-nh-copy]'); if (cp) { const v = cp.dataset.nhCopy; try { navigator.clipboard.writeText(v).then(() => toast('Address copied'), () => toast(v)); } catch (er) { toast(v); } return; }
      const jn2 = e.target.closest('[data-nh-jn]'); if (jn2) { JN.set && JN.set(+jn2.dataset.nhJn); return; }
      const sg = e.target.closest('[data-nh-seg]'); if (sg) { const dk = root.querySelector('[data-nh-deck]'), i = +sg.dataset.nhSeg, n = NEWS.slice(0, 5).length; if (dk && dk._st) window.scrollTo({ top: dk._st.start + (dk._st.end - dk._st.start) * (i / (n - 1 + 1.5)) + 2, behavior: 'smooth' }); return; }
      const pf = e.target.closest('[data-nh-prof]'); if (pf && !e.target.closest('.cnt') && !TREE.moved) { profOpen(pf.dataset.nhProf, pf); return; }
      const dsl = e.target.closest('[data-nh-dsel]'); if (dsl) { const lv = +dsl.dataset.nhDsel, k = dsl.dataset.k; DR.p = DR.p[lv - 1] === k ? DR.p.slice(0, lv - 1) : DR.p.slice(0, lv - 1).concat(k); drillRender(); return; }
      const dup = e.target.closest('[data-nh-dup]'); if (dup) { DR.p = DR.p.slice(0, +dup.dataset.nhDup); drillRender(); return; }
      const nd = e.target.closest('[data-nh-node]'); if (nd) { if (TREE.moved) return; const k = nd.dataset.nhNode; if (k !== 'ceo') TREE.open[k] = !nd.classList.contains('open'); peopleRender(k); return; }
      const tz = e.target.closest('[data-nh-tz]'); if (tz) { const vp = root.querySelector('[data-nh-vp]'), f = +tz.dataset.nhTz, ns = Math.max(0.3, Math.min(1.6, TREE.s * f)), c = vp.clientWidth / 2, cy = vp.clientHeight / 2; TREE.x = c - (c - TREE.x) * (ns / TREE.s); TREE.y = cy - (cy - TREE.y) * (ns / TREE.s); TREE.s = ns; treeApply(); return; }
      if (e.target.closest('[data-nh-tfit]')) { treeFit(false); return; }
      const tx = e.target.closest('[data-nh-texp]'); if (tx) { TREE.open = {}; if (tx.dataset.nhTexp === '1') { if (V === 6) FNS3.forEach((F) => { TREE.open['F:' + F.f] = true; }); else orgData().forEach((t0) => { TREE.open['L:' + t0.id] = true; }); } peopleRender(); return; }
      if (e.target.closest('[data-nh-tfull]')) { const el = root.querySelector('.nht'); const p = el.requestFullscreen ? el.requestFullscreen() : null; if (p && p.then) p.then(() => setTimeout(() => treeFit(false), 250)).catch(() => toast('Full screen is not available in this view')); else toast('Full screen is not available in this view'); return; }
    });
    root.querySelectorAll('[data-nh-p]').forEach((el) => el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', () => { PS[el.dataset.nhP] = el.value; peopleRender('filter'); }));
    root.querySelectorAll('[data-nh-erg]').forEach((p) => { const on = () => { root.querySelectorAll('[data-nh-erg]').forEach((x) => x.classList.toggle('on', x === p)); }; p.addEventListener('mouseenter', on); p.addEventListener('focusin', on); });
    /* images from hccb.in and YouTube fall back to the photos already in the file */
    root.querySelectorAll('img[data-nh-fb]').forEach((im) => { const fb = () => { if (im.dataset.fbd) return; im.dataset.fbd = 1; im.src = IM(im.dataset.nhFb); }; im.addEventListener('error', fb); if (im.complete && !im.naturalWidth) fb(); });
    /* hero video slider */
    const vs = root.querySelector('[data-nh-vs]');
    if (vs) { const sl = [...vs.querySelectorAll('.nhv-s')]; VS.i = 0;
      VS.go = (i) => { const old = sl[VS.i].querySelector('video'); old.pause(); VS.i = (i + sl.length) % sl.length; sl.forEach((x, k) => x.classList.toggle('on', k === VS.i)); vs.querySelectorAll('.nhv-d i').forEach((d, k) => d.classList.toggle('on', k === VS.i)); const v = sl[VS.i].querySelector('video'); try { v.currentTime = 0; } catch (er) { /* not loaded yet */ } const p = v.play(); if (p && p.catch) p.catch(() => {}); };
      sl.forEach((x) => { const v = x.querySelector('video'); v.muted = true; v.addEventListener('ended', () => VS.go(VS.i + 1)); });
      const p0 = sl[0].querySelector('video').play(); if (p0 && p0.catch) p0.catch(() => {}); }
    /* hero videos: two side by side, controls under each */
    root.querySelectorAll('[data-nh-vs2] video').forEach((v) => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); });
    hs47Wire(root);
    /* phone shortcut strip: drifts like a marquee, swipes like a slider, expands to show all */
    const qm = root.querySelector('[data-nh-qm]');
    if (qm) { const v = qm.querySelector('[data-nh-qmv]'), btn = qm.querySelector('[data-nh-qmt]'); let hold = 0, raf = 0, last = 0;
      const tick = (t) => { raf = requestAnimationFrame(tick); const dt = last ? Math.min(50, t - last) : 16; last = t; if (QM.open || hold > t || !v.offsetParent || v4Reduce()) return; const half = v.scrollWidth / 2; v.scrollLeft += dt * 0.045; if (v.scrollLeft >= half) v.scrollLeft -= half; };
      cancelAnimationFrame(QM.raf); QM.raf = raf = requestAnimationFrame(tick);
      const pause = () => { hold = performance.now() + 2500; }; ['touchstart', 'pointerdown', 'wheel'].forEach((ev) => v.addEventListener(ev, pause, { passive: true })); v.addEventListener('touchend', pause, { passive: true });
      v.addEventListener('scroll', () => { const half = v.scrollWidth / 2; if (!QM.open && half && v.scrollLeft >= half) v.scrollLeft -= half; }, { passive: true });
      QM.toggle = () => { const h0 = v.offsetHeight; QM.open = !QM.open; qm.classList.toggle('open', QM.open); btn.setAttribute('aria-expanded', QM.open); btn.querySelector('span').textContent = QM.open ? 'Show less' : 'Show all'; if (QM.open) v.scrollLeft = 0; if (window.gsap && !v4Reduce()) { const h1 = v.offsetHeight; gsap.fromTo(v, { height: h0 }, { height: h1, duration: 0.5, ease: 'power3.inOut', clearProps: 'height' }); gsap.from(v.querySelectorAll('.nhqm-t > a, .nhqm-t > button'), { scale: 0.6, opacity: 0, duration: 0.45, stagger: 0.04, ease: 'back.out(2)' }); } if (window.ScrollTrigger) setTimeout(() => ScrollTrigger.refresh(), 520); }; }
    /* new joiners deck */
    const jd = root.querySelector('[data-nh-jdeck]');
    if (jd) { JD.cards = [...jd.querySelectorAll('.nhj6-c')]; JD.n = JD.cards.length; JD.v = 0; JD.st = null;
      JD.layout = () => { const v = JD.v; JD.cards.forEach((c, k) => { const d = k - v; let y, sc, r, o; if (d < 0) { const tt = Math.min(1, -d); y = -tt * 120; sc = 1 - tt * 0.04; r = -10 * tt; o = Math.max(0, 1 - tt * 1.8); } else { const dd = Math.min(d, 3); y = dd * 5; sc = 1 - dd * 0.05; r = 0; o = d > 2.6 ? 0 : 1; } c.style.transform = `translateY(${y}%) scale(${sc}) rotate(${r}deg)`; c.style.opacity = o; c.style.zIndex = 100 - k; }); const i = Math.max(0, Math.min(JD.n - 1, Math.round(v))); jd.querySelectorAll('[data-nh-jto]').forEach((b, k) => b.setAttribute('aria-current', k === i)); jd.querySelector('[data-nh-jcnt]').textContent = `0${i + 1} / 0${JD.n}`; };
      JD.go = (i) => { i = Math.max(0, Math.min(JD.n - 1, i)); if (JD.st && JD.st.enabled !== false && matchMedia('(min-width: 900px)').matches) { window.scrollTo({ top: JD.st.start + (JD.st.end - JD.st.start) * (i / (JD.n - 1)) + 2, behavior: 'smooth' }); return; } if (window.gsap) gsap.to(JD, { v: i, duration: 0.7, ease: 'power3.inOut', overwrite: true, onUpdate: JD.layout }); else { JD.v = i; JD.layout(); } };
      JD.layout(); }
    /* org chart: drag to pan */
    const vp = root.querySelector('[data-nh-vp]');
    if (vp) { let st = null; vp.addEventListener('pointerdown', (e) => { st = { x: e.clientX, y: e.clientY, ox: TREE.x, oy: TREE.y, id: e.pointerId }; TREE.moved = false; });
      vp.addEventListener('pointermove', (e) => { if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; if (!TREE.moved && Math.hypot(dx, dy) > 5) { TREE.moved = true; vp.setPointerCapture(st.id); root.querySelector('[data-nh-tcv]').style.transition = 'none'; } if (TREE.moved) { TREE.x = st.ox + dx; TREE.y = st.oy + dy; treeApply(); } });
      const end = () => { if (!st) return; st = null; root.querySelector('[data-nh-tcv]').style.transition = ''; setTimeout(() => { TREE.moved = false; }, 0); };
      vp.addEventListener('pointerup', end); vp.addEventListener('pointercancel', end); }
    document.addEventListener('fullscreenchange', () => setTimeout(() => treeFit(false), 200));
    /* map: dotted India draws itself the first time it is seen */
    siteRender();
    const mp = root.querySelector('[data-nh-map]');
    if (mp) { if (dIO) dIO.disconnect(); dotsDone = 0; if (v4Reduce() || !('IntersectionObserver' in window)) dotsDraw(false); else { dIO = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { dotsDraw(true); dIO.disconnect(); } }), { threshold: 0.2 }); dIO.observe(mp); } }
    clearInterval(sT); sT = setInterval(() => { const sl = root.querySelector('[data-nh-sl]'); if (sl && !sl.matches(':hover') && !document.hidden) slGo(1); }, 4500);
    /* new joiners */
    const jr = root.querySelector('[data-nh-jr]');
    if (jr) { JN.set = (i) => { JN.i = i; jr.querySelectorAll('.nhj-q').forEach((q, k) => q.classList.toggle('on', k === i)); jr.querySelectorAll('[data-nh-jn]').forEach((b, k) => b.setAttribute('aria-selected', k === i)); const bar = jr.querySelector('[data-nh-jbar]'); bar.style.transition = 'none'; bar.style.width = '0'; void bar.offsetWidth; bar.style.transition = 'width 6s linear'; bar.style.width = '100%'; }; JN.set(0); clearInterval(jT); jT = setInterval(() => { if (!jr.matches(':hover') && !document.hidden) JN.set((JN.i + 1) % JOINERS.length); }, 6000); }
    const rot = root.querySelector('[data-nh-rot]'); if (rot) { let i = 0; const bs = rot.querySelectorAll('b'); bs[0].classList.add('on'); clearInterval(rotT); rotT = setInterval(() => { bs[i].classList.remove('on'); i = (i + 1) % bs.length; bs[i].classList.add('on'); }, 2200); }
    const sl = root.querySelector('[data-nh-slides]'); if (sl) { let i = 0; const im = sl.querySelectorAll('img'); const no = root.querySelector('[data-nh-slideno]'); clearInterval(slT); slT = setInterval(() => { if (document.hidden) return; im[i].classList.remove('on'); i = (i + 1) % im.length; im[i].classList.add('on'); no.textContent = '0' + (i + 1); }, 5200); }
    const fl = root.querySelector('.nhn-float');
    if (fl && matchMedia('(pointer:fine)').matches) {
      const fi = fl.querySelector('img'); const xT = gsap.quickTo(fl, 'x', { duration: .5, ease: 'power3' }), yT = gsap.quickTo(fl, 'y', { duration: .5, ease: 'power3' });
      root.querySelectorAll('.nhn-rl button').forEach((b) => { b.addEventListener('mouseenter', () => { fi.src = IM(b.dataset.img); fl.classList.add('on'); }); b.addEventListener('mouseleave', () => fl.classList.remove('on')); });
      root.querySelector('.nhn-rl').addEventListener('mousemove', (e) => { xT(e.clientX); yT(e.clientY); });
    }
  }

  function slGo(d) { const sl = document.querySelector('[data-nh-sl]'); if (!sl) return; const imgs = sl.querySelectorAll('.nhi-slt img'), n = imgs.length; MAPS.img = (MAPS.img + d + n) % n; sl.querySelector('.nhi-slt').style.transform = `translateX(-${MAPS.img * 100}%)`; sl.querySelectorAll('.nhi-sd i').forEach((x, k) => x.classList.toggle('on', k === MAPS.img)); }
  let rzT = null; window.addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(() => { if (S.route === 'home') { dotsDraw(false); treeFit(false); } }, 250); });

  function splitWords(el) {
    if (el.dataset.nhDone) return el.querySelectorAll('.w > i'); el.dataset.nhDone = 1;
    const walk = (node) => { [...node.childNodes].forEach((c) => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) f.appendChild(document.createTextNode(p)); else { const w = document.createElement('span'); w.className = 'w'; w.innerHTML = '<i></i>'; w.firstChild.textContent = p; f.appendChild(w); } }); c.replaceWith(f); } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c); }); };
    walk(el); return el.querySelectorAll('.w > i');
  }

  function motion(root) {
    if (!window.gsap || !window.ScrollTrigger) { root.classList.add('nh-static'); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (mm) mm.revert();
    mm = gsap.matchMedia();
    const reduce = v4Reduce();
    if (reduce) { root.classList.add('nh-static'); return; }
    const vh = innerHeight;

    mm.add('(min-width: 0px)', () => {
      /* text: words rise out of a mask */
      root.querySelectorAll('[data-nh-split]').forEach((h) => { const w = splitWords(h); gsap.from(w, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: h, start: 'top 88%' } }); });
      root.querySelectorAll('[data-nh-rev]').forEach((el) => { if (el.getBoundingClientRect().top < vh) return; gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }); });
      /* parallax: images drift inside their frames, columns move at their own speed */
      root.querySelectorAll('[data-nh-inner]').forEach((im) => { gsap.fromTo(im, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }); });
      root.querySelectorAll('[data-nh-speed]').forEach((el) => { gsap.to(el, { y: () => +el.dataset.nhSpeed * vh, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }); });
      /* hero exit: soft scale and fade as the next section rises */
      const hero = root.querySelector('#hero');
      if (hero && !hero.hasAttribute('data-nh-lens') && !hero.hasAttribute('data-nh-lens2')) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        const media = hero.querySelector('[data-nh-heromedia], .nhh4-media, .nhh3-sl');
        if (media) tl.to(media, { scale: 1.12, ease: 'none' }, 0);
        tl.to(hero.querySelector('[data-nh-herotitle]'), { yPercent: -40, opacity: 0.15, ease: 'none' }, 0);
        const bt = hero.querySelector('[data-nh-bottle]'); if (bt) tl.to(bt, { yPercent: -35, rotate: 14, ease: 'none' }, 0);
      }
      /* sections ease in over the one before: a gentle lift so nothing feels boxed */
      root.querySelectorAll('.nh-sec > .nh-in').forEach((inr) => { gsap.from(inr, { y: 80, ease: 'none', scrollTrigger: { trigger: inr.parentElement, start: 'top bottom', end: 'top 40%', scrub: true } }); });
      /* map pins drop in */
      const pins = root.querySelectorAll('.nhi-p i'); if (pins.length) gsap.from(pins, { y: -24, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: root.querySelector('.nhi-m'), start: 'top 75%' } });
      const hq = root.querySelector('[data-nh-hlq]'); if (hq) ScrollTrigger.create({ trigger: hq, start: 'top 80%', onEnter: () => hq.classList.add('in') });
      /* hero band: the inset photo opens to full width */
      const fr = root.querySelector('[data-nh-frame]');
      if (fr) { gsap.fromTo(fr, { clipPath: 'inset(0% 4% 0% 4% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: fr, start: 'top 80%', end: 'top 10%', scrub: true } });
        gsap.fromTo(root.querySelector('[data-nh-bandimg]'), { scale: 1.25, yPercent: -6 }, { scale: 1.04, yPercent: 6, ease: 'none', scrollTrigger: { trigger: fr, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(root.querySelectorAll('.nhp-pill'), { width: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.3 }); }
    });

    mm.add('(min-width: 0px)', () => {
      const cleans = [];
      /* lens with a photo backdrop: the word is a window onto the photo, then opens to full screen */
      root.querySelectorAll('[data-nh-lens2]').forEach((ls) => {
        const stg = ls.querySelector('.nh-lens-st'), fg = ls.querySelector('[data-nh-fg]'), over = ls.querySelector('.nh-lens-over'), hint = ls.querySelector('.nh-lens-hint'), word = ls.dataset.word; const D = { x: 0, y: 0, W: 0, H: 0, u: '' };
        const setM = (p) => { if (!D.u) return; if (p > 0.985) { fg.style.webkitMaskImage = fg.style.maskImage = 'none'; return; } if (fg.style.maskImage === 'none' || !fg.style.maskImage) { fg.style.webkitMaskImage = fg.style.maskImage = D.u; } const s = 1 + Math.pow(p, 3) * 95; fg.style.webkitMaskSize = fg.style.maskSize = `${D.W * s}px ${D.H * s}px`; fg.style.webkitMaskPosition = fg.style.maskPosition = `${D.x - D.x * s}px ${D.y - D.y * s}px`; };
        const build = () => { const W = stg.clientWidth, H = stg.clientHeight; if (!W) return; const dpr = Math.min(2, devicePixelRatio || 1), c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr);
          let fs = word.length > 3 ? Math.min(W * (W < 600 ? 0.24 : 0.2), H * 0.48) : Math.min(W * 0.3, H * 0.6); x.font = `700 ${fs}px ${V === 6 ? '"TCCC Unity Headline", ' : ''}Outfit, Montserrat, sans-serif`; const tw = x.measureText(word).width, r = fs * 0.1, sx = (W - tw - r * 2.6) / 2, by = Math.min(H, innerHeight) / 2 + fs * 0.34;
          x.fillStyle = '#fff'; x.fillText(word, sx, by); D.x = sx + tw + r * 1.5; D.y = by - r; x.beginPath(); x.arc(D.x, D.y, r, 0, 6.283); x.fill(); D.W = W; D.H = H; D.u = `url(${c.toDataURL()})`;
          fg.style.webkitMaskRepeat = fg.style.maskRepeat = 'no-repeat'; fg.style.webkitMaskImage = fg.style.maskImage = D.u; setM(st0 ? Math.min(1, st0.progress / 0.7) : 0); };
        let st0 = null;
        const tl = gsap.timeline({ scrollTrigger: { trigger: ls, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefresh: build, onUpdate: (st) => setM(Math.min(1, st.progress / 0.7)) } });
        st0 = tl.scrollTrigger;
        tl.fromTo(ls.querySelector('.nhz-bg img'), { scale: 1.12 }, { scale: 1.3, ease: 'none', duration: 0.7 }, 0).fromTo(fg.querySelector('img'), { scale: 1.2 }, { scale: 1, ease: 'none', duration: 0.8 }, 0);
        if (hint) tl.to(hint, { opacity: 0, duration: 0.1 }, 0);
        tl.fromTo(over, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.25 }, 0.72).to({}, { duration: 0.03 }, 0.97);
        (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(build);
        cleans.push(() => { fg.style.webkitMaskImage = fg.style.maskImage = ''; });
      });
      return () => cleans.forEach((f) => f());
    });

    mm.add('(min-width: 900px)', () => {
      const cleans = [];
      /* news split: images wipe up one after another while the list follows */
      const sp = root.querySelector('.nhn-split');
      if (sp) {
        const imgs = sp.querySelectorAll('.nhn-img'), lis = sp.querySelectorAll('.nhn-list li'), sum = sp.querySelector('[data-nh-sum]'), L = NEWS.slice(0, 5);
        const tl = gsap.timeline({ scrollTrigger: { trigger: sp, start: 'top top', end: 'bottom bottom', scrub: 0.6, onUpdate: (s) => { const i = Math.min(L.length - 1, Math.floor(s.progress * L.length * 0.999)); if (sp._i !== i) { sp._i = i; lis.forEach((l, k) => l.classList.toggle('on', k === i)); sum.textContent = L[i].s; } } } });
        imgs.forEach((im, i) => { if (!i) return; tl.fromTo(im, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none' }).fromTo(im.querySelector('img'), { scale: 1.3 }, { scale: 1.05, ease: 'none' }, '<'); });
      }
      /* top five: a deck of stories, the top card flies off as you scroll */
      const dk = root.querySelector('[data-nh-deck]');
      if (dk) {
        const cards = [...dk.querySelectorAll('.nhn-card')], txt = [...dk.querySelectorAll('.nhn-txt')], odo = dk.querySelector('[data-nh-odo]'), segs = [...dk.querySelectorAll('[data-nh-seg] b')], n = cards.length;
        const slot = (k) => ({ x: k * 22, y: k * -20, rotate: k * 3, scale: 1 - k * 0.06, opacity: k > 3 ? 0 : 1 });
        cards.forEach((c, k) => gsap.set(c, Object.assign(slot(k), { zIndex: n - k })));
        const tl = gsap.timeline({ scrollTrigger: { trigger: dk, start: 'top top', end: 'bottom bottom', scrub: 0.7, onUpdate: (st) => { const p = Math.min(n - 1, st.progress * (n - 1 + 1.5)), i = Math.round(p); if (dk._i !== i) { dk._i = i; txt.forEach((x, k) => x.classList.toggle('on', k === i)); } segs.forEach((b, k) => { b.style.transform = `scaleX(${Math.max(0, Math.min(1, p - k + 1))})`; }); } } });
        dk._st = tl.scrollTrigger;
        for (let i = 0; i < n - 1; i++) {
          tl.to(cards[i], { xPercent: -130, yPercent: -18, rotate: -16, opacity: 0, duration: 1, ease: 'power2.in' }, i);
          for (let j = i + 1; j < n; j++) tl.to(cards[j], Object.assign(slot(j - i - 1), { duration: 1, ease: 'power2.inOut' }), i);
          tl.to(odo, { yPercent: -(100 / n) * (i + 1), duration: 0.3, ease: 'power3.inOut' }, i + 0.35);
        }
        tl.to({}, { duration: 1.5 }, n - 1);
      }
      /* new joiners: one card at a time as you scroll */
      const jp = root.querySelector('.nhj6-pin');
      if (jp && JD.cards) { JD.st = ScrollTrigger.create({ trigger: jp, start: 'top top', end: 'bottom bottom', onUpdate: (st) => gsap.to(JD, { v: st.progress * (JD.n - 1), duration: 0.5, ease: 'power2.out', overwrite: true, onUpdate: JD.layout }) }); cleans.push(() => { JD.st = null; }); }
      /* horizontal tracks (news, brands) */
      root.querySelectorAll('[data-nh-htrack]').forEach((tr) => {
        const sec = tr.closest('.nh-sec'), bar = sec.querySelector('[data-nh-hprog]');
        const dist = () => Math.max(0, tr.scrollWidth - innerWidth + 48);
        gsap.to(tr, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: tr.closest('.nhn-h-pin'), start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, onUpdate: (s) => { if (bar) bar.style.transform = `scaleX(${s.progress})`; } } });
      });
      /* leader: the portrait opens from the hole in the sentence */
      const cs = root.querySelector('[data-nh-circle]');
      if (cs) {
        const hole = cs.querySelector('[data-nh-hole]'), full = cs.querySelector('[data-nh-full]');
        const at = () => { const a = hole.getBoundingClientRect(), b = cs.querySelector('.nhlc-st').getBoundingClientRect(); return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, r: a.height / 2 }; };
        gsap.set(full, { clipPath: () => { const p = at(); return `circle(0px at ${p.x}px ${p.y}px)`; } });
        const tl = gsap.timeline({ scrollTrigger: { trigger: cs, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
        tl.to(cs.querySelector('[data-nh-l]'), { xPercent: -60, opacity: 0, ease: 'power1.in' }, 0)
          .to(cs.querySelector('[data-nh-r]'), { xPercent: 60, opacity: 0, ease: 'power1.in' }, 0)
          .to(full, { clipPath: () => { const p = at(); return `circle(${Math.hypot(innerWidth, innerHeight)}px at ${p.x}px ${p.y}px)`; }, ease: 'power2.in' }, 0)
          .fromTo(cs.querySelector('[data-nh-q]'), { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 }, 0.62);
      }
      /* lens: a giant word zooms until its dot becomes the photograph */
      root.querySelectorAll('[data-nh-lens]').forEach((ls) => {
        const mask = ls.querySelector('.nh-lens-mask'), dot = ls.querySelector('.nh-lens-dot'), over = ls.querySelector('.nh-lens-over'), hint = ls.querySelector('.nh-lens-hint');
        const origin = () => { const a = dot.getBoundingClientRect(), b = mask.getBoundingClientRect(); return `${a.left - b.left + a.width / 2}px ${a.top - b.top + a.height / 2}px`; };
        gsap.set(mask, { transformOrigin: origin() });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ls, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onRefresh: () => gsap.set(mask, { transformOrigin: origin() }) } });
        tl.to(mask, { scale: 70, ease: 'power3.in', duration: 0.7 }, 0).to(mask, { opacity: 0, duration: 0.05 }, 0.66);
        if (hint) tl.to(hint, { opacity: 0, duration: 0.1 }, 0);
        tl.fromTo(ls.querySelector('.nh-lens-img'), { scale: 1.25 }, { scale: 1, ease: 'none', duration: 0.8 }, 0).fromTo(over, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.25 }, 0.72);
      });
      /* version 3: every section is a sheet that slides over the last one */
      if (V === 3) {
        const secs = [...root.querySelectorAll(':scope > section')];
        secs.forEach((s, i) => {
          s.style.zIndex = i + 1;
          const nx = secs[i + 1]; if (!nx) return;
          ScrollTrigger.create({ trigger: s, start: () => (s.offsetHeight <= innerHeight ? 'top top' : 'bottom bottom'), endTrigger: nx, end: 'top top', pin: true, pinSpacing: false });
          gsap.to(s, { scale: 0.95, filter: 'brightness(0.72)', ease: 'none', scrollTrigger: { trigger: nx, start: 'top bottom', end: 'top top', scrub: true } });
        });
      }
      return () => cleans.forEach((f) => f());
    });

    /* version 2: the page pours through the color bar */
    if (V === 2) {
      const map = [['#hero', '#F50002', '#FFFFFF'], ['#nh-news', '#FFF6F0', '#16120F'], ['#nh-cal', '#FD6310', '#FFFFFF'], ['#nh-lead', '#F3E7C2', '#16120F'], ['#nh-life', '#FFFFFF', '#16120F'], ['.nh-conv', '#FFB655', '#16120F'], ['.nh-say', '#E7F7EA', '#16120F'], ['.nh-kit', '#6BCE7F', '#16120F'], ['.nh-erg', '#DFF4F5', '#16120F'], ['.nh-brands', '#1A1414', '#FFFFFF'], ['.nh-india', '#6AC6CD', '#16120F']];
      map.forEach(([sel, bg, fg]) => { const s = root.querySelector(sel); if (!s) return; ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => { if (st.isActive) gsap.to(root, { '--bg': bg, '--fg': fg, duration: 0.9, ease: 'power2.out', overwrite: 'auto' }); } }); });
    }
    /* version 4: the color bar pours down the page as you read */
    if (V === 4) {
      const ln = root.querySelector('.nh-pour i'); if (ln) gsap.to(ln, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true } });
      root.querySelectorAll('.nh-head').forEach((h) => gsap.fromTo(h, { '--rule': 0 }, { '--rule': 1, ease: 'none', scrollTrigger: { trigger: h, start: 'top 90%', end: 'top 45%', scrub: true } }));
    }
    const imgs = [...root.querySelectorAll('img')].filter((i) => !i.complete);
    let left = imgs.length; imgs.forEach((i) => i.addEventListener('load', () => { if (--left === 0) ScrollTrigger.refresh(); }, { once: true }));
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }

  function after() {
    if (S.route === 'leadOrg') { if (mm) { mm.revert(); mm = null; } [rotT, slT, jT, sT, hsT, hvT].forEach(clearInterval); const r0 = document.querySelector('[data-nh-root]'); if (r0) wire(r0); return; }
    if (S.route !== 'home') { if (mm) { mm.revert(); mm = null; } [rotT, slT, jT, sT, hsT, hvT].forEach(clearInterval); return; }
    const root = document.querySelector('[data-nh-root]'); if (!root) return;
    if (V === 4 && !root.querySelector('.nh-pour')) root.insertAdjacentHTML('afterbegin', '<div class="nh-pour" aria-hidden="true"><i></i></div>');
    wire(root); motion(root);
  }

  /* login background (Lens Daylight) */
  /* v47: the sign-in screen sits on a brand gradient, no photo behind the card */
  if (V === 6) document.documentElement.classList.add('nh-doc6');
  if (window.NH_PRE === 40) { document.documentElement.classList.add('nh-pre40'); document.documentElement.style.setProperty('--nh-login', 'linear-gradient(135deg,#F50002,#FD6310)'); }
  /* v43: Organisation structure uses the same people finder as the home page */
  ROUTES.leadOrg = function () { return `${crumbs('Our Leadership', 'Organisation structure')}${pageHero('team', 'Colleagues talking together', 'Our Leadership', 'Organisation structure', 'From the CEO to every team on the ground. Search for anyone, or pick a function, a department and a location.')}<div class="nh nh-v6 nhorg" data-nh-root>${life()}</div>`; };
  /* plug into the v34 shell */
  ROUTES.home = page;
  const _after = v4After;
  v4After = function () { _after(); after(); };
  if (S.route === 'home') renderMain();
})();

