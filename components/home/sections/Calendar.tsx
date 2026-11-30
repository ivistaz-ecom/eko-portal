'use client';
import { useMemo, useState } from 'react';
import { Ico } from '../icons';
import { EVENTS, EV_KIND, type HomeEvent } from '@/lib/home-content';

const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parse = (s: string) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const detail = (e: HomeEvent) => `${EV_KIND[e.k][0]} · ${e.time}${e.place ? ` · ${e.place}` : ''}`;

/** "Dates That Matter": this month's grid. The card follows the day under the pointer. */
export default function Calendar() {
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const [pinned, setPinned] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const y = today.getFullYear(), m = today.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7;
  const dim = new Date(y, m + 1, 0).getDate();
  const on = (s: string) => EVENTS.filter((e) => e.d === s);
  const up = EVENTS.filter((e) => e.d >= iso(today)).slice(0, 5);
  const active = hover ?? pinned;
  const preview = active ? on(active) : up;
  const activeDate = active ? parse(active) : null;

  return (
    <div className="v20s"><div className="nhv34 mixk-cal nh-instant"><section aria-label="Calendar" className="fold f-cal rv in" id="cal"><div className="fw">
      <div className="fh l"><div className="fh-t"><span className="eyb l up">Upcoming holidays and events</span><h2 className="up" style={{ '--d': 1 }}>Dates That Matter</h2></div></div>
      <div className="cal4" onPointerLeave={() => setHover(null)}>
        <div className="wk4 up"><p className="mo">{MON[m]} {y}</p>
          <div aria-label={`${MON[m]} ${y}, pick a day`} className="mg4" role="group">
            {DOW.map((d) => <span key={d} className="hd">{d}</span>)}
            {Array.from({ length: lead }, (_, i) => <span key={`b${i}`} />)}
            {Array.from({ length: dim }, (_, i) => {
              const dt = new Date(y, m, i + 1), s = iso(dt), e = on(s);
              const cls = ['dd', s === iso(today) && 'today', dt < today && 'past', e.length && 'has', active === s && 'hot'].filter(Boolean).join(' ');
              return (
                <button key={s} type="button" className={cls} aria-pressed={pinned === s}
                  onPointerEnter={() => setHover(s)}
                  onFocus={() => setHover(s)}
                  onBlur={() => setHover((h) => (h === s ? null : h))}
                  onClick={() => setPinned((p) => (p === s ? null : s))}
                  aria-label={`${i + 1} ${MON[m]}${e.length ? `, ${e.map((x) => x.t).join(', ')}` : ', nothing scheduled'}`}>
                  <b>{i + 1}</b><span className="dts">{e.map((x) => <i key={x.t} style={{ background: EV_KIND[x.k][2] }} />)}</span>
                </button>
              );
            })}
          </div>
          <div aria-live="polite" className="evd evd59">
            {active && preview.length ? preview.map((e) => <p key={e.t}><span>On this day</span><b>{e.t}</b></p>)
              : active ? <p><span>On this day</span><b>Nothing scheduled</b></p>
              : up[0] ? <p><span>Coming up</span><b>{up[0].t}</b></p> : null}
          </div>
        </div>
        <ol className="up4 cal-live" key={active ?? 'next'}>
          {preview.length ? preview.map((e, i) => { const d = parse(e.d); return (
            <li key={e.d + e.t} className="up" style={{ '--d': i }}>
              <a href="#cal"><span className="ud"><b>{d.getDate()}</b><small>{MON[d.getMonth()].slice(0, 3)}</small></span>
                <span className="ut"><strong>{e.t}</strong><small>{detail(e)}</small></span>
                <span aria-hidden="true" className="ua"><Ico name="ext" size={20} /></span></a>
            </li>); })
            : activeDate ? (
              <li className="up" style={{ '--d': 0 }}>
                <a href="#cal"><span className="ud"><b>{activeDate.getDate()}</b><small>{MON[activeDate.getMonth()].slice(0, 3)}</small></span>
                  <span className="ut"><strong>Nothing scheduled</strong><small>{MON[activeDate.getMonth()]} {activeDate.getDate()}</small></span>
                  <span aria-hidden="true" className="ua"><Ico name="ext" size={20} /></span></a>
              </li>
            ) : null}
        </ol>
      </div>
    </div></section></div></div>
  );
}
