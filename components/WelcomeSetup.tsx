'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { LANGUAGES } from '@/lib/languages';
import type { EkoUser } from '@/lib/types';

const FUNCTIONS = ['Integrated Supply Chain', 'Commercial', 'Enabling Functions'];
const LOCATIONS = [
  'Bengaluru head office',
  'Gurugram corporate office',
  'Bidadi plant, Karnataka',
  'Wada plant, Maharashtra',
  'Ameenpur plant, Telangana',
  'Siddipet plant, Telangana',
  'Goblej plant, Gujarat',
  'Nemam plant, Tamil Nadu',
  'South zone office',
  'West zone office',
];

function choices(current: string | null, base: string[]) {
  const value = current?.trim();
  if (value && !base.includes(value)) return [value, ...base];
  return base;
}

const STEPS = ['Welcome message', 'Upload your photo', 'Preferred language'] as const;
const LATER_KEY = 'eko-setup-later';
const OPEN_KEY = 'eko-open-setup';

function PickList({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [box, setBox] = useState({ top: 0, left: 0, width: 0, maxHeight: 320, up: false });

  function place() {
    const r = btnRef.current?.getBoundingClientRect();
    if (!r) return;
    const width = Math.max(r.width, 240);
    const left = Math.max(12, Math.min(r.left, window.innerWidth - width - 12));
    const spaceBelow = window.innerHeight - r.bottom - 16;
    const spaceAbove = r.top - 16;
    const up = spaceBelow < 220 && spaceAbove > spaceBelow;
    setBox({
      top: up ? r.top - 6 : r.bottom + 6,
      left,
      width,
      maxHeight: Math.max(160, up ? spaceAbove : spaceBelow),
      up,
    });
  }

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      const t = e.target as Node;
      if (btnRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    }
    function onReflow() { setOpen(false); }
    document.addEventListener('mousedown', onDoc);
    window.addEventListener('resize', onReflow);
    window.addEventListener('scroll', onReflow, true);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('resize', onReflow);
      window.removeEventListener('scroll', onReflow, true);
    };
  }, [open]);

  return (
    <label>
      {label}
      <button
        ref={btnRef}
        type="button"
        className="ob-field"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => { place(); setOpen((v) => !v); }}
      >
        <span>{value || 'Select'}</span>
        <i className={open ? 'ob-chev up' : 'ob-chev'} aria-hidden="true" />
      </button>
      {open && createPortal(
        <ul
          ref={menuRef}
          className="ob-menu"
          role="listbox"
          aria-label={label}
          style={box.up
            ? { bottom: window.innerHeight - box.top, left: box.left, minWidth: box.width, maxHeight: box.maxHeight }
            : { top: box.top, left: box.left, minWidth: box.width, maxHeight: box.maxHeight }}
        >
          {options.map((opt) => (
            <li key={opt}>
              <button type="button" role="option" aria-selected={opt === value} onClick={() => { onChange(opt); setOpen(false); }}>
                <i aria-hidden="true">{opt === value ? '✓' : ''}</i>
                {opt}
              </button>
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </label>
  );
}

function initials(name: string) {
  return name.split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase() || 'eK';
}

// Survives the URL tidy that drops ?welcome=1 when the fizzy welcome finishes.
let showForThisLogin = false;

/** Setup popup on Home. For testing it opens after every sign-in, once the fizzy welcome ends. */
export default function WelcomeSetup({ user, openOnLogin }: { user: EkoUser; openOnLogin: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(openOnLogin || showForThisLogin);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<'forward' | 'back'>('forward');
  const [bodyHeight, setBodyHeight] = useState<number | undefined>(undefined);
  const bodyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [lang, setLang] = useState(user.language || 'en');
  const [fullName, setFullName] = useState(user.name);
  const [designation, setDesignation] = useState(user.jobTitle || '');
  const [fn, setFn] = useState(user.jobFunction || (FUNCTIONS.includes(user.department || '') ? user.department : '') || '');
  const [loc, setLoc] = useState(user.workLocation || (LOCATIONS.includes(user.city || '') ? user.city : '') || '');
  const [preview, setPreview] = useState<string | null>(user.photoUrl);
  const [file, setFile] = useState<File | null>(null);
  const [savedPhoto, setSavedPhoto] = useState(Boolean(user.photoUrl));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const first = (fullName.trim().split(/\s+/)[0] || user.name.split(' ')[0]);

  useEffect(() => {
    if (!openOnLogin && !showForThisLogin) return;
    showForThisLogin = true;
    sessionStorage.removeItem(LATER_KEY);
    setStep(0);
    setOpen(true);
  }, [openOnLogin]);

  useEffect(() => {
    function reopen() {
      setDir('forward');
      setErr(null);
      setStep(0);
      setOpen(true);
    }
    if (sessionStorage.getItem(OPEN_KEY) === '1') {
      sessionStorage.removeItem(OPEN_KEY);
      reopen();
    }
    window.addEventListener(OPEN_KEY, reopen);
    return () => window.removeEventListener(OPEN_KEY, reopen);
  }, []);

  useLayoutEffect(() => {
    const el = bodyRef.current;
    const stage = stageRef.current;
    if (!el || !stage) return;
    const next = el.offsetHeight;
    const current = stage.getBoundingClientRect().height;
    if (Math.abs(current - next) < 1) {
      setBodyHeight(next);
      return;
    }
    stage.style.height = `${current}px`;
    const frame = requestAnimationFrame(() => setBodyHeight(next));
    return () => cancelAnimationFrame(frame);
  }, [step, err]);

  function go(to: number) {
    setDir(to > step ? 'forward' : 'back');
    setStep(to);
  }

  function later() {
    showForThisLogin = false;
    sessionStorage.setItem(LATER_KEY, '1');
    setOpen(false);
  }

  function onPhoto(f: File | undefined) {
    if (!f) return;
    if (!f.type.startsWith('image/')) { setErr('Please choose a photo.'); return; }
    setErr(null);
    setFile(f);
    setPreview((prev) => {
      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
      return URL.createObjectURL(f);
    });
  }

  async function removePhoto() {
    setErr(null);
    setPreview((prev) => {
      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
      return null;
    });
    setFile(null);
    if (!savedPhoto) return;
    setBusy(true);
    const r = await fetch('/api/users/me/photo', { method: 'DELETE' });
    setBusy(false);
    if (r.status === 401) { window.location.assign('/login?error=session_expired'); return; }
    if (!r.ok) {
      setErr('We couldn’t remove that photo. Please try again.');
      setPreview(user.photoUrl);
      return;
    }
    setSavedPhoto(false);
    router.refresh();
  }

  async function upload() {
    if (!file) return true;
    const body = new FormData();
    body.append('file', file);
    const r = await fetch('/api/users/me/photo', { method: 'POST', body });
    if (r.status === 401) { window.location.assign('/login?error=session_expired'); return false; }
    if (!r.ok) { setErr('We couldn’t save that photo. Please try another one.'); return false; }
    setFile(null);
    setSavedPhoto(true);
    return true;
  }

  async function saveDetails() {
    const name = fullName.trim();
    if (!name) { setErr('Please enter your full name.'); return false; }
    const r = await fetch('/api/users/me/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, designation: designation.trim(), function: fn, location: loc }),
    });
    if (r.status === 401) { window.location.assign('/login?error=session_expired'); return false; }
    if (!r.ok) { setErr('We couldn’t save those details. Please try again.'); return false; }
    return true;
  }

  async function finish() {
    setBusy(true);
    setErr(null);
    const r = await fetch('/api/users/me/language', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: lang }),
    });
    setBusy(false);
    if (r.status === 401) { window.location.assign('/login?error=session_expired'); return; }
    if (!r.ok) { setErr('We couldn’t save that language. Please try again.'); return; }
    showForThisLogin = false;
    sessionStorage.removeItem(LATER_KEY);
    setOpen(false);
    router.refresh();
  }

  async function next() {
    setErr(null);
    if (step === 0) {
      setBusy(true);
      const ok = await saveDetails();
      setBusy(false);
      if (!ok) return;
    }
    if (step === 1) {
      setBusy(true);
      const ok = await upload();
      setBusy(false);
      if (!ok) return;
    }
    if (step < 2) go(step + 1);
    else finish();
  }

  function skip() {
    if (step < 2) go(step + 1);
    else later();
  }

  if (!open) return null;

  return (
    <div className="ob-shade" role="presentation">
      <section className="ob" role="dialog" aria-modal="true" aria-labelledby="ob-title">
        <div className="ob-tracks" aria-hidden="true">
          {STEPS.map((label, i) => <i key={label} className={i < step ? 'done' : i === step ? 'now' : ''} />)}
          <b className="ob-pill" style={{ left: `${(step + 0.5) * 33.333}%` }}>{STEPS[step]}</b>
        </div>

        <div className="ob-stage" ref={stageRef} style={bodyHeight ? { height: bodyHeight } : undefined}>
        <div key={`${step}-${dir}`} ref={bodyRef} className={`ob-body ${dir}`}>
        {step === 0 && (
          <>
            <h2 id="ob-title">Welcome to eKO, {first}</h2>
            <p>Signed in with your HCCB single sign on. Check your details so we show the right news, holidays and local events.</p>
            <div className="ob-grid">
              <label>Full name<input value={fullName} maxLength={255} onChange={(e) => setFullName(e.target.value)} /></label>
              <label>Designation<input value={designation} maxLength={160} placeholder="Designation" onChange={(e) => setDesignation(e.target.value)} /></label>
              <PickList label="Function" value={fn} options={choices(user.department, FUNCTIONS)} onChange={setFn} />
              <PickList label="Location" value={loc} options={choices(user.city, LOCATIONS)} onChange={setLoc} />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 id="ob-title">Add a photo</h2>
            <p>A clear face photo helps colleagues find and recognise you. You can add it later.</p>
            <div className="ob-photo">
              <span className="ob-av">
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="" />
                ) : initials(user.name)}
              </span>
              {preview ? (
                <span className="ob-photo-actions">
                  <label className="ob-choose">
                    Edit
                    <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
                  </label>
                  <button type="button" className="ob-choose ob-delete" onClick={removePhoto} disabled={busy}>Delete</button>
                </span>
              ) : (
                <label className="ob-choose">
                  + Choose a photo
                  <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
                </label>
              )}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 id="ob-title">Choose your language</h2>
            <p>{LANGUAGES.length} languages are planned. English and Hindi are ready.</p>
            <div className="ob-langs" role="radiogroup" aria-label="Language">
              {LANGUAGES.map((l) => (
                <button key={l.id} type="button" role="radio" aria-checked={lang === l.id} className="ob-lang" onClick={() => setLang(l.id)}>
                  {lang === l.id ? <i className="ob-tick" aria-hidden="true">✓</i> : <i className="ob-globe" aria-hidden="true" />}
                  <span lang={l.id}>{l.name}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {err ? <p className="ob-err" role="alert">{err}</p> : null}
        </div>
        </div>

        <div className="ob-foot">
          <div className="ob-links">
            <button type="button" className="ob-link" onClick={skip} disabled={busy}>Skip</button>
            <button type="button" className="ob-link" onClick={later} disabled={busy}>Remind me later</button>
          </div>
          <div className="ob-actions">
            {step > 0 ? <button type="button" className="ob-back" onClick={() => go(step - 1)} disabled={busy}>Back</button> : null}
            <button type="button" className="ob-go" onClick={step === 2 ? finish : next} disabled={busy}>
              {busy ? 'Saving…' : step === 2 ? 'Finish →' : 'Continue →'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
