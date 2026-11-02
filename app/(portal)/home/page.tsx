import type { Metadata } from 'next';
import { getCurrentUser } from '@/lib/server-api';
import HomeBanner from '@/components/HomeBanner';
import WelcomeSetup from '@/components/WelcomeSetup';
import { languageName } from '@/lib/languages';
import { humanDuration } from '@/lib/duration';

export const metadata: Metadata = { title: 'Home' };
export const dynamic = 'force-dynamic';

type Search = Promise<Record<string, string | string[] | undefined>>;

/** Placeholder home: confirms sign-in and shows what was saved. The portal UI is the next build step. */
export default async function HomePage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const fromLogin = (Array.isArray(sp.welcome) ? sp.welcome[0] : sp.welcome) === '1';
  const me = await getCurrentUser();
  if (!me.ok) return null; // layout already redirects
  const u = me.user;
  const rows: [string, string | null][] = [
    ['Name', u.name],
    ['Username', u.username],
    ['Email', u.email],
    ['Phone', u.phone],
    ['Language', languageName(u.language)],
    ['Function', u.jobFunction],
    ['Location', u.workLocation],
    ['City', u.city],
    ['Department', u.department],
    ['Job title', u.jobTitle],
    ['Role', u.role.replace('_', ' ')],
    ['Login key (Entra object ID)', u.loginKey],
  ];

  return (
    <>
    <WelcomeSetup user={u} openOnLogin={fromLogin} />
    <HomeBanner firstName={u.name.split(' ')[0]} />
    <main className="pt-main">
      <h1>Hello, {u.name.split(' ')[0]}</h1>
      <section className="pt-card" aria-labelledby="profile-h">
        <h2 id="profile-h">Your eKO profile</h2>
        <dl className="pt-dl">
          {rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v || '—'}</dd></div>
          ))}
        </dl>
      </section>
      <p className="pt-muted">
        For your security, eKO signs you out after {humanDuration(me.session.idleTimeoutMinutes)} without activity.
      </p>
    </main>
    </>
  );
}
