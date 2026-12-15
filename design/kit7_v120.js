function kit7() {
    const fv = KIT_VIDEOS[K7.v], n = KIT_VIDEOS.length, pct = Math.round(K7.seen.length / n * 100);
    const ring = `<span class="nhk7-ring" style="--p:${pct}"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19"/><circle class="v" cx="22" cy="22" r="19" pathLength="100"/></svg><b>${K7.seen.length}/${n}</b></span>`;
    return `<section class="nh-sec nhk7" id="nh-tkit" aria-label="Employee Tool Kit"><div class="nh-in">
      ${head('Employee Tool Kit', 'Everything from your induction', `<div class="nhk7-prog">${ring}<span><b>Your induction</b>${K7.seen.length} of ${n} videos watched</span></div>`)}
      <div class="nhk7-g">
        <div class="nhk7-pl">
          ${true ? `<div class="nhk7-strip" role="tablist" aria-label="Induction videos"><button class="nav" data-nh-k7go="-1" aria-label="Previous video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div class="trk">${KIT_VIDEOS.map((x, i) => `<button role="tab" data-nh-k7ch="${i}" aria-selected="${i === K7.v}"><img src="${IM(x.img)}" alt="" style="object-position:${x.pos || 'center 25%'}"><span><small>0${i + 1} · ${x.d}</small>${esc(x.t)}</span><i class="pb" style="--w:${K7.seen.includes(i) ? 100 : 0}%"></i></button>`).join('')}</div><button class="nav" data-nh-k7go="1" aria-label="Next video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div>` : ''}
          <button class="nhk7-scr" data-act="modal" data-type="kvid" data-id="${K7.v}" aria-label="Play: ${esc(fv.t)}"><img src="${IM(fv.img)}" alt="${esc(fv.alt)}" style="object-position:${fv.pos || 'center 25%'}" data-nh-k7img><span class="nhk7-now">Now playing · 0${K7.v + 1} / 0${n}</span><span class="nhk7-play">${PLAY}</span><span class="nhk7-cap" data-nh-k7cap><b>${esc(fv.t)}</b>${fv.d} · From your induction call</span></button>
        </div>
        <div class="nhk7-sh">
          <div class="nhk7-tabs" role="tablist" aria-label="Induction files">${true ? '' : `<button role="tab" data-nh-k7tab="videos" aria-selected="${K7.tab === 'videos'}">Induction videos <i>${KIT_VIDEOS.length}</i></button>`}<button role="tab" data-nh-k7tab="docs" aria-selected="${K7.tab === 'docs'}">Read and keep <i>${KIT_DOCS.length}</i></button><button role="tab" data-nh-k7tab="assets" aria-selected="${K7.tab === 'assets'}">Templates and guides <i>${KIT_ASSETS.length}</i></button></div>
          <div class="nhk7-files" data-nh-k7files>${kit7Files()}</div>
          ${lnk('#/toolkit', 'Access the complete Toolkit')}
        </div>
      </div></div></section>`;
  }