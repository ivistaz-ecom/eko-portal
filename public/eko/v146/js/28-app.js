
/* v44: keyboard and screen-reader help */
(function () {
  document.addEventListener('keydown', (e) => { if (e.key === 'Tab') document.documentElement.classList.add('kb'); });
  document.addEventListener('mousedown', () => document.documentElement.classList.remove('kb'));
  document.addEventListener('touchstart', () => document.documentElement.classList.remove('kb'), { passive: true });
  if (!document.querySelector('.skip-link')) { const a = document.createElement('a'); a.className = 'skip-link'; a.href = '#main'; a.textContent = 'Skip to content'; a.addEventListener('click', (e) => { e.preventDefault(); const m = document.getElementById('main'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); } }); document.body.prepend(a); }
  const fix = () => {
    document.querySelectorAll('button:not([aria-label]),a[href]:not([aria-label])').forEach((b) => {
      if ((b.textContent || '').trim()) return;
      const img = b.querySelector('img[alt]:not([alt=""])');
      const name = b.getAttribute('title') || (img && img.alt) || b.dataset.t || '';
      if (name) b.setAttribute('aria-label', name);
    });
    document.querySelectorAll('img:not([alt])').forEach((i) => i.setAttribute('alt', ''));
    document.querySelectorAll('svg:not([aria-hidden]):not([role])').forEach((s) => { if (!s.closest('[aria-label]') || s.parentElement.textContent.trim()) s.setAttribute('aria-hidden', 'true'); });
  };
  let t = 0; const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(fix, 150); });
  const start = () => { fix(); mo.observe(document.body, { childList: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
