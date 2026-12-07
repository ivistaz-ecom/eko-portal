'use client';
import { useEffect } from 'react';

/** Signed-in employee, in the shape the design's scripts read (window.EKO_ME). *H = HTML-escaped. */
export type EkoMe = {
  id: number;
  name: string; nameH: string;
  first: string; firstH: string;
  initials: string; initialsH: string;
  email: string;
  phone: string;
  role: string;
  jobTitle: string;
  city: string;
  department: string;
  jobFunction: string;   // saved in the first-visit popup
  workLocation: string;
  photo: string;
  av: string;            // avatar HTML for the header/profile menu
  lang: string | null;   // saved preferred language (null = first sign-in)
  firstLogin: boolean;
  welcome: boolean;      // just came back from Microsoft: play the fizzy welcome
};

type Props = { me: EkoMe; css: string; scripts: string[]; body: string };

declare global {
  interface Window { EKO_ME?: EkoMe; __ekoBooted?: boolean }
}

const PREFS = (id: number) => `eko_portal_prefs_v1:${id}`;
const LIVE_LANGS = ['en', 'hi']; // the design has interface text for these two

function loadInOrder(urls: string[]) {
  // Dynamically inserted classic scripts with async=false run in insertion order,
  // exactly like the inline scripts did in the design file.
  return new Promise<void>((resolve) => {
    let left = urls.length;
    if (!left) return resolve();
    for (const src of urls) {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      const done = () => { if (--left === 0) resolve(); };
      s.onload = done;
      s.onerror = () => { console.error('[eKO] could not load', src); done(); };
      document.body.appendChild(s);
    }
  });
}

/**
 * Runs the approved eKO design (all pages, hash routes like #/about) for the signed-in
 * employee. Sign-in stays with Microsoft: the design's own sign-in screen is never shown,
 * and sign-out / language choices go to the eKO API (see public/eko/bridge.js).
 */
export default function EkoApp({ me, css, scripts, body }: Props) {
  useEffect(() => {
    if (window.__ekoBooted) return; // React dev mode mounts twice; the design must boot once
    window.__ekoBooted = true;
    window.EKO_ME = me;

    try {
      // The design gates everything behind its demo sign-in; the real gate is the server session.
      sessionStorage.setItem('eko_in', '1');
      if (me.firstLogin) {
        // First real sign-in: make sure the "first visit" popup (details, photo, language) opens.
        localStorage.removeItem('eko_onb_seen');
        localStorage.removeItem('eko_onb_later');
        sessionStorage.removeItem('eko_onb_skip');
      } else {
        // Setup already done (language saved): don't ask again on a new device or browser.
        localStorage.setItem('eko_onb_seen', '1');
      }
      const key = PREFS(me.id);
      const prefs = JSON.parse(localStorage.getItem(key) || '{}');
      if (me.lang && LIVE_LANGS.includes(me.lang)) prefs.lang = me.lang; // saved choice wins on every device
      localStorage.setItem(key, JSON.stringify(prefs));
    } catch { /* private mode: the design falls back to defaults */ }

    if (!location.hash || location.hash.startsWith('#/login')) history.replaceState(null, '', '#/home');

    loadInOrder([...scripts, '/eko/bridge.js']).then(() => {
      // Some design scripts finish their layout on window "load", which has already fired.
      window.dispatchEvent(new Event('load'));
    });
  }, [me, scripts]);

  return (
    <>
      {/* React hoists this into <head>; the page waits for it, so there is no unstyled flash. */}
      <link rel="stylesheet" href={css} precedence="eko" />
      <div className="eko-defs" dangerouslySetInnerHTML={{ __html: body }} />
      <noscript>eKO needs JavaScript turned on.</noscript>
    </>
  );
}
