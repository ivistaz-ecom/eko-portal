import type { Metadata } from 'next';
import { getPublicConfig } from '@/lib/server-api';
import { getDesign } from '@/lib/design';
import LoginForm from '@/components/LoginForm';
import './login-extra.css';

export const metadata: Metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

type Search = Promise<Record<string, string | string[] | undefined>>;

// The design's sign-in styles hang off these <html>/<body> classes. Set them before first paint.
const PAGE_CLASSES = "document.documentElement.classList.add('nh-doc6');document.body.classList.add('is-login','logo-inline');";

/** Sign-in page in the approved design (lg47). Microsoft 365 is the only way in. */
export default async function LoginPage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const one = (k: string) => (Array.isArray(sp[k]) ? sp[k]?.[0] : sp[k]) as string | undefined;
  const [config, design] = await Promise.all([getPublicConfig(), getDesign()]);

  return (
    <>
      <link rel="stylesheet" href={design.css} precedence="eko" />
      <script dangerouslySetInnerHTML={{ __html: PAGE_CLASSES }} />
      <div id="login" className="login">
        <LoginForm
          allowedDomains={config?.allowedDomains ?? []}
          idleTimeoutMinutes={config?.idleTimeoutMinutes ?? 1440}
          backendDown={!config}
          error={one('error')}
          signedOut={one('signed_out') === '1'}
          next={one('next')}
          logoUrl={design.assets.logo}
          photoUrl={design.assets.loginPhoto}
        />
      </div>
    </>
  );
}
