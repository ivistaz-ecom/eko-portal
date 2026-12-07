
/* =====================================================================
   v91: HCC change brief (hcc-changes.docx) and review comments
   ===================================================================== */
(function () {
  const V = window.EKO_V85 || {}, V7 = window.EKO_V77 || {};
  const Q = (s, r) => (r || document).querySelector(s);
  const QA = (s, r) => [...(r || document).querySelectorAll(s)];
  const H = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const route = () => (typeof S !== 'undefined' ? S.route : '');
  const CEO_PNG = (window.EKO_V77 || {}).ceo || '';

  /* ---------- About: banner photo set in v86's map; remove the four-step strip; new "who we are" photo ---------- */
  const baseAbout = ROUTES.about;
  ROUTES.about = function () {
    let h = baseAbout.apply(this, arguments);
    h = h.replace(/<section class="ab78-jr"[\s\S]*?<\/section>/, '');
    if (V.who) h = h.replace(/(<figure class="ab89-ph">)<img src="[^"]*" alt="[^"]*"/, `$1<img src="${V.who}" alt="Two HCC colleagues talking in the office lounge"`);
    return h;
  };

  /* ---------- Who we are: journey section moves here; Brand Assets band removed ---------- */
  const JR = [['What we believe', 'Own, Grow, Win'], ['How we work', 'Superlative execution, every day'], ['Growing together', 'People, partners and communities'], ['What’s next', 'Making more choices accessible']];
  const baseWho = ROUTES.who;
  ROUTES.who = function () {
    let h = baseWho.apply(this, arguments);
    h = h.replace(/<section class="wh76-cta">[\s\S]*?<\/section>/, '');
    const jr = `<section class="wh91-jr" aria-labelledby="wh91-jr-h"><div class="ab76-in">
      <div class="wh91-jr-h"><span class="ab76-eyb">Our journey</span><h2 id="wh91-jr-h">On the road to making what’s next possible</h2><p>Our journey is shaped by what we believe, how we work and the future we want to create. We’re committed to growing together with our people, partners and communities, creating value and finding meaningful ways to make a difference along the way.</p></div>
      <div class="wh91-road" aria-hidden="true"><svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d="M0 60 C 200 10, 400 10, 600 45 S 1000 80, 1200 30" class="wh91-asph"/><path d="M0 60 C 200 10, 400 10, 600 45 S 1000 80, 1200 30" class="wh91-lane"/></svg></div>
      <ol class="wh91-stops">${JR.map((x, i) => `<li style="--i:${i}"><span class="wh91-pin"><b>0${i + 1}</b></span><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol>
    </div></section>`;
    return h;
  };

  /* ---------- Message from the leaders: one leader a month, editorial ---------- */
  const MSG = { m: 'October', n: 'Hemant Rupani', r: 'Chief Executive Officer', t: 'Sample message. The monthly note from the CEO appears here, in two or three lines, with a link to the full message and a short video.' };
  const ARCH = [['September', 'Juan Pablo Rodriguez', '', ''], ['August', 'Deepthi Donald', 'CFO, HCC', 'Sample message. The monthly note from the CFO appears here, in two or three lines.'], ['July', 'Niraj Kumar', 'Commercial leader, HCC', 'Sample message. The monthly note from the commercial leader appears here, in two or three lines.']];
  const baseMsg = ROUTES.leadMsg;
  ROUTES.leadMsg = function () {
    const h = baseMsg.apply(this, arguments);
    const i = h.indexOf('class="bn'); const end = i > -1 ? h.indexOf('</section>', i) + 10 : 0;
    const head = end ? h.slice(0, end) : `${crumbs('Our Leadership', 'Message from the leaders')}`;
    return head + `<section class="lm91-arch" aria-labelledby="lm91-ah"><div class="ab76-in">
        <div class="lm91-ah"><span class="ab76-eyb">Archive · Sample</span><h2 id="lm91-ah">Previous months</h2><p>One leader writes each month. Catch up on the notes you missed.</p></div>
        <ol class="lm91-list">${ARCH.map((a) => `<li><button class="lm91-row" data-act="toast" data-m="The ${a[0]} message opens here"><span class="lm91-mo">${a[0].slice(0, 3)}</span><span class="lm91-mt"><strong>Message of the month, ${a[0]}</strong><small>${a[1]}${a[2] ? ' · ' + a[2] : ''}</small>${a[3] ? `<em>${a[3]}</em>` : ''}</span><span class="lm91-go" aria-hidden="true">${ic('arrow', 18)}</span></button></li>`).join('')}</ol>
      </div></section>`;
  };

  /* ---------- page passes ---------- */
  const FN = { isc: 'Integrated Supply Chain', commercial: 'Commercial', enabling: 'Enabling Functions' };
  function leadTeam91() {
    if (route() !== 'leadTeam') return;
    const intro = Q('main.pg4 > section.lt-h2'); const grid = Q('main.pg4 .lt2-g'); if (!intro || !grid || intro.dataset.v91) return;
    intro.dataset.v91 = '1';
    const gridSec = grid.closest('section'); const inner = intro.firstElementChild || intro;
    const bar = document.createElement('div'); bar.className = 'v91-ltf'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Filter by function');
    bar.innerHTML = [['all', 'All leaders']].concat(Object.entries(FN)).map(([k, l]) => `<button data-v91-f="${k}" aria-pressed="${k === 'all'}">${l}</button>`).join('');
    intro.appendChild(bar); intro.appendChild(grid);
    if (gridSec && gridSec !== intro) gridSec.remove();
    QA('.lt2', grid).forEach((c) => { const nm = (Q('h3', c) || {}).textContent || ''; const L = LEAD.find((x) => nm.indexOf(x.n) > -1); if (L) c.dataset.f = L.f; });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v91-f]'); if (!b) return; const f = b.dataset.v91F;
    QA('[data-v91-f]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    QA('.lt2-g .lt2').forEach((c) => { c.hidden = !(f === 'all' || c.dataset.f === f); });
  });

  function org91() {
    if (route() !== 'leadOrg') return;
    const o = Q('main.pg4 .nhorg'); if (!o) return;
    o.classList.add('v91-org');
    const e = Q('.nh-eyb', o); if (e) e.textContent = 'Organisation structure';
    if (!Q('.v91-orgs', o)) {
      const h = Q('h2', o); const n = LEAD.length - 1; const d = ORG.fns.reduce((a, f) => a + f.depts.length, 0);
      if (h) h.insertAdjacentHTML('afterend', `<ul class="v91-orgs" aria-label="The structure at a glance"><li><b>1</b>Chief Executive Officer</li><li><b>${ORG.fns.length}</b>Functions</li><li><b>${n}</b>Leaders</li><li><b>${d}</b>Departments</li></ul>`);
    }
  }

  function msg91() {
    if (route() !== 'leadMsg') return;
    const bn = Q('main.pg4 > .bn'); if (!bn || bn.classList.contains('v91-cut')) return;
    bn.classList.add('v91-cut');
    const r = Q('.bn-r', bn); if (r && CEO_PNG) r.insertAdjacentHTML('beforeend', `<img class="v91-cutimg" src="${CEO_PNG}" alt="">`);
  }

  function home91() {
    if (route() !== 'home') return;
    const g = Q('.f-eng .eng4'); if (g) g.dataset.n = g.children.length;
  }

  const pass = () => { leadTeam91(); org91(); msg91(); home91(); };
  let mt = 0; new MutationObserver(() => { clearTimeout(mt); mt = setTimeout(pass, 90); }).observe(document.body, { childList: true, subtree: true });
  const base = window.renderMain; window.renderMain = function () { base.apply(this, arguments); setTimeout(pass, 70); };
  try { if (typeof S !== 'undefined' && S.route && S.route !== 'login' && typeof signedIn === 'function' && signedIn()) renderMain(); } catch (e) { /* ignore */ }
})();

