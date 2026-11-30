'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LANGUAGES } from '@/lib/languages';
import { FUNCTIONS, LEADERS, MEM_BRANDS, POLL, QUIZ } from '@/lib/home-content';

/**
 * Interactions for the Home design. The markup is the reference design, so the
 * behaviour is attached here (one delegated listener plus a few scroll-driven
 * effects) instead of being spread across every section.
 */

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduced = () => document.body.classList.contains('nomotion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string));
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function toast(m: string) {
  const w = $('#toasts');
  if (!w) return;
  const e = document.createElement('div');
  e.className = 'toast';
  e.textContent = m;
  w.appendChild(e);
  setTimeout(() => e.remove(), 2600);
}

/** Progress (0..1) of a tall pinned section scrolling past the viewport. */
function pinProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const run = r.height - innerHeight;
  return run > 0 ? clamp(-r.top / run) : 0;
}

/* ---------------- menus ---------------- */
function closeMenus(except?: Element | null) {
  $$('[data-menu]').forEach((m) => {
    if (m === except) return;
    m.hidden = true;
    m.parentElement?.querySelector(':scope > button')?.setAttribute('aria-expanded', 'false');
  });
}
function toggleMenu(btn: HTMLElement) {
  const menu = btn.parentElement?.querySelector<HTMLElement>(':scope > [data-menu]');
  if (!menu) return;
  const open = menu.hidden;
  closeMenus(menu);
  menu.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
}

/* ---------------- hero ---------------- */
function heroSlider() {
  const root = $('#hero');
  if (!root) return () => {};
  const slides = $$('.hs47-s', root), dots = $$('[data-hs-to]', root), vids = $$('.hv48-s', root), vdots = $$('[data-hv-to]', root);
  let i = slides.findIndex((s) => s.classList.contains('on')), v = 0, paused = false;
  if (i < 0) i = 0;
  const show = (k: number) => {
    i = (k + slides.length) % slides.length;
    slides.forEach((s, n) => { s.classList.toggle('on', n === i); s.setAttribute('aria-hidden', String(n !== i)); });
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
  };
  const showV = (k: number) => {
    v = (k + vids.length) % vids.length;
    vids.forEach((s, n) => { s.classList.toggle('on', n === v); s.setAttribute('aria-hidden', String(n !== v)); s.tabIndex = n === v ? 0 : -1; });
    vdots.forEach((d, n) => d.setAttribute('aria-current', String(n === v)));
  };
  show(0); showV(0);
  const t = setInterval(() => { if (!paused && !reduced() && !document.hidden) show(i + 1); }, 6000);
  const tv = setInterval(() => { if (!reduced() && !document.hidden) showV(v + 1); }, 9000);
  const onClick = (e: MouseEvent) => {
    const el = e.target as HTMLElement;
    const go = el.closest<HTMLElement>('[data-hs-go]'); if (go) { show(i + Number(go.dataset.hsGo)); return; }
    const to = el.closest<HTMLElement>('[data-hs-to]'); if (to) { show(Number(to.dataset.hsTo)); return; }
    const pp = el.closest<HTMLElement>('[data-hs-pp]');
    if (pp) { paused = !paused; pp.setAttribute('aria-pressed', String(paused)); pp.setAttribute('aria-label', paused ? 'Play the slider' : 'Pause the slider'); return; }
    const vt = el.closest<HTMLElement>('[data-hv-to]'); if (vt) showV(Number(vt.dataset.hvTo));
  };
  root.addEventListener('click', onClick);
  return () => { clearInterval(t); clearInterval(tv); root.removeEventListener('click', onClick); };
}

function videoModal(src: string, title: string) {
  const m = document.createElement('div');
  m.className = 'v87-modal on';
  m.innerHTML = `<div class="v87-scrim" data-close></div><div class="v87-dlg" role="dialog" aria-modal="true" aria-label="${esc(title)}" style="max-width:min(960px,92vw);padding:12px">
    <button class="v87-x" data-close aria-label="Close">✕</button>
    ${src.startsWith('yt:')
      ? `<iframe title="${esc(title)}" src="https://www.youtube-nocookie.com/embed/${src.slice(3)}?autoplay=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;border-radius:14px;display:block"></iframe>`
      : `<video src="${src}" controls autoplay playsinline style="width:100%;border-radius:14px;display:block;background:#000"></video>`}
  </div>`;
  document.body.appendChild(m);
  document.documentElement.classList.add('v87-lock');
  const close = () => { m.remove(); document.documentElement.classList.remove('v87-lock'); document.removeEventListener('keydown', onKey); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
  m.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-close]')) close(); });
  document.addEventListener('keydown', onKey);
  ($('.v87-x', m) as HTMLButtonElement | null)?.focus();
}

