import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/server-api';
import AnnouncementBar from '@/components/AnnouncementBar';
import FizzWelcome from '@/components/FizzWelcome';
import PortalHeader from '@/components/PortalHeader';
import SessionWatcher from '@/components/SessionWatcher';

export const dynamic = 'force-dynamic';

/** Every page inside (portal) requires a valid, non-idle session. */
export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();
  if (!me.ok) redirect(`/login?error=${me.code}`);

  const u = me.user;
  const initials = u.name.split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase();
  const welcome = (await headers()).get('x-eko-welcome') === '1';

  return (
    <div className={welcome ? 'pt pt-welcome' : 'pt'}>
      {welcome ? <FizzWelcome firstName={u.name.split(' ')[0]} /> : null}
      <SessionWatcher />
      <AnnouncementBar />
      <PortalHeader
        name={u.name}
        initials={initials}
        photoUrl={u.photoUrl}
        language={u.language}
        logoUrl={process.env.NEXT_PUBLIC_LOGO_URL || ''}
      />
      {children}
    </div>
  );
}
