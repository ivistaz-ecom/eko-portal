'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname, useRouter } from 'next/navigation';
import AccessibilityDrawer from '@/components/AccessibilityDrawer';
import { LANGUAGES } from '@/lib/languages';

type Item = { t: string; d: string; icon: IconName };
type Nav = { id: string; t: string; href: string; icon: IconName; d?: string; items?: Item[] };

const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.3 3 14.7 0 18"/><path d="M12 3c-3 3.3-3 14.7 0 18"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.6 0 4.5 1.8 4.5 4.5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  book: '<path d="M5 4h13a1 1 0 0 1 1 1v14H6a1 1 0 0 0-1 1z"/><path d="M5 4v16"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  sparkle: '<path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  mega: '<path d="M4 10v4l12 5V5z"/><path d="M16 8.5a4 4 0 0 1 0 7"/><path d="M6 14l1 5"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  userplus: '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4.4 3.1-7 7-7 1.6 0 3 .4 4.2 1.2"/><path d="M18 14v6M15 17h6"/>',
  wallet: '<path d="M4 7a2 2 0 0 1 2-2h11v4"/><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M16 13.5h4"/>',
  rupee: '<path d="M7 4h11M7 8.5h11M9.5 4c5 0 5 9 0 9H7l8 7"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2.5l2.2 11h10.6l2-8H6.6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18M7 15h3"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9"/><path d="M16 7l3 3"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  ext: '<path d="M8 16L17 7"/><path d="M9 7h8v8"/>',
  access: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.2"/><path d="M7.5 10.5l4.5 1 4.5-1"/><path d="M12 11.5v3.5l-2.5 4"/><path d="M12 15l2.5 4"/>',
} as const;

type IconName = keyof typeof IC;

const NAV: Nav[] = [
  { id: 'home', t: 'Home', href: '/home', icon: 'home' },
  { id: 'our', t: 'Our HCCB', href: '/home', icon: 'building', d: 'Who we are, what we do and the story behind HCCB.', items: [
    { t: 'About us', icon: 'building', d: 'Our story, corporate video, journey and milestones' },
    { t: 'Who we are', icon: 'target', d: 'Mission, values and behaviours' },
    { t: 'What we do', icon: 'sparkle', d: 'How we work, end to end' },
  ] },
  { id: 'lead', t: 'Our Leadership', href: '/home', icon: 'users', d: 'The people steering HCCB.', items: [
    { t: 'Organisation structure', icon: 'grid', d: 'The full branch tree, CEO to every team' },
    { t: 'Leadership team', icon: 'users', d: 'Photo, name and designation' },
    { t: 'Message from the leaders', icon: 'mega', d: 'The monthly message' },
  ] },
  { id: 'func', t: 'Functions', href: '/home', icon: 'grid', d: 'Three groups, one HCCB.', items: [
    { t: 'Integrated Supply Chain', icon: 'building', d: 'Factories, procurement and operations' },
    { t: 'Commercial', icon: 'briefcase', d: 'Commercial and Modern Trade' },
    { t: 'Enabling Functions', icon: 'doc', d: 'Legal, PACs, Finance, HR and Digital' },
  ] },
  { id: 'brand', t: 'Brand Assets', href: '/home', icon: 'image', d: 'Everything to represent HCCB with confidence.', items: [
    { t: 'Logos, fonts, colours and guidelines', icon: 'target', d: 'Official logos, fonts, colour palettes and brand guidelines' },
    { t: 'PowerPoint, Word and letterhead templates', icon: 'doc', d: 'Corporate PowerPoint templates, Word headers and letterheads' },
    { t: 'Email signature generator', icon: 'mail', d: 'Official email signature generator or standard template' },
    { t: 'Virtual backgrounds', icon: 'image', d: 'Teams and Zoom meeting backgrounds' },
    { t: 'Brand Ambassador Program', icon: 'award', d: 'Become a brand ambassador' },
    { t: 'Social media guidelines', icon: 'share', d: 'How to share HCCB updates on LinkedIn safely' },
  ] },
  { id: 'kit', t: 'Toolkit', href: '/home', icon: 'briefcase', d: 'Everything from your induction, and the guides you need after.', items: [
    { t: 'Induction videos', icon: 'play', d: 'Watch the induction call again' },
    { t: 'Induction documents and assets', icon: 'doc', d: 'Handbook, policies, templates and checklists' },
    { t: 'Welcome message', icon: 'mega', d: 'A welcome from our CEO and CHRO' },
    { t: 'Know your acronyms', icon: 'book', d: 'HCCB, ISC, ERG and more' },
    { t: 'Plan a market or factory visit', icon: 'pin', d: 'Six steps, plus every address' },
  ] },
];