/* ---------------- top five news deck ---------------- */
function newsDeck() {
  const dk = $('[data-nh-deck]');
  if (!dk) return () => {};
  const cards = $$('.nhn-card', dk), txt = $$('.nhn-txt', dk), odo = $('[data-nh-odo]', dk), segs = $$('[data-nh-seg]', dk), n = cards.length;
  const slot = (k: number) => ({ x: k * 22, y: k * -20, r: k * 3, s: 1 - k * 0.06, o: k > 3 ? 0 : 1 });
  const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
  let last = -1, cur = 0, raf = 0;
  const paint = (p: number) => {
    cards.forEach((c, k) => {
      const gone = clamp(p - k);               // how far card k has flown away
      const pos = Math.max(0, k - p);          // its place in the stack
      const a = slot(Math.floor(pos)), b = slot(Math.ceil(pos)), f = ease(pos - Math.floor(pos));
      const mix = (u: number, w: number) => u + (w - u) * f;
      let tr = `translate(${mix(a.x, b.x)}px, ${mix(a.y, b.y)}px) rotate(${mix(a.r, b.r)}deg) scale(${mix(a.s, b.s)})`, o = mix(a.o, b.o);
      if (k < n - 1 && gone > 0) { const g = gone * gone; tr = `translate(${-130 * g}%, ${-18 * g}%) rotate(${-16 * g}deg)`; o = 1 - g; }
      c.style.transform = tr; c.style.opacity = String(o); c.style.zIndex = String(n - k);
    });
    const i = Math.round(p);
    if (i !== last) {
      last = i;
      txt.forEach((x, k) => x.classList.toggle('on', k === i));
      if (odo) odo.style.transform = `translateY(${-(100 / n) * i}%)`;
    }
    segs.forEach((s, k) => { const b = s.querySelector('b'); if (b) b.style.transform = `scaleX(${clamp(p - k + 1)})`; });
  };
  const pinned = () => getComputedStyle(dk).height !== 'auto' && dk.offsetHeight > innerHeight * 1.5 && innerWidth >= 900;
  const loop = () => {
    raf = 0;
    const target = pinned() ? pinProgress(dk) * (n - 1) : cur;
    cur += (target - cur) * (reduced() ? 1 : 0.18);
    if (Math.abs(target - cur) < 0.001) cur = target; else raf = requestAnimationFrame(loop);
    paint(cur);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const onSeg = (e: MouseEvent) => {
    const s = (e.target as HTMLElement).closest<HTMLElement>('[data-nh-seg]'); if (!s) return;
    const k = Number(s.dataset.nhSeg);
    if (pinned()) { const top = dk.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (dk.offsetHeight - innerHeight) * (k / (n - 1)) + 2, behavior: 'smooth' }); }
    else { cur = k; paint(k); const c = cards[k]; c?.parentElement?.scrollTo({ left: c.offsetLeft - (cards[0]?.offsetLeft ?? 0), behavior: 'smooth' }); }
  };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
  dk.addEventListener('click', onSeg);
  paint(0); kick();
  return () => { removeEventListener('scroll', kick); removeEventListener('resize', kick); dk.removeEventListener('click', onSeg); cancelAnimationFrame(raf); };
}

/* ---------------- new joiners deck ---------------- */
function joinDeck() {
  const jd = $('[data-nh-jdeck]'), pin = jd && $('.nhj6-pin', jd);
  if (!jd || !pin) return () => {};
  const cards = $$('.nhj6-c', jd), n = cards.length, cnt = $('[data-nh-jcnt]', jd);
  let v = 0, target = 0, raf = 0;
  const layout = () => {
    cards.forEach((c, k) => {
      const d = k - v; let y, sc, r, o;
      if (d < 0) { const tt = Math.min(1, -d); y = -tt * 120; sc = 1 - tt * 0.04; r = -10 * tt; o = Math.max(0, 1 - tt * 1.8); }
      else { const dd = Math.min(d, 3); y = dd * 5; sc = 1 - dd * 0.05; r = 0; o = d > 2.6 ? 0 : 1; }
      c.style.transform = `translateY(${y}%) scale(${sc}) rotate(${r}deg)`; c.style.opacity = String(o); c.style.zIndex = String(100 - k);
    });
    const i = Math.round(clamp(v, 0, n - 1));
    $$('[data-nh-jto]', jd).forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
    if (cnt) cnt.textContent = `0${i + 1} / 0${n}`;
  };
  const pinned = () => innerWidth >= 900 && pin.offsetHeight > innerHeight * 1.5;
  const loop = () => { raf = 0; v += (target - v) * (reduced() ? 1 : 0.14); if (Math.abs(target - v) > 0.002) raf = requestAnimationFrame(loop); else v = target; layout(); };
  const go = (i: number) => {
    i = Math.round(clamp(i, 0, n - 1));
    if (pinned()) { const top = pin.getBoundingClientRect().top + scrollY; scrollTo({ top: top + (pin.offsetHeight - innerHeight) * (i / (n - 1)) + 2, behavior: 'smooth' }); return; }
    target = i; if (!raf) raf = requestAnimationFrame(loop);
  };
  const onScroll = () => { if (!pinned()) return; target = pinProgress(pin) * (n - 1); if (!raf) raf = requestAnimationFrame(loop); };
  const onClick = (e: MouseEvent) => {
    const el = e.target as HTMLElement;
    const g = el.closest<HTMLElement>('[data-nh-jgo]'); if (g) { go(Math.round(target) + Number(g.dataset.nhJgo)); return; }
    const t = el.closest<HTMLElement>('[data-nh-jto]'); if (t) go(Number(t.dataset.nhJto));
  };
  addEventListener('scroll', onScroll, { passive: true });
  jd.addEventListener('click', onClick);
  layout(); onScroll();
  return () => { removeEventListener('scroll', onScroll); jd.removeEventListener('click', onClick); cancelAnimationFrame(raf); };
}

