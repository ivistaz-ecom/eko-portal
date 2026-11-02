'use client';

import { useEffect, useState } from 'react';

const KEY = 'eko-a11y';

type Prefs = { scale: number; contrast: boolean; reduce: boolean };

const DEFAULTS: Prefs = { scale: 1, contrast: false, reduce: false };

function clamp(n: number) {
  if (!Number.isFinite(n)) return 1;
  return Math.min(1.3, Math.max(0.9, Math.round(n * 10) / 10));
}

function apply(p: Prefs) {
  const root = document.documentElement;
  root.style.fontSize = `${16 * p.scale}px`;
  root.dataset.contrast = p.contrast ? 'high' : 'normal';
  document.body.classList.toggle('nomotion', p.reduce);
}

function load(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULTS;
    const p = JSON.parse(raw) as Partial<Prefs>;
    return { scale: clamp(Number(p.scale)), contrast: !!p.contrast, reduce: !!p.reduce };
  } catch {
    return DEFAULTS;
  }
}

function Switch({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} className={`relative h-[30px] w-[52px] shrink-0 rounded-full transition-colors duration-200 ${on ? 'bg-[#39B549]' : 'bg-[#E4E4E8]'}`} onClick={onToggle}>
      <span className={`absolute top-[3px] left-[3px] h-6 w-6 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,.4)] transition-transform duration-200 ${on ? 'translate-x-[22px]' : ''}`} />
    </button>
  );
}

/** Text size, contrast and motion. Saved in this browser and applied at once. */
export default function AccessibilityDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);

  useEffect(() => {
    const next = load();
    setPrefs(next);
    apply(next);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  function update(next: Prefs) {
    const safe = { ...next, scale: clamp(next.scale) };
    setPrefs(safe);
    apply(safe);
    localStorage.setItem(KEY, JSON.stringify(safe));
  }

  return (
    <>
      <div className={`fixed inset-0 z-[100] bg-[rgba(10,10,12,.45)] backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={onClose} />
      <aside className={`fixed top-2.5 right-2.5 bottom-2.5 z-[110] flex w-[min(420px,calc(100vw-20px))] flex-col overflow-hidden rounded-[30px] bg-white text-[#151517] shadow-[0_18px_40px_rgba(11,11,12,.18)] transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${open ? 'translate-x-0' : 'pointer-events-none translate-x-[calc(100%+24px)]'}`} role="dialog" aria-modal={open} aria-label="Accessibility" aria-hidden={!open} inert={!open}>
        <header className="flex items-center gap-3 px-6 py-5">
          <h2 className="flex-1 font-[Montserrat,system-ui,sans-serif] text-[1.35rem] font-extrabold">Accessibility</h2>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-[#E4E4E8] bg-white text-[#151517] hover:bg-[#F8F8FA]" aria-label="Close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </header>
        <div className="flex flex-col gap-4 overflow-auto px-6 pb-6">
          <p className="text-[0.95rem] leading-relaxed text-[#5B5B63]">Make eKO comfortable for you. Changes apply instantly and are remembered.</p>
          <div className="flex items-center gap-3.5 rounded-2xl bg-[#F6F3EE] px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <strong className="block text-[1rem]">Text size</strong>
              <span className="text-[0.84rem] text-[#5B5B63]">{Math.round(prefs.scale * 100)} percent</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-[#E4E4E8] bg-white text-[0.85rem] font-extrabold hover:border-[#151517]" aria-label="Smaller text" onClick={() => update({ ...prefs, scale: prefs.scale - 0.1 })}>A</button>
              <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-[#151517] bg-white hover:bg-[#F8F8FA]" aria-label="Reset text size" onClick={() => update({ ...prefs, scale: 1 })}>
                <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              </button>
              <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border-[1.5px] border-[#E4E4E8] bg-white text-[1.2rem] font-extrabold hover:border-[#151517]" aria-label="Larger text" onClick={() => update({ ...prefs, scale: prefs.scale + 0.1 })}>A</button>
            </div>
          </div>
          <div className="flex items-center gap-3.5 rounded-2xl bg-[#F6F3EE] px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <strong className="block text-[1rem]">High contrast</strong>
              <span className="text-[0.84rem] text-[#5B5B63]">Stronger borders and text</span>
            </div>
            <Switch on={prefs.contrast} label="High contrast" onToggle={() => update({ ...prefs, contrast: !prefs.contrast })} />
          </div>
          <div className="flex items-center gap-3.5 rounded-2xl bg-[#F6F3EE] px-4 py-3.5">
            <div className="min-w-0 flex-1">
              <strong className="block text-[1rem]">Reduce motion</strong>
              <span className="text-[0.84rem] text-[#5B5B63]">Stop animations and autoplay</span>
            </div>
            <Switch on={prefs.reduce} label="Reduce motion" onToggle={() => update({ ...prefs, reduce: !prefs.reduce })} />
          </div>
          <div className="rounded-2xl bg-[#F6F3EE] px-4 py-3.5">
            <strong className="block text-[1rem]">Keyboard shortcuts</strong>
            <span className="text-[0.84rem] text-[#5B5B63]">Ctrl K opens search. Esc closes anything open.</span>
          </div>
        </div>
      </aside>
    </>
  );
}
