function kit7() {
    const fv = KIT_VIDEOS[K7.v], n = KIT_VIDEOS.length, pct = Math.round(K7.seen.length / n * 100);
    const ring = `<span class="nhk7-ring" style="--p:${pct}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><b>${K7.seen.length}/${n}</b></span>`;
    return `<section class="nh-sec nhk7" id="nh-tkit" aria-label="Employee Tool Kit"><div class="nh-in">
      ${head('Employee Tool Kit', 'Everything from your induction', `<div class="nhk7-prog">${ring}<span><b>Your induction</b>${K7.seen.length} of ${n} videos watched</span></div>`)}
      <div class="nhk7-g">
        ${KIT_WELCOME}
        <div class="nhk7-sh">
          <div class="nhk7-tabs" role="tablist" aria-label="Induction files">${true ? '' : `<button role="tab" data-nh-k7tab="videos" aria-selected="${K7.tab === 'videos'}">Induction videos <i>${KIT_VIDEOS.length}</i></button>`}<button role="tab" data-nh-k7tab="docs" aria-selected="${K7.tab === 'docs'}">Read and keep <i>${KIT_DOCS.length}</i></button><button role="tab" data-nh-k7tab="assets" aria-selected="${K7.tab === 'assets'}">Templates and guides <i>${KIT_ASSETS.length}</i></button></div>
          <div class="nhk7-files" data-nh-k7files>${kit7Files()}</div>
          ${lnk('#/toolkit', 'Access the complete Toolkit')}
        </div>
      </div></div></section>`;
  }