/* ---------------- toolkit ---------------- */
function toolkit(root: HTMLElement, el: HTMLElement) {
  const tab = el.closest<HTMLElement>('[data-nh-k7tab]');
  if (tab) {
    $$('[data-nh-k7tab]', root).forEach((b) => b.setAttribute('aria-selected', String(b === tab)));
    $$<HTMLElement>('[data-nh-k7files]', root).forEach((f) => { f.hidden = f.dataset.tab !== tab.dataset.nhK7tab; });
    return true;
  }
  const chs = $$('[data-nh-k7ch]', root);
  const cur = chs.findIndex((b) => b.getAttribute('aria-selected') === 'true');
  const go = el.closest<HTMLElement>('[data-nh-k7go]');
  const ch = el.closest<HTMLElement>('[data-nh-k7ch]');
  if (!go && !ch) return false;
  const i = ch ? Number(ch.dataset.nhK7ch) : (cur + Number(go!.dataset.nhK7go) + chs.length) % chs.length;
  const pick = chs[i]; if (!pick) return true;
  chs.forEach((b) => b.setAttribute('aria-selected', String(b === pick)));
  pick.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  const img = pick.querySelector('img'), screen = $<HTMLImageElement>('[data-nh-k7img]', root);
  if (img && screen) { screen.src = img.src; screen.style.objectPosition = img.style.objectPosition; }
  const title = pick.querySelector('span')?.lastChild?.textContent ?? '', meta = pick.querySelector('small')?.textContent ?? '';
  const cap = $('[data-nh-k7cap]', root); if (cap) cap.innerHTML = `<b>${esc(title)}</b>${esc(meta.split('·')[1]?.trim() ?? '')} · From your induction call`;
  const now = $('.nhk7-now', root); if (now) now.textContent = `Now playing · 0${i + 1} / 0${chs.length}`;
  return true;
}

