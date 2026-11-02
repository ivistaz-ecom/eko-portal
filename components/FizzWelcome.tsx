'use client';
import { useLayoutEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const PRE_HOLD = 10000;
const LINES = [
  'Catch up with the top highlights',
  'Your holiday calendar, by location',
  'Shortcuts to HR, IT, leave and payslips',
  'Find your people across plants and functions',
  'Your toolkit, from day one',
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

/** Full-screen fizzy welcome from the approved sign-in transition. Home stays covered until it wipes away. */
export default function FizzWelcome({ firstName }: { firstName: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [live, setLive] = useState(true);

  useLayoutEffect(() => {
    const ov = document.getElementById('eko-welcome');
    const tidy = () => router.replace(pathname, { scroll: false });
    const revealHome = () => document.querySelector('.pt')?.classList.remove('pt-welcome');
    if (!ov) { revealHome(); tidy(); return; }

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      revealHome();
      setLive(false);
      tidy();
      return;
    }

    const H = window.innerHeight;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    ov.querySelectorAll(':scope > i').forEach((n) => n.remove());
    const c = ov.querySelector('.c') as HTMLElement;
    const bar = ov.querySelector('.fz-bar span') as HTMLElement;
    const lines = [...ov.querySelectorAll('.fz-rot span')];
    const skip = ov.querySelector('.fz-skip') as HTMLButtonElement;

    for (let i = 0; i < 70; i++) {
      const b = document.createElement('i');
      const sz = rnd(5, 26);
      b.style.cssText = `left:${rnd(0, 100)}%;width:${sz}px;height:${sz}px`;
      ov.appendChild(b);
      b.animate(
        [{ transform: 'translate(0,0) scale(.6)', opacity: 0 }, { opacity: 1, offset: 0.15 }, { transform: `translate(${rnd(-60, 60)}px,${-(H + 120)}px) scale(1)`, opacity: 0.9 }],
        { duration: rnd(2600, 5200), delay: rnd(0, 2400), iterations: Infinity, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' },
      );
    }

    let x = window.innerWidth * 0.3;
    let y = window.innerHeight * 0.72;
    try {
      const saved = sessionStorage.getItem('eko-zoom-from');
      if (saved) {
        const [sx, sy] = saved.split(',').map(Number);
        if (Number.isFinite(sx) && Number.isFinite(sy)) { x = sx; y = sy; }
        sessionStorage.removeItem('eko-zoom-from');
      }
    } catch { /* ignore */ }
    const W = window.innerWidth;
    const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40;
    ov.style.clipPath = `circle(0px at ${x}px ${y}px)`;
    ov.animate(
      [{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }],
      { duration: 680, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' },
    );
    c.animate(
      [{ transform: 'scale(.55) translateY(20px)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 1 }],
      { duration: 620, delay: 360, easing: 'cubic-bezier(.2,.8,.2,1.2)', fill: 'both' },
    );
    bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: PRE_HOLD - 600, delay: 600, easing: 'linear', fill: 'both' });

    let li = 0;
    const rot = window.setInterval(() => {
      lines[li]?.classList.remove('on');
      li = (li + 1) % lines.length;
      lines[li]?.classList.add('on');
    }, 2000);

    let ended = false;
    let tm = 0;
    const end = () => {
      if (ended) return;
      ended = true;
      window.clearInterval(rot);
      window.clearTimeout(tm);
      revealHome();
      c.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) scale(.96)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
      ov.style.clipPath = 'none';
      const a = ov.animate(
        [{ transform: 'translateY(0)', borderRadius: '0px' }, { transform: 'translateY(-112%)', borderRadius: '0px 0px 50% 50% / 0px 0px 180px 180px' }],
        { duration: 820, delay: 120, easing: 'cubic-bezier(.75,0,.25,1)', fill: 'forwards' },
      );
      a.onfinish = () => { setLive(false); tidy(); };
    };
    tm = window.setTimeout(end, PRE_HOLD);
    skip.addEventListener('click', end);

    return () => {
      ended = true;
      window.clearInterval(rot);
      window.clearTimeout(tm);
      skip.removeEventListener('click', end);
    };
    // Play once on arrival. Dropping ?welcome=1 must not restart it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!live) return null;

  return (
    <>
    <style>{'.pt-welcome>:not(#eko-welcome){visibility:hidden}'}</style>
    <div
      className="fzt"
      id="eko-welcome"
      role="dialog"
      aria-label="Welcome to eKO"
      style={{ position: 'fixed', inset: 0, zIndex: 600, clipPath: 'circle(0px at 30% 72%)', background: 'linear-gradient(160deg,#F50002 0%,#FD6310 36%,#B49D73 60%,#6BCE7F 84%,#6AC6CD 100%)' }}
    >
      <div className="glow" />
      <div className="c" style={{ opacity: 0 }}>
        <div className="w">eKO<b /></div>
        <div className="s">{greeting()}, {firstName}. Welcome to eKO.</div>
        <p className="fz-p">One place for news, people, brands and the everyday tools that keep HCCB moving.</p>
        <div className="fz-rot" aria-live="polite">
          {LINES.map((line, i) => <span key={line} className={i === 0 ? 'on' : ''}>{line}</span>)}
        </div>
        <div className="fz-bar" aria-hidden="true"><span /></div>
        <button type="button" className="fz-skip">Skip →</button>
      </div>
    </div>
    </>
  );
}
