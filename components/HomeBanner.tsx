'use client';

const TOP = [
  'Apply for leave',
  'Download a policy',
  'Raise an IT request',
  'Refer someone',
  'Find an open role',
  'Submit a claim',
];

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

const BUBBLES = [
  { l: '6%', s: 7, d: '13s', delay: '-2s', dx: '14px' },
  { l: '12%', s: 12, d: '16s', delay: '-9s', dx: '-18px' },
  { l: '18%', s: 5, d: '11s', delay: '-4s', dx: '8px' },
  { l: '24%', s: 16, d: '18s', delay: '-7s', dx: '-10px' },
  { l: '31%', s: 8, d: '14s', delay: '-1s', dx: '20px' },
  { l: '37%', s: 22, d: '20s', delay: '-12s', dx: '-16px' },
  { l: '44%', s: 6, d: '12s', delay: '-5s', dx: '6px' },
  { l: '49%', s: 11, d: '15s', delay: '-8s', dx: '-22px' },
  { l: '55%', s: 18, d: '17s', delay: '-3s', dx: '12px' },
  { l: '61%', s: 5, d: '10s', delay: '-6s', dx: '-8px' },
  { l: '67%', s: 14, d: '19s', delay: '-11s', dx: '18px' },
  { l: '73%', s: 9, d: '13s', delay: '-2.5s', dx: '-14px' },
  { l: '79%', s: 20, d: '21s', delay: '-14s', dx: '10px' },
  { l: '85%', s: 6, d: '12s', delay: '-4.5s', dx: '-6px' },
  { l: '91%', s: 13, d: '16s', delay: '-9.5s', dx: '16px' },
  { l: '96%', s: 8, d: '14s', delay: '-1.5s', dx: '-12px' },
  { l: '3%', s: 15, d: '18s', delay: '-13s', dx: '9px' },
  { l: '28%', s: 4, d: '9s', delay: '-3.2s', dx: '-4px' },
  { l: '52%', s: 10, d: '15s', delay: '-10s', dx: '22px' },
  { l: '70%', s: 7, d: '11s', delay: '-6.5s', dx: '-20px' },
  { l: '88%', s: 17, d: '19s', delay: '-8.5s', dx: '7px' },
  { l: '41%', s: 9, d: '14s', delay: '-15s', dx: '-9px' },
];

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

function todayLabel() {
  const d = new Date();
  return `${DAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** Home welcome banner. Gradient and copy only — the circular photo is not part of this layout. */
export default function HomeBanner({ firstName }: { firstName: string }) {
  return (
    <section className="hb" aria-label="Welcome">
      <div className="hb-fizz" aria-hidden="true">
        {BUBBLES.map((b) => (
          <i key={`${b.l}-${b.delay}`} style={{ left: b.l, width: b.s, height: b.s, animationDuration: b.d, animationDelay: b.delay, ['--dx' as string]: b.dx }} />
        ))}
      </div>
      <div className="hb-in">
        <span className="hb-date">{todayLabel()}</span>
        <h1>{greeting()},<br />{firstName}<b className="hb-dot" /></h1>
        <p className="hb-back">Welcome back. <b>How can we help you today?</b></p>
        <form className="hb-search" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="sr" htmlFor="hb-q">Search eKO</label>
          <svg className="hb-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input id="hb-q" type="search" placeholder="Search news, people, policies, templates, locations" />
          <button type="submit">Search</button>
        </form>
        <div className="hb-top" aria-label="Top searches">
          <span className="hb-k">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            Top searches
          </span>
          <div className="hb-pills">
            {TOP.map((label) => <button key={label} type="button">{label}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
}
