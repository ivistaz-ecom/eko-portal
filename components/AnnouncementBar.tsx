'use client';

import { useState } from 'react';

const ITEMS = [
  { kind: 'ar' as const, label: 'Action required', text: 'Complete the mandatory COBC and POSH training by 30 November' },
  { kind: 'imp' as const, label: 'Important', text: 'The new leave and attendance policy is live from 1 November' },
  { kind: 'ar' as const, label: 'Action required', text: 'Update your emergency contact in SuccessFactors by 15 November' },
  { kind: 'imp' as const, label: 'Important', text: 'Quality and safety town hall with the leadership team on 3 December' },
];

function PauseIcon({ paused }: { paused: boolean }) {
  return paused ? (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5l11 7-11 7z" /></svg>
  ) : (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
  );
}

/** Black announcement ticker. The label stays put; the messages scroll. */
export default function AnnouncementBar() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative z-30 flex h-[38px] items-center gap-3 bg-[#0B0B0C] px-5 text-[0.9rem] text-white" role="region" aria-label="Announcements">
      <span className="shrink-0 rounded-full bg-[#C8000A] px-[11px] py-[5px] font-[Montserrat,system-ui,sans-serif] text-[0.72rem] font-extrabold uppercase tracking-[0.08em]">Announcement</span>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className={`flex w-max ${paused ? '' : 'animate-[roll_52s_linear_infinite]'} motion-reduce:animate-none`}>
          {[0, 1].map((copy) => (
            <span key={copy} className="inline-flex items-center" aria-hidden={copy === 1 || undefined}>
              {ITEMS.map((item) => (
                <span key={`${copy}-${item.text}`} className="mr-14 inline-flex items-center whitespace-nowrap">
                  <b className={`mr-2.5 inline-flex h-[22px] items-center rounded-full px-2.5 font-[Montserrat,system-ui,sans-serif] text-[0.66rem] font-extrabold uppercase tracking-[0.08em] ${item.kind === 'ar' ? 'bg-[#FFD500] text-[#111]' : 'bg-[#C8000A] text-white'}`}>{item.label}</b>
                  {item.text}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <button type="button" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#55555D] text-white hover:bg-white/10" aria-label={paused ? 'Play announcements' : 'Pause announcements'} aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        <PauseIcon paused={paused} />
      </button>
    </div>
  );
}