/* ---------------- find your people ---------------- */
function people() {
  const root = $('#nh-life');
  if (!root) return () => {};
  const sel = $<HTMLSelectElement>('#nhpf', root), q = $<HTMLInputElement>('#nhpq', root), box = $('[data-br47]', root);
  const cols = $('[data-br-cols]', root), note = $('[data-nh-pres]', root);
  let fn: string | null = null;
  const ARR = '<svg aria-hidden="true" class="nh-ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"></path></svg>';
  const av = (p: { ini: string; src?: string }) => `<span class="br47-av">${esc(p.ini)}${p.src ? `<img src="${p.src}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}</span>`;
  const render = () => {
    if (!sel || !q || !box || !cols || !note) return;
    const text = q.value.trim().toLowerCase(), fIdx = sel.value;
    const fOk = (f: string) => fIdx === '' || FUNCTIONS[Number(fIdx)]?.f === f;
    const hit = (p: (typeof LEADERS)[number]) => fOk(p.f) && (text.length < 2 || `${p.n} ${p.desig} ${p.dept}`.toLowerCase().includes(text));
    const active = text.length > 1 || fIdx !== '';
    if (active) { const first = LEADERS.find((p) => p.f !== 'all' && hit(p)); fn = first ? first.f : fIdx !== '' ? FUNCTIONS[Number(fIdx)].f : fn; }
    box.hidden = !active && !fn;
    const ceo = LEADERS[0], F = FUNCTIONS.find((x) => x.f === fn);
    let h = `<div class="br47-col" data-lv="0" style="--c:#F50002"><p class="br47-lb">Chief Executive Officer</p><div class="br47-list"><div class="br47-n ceo on"><button class="br47-ph" data-prof="ceo" aria-label="Contact card for ${esc(ceo.n)}"><span class="br47-av">${ceo.ini}<img src="/eko/img/babe05a93d.webp" alt=""></span></button><span class="br47-tx"><b>${esc(ceo.n)}</b><small>${esc(ceo.desig)}</small></span></div></div></div>`;
    h += `<div class="br47-col" data-lv="1" style="--c:#F50002"><p class="br47-lb">Three functions report to the CEO</p><div class="br47-list">${FUNCTIONS.map((x) => {
      const ppl = LEADERS.filter((p) => p.f === x.f), on = fn === x.f, hl = active && ppl.some(hit);
      return `<button class="br47-n fn${on ? ' on' : ''}${hl ? ' hl' : ''}" data-br-f="${x.f}" aria-expanded="${on}" style="--c:${x.c}"><i class="br47-sw" aria-hidden="true"></i><span class="br47-tx"><b>${esc(x.t)}</b><small>${esc(x.d)}</small></span><em>${ppl.length} ${ppl.length === 1 ? 'leader' : 'leaders'}</em>${ARR}</button>`;
    }).join('')}</div></div>`;
    if (F) h += `<div class="br47-col" data-lv="2" style="--c:${F.c}"><p class="br47-lb">People in ${esc(F.t)}</p><div class="br47-list">${LEADERS.filter((p) => p.f === F.f).map((p) =>
      `<button class="br47-n pp${active && hit(p) ? ' hl' : ''}" data-prof="${p.id}" style="--c:${F.c}" aria-label="Contact card for ${esc(p.n)}"><span class="br47-ph">${av(p)}</span><span class="br47-tx"><b>${esc(p.n)}</b><small>${esc(p.desig)}</small></span>${ARR}</button>`).join('')}</div></div>`;
    cols.innerHTML = h;
    cols.dataset.n = String(cols.children.length);
    cols.dataset.fi = String(FUNCTIONS.findIndex((x) => x.f === fn));
    note.innerHTML = active ? 'Showing the first match. Highlighted cards match your search.' : 'Search for a name, or pick a function, to see where people sit in HCC.';
  };
  const onClick = (e: MouseEvent) => {
    const el = e.target as HTMLElement;
    const f = el.closest<HTMLElement>('[data-br-f]'); if (f) { fn = fn === f.dataset.brF ? null : f.dataset.brF!; render(); return; }
    const p = el.closest<HTMLElement>('[data-prof]');
    if (p) { const L = LEADERS.find((x) => x.id === p.dataset.prof); if (L) window.open(L.li, '_blank', 'noopener'); return; }
    if (el.closest('[data-nh-clear]')) { if (sel) sel.value = ''; if (q) q.value = ''; fn = null; render(); }
  };
  root.addEventListener('click', onClick); q?.addEventListener('input', render); sel?.addEventListener('change', render);
  return () => { root.removeEventListener('click', onClick); q?.removeEventListener('input', render); sel?.removeEventListener('change', render); };
}