type Leaf = { t: string; icon: IconName; ext?: boolean };
type Group = { id: string; label: string; icon: IconName; tone: 'soft' | 'red' | 'green' | 'orange' | 'yellow' | 'teal'; items: Leaf[] };

const TONE = {
  soft: { box: 'bg-[#F8F8FA] text-[#111]', tint: 'bg-[#F8F8FA]' },
  red: { box: 'bg-[#C8000A] text-white', tint: 'bg-[color-mix(in_srgb,#F40009_11%,white)]' },
  green: { box: 'bg-[#39B549] text-[#111]', tint: 'bg-[color-mix(in_srgb,#39B549_14%,white)]' },
  orange: { box: 'bg-[#FBB70F] text-[#111]', tint: 'bg-[color-mix(in_srgb,#FBB70F_18%,white)]' },
  yellow: { box: 'bg-[#FFD500] text-[#111]', tint: 'bg-[color-mix(in_srgb,#FFD500_22%,white)]' },
  teal: { box: 'bg-[#1BA8A0] text-[#111]', tint: 'bg-[color-mix(in_srgb,#1BA8A0_14%,white)]' },
} as const;

const SECTIONS: Group[] = [
  { id: 'our', label: 'Our HCCB', icon: 'building', tone: 'soft', items: [
    { t: 'About us', icon: 'building' },
    { t: 'Who we are', icon: 'target' },
    { t: 'What we do', icon: 'sparkle' },
  ] },
  { id: 'lead', label: 'Our Leadership', icon: 'users', tone: 'soft', items: [
    { t: 'Organisation structure', icon: 'grid' },
    { t: 'Leadership team', icon: 'users' },
    { t: 'Message from the leaders', icon: 'mega' },
  ] },
  { id: 'func', label: 'Functions', icon: 'grid', tone: 'soft', items: [
    { t: 'Integrated Supply Chain', icon: 'building' },
    { t: 'Commercial', icon: 'briefcase' },
    { t: 'Enabling Functions', icon: 'doc' },
  ] },
  { id: 'brand', label: 'Brand Assets', icon: 'image', tone: 'soft', items: [
    { t: 'Logos, fonts, colours and guidelines', icon: 'target' },
    { t: 'PowerPoint, Word and letterhead templates', icon: 'doc' },
    { t: 'Email signature generator', icon: 'mail' },
    { t: 'Virtual backgrounds', icon: 'image' },
    { t: 'Brand Ambassador Program', icon: 'award' },
    { t: 'Social media guidelines', icon: 'share' },
  ] },
  { id: 'kit', label: 'Toolkit', icon: 'briefcase', tone: 'soft', items: [
    { t: 'Induction videos', icon: 'play' },
    { t: 'Induction documents and assets', icon: 'doc' },
    { t: 'Welcome message', icon: 'mega' },
    { t: 'Know your acronyms', icon: 'book' },
    { t: 'Plan a market or factory visit', icon: 'pin' },
  ] },
];

