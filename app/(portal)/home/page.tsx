import type { Metadata } from 'next';
import { getCurrentUser } from '@/lib/server-api';
import WelcomeSetup from '@/components/WelcomeSetup';
import HomeClient from '@/components/home/HomeClient';
import Ticker from '@/components/home/sections/Ticker';
import Header from '@/components/home/sections/Header';
import Rail from '@/components/home/sections/Rail';
import Hero from '@/components/home/sections/Hero';
import NewsDeck from '@/components/home/sections/NewsDeck';
import LeaderLens from '@/components/home/sections/LeaderLens';
import Calendar from '@/components/home/sections/Calendar';
import Highlights from '@/components/home/sections/Highlights';
import Toolkit from '@/components/home/sections/Toolkit';
import ResourceGroups from '@/components/home/sections/ResourceGroups';
import FindPeople from '@/components/home/sections/FindPeople';
import NewJoiners from '@/components/home/sections/NewJoiners';
import Conveyor from '@/components/home/sections/Conveyor';
import RefreshCorner from '@/components/home/sections/RefreshCorner';
import Brands from '@/components/home/sections/Brands';
import IndiaMap from '@/components/home/sections/IndiaMap';
import Footer from '@/components/home/sections/Footer';
import Floating from '@/components/home/sections/Floating';
import './home.css';

export const metadata: Metadata = { title: 'Home' };
export const dynamic = 'force-dynamic';

type Search = Promise<Record<string, string | string[] | undefined>>;

const TZ = 'Asia/Kolkata';

function greetingFor(now: Date) {
  const h = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hourCycle: 'h23', timeZone: TZ }).format(now));
  if (h < 12) return 'good morning!';
  if (h < 17) return 'good afternoon!';
  return 'good evening!';
}

/** Home: the approved Home_v107 design, filled with the signed-in employee's details. */
export default async function HomePage({ searchParams }: { searchParams: Search }) {
  const sp = await searchParams;
  const fromLogin = (Array.isArray(sp.welcome) ? sp.welcome[0] : sp.welcome) === '1';
  const me = await getCurrentUser();
  if (!me.ok) return null; // the layout already redirects
  const u = me.user;
  const firstName = u.name.split(/\s+/)[0];
  const initials = u.name.split(/\s+/).map((s) => s[0]).slice(0, 2).join('').toUpperCase();
  const now = new Date();
  const dateLabel = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ }).format(now).replace(/^(\w+) /, '$1, ');
  const greeting = greetingFor(now);

  return (
    <div id="eko-home">
      <WelcomeSetup user={u} openOnLogin={fromLogin} />
      <a className="skip-link" href="#main">Skip to content</a>
      <Ticker />
      <Header firstName={firstName} initials={initials} />
      <div className="side-scrim" />
      <div className="shell">
        <Rail />
        <main id="main" className="home4" tabIndex={-1}>
          <div className="nhmix curvy">
            <Hero firstName={firstName} initials={initials} dateLabel={dateLabel} greeting={greeting} />
            <NewsDeck />
            <LeaderLens />
            <Calendar />
            <Highlights />
            <Toolkit />
            <ResourceGroups />
            <FindPeople />
            <NewJoiners />
            <Conveyor />
            <RefreshCorner />
            <Brands />
            <IndiaMap />
          </div>
        </main>
      </div>
      <Footer />
      <Floating />
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="ekoGrad" gradientUnits="userSpaceOnUse" x1="2" y1="4" x2="22" y2="20">
            <stop offset="0" stopColor="#F50002" /><stop offset=".34" stopColor="#FD6310" /><stop offset=".56" stopColor="#FFB655" />
            <stop offset=".84" stopColor="#6BCE7F" /><stop offset="1" stopColor="#6AC6CD" />
          </linearGradient>
        </defs>
      </svg>
      <HomeClient language={u.language} />
    </div>
  );
}
