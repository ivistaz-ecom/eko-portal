import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/server-api';
import FizzWelcome from '@/components/FizzWelcome';
import SessionWatcher from '@/components/SessionWatcher';

export const dynamic = 'force-dynamic';

/** Every page inside (portal) requires a valid, non-idle session. Home draws its own header and ticker. */
export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();
  if (!me.ok) redirect(`/login?error=${me.code}`);

  const u = me.user;
  const welcome = (await headers()).get('x-eko-welcome') === '1';

  return (
    <div className={welcome ? 'pt pt-welcome' : 'pt'}>
      {welcome ? <FizzWelcome firstName={u.name.split(' ')[0]} /> : null}
      <SessionWatcher />
      {children}
    </div>
  );
}
