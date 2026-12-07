import type { Metadata } from 'next';
import { getCurrentUser } from '@/lib/server-api';
import { getDesign } from '@/lib/design';
import EkoApp, { type EkoMe } from '@/components/eko/EkoApp';

export const metadata: Metadata = { title: 'Home' };
export const dynamic = 'force-dynamic';

type Search = Promise<Record<string, string | string[] | undefined>>;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/**
 * Home and every other portal page (hash routes such as /home#/about) run the approved
 * design imported from Home_vNNN.html, personalised for the signed-in employee.
 */
export default async function HomePage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const me = await getCurrentUser();
  if (!me.ok) return null; // the (portal) layout has already redirected
  const u = me.user;
  const design = await getDesign();

  const first = u.name.trim().split(/\s+/)[0] || u.name;
  const initials = u.name.trim().split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase();
  const photo = u.photoUrl ?? '';
  const ekoMe: EkoMe = {
    id: u.id,
    name: u.name, nameH: esc(u.name),
    first, firstH: esc(first),
    initials, initialsH: esc(initials),
    email: u.email ?? u.username,
    phone: u.phone ?? '',
    role: [u.department, u.city].filter(Boolean).join(', '),
    jobTitle: u.jobTitle ?? '',
    city: u.city ?? '',
    department: u.department ?? '',
    jobFunction: u.jobFunction ?? '',
    workLocation: u.workLocation ?? '',
    photo,
    av: photo
      ? `<span class="avatar avph" style="background-image:url(${esc(photo)})" role="img" aria-label="${esc(u.name)}"></span>`
      : `<span class="avatar">${esc(initials)}</span>`,
    lang: u.language,
    firstLogin: !u.language,
    welcome: (Array.isArray(sp.welcome) ? sp.welcome[0] : sp.welcome) === '1',
  };

  return <EkoApp me={ekoMe} css={design.css} scripts={design.scripts} body={design.body} />;
}
