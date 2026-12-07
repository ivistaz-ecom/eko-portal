import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/server-api';
import SessionWatcher from '@/components/SessionWatcher';

export const dynamic = 'force-dynamic';

/** Every page inside (portal) needs a valid, non-idle session. The design draws its own header and footer. */
export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const me = await getCurrentUser();
  if (!me.ok) redirect(`/login?error=${me.code}`);
  return (
    <>
      <SessionWatcher />
      {children}
    </>
  );
}
