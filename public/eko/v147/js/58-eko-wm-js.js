
/* Toolkit > Welcome message: swap the placeholder card for the redesigned note.
   CEO tab: Hemant Rupani's photo and message. CHRO tab: same design with initials and the existing sample text until the real ones arrive. */
(function () {
  const PH = '/eko/img/6dcf08e685.jpg';
  const CUT = 'data:image/webp;base64,';
  const CEO = { n: 'Hemant Rupani', r: 'Chief Executive Officer',
    h: 'Welcome to the HCC family!',
    p: 'You’re now part of a team that refreshes millions of lives every day. At HCC we are guided by our values—<b>OWN. GROW. WIN.</b>—this is a place where your curiosity is celebrated, mentors are ready to guide you, and your fresh ideas help shape our future. Dive into the Employee Toolkit to get started—we’re excited to grow and win together!' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  function apply() {
    const sec = document.getElementById('tk-welcome'); if (!sec) return;
    const old = sec.querySelector('article.tk-msg'); if (!old) return;
    const tabs = [...sec.querySelectorAll('[role="tab"]')];
    const i = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
    let m;
    if (i === 0) m = Object.assign({ img: true }, CEO);
    else {
      const n = (old.querySelector('h3') || {}).textContent || 'Chief Human Resources Officer';
      const p = (old.querySelector('p') || {}).textContent || '';
      const r = ((old.querySelector('.muted') || {}).textContent || 'CHRO, HCC').trim();
      m = { img: false, n, r, h: 'Welcome to HCC', p: esc(p) };
    }
    const a = document.createElement('article');
    a.className = 'wm wm-q'; a.setAttribute('aria-label', 'Welcome message from ' + m.n);
    a.innerHTML = `<div class="wm-tx"><h3 data-t76="1">${m.h}</h3><p data-t76="1">${m.p}</p><hr><div><strong class="wm-n" data-t76="1">— ${esc(m.n)}</strong><span class="wm-r" data-t76="1">${esc(m.r)}</span></div></div>` + `<div class="wm-ph" aria-hidden="${m.img ? 'false' : 'true'}">
      <svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="wm-quote" clipPathUnits="objectBoundingBox"><path transform="scale(0.0016036 0.00089262) translate(-122.7 -32.9)" d="M746.3,32.9v334.5c0,175.4-20.8,230.7-62.2,342.9q-62.1,168.3-215.1,286.1t-346.3,156.8v-267.8c107-38.9,153-62.7,156.9-121.8H122.7V32.9H746.3Z"/></clipPath></svg>
      ${m.img ? `<div class="wm-sh"><img src="${PH}" alt="${esc(m.n)}, ${esc(m.r)}"></div>` : `<div class="wm-sh ini"><span class="wm-ini" data-t76="1">${initials(m.n)}</span></div>`}
    </div>`;
    old.replaceWith(a);
  }
  let q = 0;
  const run = () => { q = 0; try { apply(); } catch (e) { /* ignore */ } };
  new MutationObserver(() => { if (!q) q = requestAnimationFrame(run); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') run(); else document.addEventListener('DOMContentLoaded', run);
})();
