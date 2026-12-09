import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/server-api';

export const dynamic = 'force-dynamic';

/** Older first-login URL. Setup now happens in the home-page popup. */
export default async function WelcomePage() {
  const me = await getCurrentUser();
  if (!me.ok) redirect(`/login?error=${me.code}`);
  redirect('/home?welcome=1');
}
