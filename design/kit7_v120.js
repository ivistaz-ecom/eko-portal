function kit7() {
    const fv = KIT_VIDEOS[K7.v], n = KIT_VIDEOS.length, pct = Math.round(K7.seen.length / n * 100);
    const ring = `<span class="nhk7-ring" style="--p:${pct}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><b>${K7.seen.length}/${n}</b></span>`;
    return `<section class="nh-sec nhk7" id="nh-tkit" aria-label="Employee Tool Kit"><div class="nh-in">
      ${head('Employee Tool Kit', 'Everything from your induction', `<div class="nhk7-prog">${ring}<span><b>Your induction</b>${K7.seen.length} of ${n} videos watched</span></div>`)}
      <div class="nhk7-g">
        ${KIT_WELCOME}
        <div class="nhk7-sh">
          <div class="nhk7-files eko-tk-files" data-nh-k7files>${(() => { const t = K7.tab; K7.tab = 'docs'; const h = kit7Files(); K7.tab = t; return h; })()}</div>
          <a class="eko-tk-b" href="#/toolkit">Employee Toolkit <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
        </div>
      </div></div></section>`;
  }