const DEPTS: Group[] = [
  { id: 'hr', label: 'HR', icon: 'users', tone: 'red', items: [
    { t: 'HR policies', icon: 'doc' },
    { t: 'Third party HR portals', icon: 'link', ext: true },
    { t: 'Visitor management', icon: 'userplus', ext: true },
    { t: 'Internal job portal', icon: 'briefcase', ext: true },
    { t: 'Employee referral', icon: 'users' },
  ] },
  { id: 'fin', label: 'Finance, procurement and compliance', icon: 'wallet', tone: 'green', items: [
    { t: 'Finance corner', icon: 'rupee' },
    { t: 'Procurement', icon: 'cart' },
    { t: 'Compliance policies', icon: 'shield' },
  ] },
  { id: 'conv', label: 'Conveyance and utilities', icon: 'card', tone: 'orange', items: [
    { t: 'Conveyance', icon: 'card' },
    { t: 'Utilities', icon: 'key' },
  ] },
  { id: 'learn', label: 'Learning and external sites', icon: 'cap', tone: 'yellow', items: [
    { t: 'Learning and development site', icon: 'cap', ext: true },
    { t: 'Work That Matters', icon: 'target', ext: true },
  ] },
  { id: 'comm', label: 'Community', icon: 'chat', tone: 'teal', items: [
    { t: 'Employee resource groups (Viva Engage)', icon: 'chat', ext: true },
  ] },
  { id: 'sup', label: 'Support', icon: 'chat', tone: 'red', items: [
    { t: 'Contact support', icon: 'chat' },
    { t: 'IT Support ticket', icon: 'monitor' },
    { t: 'HR Helpdesk', icon: 'users' },
    { t: 'Give feedback', icon: 'mail' },
  ] },
];

const BUBS = [
  { l: '8%', s: 5, d: '6.5s', delay: '-1s', dx: '8px' },
  { l: '28%', s: 8, d: '8s', delay: '-3s', dx: '-6px' },
  { l: '46%', s: 4, d: '5.5s', delay: '-2s', dx: '4px' },
  { l: '62%', s: 7, d: '7.2s', delay: '-4s', dx: '-8px' },
  { l: '78%', s: 5, d: '6s', delay: '-0.5s', dx: '6px' },
  { l: '90%', s: 9, d: '9s', delay: '-5s', dx: '-4px' },
];

