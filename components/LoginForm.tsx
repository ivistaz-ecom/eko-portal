'use client';
import { useEffect, useRef, useState } from 'react';
import { humanDuration } from '@/lib/duration';

type Props = {
  allowedDomains: string[];
  idleTimeoutMinutes: number;
  backendDown: boolean;
  error?: string;
  signedOut: boolean;
  next?: string;
  logoUrl: string;
  photoUrl: string;
};

function messageFor(code: string | undefined, domain: string, idle: number): string | null {
  switch (code) {
    case undefined: return null;
    case 'domain': return `Please sign in with your official ${domain ? `@${domain} ` : ''}email address.`;
    case 'cancelled': return 'Sign-in was cancelled on the Microsoft page. Try again when you’re ready.';
    case 'microsoft': return 'Microsoft couldn’t complete your sign-in (password or Authenticator check). Please try again.';
    case 'tenant': return 'This Microsoft account isn’t part of the company directory. Use your work account.';
    case 'expired_attempt': return 'That sign-in attempt took too long. Please try again.';
    case 'disabled':
    case 'account_disabled': return 'Your eKO access is turned off. Please contact the IT service desk.';
    case 'idle_timeout': return `You were signed out after ${humanDuration(idle)} without activity. Sign in again to continue.`;
    case 'session_expired': return 'Your session has ended. Please sign in again.';
    case 'server': return 'We can’t reach eKO right now. Please try again in a minute.';
    default: return 'Please sign in to continue.';
  }
}

const Alert = ({ ok, children }: { ok?: boolean; children: React.ReactNode }) => (
  <div className={`fz-alert${ok ? ' ok' : ''}`} role={ok ? 'status' : 'alert'}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={{ stroke: ok ? '#39B549' : '#e3000f', fill: 'none', strokeWidth: 2, strokeLinecap: 'round' }}>
      {ok ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></>}
    </svg>
    <span>{children}</span>
  </div>
);

const BAR = ['#F50002', '#E48040', '#F49900', '#D7B959', '#FD6310', '#6BCE7F', '#6AC6CD', '#000000', '#FFB655', '#343434'];

/**
 * The approved sign-in card (Home_v109, "lg47"). Both buttons go to Microsoft 365, where the
 * password and Microsoft Authenticator check happen. eKO never sees the password, so the
 * design's password box is left out.
 */
export default function LoginForm(p: Props) {
  const domain = p.allowedDomains[0] ?? '';
  const [email, setEmail] = useState('');
  const [remember, setRemember] = useState(true);
  const [fieldErr, setFieldErr] = useState<string | null>(null);
  const [busy, setBusy] = useState<'' | 'sso' | 'email'>('');
  const emailRef = useRef<HTMLInputElement>(null);
  const fizzRef = useRef<HTMLDivElement>(null);

  const banner = p.backendDown ? messageFor('server', domain, p.idleTimeoutMinutes) : messageFor(p.error, domain, p.idleTimeoutMinutes);

  // Rising bubbles over the photo, as in the design (made after mount so server and browser HTML match).
  useEffect(() => {
    const fz = fizzRef.current;
    if (!fz) return;
    const R = (a: number, b: number) => a + Math.random() * (b - a);
    const made: HTMLElement[] = [];
    for (let i = 0; i < 12; i++) {
      const sz = R(6, 14), dur = R(7, 13), el = document.createElement('i');
      el.style.cssText = `left:${R(6, 96)}%;width:${sz}px;height:${sz}px;--dx:${R(-24, 24)}px;animation-duration:${dur}s;animation-delay:${-R(0, dur)}s`;
      fz.appendChild(el);
      made.push(el);
    }
    return () => made.forEach((el) => el.remove());
  }, []);

  function go(withEmail?: string) {
    const q = new URLSearchParams({ remember: String(remember) });
    if (withEmail) q.set('email', withEmail);
    if (p.next) q.set('next', p.next);
    window.location.assign(`/api/auth/login?${q.toString()}`);
  }

  // Just the name is enough: "kanhu" becomes kanhu@<default domain> (the first allowed domain).
  function full(v: string): string {
    const value = v.trim().toLowerCase();
    return value && !value.includes('@') && domain ? `${value}@${domain}` : value;
  }

  function validate(v: string): string | null {
    const value = full(v);
    if (!value) return 'Enter your official email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'That doesn’t look like an email address.';
    const d = value.split('@')[1];
    if (p.allowedDomains.length && !p.allowedDomains.includes(d)) {
      return `Use your official ${p.allowedDomains.map((x) => '@' + x).join(' or ')} email address.`;
    }
    return null;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate(email);
    setFieldErr(err);
    if (err) { emailRef.current?.focus(); return; }
    setBusy('email');
    go(full(email));
  }

  return (
    <main className="lg47" aria-label="Sign in to eKO">
      <section className="lg47-form">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="fz-logo" src={p.logoUrl} alt="HCC" />
        <h1>Welcome</h1>
        <p className="fz-sub">Sign in to your account</p>

        {p.signedOut && !banner ? <Alert ok>You’ve signed out of eKO.</Alert> : null}
        {banner ? <Alert>{banner}</Alert> : null}

        <button type="button" className="fz-sso" disabled={!!busy || p.backendDown} onClick={() => { setBusy('sso'); go(); }}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
          <span>{busy === 'sso' ? 'Opening Microsoft…' : 'Continue with HCC SSO'}</span>
        </button>
        <p className="fz-or"><span>or</span></p>

        <form id="lform" onSubmit={onSubmit} noValidate>
          <div className="fz-field">
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
            <input
              ref={emailRef}
              type="text"
              inputMode="email"
              placeholder={domain ? `Email address (name@${domain})` : 'Email address'}
              title={domain ? `Your official @${domain} email` : undefined}
              aria-label="Official email address"
              autoComplete="username"
              required
              value={email}
              aria-invalid={fieldErr ? 'true' : 'false'}
              aria-describedby={fieldErr ? 'email-err' : undefined}
              onChange={(e) => { setEmail(e.target.value); if (fieldErr) setFieldErr(null); }}
            />
          </div>
          {fieldErr ? <p className="fz-err" id="email-err">{fieldErr}</p> : null}

          <button className="fz-btn" type="submit" id="msbtn" disabled={!!busy || p.backendDown}>
            <div className="gloss" />
            <span id="mstxt">{busy === 'email' ? 'Popping in…' : 'Pop In →'}</span>
          </button>
          <div className="fz-row">
            <label><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          </div>
          <p className="fz-ms">
            <span className="sq" aria-hidden="true"><i style={{ background: '#F25022' }} /><i style={{ background: '#7FBA00' }} /><i style={{ background: '#00A4EF' }} /><i style={{ background: '#FFB900' }} /></span>
            Password and Authenticator are checked by Microsoft
          </p>
        </form>
      </section>
      <section className="lg47-art" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div className="lg47-ph"><img className="lg47-img" alt="" src={p.photoUrl} /></div>
        <div className="fizz lg48-fz" id="fizz" ref={fizzRef} />
        <span className="lg47-bar">{BAR.map((c) => <i key={c} style={{ background: c }} />)}</span>
      </section>
    </main>
  );
}