/* ---------------- refresh corner: poll, quiz, memory ---------------- */
function refreshCorner() {
  const root = $('#games-f');
  if (!root) return () => {};
  const [pollCard, quizCard, memCard] = $$('.eng4 > article', root);
  const CHECK = '<svg class="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const X = '<svg class="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const SPARK = '<svg class="ico" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z"/></svg>';
  // quiz
  const z = { i: 0, pick: null as number | null, score: 0, done: false };
  const quiz = () => {
    if (!quizCard) return;
    const kk = quizCard.querySelector('.kk')?.outerHTML ?? '';
    if (z.done) { quizCard.innerHTML = `${kk}<div class="qz-end"><span class="qz-sc">${z.score}<small>/${QUIZ.length}</small></span><p>${z.score === QUIZ.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-qz="reset">Play again</button></div>`; return; }
    const q = QUIZ[z.i];
    quizCard.innerHTML = `${kk}<div class="qz-p" aria-label="Question ${z.i + 1} of ${QUIZ.length}">${QUIZ.map((_, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${esc(q.q)}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => {
      const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : '';
      return `<button class="op ${c}" data-qz="${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? CHECK : c === 'no' ? X : ''}${esc(o)}</button>`;
    }).join('')}</div><p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + esc(q.why)}</p>${z.pick != null ? `<button class="bt bt-k sm" data-qz="next">${z.i >= QUIZ.length - 1 ? 'See my score' : 'Next question'}</button>` : ''}`;
  };
  // memory
  const m = { pairs: 9, cards: [] as string[], open: [] as number[], matched: [] as string[], moves: 0, lock: false };
  const memInit = () => {
    const pool = Object.keys(MEM_BRANDS).sort(() => Math.random() - 0.5).slice(0, m.pairs);
    const a = pool.concat(pool);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    Object.assign(m, { cards: a, open: [], matched: [], moves: 0, lock: false });
  };
  const mem = () => {
    const g = memCard && $('.mem', memCard); if (!g) return;
    g.dataset.n = String(m.cards.length);
    g.innerHTML = m.cards.map((k, i) => {
      const on = m.open.includes(i) || m.matched.includes(k), [bc, bt] = MEM_BRANDS[k];
      return `<button class="mc ${on ? 'on' : ''} ${m.matched.includes(k) ? 'ok' : ''}" data-mem="${i}" aria-label="${on ? esc(k) : `Hidden card ${i + 1}`}" aria-pressed="${on}">${on ? `<span class="mb" style="--bc:${bc};--bt:${bt}"><b>${esc(k)}</b></span>` : `<span>${SPARK}</span>`}</button>`;
    }).join('');
    const note = memCard.querySelector('.row .note'); if (note) note.textContent = `Moves: ${m.moves}`;
    $$('[data-v87-lv]', memCard).forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.v87Lv) === m.pairs)));
  };
  const onClick = (e: MouseEvent) => {
    const el = e.target as HTMLElement;
    const pv = el.closest<HTMLElement>('[data-act="sayPoll"]');
    if (pv && pollCard) {
      const me = Number(pv.dataset.v), counts = POLL.base.map((c, i) => c + (i === me ? 1 : 0)), tot = counts.reduce((a, b) => a + b, 0);
      const box = $('.o4', pollCard);
      if (box) box.innerHTML = POLL.opts.map((o, i) => { const p = Math.round((counts[i] / tot) * 100); return `<div class="op res ${i === me ? 'me' : ''}"><span class="fill" style="width:${p}%"></span>${i === me ? CHECK : ''}<span>${esc(o)}</span><span class="pcp">${p}%</span></div>`; }).join('') + `<p class="note" aria-live="polite">Thanks for voting. ${tot} responses so far.</p>`;
      $('.v85-later', pollCard)?.remove(); toast('Thanks for voting'); return;
    }
    if (el.closest('[data-v85-later]') && pollCard) { pollCard.classList.add('v85-out'); setTimeout(() => { pollCard.remove(); const g = $('.eng4', root); if (g) g.dataset.n = String(g.children.length); }, 350); return; }
    const qz = el.closest<HTMLElement>('[data-qz], [data-act="qzPick"]');
    if (qz) {
      const v = qz.dataset.qz ?? qz.dataset.v!;
      if (v === 'next') { if (z.i >= QUIZ.length - 1) z.done = true; else { z.i++; z.pick = null; } }
      else if (v === 'reset') Object.assign(z, { i: 0, pick: null, score: 0, done: false });
      else if (z.pick == null) { z.pick = Number(v); if (z.pick === QUIZ[z.i].ans) z.score++; }
      quiz(); return;
    }
    const lv = el.closest<HTMLElement>('[data-v87-lv]'); if (lv) { m.pairs = Number(lv.dataset.v87Lv); memInit(); mem(); return; }
    if (el.closest('[data-act="memReset"]')) { memInit(); mem(); return; }
    const mc = el.closest<HTMLElement>('[data-mem]');
    if (mc) {
      const i = Number(mc.dataset.mem), k = m.cards[i];
      if (m.lock || m.open.includes(i) || m.matched.includes(k)) return;
      m.open.push(i);
      if (m.open.length === 2) {
        m.moves++; const [a, b] = m.open;
        if (m.cards[a] === m.cards[b]) { m.matched.push(m.cards[a]); m.open = []; if (m.matched.length === m.pairs) toast(`You matched them all in ${m.moves} moves`); }
        else { m.lock = true; mem(); setTimeout(() => { m.open = []; m.lock = false; mem(); }, 750); return; }
      }
      mem();
    }
  };
  memInit(); mem();
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
}

/* ---------------- brand films slider ---------------- */
function brands() {
  const sl = $('#bs'), tr = sl && $<HTMLElement>('.sl-track', sl);
  if (!sl || !tr) return () => {};
  let x = 0;
  const max = () => Math.max(0, tr.scrollWidth - sl.clientWidth);
  const step = () => (tr.firstElementChild as HTMLElement | null)?.offsetWidth ?? 320;
  const set = (v: number) => { x = clamp(v, 0, max()); tr.style.transition = 'transform .5s cubic-bezier(.2,.7,.2,1)'; tr.style.transform = `translate3d(${-x}px,0,0)`; };
  const onClick = (e: MouseEvent) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-sl="bs"]'); if (b) { set(x + Number(b.dataset.dir) * (step() + 20)); return; }
    const v = (e.target as HTMLElement).closest<HTMLElement>('[data-nh-yt]'); if (v) videoModal(`yt:${v.dataset.nhYt}`, v.dataset.t ?? 'Brand film');
  };
  const sec = sl.closest('section') ?? sl;
  sec.addEventListener('click', onClick);
  return () => sec.removeEventListener('click', onClick);
}

/* ---------------- scroll bottle + bottle-opening sound ---------------- */
let audio: AudioContext | null = null;
let popPending = false;
let popUntil = 0;

function audioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audio || audio.state === 'closed') audio = new Ctor();
  return audio;
}

/** The design's bottle-opening sound: a cap click, a low "pop" and a short fizz (Web Audio, no files). */
export function bottlePopSound() {
  const ac = audio;
  if (!ac || ac.state !== 'running') return false;
  const t = ac.currentTime, out = ac.createGain();
  out.gain.value = 0.55; out.connect(ac.destination);
  const noise = (dur: number) => {
    const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(); n.buffer = buf; return n;
  };
  // cap click
  const click = noise(0.05), cf = ac.createBiquadFilter(), cg = ac.createGain();
  cf.type = 'highpass'; cf.frequency.value = 2500;
  cg.gain.setValueAtTime(0.9, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  click.connect(cf).connect(cg).connect(out); click.start(t);
  // pop
  const o = ac.createOscillator(), og = ac.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(520, t + 0.02); o.frequency.exponentialRampToValueAtTime(90, t + 0.14);
  og.gain.setValueAtTime(0.0001, t + 0.02); og.gain.exponentialRampToValueAtTime(0.8, t + 0.03); og.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
  o.connect(og).connect(out); o.start(t + 0.02); o.stop(t + 0.2);
  // fizz
  const fz = noise(2.4), ff = ac.createBiquadFilter(), fg = ac.createGain();
  ff.type = 'bandpass'; ff.frequency.value = 5200; ff.Q.value = 0.7;
  fg.gain.setValueAtTime(0.0001, t + 0.08); fg.gain.exponentialRampToValueAtTime(0.35, t + 0.22); fg.gain.exponentialRampToValueAtTime(0.001, t + 2.3);
  fz.connect(ff).connect(fg).connect(out); fz.start(t + 0.08);
  return true;
}

/** Browsers block sound until a press. Resume during that press, then play a pop that is still due. */
function unlockAudio() {
  try {
    const ac = audioContext();
    if (!ac) return;
    if (ac.state === 'suspended') void ac.resume().then(flushPop).catch(() => {});
    flushPop();
  } catch { /* no audio support: stay silent */ }
}

function flushPop() {
  if (!popPending || performance.now() > popUntil) { popPending = false; return; }
  try {
    if (bottlePopSound()) popPending = false;
  } catch { /* context not ready yet: the next press retries */ }
}

function requestPop() {
  popPending = true;
  popUntil = performance.now() + 4000;
  unlockAudio();
}

if (typeof window !== 'undefined') {
  const mark = window as Window & { __ekoBottleAudio?: boolean };
  if (!mark.__ekoBottleAudio) {
    mark.__ekoBottleAudio = true;
    // capture, and not passive: a passive listener does not count as the gesture that starts audio
    for (const ev of ['pointerdown', 'keydown', 'click'] as const) {
      window.addEventListener(ev, unlockAudio, { capture: true });
    }
    window.addEventListener('touchstart', unlockAudio, { capture: true, passive: true });
  }
}

function bottle() {
  const w = $('#btlw'), btn = $('#btl');
  if (!w || !btn) return () => {};
  const liq = $<HTMLElement>('.b93-liq', btn), fz = $<HTMLElement>('.b93-fz', btn), foam = $<HTMLElement>('.b93-foam', btn);
  const TOP = 17.7, BOT = 98; // liquid surface range inside the bottle image (%)

  // a trackpad flick is the usual way the cap pops; ask for audio in that same turn
  const onWheel = () => unlockAudio();
  addEventListener('wheel', onWheel, { passive: true });

  let open = false, fzT = 0, raf = 0, loop = 0, fill = 1, vel = 0, lastY = scrollY, amp = 0.3, tilt = 0, ph = 0;
  const surface = (y: number, A: number) => Array.from({ length: 13 }, (_, i) => { const x = (i / 12) * 100; return [x, y + A * Math.sin(ph + i * 0.62) + (tilt * (x - 50)) / 50]; });
  const str = (a: number[][]) => a.map((q) => `${q[0].toFixed(1)}% ${q[1].toFixed(2)}%`).join(',');
  const paint = () => {
    const has = fill > 0.01, y = has ? TOP + (1 - fill) * (BOT - TOP) : 101;
    const pts = surface(y, open && has ? amp : 0), top = str(pts), cp = `polygon(${top},100% 101%,0% 101%)`;
    const th = w.classList.contains('fizzing') ? 3.6 : 2.1, show = open && has && fill > 0.03;
    [liq, fz].forEach((e) => { if (e) e.style.clipPath = cp; });
    if (foam) { foam.style.clipPath = `polygon(${top},${str(pts.slice().reverse().map((q) => [q[0], q[1] + th]))})`; foam.style.opacity = show ? '1' : '0'; }
    if (fz) fz.style.opacity = show ? '1' : '0';
  };
  // the liquid keeps sloshing gently while the bottle is open
  const wave = (ts: number) => {
    loop = 0;
    if (!(open && fill > 0.02) || document.hidden || reduced()) { paint(); return; }
    ph = (ts / 1000) * 3.1; vel *= 0.93;
    amp += (0.32 + Math.min(1.5, Math.abs(vel) * 0.03) - amp) * 0.12;
    tilt = clamp(vel * 0.02, -1.3, 1.3);
    paint(); loop = requestAnimationFrame(wave);
  };
  const update = () => {
    raf = 0;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    // the cap stays on through the first section and pops once the reader is past it
    const first = $('#main section');
    const openAt = Math.min(max * 0.5, first ? Math.max(120, first.offsetTop + first.offsetHeight - innerHeight * 0.55) : 200);
    const nowOpen = scrollY > openAt;
    if (nowOpen !== open) {
      open = nowOpen;
      w.classList.toggle('open', open); w.classList.toggle('reclose', !open);
      if (open) {
        w.classList.add('fizzing'); clearTimeout(fzT);
        fzT = window.setTimeout(() => w.classList.remove('fizzing'), 2400);
        requestPop();
      } else { popPending = false; setTimeout(() => w.classList.remove('reclose'), 700); }
    }
    fill = 1 - (open ? clamp((scrollY - openAt) / Math.max(1, max - openAt)) : 0);
    const v = scrollY - lastY; lastY = scrollY; vel = vel * 0.6 + clamp(v, -80, 80) * 0.4;
    btn.classList.toggle('empty', fill < 0.02);
    w.classList.toggle('at-end', fill < 0.03); w.classList.add('show');
    btn.setAttribute('aria-label', `Page progress: bottle ${open ? `${Math.round(fill * 100)}% full` : 'full and closed'}. Click to go back to the top`);
    paint();
    if (open && fill > 0.02 && !loop && !reduced()) loop = requestAnimationFrame(wave);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
  update();
  return () => {
    removeEventListener('wheel', onWheel);
    removeEventListener('scroll', kick); removeEventListener('resize', kick);
    cancelAnimationFrame(raf); cancelAnimationFrame(loop); clearTimeout(fzT);
  };
}

/* ---------------- "type tidy" from the design: nothing below 12px, calmer heavy weights ---------------- */
function typeTidy(root: HTMLElement) {
  $$('h1,h2,h3,h4,h5,b,strong,span,em,small,dt,a,button,label,p,li,div', root).forEach((e) => {
    if (e.dataset.t76 || e.closest('svg')) return;
    if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim())) return;
    e.dataset.t76 = '1';
    const cs = getComputedStyle(e), wgt = Number(cs.fontWeight), z = parseFloat(cs.fontSize);
    if (z < 12) e.style.setProperty('font-size', '12px', 'important');
    if (wgt >= 800 && z >= 56) e.style.setProperty('font-weight', '500', 'important');
    else if (wgt >= 800) e.style.setProperty('font-weight', '700', 'important');
    else if (wgt >= 700 && z >= 64) e.style.setProperty('font-weight', '500', 'important');
  });
}

export default function HomeBehaviors({ language, onA11y }: { language: string | null; onA11y?: () => void }) {
  const router = useRouter();

  useEffect(() => {
    const home = document.getElementById('eko-home');
    if (!home) return;
    const offs = [heroSlider(), newsDeck(), joinDeck(), people(), refreshCorner(), brands(), bottle()];

    // typography pass, re-run when sections re-render their own content
    typeTidy(home);
    let tt = 0;
    const mo = new MutationObserver(() => { clearTimeout(tt); tt = window.setTimeout(() => typeTidy(home), 120); });
    mo.observe(home, { childList: true, subtree: true });

    // header turns solid once the hero has scrolled away
    const hdr = $('#hdr');
    const onScroll = () => {
      const solid = scrollY > 24;
      document.body.classList.toggle('hdr-scrolled', solid);
      document.body.classList.toggle('hdr-solid', solid);
      closeMenus();
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    if (hdr) document.documentElement.style.setProperty('--hh', `${hdr.offsetHeight}px`);

    const signOut = async () => {
      const r = await fetch('/api/auth/logout', { method: 'POST' }).catch(() => null);
      const body = r ? await r.json().catch(() => ({})) : {};
      window.location.assign(body.redirect || '/login?signed_out=1');
    };
    const setLanguage = async (id: string) => {
      const known = LANGUAGES.find((l) => l.id === id);
      if (!known || !known.live) { toast('This translation is coming soon. eKO stays in English for now.'); return; }
      if (id === language) return;
      const r = await fetch('/api/users/me/language', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language: id }) });
      if (r.status === 401) { window.location.assign('/login?error=session_expired'); return; }
      toast(r.ok ? `Language set to ${known.english}` : 'We couldn’t save that language. Please try again.');
      router.refresh();
    };

    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      // header menus
      const trigger = el.closest<HTMLElement>('#hdr [data-act="dd"], #hdr [data-act="menu"]');
      if (trigger) { e.preventDefault(); toggleMenu(trigger); return; }
      if (!el.closest('[data-menu]')) closeMenus();
      const act = el.closest<HTMLElement>('[data-act]');
      const a = act?.dataset.act, v = act?.dataset.v;
      if (a === 'pause') {
        const tr = $('#track'); const paused = tr?.style.animationPlayState === 'paused';
        if (tr) tr.style.animationPlayState = paused ? 'running' : 'paused';
        act!.setAttribute('aria-label', paused ? 'Pause' : 'Play'); return;
      }
      if (a === 'side') { document.body.classList.add('side-open'); return; }
      if (el.closest('.side-scrim, #rail [data-act="sideClose"], #rail .side-x')) { document.body.classList.remove('side-open'); return; }
      if (a === 'sideGrp') { act!.closest('.sg')?.classList.toggle('open'); act!.setAttribute('aria-expanded', String(act!.closest('.sg')?.classList.contains('open'))); return; }
      if (a === 'fab') { const on = document.body.classList.toggle('fab-open'); act!.setAttribute('aria-expanded', String(on)); return; }
      if (a === 'signout') { closeMenus(); void signOut(); return; }
      if (a === 'lang' && v) { closeMenus(); void setLanguage(v); return; }
      if (a === 'xo' && v === 'onb') { closeMenus(); window.dispatchEvent(new Event('eko-open-setup')); return; }
      if (a === 'drawer' || a === 'sdOpen') { closeMenus(); onA11y?.(); return; }
      if (a === 'refill') { scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); return; }
      if (a === 'join') {
        const on = act!.getAttribute('aria-pressed') !== 'true';
        act!.setAttribute('aria-pressed', String(on)); act!.classList.toggle('bt-k', !on); act!.classList.toggle('bt-o', on);
        act!.textContent = on ? 'Request sent' : 'Join the group';
        toast(on ? 'Request sent. A moderator will approve it.' : 'Request withdrawn'); return;
      }
      if (a === 'modal' && act!.dataset.type === 'hvid') { const vid = act!.querySelector('video'); if (vid?.src) videoModal(vid.src, act!.getAttribute('aria-label') ?? 'Video'); return; }
      if (a === 'modal') { toast('The full feature opens in the next release'); return; }
      const kit = $('#nh-kit'); if (kit && kit.contains(el) && toolkit(kit, el)) return;
      if (a === 'toast' || a === 'sc' || a === 'xo' || a === 'fbtab' || a === 'arrOpen' || a === 'topGo' || a === 'sideGo') {
        closeMenus(); document.body.classList.remove('fab-open');
        toast(act!.dataset.m || `${(act!.textContent || '').trim().split('\n')[0]} opens soon`);
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { closeMenus(); document.body.classList.remove('side-open', 'fab-open'); } };
    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      if (f.id === 'hz-search') { e.preventDefault(); const q = ($<HTMLInputElement>('#hs', f)?.value ?? '').trim(); toast(q ? `Searching eKO for “${q}”` : 'Type what you are looking for'); }
      if (f.classList.contains('nhf-f')) e.preventDefault();
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    document.addEventListener('submit', onSubmit);
    return () => {
      offs.forEach((f) => f());
      mo.disconnect();
      removeEventListener('scroll', onScroll);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('submit', onSubmit);
      document.body.classList.remove('side-open', 'fab-open', 'hdr-scrolled', 'hdr-solid');
    };
  }, [language, onA11y, router]);

  return null;
}