function GroupList({ groups, openId, onToggle }: { groups: Group[]; openId: string | null; onToggle: (id: string) => void }) {
  return groups.map((g) => {
    const on = openId === g.id;
    const tone = TONE[g.tone];
    return (
      <div key={g.id}>
        <button type="button" className={`flex w-full items-center gap-3 rounded-[20px] py-1.5 pl-1.5 pr-2.5 text-left text-[0.9rem] font-bold transition-colors duration-200 ${on ? tone.tint : 'hover:bg-[#F8F8FA]'}`} aria-expanded={on} onClick={() => onToggle(g.id)}>
          <span className={`grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[14px] ${tone.box}`}><Ico name={g.icon} size={20} /></span>
          <span className="min-w-0 flex-1 leading-tight">{g.label}</span>
          <Ico name="down" size={16} className={`text-[#5B5B63] transition-transform duration-300 ease-[cubic-bezier(.2,.7,.2,1)] ${on ? 'rotate-180' : ''}`} />
        </button>
        <div className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(.2,.7,.2,1)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <div className={`flex flex-col gap-0.5 pb-2.5 pl-[26px] pt-1 transition duration-300 ${on ? 'translate-y-0 opacity-100 delay-75' : '-translate-y-1.5 opacity-0'}`}>
              {g.items.map((item) => (
                <button key={item.t} type="button" className="sgl-link flex w-full items-center gap-2.5 rounded-[14px] py-1.5 pl-6 pr-2.5 text-left text-[0.86rem] font-medium leading-snug text-[#151517] hover:bg-[#F8F8FA] hover:[&>span]:bg-white">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[10px] bg-[#F8F8FA] text-[#C8000A]"><Ico name={item.icon} size={16} /></span>
                  <span className="min-w-0 flex-1">{item.t}</span>
                  {item.ext ? <Ico name="ext" size={13} className="text-[#5B5B63]" /> : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  });
}

function SideMenu({ open, home, onClose, onA11y }: { open: boolean; home: boolean; onClose: () => void; onA11y: () => void }) {
  const [grp, setGrp] = useState<string | null>(null);
  const main = [
    { id: 'home', t: 'Home', icon: 'home' as IconName, href: '/home', current: home },
    { id: 'our', t: 'Our HCCB', icon: 'building' as IconName },
    { id: 'lead', t: 'Our Leadership', icon: 'users' as IconName },
    { id: 'func', t: 'Functions', icon: 'grid' as IconName },
    { id: 'brand', t: 'Brand Assets', icon: 'image' as IconName },
    { id: 'kit', t: 'Toolkit', icon: 'briefcase' as IconName },
  ];
  return (
    <>
      <div className={`fixed inset-0 z-[80] bg-[rgba(10,10,12,.45)] backdrop-blur-[2px] transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} onClick={onClose} />
      <aside className={`fixed bottom-2.5 left-2.5 top-2.5 z-[90] flex w-[min(330px,calc(100vw-40px))] flex-col overflow-hidden rounded-[32px] border border-[#E8E8EC] bg-white px-3 py-3.5 text-[#151517] shadow-[0_18px_40px_rgba(11,11,12,.16)] transition-transform duration-[400ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${open ? 'translate-x-0' : 'pointer-events-none -translate-x-[calc(100%+24px)]'}`} aria-label="Menu" aria-hidden={!open} inert={!open}>
        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
        <div className="flex items-center gap-2 px-2.5 pb-2.5 pt-1">
          <span className="flex-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[#5B5B63]">Menu</span>
          <button type="button" className="grid h-8 w-8 place-items-center rounded-full bg-[#F8F8FA] text-[#151517] transition-transform duration-300 hover:bg-[#F1F1F3]" aria-label="Close menu" onClick={onClose}><Ico name="x" size={18} /></button>
        </div>
        <nav className="flex flex-col gap-0.5 pb-1.5" aria-label="Main">
          {main.map((m) => m.href ? (
            <a key={m.id} href={m.href} aria-current={m.current ? 'page' : undefined} className={`flex items-center gap-3 rounded-2xl px-2.5 py-[9px] text-[0.92rem] font-bold ${m.current ? 'bg-[#151517] text-white!' : 'hover:bg-[#F8F8FA]'}`} onClick={onClose}>
              <span className="grid h-7 w-7 place-items-center"><Ico name={m.icon} size={18} /></span>{m.t}
            </a>
          ) : (
            <button key={m.id} type="button" className="flex w-full items-center gap-3 rounded-2xl px-2.5 py-[9px] text-left text-[0.92rem] font-bold hover:bg-[#F8F8FA]" onClick={() => setGrp(grp === m.id ? null : m.id)}>
              <span className="grid h-7 w-7 place-items-center"><Ico name={m.icon} size={18} /></span>{m.t}
            </button>
          ))}
        </nav>
        <GroupList groups={SECTIONS} openId={grp} onToggle={(id) => setGrp(grp === id ? null : id)} />
        <p className="px-2.5 pb-2 pt-3.5 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[#5B5B63]">All departments & tools</p>
        <GroupList groups={DEPTS} openId={grp} onToggle={(id) => setGrp(grp === id ? null : id)} />
        </div>
        <div className="relative mt-3 shrink-0 overflow-hidden rounded-[26px] p-4 text-white" style={{ background: 'linear-gradient(96.24deg,#F50002 1.06%,#FD6310 33.64%,#B49D73 55.91%,#6BCE7F 83.77%,#6AC6CD 99.99%)' }}>
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(120px_90px_at_85%_10%,rgba(255,255,255,.35),transparent_70%)]" />
          {BUBS.map((b) => (
            <i key={b.l} className="pointer-events-none absolute -bottom-3 rounded-full border-[1.5px] border-white/70" style={{ left: b.l, width: b.s, height: b.s, ['--dx' as string]: b.dx, animation: `fzob ${b.d} linear ${b.delay} infinite` }} />
          ))}
          <strong className="relative block font-[Montserrat,system-ui,sans-serif] text-[0.98rem] font-extrabold [text-shadow:0_1px_2px_rgba(0,0,0,.2)]">Make eKO yours</strong>
          <p className="relative mb-2.5 mt-0.5 text-[0.78rem] [text-shadow:0_1px_2px_rgba(0,0,0,.2)]">Text size and contrast.</p>
          <button type="button" className="relative grid h-[38px] w-full place-items-center rounded-[14px] bg-white/90 text-[#111] hover:bg-white" aria-label="Accessibility settings" onClick={() => { onClose(); onA11y(); }}><Ico name="access" size={18} /></button>
        </div>
      </aside>
    </>
  );
}

function Ico({ name, size = 18, grad = false, className = '' }: { name: IconName; size?: number; grad?: boolean; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${grad ? 'stroke-[url(#ekoGrad)] [stroke-width:2.2] group-hover:stroke-white!' : ''} ${className}`} fill="none" stroke={grad ? undefined : 'currentColor'} strokeWidth={grad ? undefined : 1.9} strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: IC[name] }} />
  );
}

export default function PortalHeader({
  name, initials, photoUrl, language, logoUrl,
}: {
  name: string;
  initials: string;
  photoUrl: string | null;
  language: string | null;
  logoUrl: string;
}) {
  const path = usePathname();
  const router = useRouter();
  const home = path === '/home';
  const first = name.split(' ')[0];
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [a11y, setA11y] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const langName = LANGUAGES.find((l) => l.id === language)?.name ?? 'English';

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    let raf = 0;
    let solidNow = !home;
    const apply = () => {
      const y = window.scrollY;
      const reduce = document.body.classList.contains('nomotion');
      const p = !home ? 1 : reduce ? (y > 24 ? 1 : 0) : Math.min(1, Math.max(0, (y - 8) / 140));
      el.style.setProperty('--p', p.toFixed(3));
      const nextSolid = !home || p > 0.55;
      el.dataset.nav = nextSolid ? '0' : '1';
      if (nextSolid !== solidNow) {
        const became = nextSolid && !solidNow;
        solidNow = nextSolid;
        setScrolled(nextSolid);
        if (became) setOpen(null);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [home]);

  useEffect(() => { setReady(true); }, []);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('[data-menu]')) setOpen(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [menu]);

  async function signOut() {
    setBusy(true);
    const r = await fetch('/api/auth/logout', { method: 'POST' }).catch(() => null);
    const body = r ? await r.json().catch(() => ({})) : {};
    window.location.assign(body.redirect || '/login?signed_out=1');
  }

  async function chooseLanguage(id: string) {
    setOpen(null);
    if (id === language) return;
    const live = LANGUAGES.find((l) => l.id === id)?.live;
    if (!live) return;
    await fetch('/api/users/me/language', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language: id }) });
    router.refresh();
  }

  const tool = 'eko-tool inline-flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-semibold';

  return (
    <header ref={bar} data-nav={home ? '1' : '0'} className="eko-hdr sticky top-0 z-40" style={{ ['--p' as string]: home ? 0 : 1 }}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="ekoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="1%" stopColor="#F50002" />
            <stop offset="34%" stopColor="#FD6310" />
            <stop offset="56%" stopColor="#B49D73" />
            <stop offset="84%" stopColor="#6BCE7F" />
            <stop offset="100%" stopColor="#6AC6CD" />
          </linearGradient>
        </defs>
      </svg>
      <span className="eko-wash" aria-hidden="true" />
      <span className="eko-sheen" aria-hidden="true" />
      <div className="relative z-10 flex h-[68px] items-center gap-2 px-4 xl:gap-3 xl:px-6">
        <button type="button" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#F1F1F3] text-[#5C5C66] hover:bg-[#E6E6EA] hover:text-[#2B2B31]" aria-label="Open the menu" onClick={() => setMenu(true)}>
          <Ico name="menu" size={22} />
        </button>

        <a href="/home" className="relative z-10 ml-2 flex shrink-0 items-center sm:ml-6 xl:ml-9" aria-label="eKO home">
          <span className="eko-logos">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/coke-white.png" alt="" className="eko-logo-w" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoUrl} alt="" className="eko-logo-c" />
          </span>
          <span className="eko-rule mx-4 hidden h-[34px] w-px sm:block xl:mx-6" aria-hidden="true" />
          <span className="whitespace-nowrap leading-none">
            <span className="font-[Montserrat,system-ui,sans-serif] text-[1.45rem] font-extrabold tracking-[-0.04em] xl:text-[1.6rem]">
              eKO<b className="eko-dot ml-[0.06em] inline-block h-[0.3em] w-[0.3em] rounded-full align-baseline" />
            </span>
            <small className="eko-sub mt-[2px] block text-[0.56rem] font-semibold uppercase tracking-[0.06em]">Employee Portal</small>
          </span>
        </a>

        <nav className="eko-nav hidden min-w-0 flex-1 items-center justify-center min-[1180px]:flex" aria-label="Main" aria-hidden={scrolled}>
          {NAV.map((n) => {
            const current = n.id === 'home' && home;
            const pill = current ? 'eko-pill' : 'eko-link';
            if (!n.items) {
              return (
                <a key={n.id} href={n.href} aria-current={current ? 'page' : undefined} className={`inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-2.5 text-[0.78rem] font-bold xl:px-3 xl:text-[0.84rem] ${pill}`}>
                  {current ? <i className="h-[7px] w-[7px] rounded-full bg-[#F40009]" /> : null}
                  {n.t}
                </a>
              );
            }
            return (
              <div key={n.id} className="relative" data-menu>
                <button type="button" aria-expanded={open === n.id} className={`inline-flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-[0.78rem] font-bold xl:gap-1.5 xl:px-3 xl:text-[0.84rem] ${pill}`} onClick={() => setOpen(open === n.id ? null : n.id)}>
                  {n.t}
                  <Ico name="down" size={14} />
                </button>
                {open === n.id ? (
                  <div className="absolute left-0 top-[calc(100%+10px)] z-50 w-[min(430px,92vw)] animate-[ddIn_0.22s_cubic-bezier(.2,.7,.2,1)_both] rounded-[22px] border border-[#E4E4E8] bg-white p-2.5 text-[#151517] shadow-[0_24px_50px_-24px_rgba(0,0,0,.45)]" role="menu">
                    <p className="px-3 pb-2 pt-1.5 text-[0.82rem] text-[#5B5B63]">{n.d}</p>
                    {n.items.map((item) => (
                      <button key={item.t} type="button" role="menuitem" className="group flex w-full items-start gap-3 rounded-[14px] px-3 py-2.5 text-left hover:bg-[#FFF4EF]" onClick={() => setOpen(null)}>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#F6E3DA] bg-gradient-to-br from-[#FFF1EC] to-[#F1FAF6] text-[#151517] transition group-hover:border-transparent group-hover:bg-[linear-gradient(96deg,#F50002_1%,#FD6310_34%,#B49D73_56%,#6BCE7F_84%,#6AC6CD_100%)] group-hover:text-white">
                          <Ico name={item.icon} size={20} grad />
                        </span>
                        <span className="min-w-0">
                          <strong className="block font-[Montserrat,system-ui,sans-serif] text-[0.92rem]">{item.t}</strong>
                          <span className="block text-[0.78rem] font-medium text-[#5B5B63]">{item.d}</span>
                        </span>
                      </button>
                    ))}
                    <button type="button" className="mt-1.5 flex w-full items-center justify-between border-t border-dashed border-[#E4E4E8] px-3 py-3 text-left text-[0.88rem] font-bold hover:bg-[#FFF4EF] hover:text-[#C8000A]" onClick={() => setOpen(null)}>
                      Explore {n.t}
                      <Ico name="arrow" size={16} />
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="relative z-10 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button type="button" className={`${tool} w-10 justify-center px-0`} aria-label="Search"><Ico name="search" /></button>
          <button type="button" className={tool} aria-label="Tours"><Ico name="play" size={15} /><span className="hidden min-[1500px]:inline">Tours</span></button>
          <div className="relative" data-menu>
            <button type="button" className={tool} aria-expanded={open === 'lang'} aria-label={`Language, ${langName}`} onClick={() => setOpen(open === 'lang' ? null : 'lang')}>
              <Ico name="globe" /><span className="hidden min-[1500px]:inline">{langName}</span><Ico name="down" size={14} />
            </button>
            {open === 'lang' ? (
              <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-72 animate-[ddIn_0.22s_cubic-bezier(.2,.7,.2,1)_both] rounded-[22px] border border-[#E4E4E8] bg-white p-2.5 text-[#151517] shadow-[0_24px_50px_-24px_rgba(0,0,0,.45)]" role="menu">
                <p className="px-3 pb-2 pt-1.5 text-[0.82rem] font-bold">Language, {LANGUAGES.length} available</p>
                {LANGUAGES.map((l) => {
                  const on = l.id === language;
                  return (
                    <button key={l.id} type="button" role="menuitemradio" aria-checked={on} className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left hover:bg-[#FFF4EF]" onClick={() => chooseLanguage(l.id)}>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-[10px] ${on ? 'bg-[#FFD500] text-[#111]' : 'bg-[#F4F4F6] text-[#151517]'}`}>
                        <Ico name={on ? 'check' : 'globe'} size={18} />
                      </span>
                      <span className="min-w-0">
                        <strong className="block text-[0.92rem]">{l.name}</strong>
                        <span className="block text-[0.78rem] font-medium text-[#5B5B63]">{l.live ? 'Available' : 'Translation to be supplied'}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
          <div className="relative" data-menu>
            <button type="button" className={tool} aria-expanded={open === 'me'} aria-label="My profile" onClick={() => setOpen(open === 'me' ? null : 'me')}>
              {photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={photoUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
              ) : (
                <span className="eko-av grid h-8 w-8 place-items-center rounded-full font-[Montserrat,system-ui,sans-serif] text-xs font-extrabold">{initials}</span>
              )}
              <span className="hidden min-[1500px]:inline">{first}</span>
              <Ico name="down" size={14} />
            </button>
            {open === 'me' ? (
              <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-72 animate-[ddIn_0.22s_cubic-bezier(.2,.7,.2,1)_both] rounded-[22px] border border-[#E4E4E8] bg-white p-2.5 text-[#151517] shadow-[0_24px_50px_-24px_rgba(0,0,0,.45)]" role="menu">
                <p className="px-3 pb-2 pt-1.5 text-[0.82rem] font-bold">{first}</p>
                <button type="button" className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left hover:bg-[#FFF4EF]" onClick={() => {
                  setOpen(null);
                  if (home) window.dispatchEvent(new Event('eko-open-setup'));
                  else {
                    sessionStorage.setItem('eko-open-setup', '1');
                    router.push('/home');
                  }
                }}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#FFD500] text-[#111]"><Ico name="user" size={18} /></span>
                  <span><strong className="block text-[0.92rem]">My profile</strong><span className="block text-[0.78rem] font-medium text-[#5B5B63]">Photo, function, location and language</span></span>
                </button>
                <button type="button" className="flex w-full items-center gap-3 rounded-[14px] px-3 py-2 text-left hover:bg-[#FFF4EF] disabled:opacity-60" disabled={busy} onClick={signOut}>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[#F4F4F6] text-[#151517]"><Ico name="lock" size={18} /></span>
                  <span><strong className="block text-[0.92rem]">{busy ? 'Signing out…' : 'Sign out'}</strong><span className="block text-[0.78rem] font-medium text-[#5B5B63]">Back to the sign in page</span></span>
                </button>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {ready ? createPortal(
        <>
          <SideMenu open={menu} home={home} onClose={() => setMenu(false)} onA11y={() => setA11y(true)} />
          <AccessibilityDrawer open={a11y} onClose={() => setA11y(false)} />
        </>,
        document.body,
      ) : null}
    </header>
  );
}
