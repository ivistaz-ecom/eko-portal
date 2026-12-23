
/* ---------- helpers ---------- */
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const IC = {
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.3 3 14.7 0 18"/><path d="M12 3c-3 3.3-3 14.7 0 18"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.6 0 4.5 1.8 4.5 4.5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 9"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.4A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/>',
  download: '<path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  access: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="8" r="1.2"/><path d="M7.5 10.5l4.5 1 4.5-1"/><path d="M12 11.5v3.5l-2.5 4"/><path d="M12 15l2.5 4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9"/><path d="M16 7l3 3"/>',
  storage: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><circle cx="7" cy="7.5" r=".8"/><circle cx="7" cy="16.5" r=".8"/>',
  book: '<path d="M5 4h13a1 1 0 0 1 1 1v14H6a1 1 0 0 0-1 1z"/><path d="M5 4v16"/>',
  leaf: '<path d="M5 19c0-8 4-13 14-14 0 10-5 14-13 14"/><path d="M5 19c2-5 5-8 9-10"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
  arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sparkle: '<path d="M12 3l2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
  mega: '<path d="M4 10v4l12 5V5z"/><path d="M16 8.5a4 4 0 0 1 0 7"/><path d="M6 14l1 5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  poll: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13c0-1.5 1-2 2-2s2 .5 2 2v4"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  power: '<path d="M12 3v9"/><path d="M7.2 6.3a7 7 0 1 0 9.6 0"/>',
  laptop: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M2 19h20"/>',
  list: '<path d="M9 7h11M9 12h11M9 17h11"/><circle cx="5" cy="7" r="1.1" fill="currentColor"/><circle cx="5" cy="12" r="1.1" fill="currentColor"/><circle cx="5" cy="17" r="1.1" fill="currentColor"/>',
  tabs: '<path d="M4 8h6l2 2h8v10H4z"/><path d="M4 8V6a2 2 0 0 1 2-2h4"/>',
  keyboard: '<rect x="2" y="7" width="20" height="11" rx="2"/><path d="M6 11h.01M10 11h.01M14 11h.01M18 11h.01M8 15h8"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  clip: '<path d="M8 12.5l6-6a3 3 0 0 1 4.2 4.2l-7.5 7.5a5 5 0 0 1-7-7L12 3"/>',
  leave: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  gift: '<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13h18M12 9c-3 0-5-1-5-3s3-3 5 0c2-3 5-2 5 0s-2 3-5 3z"/>',
  hand: '<path d="M7 11V6a1.5 1.5 0 0 1 3 0v4m0-5a1.5 1.5 0 0 1 3 0v5m0-4a1.5 1.5 0 0 1 3 0v6c0 4-2 7-6 7-3 0-5-2-6-4l-1-3a1.5 1.5 0 0 1 3-.5l1 1.5"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18M7 15h3"/>',
  wallet: '<path d="M4 7a2 2 0 0 1 2-2h11v4"/><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M16 13.5h4"/><circle cx="16" cy="13.5" r=".6" fill="currentColor"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2.5l2.2 11h10.6l2-8H6.6"/>',
  rupee: '<path d="M7 4h11M7 8.5h11M9.5 4c5 0 5 9 0 9H7l8 7"/>',
  userplus: '<circle cx="10" cy="8" r="4"/><path d="M3 21c0-4.4 3.1-7 7-7 1.6 0 3 .4 4.2 1.2"/><path d="M18 14v6M15 17h6"/>',
  link2: '',
  ext: '<path d="M8 16L17 7"/><path d="M9 7h8v8"/>',
  contacts: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 17c.6-2 2.4-3 4.5-3s3.9 1 4.5 3"/>'
};
const ic = (n, s, w) => `<svg class="ico" width="${s || 20}" height="${s || 20}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.9}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ''}</svg>`;

/* ---------- language (sample strings) ---------- */
const LANGS = [
  { id: 'en', name: 'English', live: true },
  { id: 'hi', name: 'हिन्दी', live: true },
  { id: 'kn', name: 'ಕನ್ನಡ', live: false },
  { id: 'ta', name: 'தமிழ்', live: false },
  { id: 'ml', name: 'മലയാളം', live: false },
  { id: 'te', name: 'తెలుగు', live: false },
  { id: 'mr', name: 'मराठी', live: false }
];
const I18N = {
  en: { home: 'Home', our: 'Our HCC', lead: 'Our Leadership', func: 'Functions', brand: 'Brand Assets', quick: 'Quick Links', more: 'More', search: 'Search news, people, functions and brand assets', greetM: 'Good Morning', greetA: 'Good Afternoon', greetE: 'Good Evening', news: 'Top Five News in HCC', glance: 'Last Month in a Glance', cal: 'Calendar', leader: 'Leader in Focus', video: 'Video of the Week', erg: 'Employee Resource Groups', india: 'Presence in India', storage: 'Storage', access: 'Access', a11y: 'Accessibility', tiles: 'Departments', foryou: 'For you', myfunc: 'My function', myloc: 'My location', deptK: 'All departments & tools', dHr: 'HR & People', dHrS: 'HR', dBrand: 'Brand & Comms', dBrandS: 'Brand', dFin: 'Finance & Procurement', dFinS: 'Finance', dLearn: 'Learning & Growth', dLearnS: 'Learning', dTasks: 'Top Tasks', dTasksS: 'Tasks', dApps: 'Connected Apps', dAppsS: 'Apps' },
  hi: { home: 'होम', our: 'हमारा HCC', lead: 'हमारा नेतृत्व', func: 'विभाग', brand: 'ब्रांड संसाधन', quick: 'त्वरित लिंक', more: 'और देखें', search: 'समाचार, लोग, विभाग और ब्रांड संसाधन खोजें', greetM: 'सुप्रभात', greetA: 'नमस्कार', greetE: 'शुभ संध्या', news: 'HCC की शीर्ष पाँच खबरें', glance: 'पिछला महीना एक नज़र में', cal: 'कैलेंडर', leader: 'फोकस में नेतृत्व', video: 'सप्ताह का वीडियो', erg: 'कर्मचारी संसाधन समूह', india: 'भारत में उपस्थिति', storage: 'स्टोरेज', access: 'एक्सेस', a11y: 'सुगम्यता', tiles: 'विभाग', foryou: 'आपके लिए', myfunc: 'मेरा विभाग', myloc: 'मेरा स्थान', deptK: 'सभी विभाग और टूल', dHr: 'एचआर और लोग', dHrS: 'एचआर', dBrand: 'ब्रांड और संचार', dBrandS: 'ब्रांड', dFin: 'वित्त और खरीद', dFinS: 'वित्त', dLearn: 'सीखना और विकास', dLearnS: 'सीखना', dTasks: 'शीर्ष कार्य', dTasksS: 'कार्य', dApps: 'कनेक्टेड ऐप्स', dAppsS: 'ऐप्स' }
};

/* ---------- content ---------- */
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const iso = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

const NEWS = [
  { id: 'n1', tag: 'Recognition', col: 'yellow', img: 'qupid', alt: 'HCC team on stage at the QuPID Manufacturing Confluence 2024 holding a trophy and certificate', t: 'HCC on stage at the QuPID Manufacturing Confluence 2024', s: 'A proud moment for the team, trophy and certificate in hand.', read: '2 min read', fn: ['isc'], loc: ['south'] },
  { id: 'n2', tag: 'Sustainability', col: 'green', img: 'sustain', alt: 'Colleagues planting saplings on a green lawn at a plant', t: 'Roots down: colleagues plant saplings on site', s: 'A morning of digging, planting and watering with the whole team.', read: '3 min read', fn: ['enabling'], loc: ['west'] },
  { id: 'n3', tag: 'Inclusion', col: 'teal', img: 'diverse', alt: 'Campaign poster reading Disabilities are diverse', t: 'Disabilities are diverse', s: 'Avoid assuming everyone shares the same experiences.', read: '1 min read', fn: ['enabling'], loc: ['south', 'west'] },
  { id: 'n4', tag: 'Culture', col: 'orange', img: 'gptw', alt: 'Three colleagues celebrating with a Coke can, Great Place To Work Certified badge', t: 'Teamwork makes the dream work', s: 'Great Place To Work Certified, India 2023.', read: '2 min read', fn: ['commercial'], loc: ['south'] },
  { id: 'n5', tag: 'New launch', col: 'blue', img: 'thumsup', alt: 'Thums Up XFORCE can with lightning and the line All thunder, no sugar', t: 'Thums Up XFORCE: all thunder, no sugar', s: 'A new can lands on the shelves. Here is what to know.', read: '2 min read', fn: ['commercial'], loc: ['west'] }
];
const BRANDS = [
  { id: 'b1', img: 'halftimeSurprise', alt: 'Coke Half Time Surprise banner with a red van', t: 'Coke, Half Time Surprise', tag: 'Campaign' },
  { id: 'b2', img: 'cokeTime', alt: 'Half time? Coke time. key visual', t: 'Half time? Coke time.', tag: 'Campaign' },
  { id: 'b3', img: 'sprite', alt: 'Sprite Scan. Laugh. Chill. banner', t: 'Sprite, Scan. Laugh. Chill.', tag: 'Campaign' },
  { id: 'b4', img: 'schweppes', alt: 'Schweppes Get Party Ready banner with Mint Mojito and Bitter Lemon cans', t: 'Schweppes, Get Party Ready', tag: 'New flavours' },
  { id: 'b5', img: 'fanta', alt: 'Fanta Mangta banner with an orange bottle', t: 'Fanta Mangta', tag: 'Campaign' }
];
const HERO = [
  { img: 'team', alt: 'Four colleagues laughing together at a colorful tiled wall', k: 'Welcome to eKO', t: 'One place for everything that moves HCC', cta: 'Take the tour', act: 'tour:start' },
  { img: 'halftimeSurprise', alt: 'Coke Half Time Surprise banner', k: 'Campaign spotlight', t: 'Half Time Surprise is here', cta: 'See campaign assets', go: '/assets' },
  { img: 'fanta', alt: 'Fanta Mangta banner', k: 'Brand spotlight', t: 'Fanta Mangta', cta: 'Explore brand assets', go: '/assets' },
  { img: 'thumsup', alt: 'Thums Up XFORCE banner', k: 'New launch', t: 'Thums Up XFORCE, all thunder, no sugar', cta: 'Read the story', go: '/news' }
];
const ASSETS = [
  { id: 'a1', name: 'Half Time Surprise banner', type: 'Campaign', img: 'halftimeSurprise', dims: '3840 x 1812 px', fmt: 'WEBP' },
  { id: 'a2', name: 'Half time? Coke time. key visual', type: 'Campaign', img: 'cokeTime', dims: '1440 x 810 px', fmt: 'WEBP' },
  { id: 'a3', name: 'Sprite, Scan. Laugh. Chill.', type: 'Campaign', img: 'sprite', dims: '2560 x 1280 px', fmt: 'WEBP' },
  { id: 'a4', name: 'Schweppes, Get Party Ready', type: 'Campaign', img: 'schweppes', dims: '3840 x 1812 px', fmt: 'WEBP' },
  { id: 'a5', name: 'Fanta Mangta key visual', type: 'Campaign', img: 'fanta', dims: '2668 x 1500 px', fmt: 'WEBP' },
  { id: 'a6', name: 'Thums Up XFORCE, All thunder, no sugar', type: 'Campaign', img: 'thumsup', dims: '2560 x 1280 px', fmt: 'WEBP' },
  { id: 'a7', name: 'Colleagues at the tiled wall', type: 'Photography', img: 'team', dims: '2576 x 1718 px', fmt: 'JPG' },
  { id: 'a8', name: 'Team outside the HCC plant', type: 'Photography', img: 'factory', dims: '541 x 361 px', fmt: 'PNG' },
  { id: 'a9', name: 'Tree plantation drive', type: 'Photography', img: 'sustain', dims: '540 x 361 px', fmt: 'PNG' },
  { id: 'a10', name: 'QuPID Confluence 2024 stage photo', type: 'Photography', img: 'qupid', dims: '680 x 510 px', fmt: 'PNG' },
  { id: 'a11', name: 'Disabilities are diverse, social tile', type: 'Social tile', img: 'diverse', dims: '680 x 510 px', fmt: 'PNG' },
  { id: 'a12', name: 'Teamwork makes the dream work, social tile', type: 'Social tile', img: 'gptw', dims: '680 x 510 px', fmt: 'PNG' },
  { id: 'a13', name: 'Leadership conversation, video still', type: 'Video', img: 'video', dims: '1149 x 565 px', fmt: 'PNG' }
];
const EVENTS = [
  { d: '2026-10-02', t: 'Gandhi Jayanti', k: 'holiday', time: 'All day' },
  { d: '2026-10-14', t: 'Safety refresher session', k: 'training', time: '10:00 AM', place: 'Online', sample: true },
  { d: '2026-10-14', t: 'Bengaluru plant safety walk', k: 'training', time: '9:00 AM', place: 'Bengaluru plant', sample: true, up: true, sub: '9:00 AM IST · Registration open' },
  { d: '2026-10-15', t: 'Book Club meetup', k: 'erg', time: '5:30 PM', place: 'Cafeteria', sample: true },
  { d: '2026-10-16', t: 'Campaign launch briefing', k: 'campaign', time: '11:00 AM', place: 'Online', sample: true },
  { d: '2026-10-20', t: 'Dussehra', k: 'holiday', time: 'All day' },
  { d: '2026-10-22', t: 'Q3 Town-hall — live & on eKO', k: 'event', time: '4:00 PM', place: 'All plants, and live on eKO', sample: true, up: true, sub: '4:00 PM IST · All plants' },
  { d: '2026-10-26', t: 'Festival of Sharing — donation drive', k: 'erg', time: 'All week', place: 'Corporate and plants', sample: true, up: true, sub: 'All week · Corporate & plants' },
  { d: '2026-10-27', t: 'Digital skills workshop', k: 'training', time: '2:00 PM', place: 'Online', sample: true },
  { d: '2026-10-30', t: 'Inclusion campaign, Disabilities are diverse', k: 'campaign', time: 'All day', place: 'Everywhere', sample: true },
  { d: '2026-11-05', t: 'Green Team plantation drive', k: 'erg', time: '8:00 AM', place: 'Plant site', sample: true },
  { d: '2026-11-08', t: 'Diwali', k: 'holiday', time: 'All day' },
  { d: '2026-11-12', t: 'Compliance training, new joiners', k: 'training', time: '11:00 AM', place: 'Online', sample: true },
  { d: '2026-11-24', t: 'Guru Nanak Jayanti', k: 'holiday', time: 'All day' },
  { d: '2026-12-25', t: 'Christmas', k: 'holiday', time: 'All day', place: 'Bangalore Support Center · Festival holiday', hol: 'FH' }
];
const EV_KIND = { holiday: ['Holiday', 'b-red', 'var(--red)'], training: ['Training', 'b-yellow', 'var(--yellow)'], campaign: ['Campaign', 'b-orange', 'var(--orange)'], event: ['Event', 'b-blue', 'var(--blue)'], erg: ['Community', 'b-green', 'var(--green)'] };
const ERGS = [
  { id: 'e1', t: 'Book Club', img: 'team', alt: 'Colleagues chatting and laughing', icon: 'book', d: 'Pick a title, share a take, meet fellow readers.', next: 'Next meetup, 15 October, 5:30 PM', col: 'yellow' },
  { id: 'e2', t: 'Inclusion and Accessibility', img: 'diverse', alt: 'Disabilities are diverse campaign', icon: 'hand', d: 'Conversations and actions for a workplace that works for everyone.', next: 'Campaign month, October', col: 'teal' }
];
const POSTS = [
  { id: 'p1', who: 'Corporate Communications', ini: 'CC', col: 'b-red', when: 'Today', txt: 'Celebrating our people on stage at the QuPID Manufacturing Confluence 2024. Well done, team.', img: 'qupid', alt: 'HCC team on stage at the QuPID Manufacturing Confluence' },
  { id: 'p2', who: 'Green Team', ini: 'GT', col: 'b-green', when: 'Yesterday', txt: 'Saplings in the ground this weekend. Bring a bucket and a friend to the next drive.', img: 'sustain', alt: 'Colleagues planting saplings' },
  { id: 'p3', who: 'Book Club', ini: 'BC', col: 'b-yellow', when: 'This week', txt: 'Vote for the next read in the community. Poll closes on Friday.', img: null }
];
const PEOPLE = [
  { n: 'Deepthi Donald', r: 'Commercial · Bengaluru', ini: 'DD' }, { n: 'Rakshith Sharma', r: 'Integrated Supply Chain · Bidadi', ini: 'RS' }, { n: 'Niraj Kumar', r: 'Enabling Functions · Gurugram', ini: 'NK' },
  { n: 'Dharmendra Singh', r: 'Integrated Supply Chain · Pilukedi', ini: 'DS' }, { n: 'Karthik G', r: 'Commercial · Chennai', ini: 'KG' }, { n: 'Sangita D Gopinath', r: 'HR · Bengaluru', ini: 'SG' }
];
const FUNCS = {
  commercial: { t: 'Commercial', img: 'team', alt: 'Colleagues collaborating at a bar counter', d: 'Brands, sales, customers and the go to market engine.', teams: ['Sales', 'Modern Trade', 'Key Accounts', 'Marketing Activation'] },
  isc: { t: 'Integrated Supply Chain', img: 'factory', alt: 'Team standing outside the HCC plant', d: 'Plants, planning, logistics and distribution that keep shelves full.', teams: ['Manufacturing', 'Planning', 'Logistics', 'Quality'] },
  enabling: { t: 'Enabling Functions', img: 'qupid', alt: 'Team receiving an award on stage', d: 'People, finance, technology and the teams that help everyone else deliver.', teams: ['Finance', 'Human Resources', 'Legal', 'Digital and IT'] }
};
const ZONES = [{ id: 'all', n: 'All zones' }, { id: 'south', n: 'South' }, { id: 'west', n: 'West' }];
const SITES = [
  { n: 'Bidadi plant', c: 'Bidadi, Karnataka', z: 'south', k: 'Factory' },
  { n: 'Wada plant', c: 'Wada, Maharashtra', z: 'west', k: 'Factory' },
  { n: 'South zone office', c: 'Bengaluru, Karnataka', z: 'south', k: 'Zone office' },
  { n: 'Nemam plant', c: 'Chennai, Tamil Nadu', z: 'south', k: 'Factory' },
  { n: 'Pune distribution center', c: 'Pune, Maharashtra', z: 'west', k: 'Distribution center' }
];
const HR = [
  { t: 'Leave Management', d: 'Apply for leave, check balances, see team availability.', icon: 'leave', col: 'b-yellow' },
  { t: 'Employee Benefits', d: 'Your benefits, claims and wellbeing resources in one place.', icon: 'gift', col: 'b-green' },
  { t: 'Internal Job Postings', d: 'Find your next move inside HCC.', icon: 'briefcase', col: 'b-orange' },
  { t: 'Employee Referral', d: 'Refer a friend and track every step.', icon: 'users', col: 'b-teal' },
  { t: 'Compliance Training and L&D', d: 'Required courses, learning paths and certificates.', icon: 'cap', col: 'b-blue' },
  { t: 'Employee Directory', d: 'Find colleagues by name, function or location.', icon: 'contacts', col: 'b-soft' }
];
const NOTIFS = [
  { t: 'Templates and presentations were updated', s: 'Brand Assets, just now', icon: 'doc', col: 'b-red' },
  { t: 'Book Club meets on Thursday', s: 'Community, 2 hours ago', icon: 'book', col: 'b-yellow' },
  { t: 'Your compliance training is due soon', s: 'Learning, yesterday', icon: 'cap', col: 'b-blue' }
];
/* ---------- added 12 Oct: conveyor, learning, coming up, quick links, have your say, connected apps ---------- */
const SHOUTS = [
  { ini: 'SM', col: 'lt-red', html: '<strong>Suresh M.</strong> gave a Quality Save badge to <strong>Priya K.</strong>, who caught a labeling defect before dispatch on Line 3.', tag: 'Quality Save', icon: 'award' },
  { ini: '', icon2: 'gift', col: 'lt-teal', html: '3 birthdays and 1 work anniversary today across Bengaluru and Nagpur plants.', tag: 'Celebrations', icon: 'sparkle' },
  { ini: 'DK', col: 'lt-ochre', html: '<strong>Deepa K.</strong> completed the "Line Safety Champion" micro-course, her 3rd this quarter.', tag: 'Learning win', icon: 'cap' },
  { ini: '', icon2: 'poll', col: 'lt-red', html: '<strong>Nagpur plant</strong> crossed 184 safe days. Thank you to every shift that made it happen.', tag: 'Safety milestone', icon: 'shield' },
  { ini: 'RA', col: 'lt-teal', html: '<strong>Ravi A.</strong> welcomed 12 new joiners to the Commercial team in the South zone.', tag: 'New joiners', icon: 'users' }
];
const LEARN = [
  { t: '5S on the shop floor', m: 'Micro-learning · Manufacturing', d: '4 min', col: 'lt-red', icon: 'grid' },
  { t: 'Giving feedback that lands', m: 'Micro-learning · All employees', d: '6 min', col: 'lt-teal', icon: 'chat' },
  { t: 'Reading your payslip', m: 'Guide · HR', d: '3 min', col: 'lt-ochre', icon: 'card' }
];
const QL_ALL = {
  hrdesk: {"t": "HR Helpdesk", "icon": "chat", "col": "b-red", "d": "Coming soon", "m": "HR Helpdesk is coming soon", "soon": true},
  it: {"t": "IT Support", "icon": "monitor", "col": "b-blue", "d": "Coming soon", "m": "IT Support is coming soon", "soon": true},
  leave: {"t": "Attendance", "icon": "calendar", "col": "b-yellow", "d": "Beeforce", "m": "Opening Beeforce", "href": "https://app.beeforce.in/landing-page"},
  pay: {"t": "Payroll", "icon": "card", "col": "b-green", "d": "Dayforce", "m": "Opening Dayforce", "href": "https://ess.dayforce.com/ACS"},
  dir: {"t": "Directory", "icon": "user", "col": "b-teal", "d": "Coming soon", "m": "Directory is coming soon", "soon": true},
  docs: {"t": "HR policies", "icon": "doc", "col": "b-soft", "d": "SharePoint", "m": "Opening HR policies", "href": "https://hccbplcoke.sharepoint.com/sites/HCCBPL-MyOrganization/Pages/HRAwarenessPolicies.aspx"},
  learn: {"t": "Learning", "icon": "cap", "col": "b-orange", "d": "Coming soon", "m": "Learning is coming soon", "soon": true},
  events: {"t": "Events", "icon": "calendar", "col": "b-blue", "d": "Upcoming calendar items", "go": "/calendar"},
  viva: {"t": "Viva Hub", "icon": "link", "col": "b-teal", "d": "Microsoft Viva", "m": "Opening Microsoft Viva", "href": "#viva-hub"}
};
const QL_DEFAULT = ['hrdesk', 'it', 'leave', 'pay', 'dir', 'docs', 'learn', 'events', 'viva'];
const TOP_TASKS = [
  { t: 'Leave', s: 'Apply and track', icon: 'leave', col: 'b-yellow', go: '/hr' },
  { t: 'Benefits', s: 'Claims and cover', icon: 'gift', col: 'b-green', go: '/hr' },
  { t: 'Job postings', s: 'Find your next move', icon: 'briefcase', col: 'b-orange', go: '/hr' },
  { t: 'Referral', s: 'Refer a friend', icon: 'users', col: 'b-teal', go: '/hr' },
  { t: 'Learning', s: 'Courses and L&D', icon: 'cap', col: 'b-blue', go: '/hr' },
  { t: 'Directory', s: 'Find a colleague', icon: 'contacts', col: 'b-soft', go: '/hr' }
];
const CAP_IMG = '/eko/img/0f70b5a095.webp';
/* v52: a crown cap drawn as SVG so it stays sharp at any size; inner holds whatever sits on the cap face */
function capSvg(uid, inner, cls) {
  const n = 21, L = -2.3, P = (r, a) => [(50 + r * Math.cos(a)).toFixed(2), (50 + r * Math.sin(a)).toFixed(2)].join(',');
  let fl = '', sil = '';
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI * 2 * i / n - Math.PI / 2, a2 = a0 + Math.PI * 2 / n, am = (a0 + a2) / 2, w = Math.PI / n;
    const lit = Math.cos(am - L);
    sil += `${i ? 'L' : 'M'}${P(48.2, a0)} Q${P(50.8, am)} ${P(48.2, a2)} `;
    /* each flute: dark in the folds, a soft highlight along its ridge, stronger on the side facing the light */
    fl += `<path d="M${P(41.6, a0)} L${P(48.2, a0)} Q${P(50.8, am)} ${P(48.2, a2)} L${P(41.6, a2)} Z" fill="rgba(0,0,0,${(.1 + Math.max(0, -lit) * .28).toFixed(3)})"/>`;
    fl += `<path d="M${P(42.2, am - w * .42)} L${P(49.2, am - w * .3)} Q${P(50.4, am)} ${P(49.2, am + w * .3)} L${P(42.2, am + w * .42)} Z" fill="rgba(255,${lit > 0 ? 120 : 60},${lit > 0 ? 110 : 50},${(.22 + Math.max(0, lit) * .5).toFixed(3)})"/>`;
    fl += `<path d="M${P(44.5, am - w * .12)} L${P(49.4, am - w * .1)}" stroke="rgba(255,255,255,${(Math.max(0, lit) * .55).toFixed(3)})" stroke-width=".7" stroke-linecap="round"/>`;
  }
  return `<svg class="${cls || 'cap52'}" viewBox="-2 -2 104 104" aria-hidden="true"><defs>
    <radialGradient id="sk${uid}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#E8231D"/><stop offset=".6" stop-color="#C40006"/><stop offset="1" stop-color="#7E0003"/></radialGradient>
    <linearGradient id="rm${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8A80"/><stop offset=".35" stop-color="#E0100C"/><stop offset=".7" stop-color="#9A0004"/><stop offset="1" stop-color="#5E0002"/></linearGradient>
    <radialGradient id="fc${uid}" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="#FF3A2E"/><stop offset=".55" stop-color="#E60004"/><stop offset="1" stop-color="#B30004"/></radialGradient>
    <linearGradient id="sh${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".55"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>
  </defs>
  <path d="${sil}Z" fill="url(#sk${uid})"/>${fl}
  <circle cx="50" cy="50" r="41.2" fill="none" stroke="url(#rm${uid})" stroke-width="2.6"/>
  <circle cx="50" cy="50" r="39.6" fill="url(#fc${uid})"/>
  <circle cx="50" cy="50" r="36.5" fill="none" stroke="rgba(90,0,0,.22)" stroke-width="1.2"/>
  <path d="M19 40 A33 33 0 0 1 58 16.5 A36 30 0 0 0 23 47 Z" fill="url(#sh${uid})"/>
  <ellipse cx="66" cy="74" rx="15" ry="4" fill="rgba(255,255,255,.08)" transform="rotate(-38 66 74)"/>${inner || ''}</svg>`;
}
const LOGO_WHITE = '/eko/img/a70fa1fe27.webp';
const LOGO_BLACK = '/eko/img/af8e17f90c.webp';
const QA = [
  { t: 'Apply leave', d: 'Request casual, sick or planned leave in a few clicks.', icon: 'leave', tint: 't-yellow', go: '/hr' },
  { t: 'Raise an IT ticket', d: 'Get help from the service desk, tracked in ServiceNow.', icon: 'monitor', tint: 't-blue', m: 'IT Support opens in ServiceNow' },
  { t: 'Download payslip', d: 'Your latest salary slips, securely from Workday.', icon: 'card', tint: 't-green', m: 'Payslips open in Workday' }
];
const TINT = { 'b-red': 't-red', 'b-yellow': 't-yellow', 'b-green': 't-green', 'b-blue': 't-blue', 'b-orange': 't-orange', 'b-teal': 't-teal', 'b-soft': 'card2' };
const SAY_POLL = { q: "How useful was last week's town-hall?", opts: ['Very useful', 'Somewhat useful', 'Not useful'], base: [118, 64, 18] };
const SAY_QUIZ = { q: 'How many safety days has your plant crossed this week?', opts: ['92', '184', '45'], ans: 1, why: 'Nagpur crossed 184 safe days this week.' };
const APPS = [
  { t: 'Teams & chat', col: '#343434', icon: 'chat' },
  { t: 'Power BI dashboards', col: '#F49900', icon: 'poll' },
  { t: 'Workday HR', col: '#6BCE7F', icon: 'briefcase' },
  { t: 'ServiceNow tickets', col: '#F50002', icon: 'monitor' },
  { t: 'LMS & certifications', col: '#F50002', icon: 'award' },
  { t: 'Video hub', col: '#6BCE7F', icon: 'play' }
];

function homeConveyor() {
  return `<div>${secH('On the conveyor', { sub: 'Shoutouts, milestones and moments from the eKO community' })}<div class="conv" tabindex="0" aria-label="Community shoutouts, scroll sideways">${SHOUTS.map((s) => `<article class="shout sh-${s.col}"><span class="avatar ${s.col}" aria-hidden="true">${s.ini || ic(s.icon2, 22)}</span><div><p>${s.html}</p><span class="tg">${ic(s.icon, 16)} ${s.tag}</span></div></article>`).join('')}</div></div>`;
}
function homeLearnUp() {
  const up = EVENTS.filter((e) => e.up).slice(0, 3);
  return `<section class="lc rv"><div>${secH('Learning, in minutes', { more: ['Browse', '/hr'] })}${LEARN.map((l) => `<button class="lrow" data-act="toast" data-m="${esc(l.t)} opens in the LMS"><span class="lthumb ${l.col}" aria-hidden="true">${ic(l.icon, 24)}</span><span><strong>${l.t}</strong><span class="m">${l.m}</span></span><span class="dur">${l.d}</span></button>`).join('')}</div>
  <div>${secH('Coming up', { more: ['Calendar', '/calendar'] })}${up.map((e) => { const d = parseISO(e.d); return `<a class="lrow" href="#/calendar" style="text-decoration:none"><span class="dtb">${d.getDate()}<small>${MON[d.getMonth()].slice(0, 3).toUpperCase()}</small></span><span><strong>${esc(e.t)}</strong><span class="m">${e.sub}</span></span></a>`; }).join('')}</div></section>`;
}
function qlOrder() {
  const o = (S.ql || []).filter((k) => QL_ALL[k]);
  QL_DEFAULT.forEach((k) => { if (!o.includes(k)) o.push(k); });
  return o;
}
function qlMegaHtml() {
  return qlOrder().map((k) => {
    const q = QL_ALL[k];
    const body = `<span class="b ${q.col}">${ic(q.icon, 22)}</span><div><strong>${esc(q.t)}</strong><span>${esc(q.d || q.m || '')}</span></div>`;
    return q.go
      ? `<a role="menuitem" href="#${q.go}" data-act="qlMegaClose">${body}</a>`
      : `<button role="menuitem" data-act="qlGo" data-k="${k}">${body}</button>`;
  }).join('');
}
function homeSay() {
  const pv = S.say.poll; const qv = S.say.quiz;
  const counts = SAY_POLL.base.map((c, i) => c + (pv === i ? 1 : 0)); const tot = counts.reduce((a, b) => a + b, 0);
  const poll = pv == null
    ? SAY_POLL.opts.map((o, i) => `<button class="opt" data-act="sayPoll" data-v="${i}" data-fk="sp${i}">${o}</button>`).join('') + '<p class="muted" style="font-size:.86rem;margin-top:12px">Tap an option to vote</p>'
    : SAY_POLL.opts.map((o, i) => { const p = Math.round((counts[i] / tot) * 100); return `<div class="opt res" aria-pressed="${pv === i}"><span class="fill" style="width:${p}%"></span>${pv === i ? ic('check', 18) : ''}<span>${o}</span><span class="pcp">${p}%</span></div>`; }).join('') + `<p class="muted" style="font-size:.86rem;margin-top:12px" aria-live="polite">Thanks for voting. ${tot} responses so far.</p>`;
  const quiz = SAY_QUIZ.opts.map((o, i) => { const cls = qv == null ? '' : i === SAY_QUIZ.ans ? 'ok' : i === qv ? 'no' : ''; return `<button class="opt ${cls}" data-act="sayQuiz" data-v="${i}" data-fk="sq${i}" ${qv != null ? 'aria-disabled="true"' : ''}>${cls === 'ok' ? ic('check', 18) : cls === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('') + `<p class="muted" style="font-size:.86rem;margin-top:12px" aria-live="polite">${qv == null ? 'Pick an answer to check it' : (qv === SAY_QUIZ.ans ? 'Correct! ' : 'Not quite. ') + SAY_QUIZ.why}</p>`;
  return `<section class="pair rv"><div>${secH('Have your say', { sub: 'Live poll and a quick quiz. Results update instantly.' })}<div class="duo say">
    <article class="card pad"><span class="say-k">${ic('poll', 16)} Live poll · ${Math.round(62 + (pv != null ? 0.4 : 0))}% have responded</span><h3>${SAY_POLL.q}</h3><div role="group" aria-label="Poll options">${poll}</div></article>
    <article class="card pad"><span class="say-k">${ic('target', 16)} Quick quiz · Safety Champion series</span><h3>${SAY_QUIZ.q}</h3><div role="group" aria-label="Quiz options">${quiz}</div></article></div></div>
    ${homeConveyor()}</section>`;
}

/* ---------- departments and tools (eKO tiles) ---------- */
const DEPTS = [
  { id: "hr", lbl: "HR", icon: "users", col: "b-red", items: [{"t": "HR policies", "icon": "doc", "ext": true, "href": "https://hccbplcoke.sharepoint.com/sites/HCCBPL-MyOrganization/Pages/HRAwarenessPolicies.aspx"}, {"t": "HR portal (Aprajitha)", "icon": "link", "ext": true, "href": "https://login.simplianceglobal.com/sso_login/sso_login_native/"}, {"t": "SuccessFactors", "icon": "target", "ext": true, "href": "https://performancemanager10.successfactors.com/sf/goals?bplte_company=hindustancP&_s.crb=8cSXN%252fr1q9%252b5CaUljBiB5MMBmRp4DX2nMHHAyd3h9E4%253d"}, {"t": "Payroll (Dayforce/HGS)", "icon": "rupee", "ext": true, "href": "https://ess.dayforce.com/ACS"}, {"t": "Attendance (Beeforce)", "icon": "calendar", "ext": true, "href": "https://app.beeforce.in/landing-page"}, {"t": "Visitor management", "icon": "userplus", "ext": true, "href": "https://app.happy-visitor.com/visitor_management/ssoEmployeeCreateVisit"}, {"t": "Celebrating You points (Tallect)", "icon": "award", "ext": true, "href": "https://coca-cola.tallect.com/home"}, {"t": "Employee wellness (Zyla)", "icon": "heart", "ext": true, "href": "https://navigo.zyla.in/"}, {"t": "Internal job openings", "icon": "briefcase", "soon": true}, {"t": "Employee referral", "icon": "users", "soon": true}] },
  { id: "fin", lbl: "Finance, procurement and compliance", icon: "wallet", col: "b-green", items: [{"t": "Finance corner", "icon": "rupee", "soon": true}, {"t": "Procurement", "icon": "cart", "soon": true}, {"t": "Compliance policies", "icon": "shield", "soon": true}] },
  { id: "conv", lbl: "Conveyance and utilities", icon: "card", col: "b-orange", items: [{"t": "Conveyance", "icon": "card", "soon": true}, {"t": "Utilities", "icon": "key", "soon": true}] },
  { id: "learn", lbl: "L&D", icon: "cap", col: "b-yellow", items: [{"t": "Know your HCCB acronyms", "icon": "book", "ext": true, "href": "https://hccbplcoke.sharepoint.com/sites/HCCBPL-MyOrganization/CSR%20Images%20%20photos/april%2023/Know%20your%20HCCB%20acronym_v9_14th%20oct.pdf?ga=1"}, {"t": "Learning and development site", "icon": "cap", "soon": true}, {"t": "Work That Matters", "icon": "target", "soon": true}] },
  { id: "sup", lbl: "Support", icon: "chat", col: "b-red", items: [{"t": "KO Chat", "icon": "chat", "ext": true, "href": "https://teams.microsoft.com/l/app/ce8c2c75-42fb-49b8-b4ba-57e9adc3ccb1?source=app-profile-card"}, {"t": "Contact support", "icon": "chat", "xo": "support"}, {"t": "IT Support ticket", "icon": "monitor", "soon": true}, {"t": "HR Helpdesk", "icon": "users", "soon": true}, {"t": "Give feedback", "icon": "mail", "xo": "feedback"}] }
];
const PAGES = [
  { t: 'Home', go: '/home', icon: 'home', col: 'b-yellow', d: 'Your day at a glance' },
  { t: 'Our HCC', go: '/ourHccb', icon: 'building', col: 'b-orange', d: 'About us, Who we are, What we do' },
  { t: 'About us', go: '/about', icon: 'building', col: 'b-orange', d: 'Corporate video, Corporate PPT, HCC boilerplate' },
  { t: 'Own Grow Win', go: '/who', icon: 'target', col: 'b-orange', d: 'Mission, values and behaviours' },
  { t: 'What we do', go: '/what', icon: 'sparkle', col: 'b-orange', d: 'How we work, end to end' },
  { t: 'Our Leadership', go: '/leadership', icon: 'users', col: 'b-teal', d: 'Organisation structure, team and messages' },
  { t: 'Our Network', go: '/leadOrg', icon: 'grid', col: 'b-teal', d: 'Our Leadership' },
  { t: 'Leadership team', go: '/leadTeam', icon: 'users', col: 'b-teal', d: 'Our Leadership' },
  { t: 'Message from the leaders', go: '/leadMsg', icon: 'mega', col: 'b-teal', d: 'Our Leadership, monthly' },
  { t: 'Functions', go: '/functions', icon: 'grid', col: 'b-green', d: 'Integrated Supply Chain, Commercial, Enabling Functions' },
  { t: 'Integrated Supply Chain', go: '/isc', icon: 'building', col: 'b-green', d: 'Functions' },
  { t: 'Commercial', go: '/commercial', icon: 'briefcase', col: 'b-green', d: 'Functions' },
  { t: 'Enabling Functions', go: '/enabling', icon: 'doc', col: 'b-green', d: 'Legal, PACs, Finance, HR, Digital' },
  { t: 'Brand Assets', go: '/assets', icon: 'image', col: 'b-red', d: 'Logos, templates, signature, backgrounds, guidelines' },
  { t: 'Email signature generator', go: '/assets?s=signature', icon: 'mail', col: 'b-red', d: 'Brand Assets' },
  { t: 'Templates', go: '/assets?s=templates', icon: 'doc', col: 'b-red', d: 'Brand Assets' },
  { t: 'Virtual backgrounds', go: '/assets?s=backgrounds', icon: 'image', col: 'b-red', d: 'Brand Assets' },
  { t: 'Brand Ambassador Program', go: '/assets?s=ambassador', icon: 'award', col: 'b-red', d: 'Brand Assets' },
  { t: 'Social media guidelines', go: '/assets?s=social', icon: 'share', col: 'b-red', d: 'Brand Assets' },
  { t: 'Recent news', go: '/news', icon: 'mega', col: 'b-yellow', d: 'News by category' },
  { t: 'Your Calendar', go: '/calendar', icon: 'calendar', col: 'b-blue', d: 'Upcoming holidays and events' },
  { t: 'Life at HCC', go: '/life', icon: 'users', col: 'b-yellow', d: 'Find your people' },
  { t: 'Employee Tool Kit: welcome message', go: '/kitMsg', icon: 'mega', col: 'b-teal', d: 'CHRO or CEO message' },
  { t: 'Know your acronyms', go: '/acronyms', icon: 'book', col: 'b-teal', d: 'Employee Tool Kit' },
  { t: 'Our location guide', go: '/locations', icon: 'pin', col: 'b-teal', d: 'Factory locations, factsheets and local site POCs' },
  { t: 'Have your say', go: '/say', icon: 'poll', col: 'b-green', d: 'Quizzes and polls' },
  { t: 'Quizzes and Games', go: '/games', icon: 'target', col: 'b-orange', d: 'Short quizzes and interactive games' },
  { t: 'Local news', go: '/local', icon: 'mega', col: 'b-green', d: 'Your plant or zone' },
  { t: 'Community', go: '/community', icon: 'chat', col: 'b-green', d: 'Employee resource groups and Viva Engage' },
  { t: 'HR Services', go: '/hr', icon: 'briefcase', col: 'b-red', d: 'Leave, benefits, jobs, referral' },
];
const MEGA = [
  { t: 'News and campaigns', go: '/news', icon: 'mega', col: 'b-yellow', d: 'Top Five News and campaign spotlights' },
  { t: 'Calendar', go: '/calendar', icon: 'calendar', col: 'b-blue', d: 'Events, trainings, special days and holidays' },
  { t: 'HR Services and utilities', go: '/hr', icon: 'briefcase', col: 'b-orange', d: 'Leave, benefits, job postings, learning' },
  { t: 'Presence in India', go: '/locations', icon: 'pin', col: 'b-teal', d: 'Factories, zones and offices' },
  { t: 'Smart Search', go: '/search', icon: 'search', col: 'b-red', d: 'Find anything across eKO' }
];
const CHECKS = [
  { id: 'c1', t: 'Take the welcome tour' },
  { id: 'c2', t: 'Choose your language' },
  { id: 'c3', t: 'Follow three topics' },
  { id: 'c4', t: 'Explore Brand Assets' }
];
const TOPICS = ['Sustainability', 'Inclusion', 'Brands', 'Safety', 'Culture', 'New launch', 'Recognition'];

/* ---------- state ---------- */
const S = {
  route: 'home', q: {}, lang: 'en', theme: 'light', scale: 1, contrast: false, motion: true,
  tab: 'you', hero: 0, checks: {}, topics: {}, poll: null, reacts: {}, joined: {},
  day: iso(TODAY), cal: { y: TODAY.getFullYear(), m: TODAY.getMonth(), sel: iso(TODAY), kind: 'all', mine: false },
  assetType: 'All', assetQ: '', zone: 'all', feedTab: 'general', fnTab: 'commercial', newsTopic: 'All',
  modal: null, drawer: null, menu: null, mega: false, qlMega: false, palette: false, pq: '', psel: 0, previewBar: false,
  ql: null, qlEdit: false, say: { poll: null, quiz: null }, dept: null, railExtra: null, sideOpen: 'hr', sideMini: false, signed: false, logoLayout: 'inline', pops: 0
};
const t = (k) => (I18N[S.lang] && I18N[S.lang][k]) || I18N.en[k] || k;
const im = (key, alt, cls) => `<img class="${cls || 'im'}" src="${IMG[key]}" alt="${esc(alt)}">`;
const fmt = (d) => d.getDate() + ' ' + MON[d.getMonth()].slice(0, 3);
const parseISO = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dowOf = (d) => (d.getDay() + 6) % 7;
const eventsOn = (s) => EVENTS.filter((e) => e.d === s);

function secH(title, o) {
  o = o || {};
  return `<div class="sec-h"><h2>${title}</h2>${o.chip ? `<span class="chip k">${o.chip}</span>` : ''}${o.chip2 ? `<span class="chip">${o.chip2}</span>` : ''}${o.more ? `<a class="more" href="#${o.more[1]}">${o.more[0]} ${ic('arrow', 16)}</a>` : ''}${o.sub ? `<p class="sub">${o.sub}</p>` : ''}<div class="spec" aria-hidden="true"></div></div>`;
}
const CRUMB_TO = { 'Our HCC': 'ourHccb', 'Our Leadership': 'leadership', 'Our leadership': 'leadership', 'Functions': 'functions', 'Brand Assets': 'assets', 'Toolkit': 'toolkit', 'Employee Tool Kit': 'toolkit', 'Recent news': 'news', 'News and campaigns': 'news', 'Calendar': 'calendar', 'Community': 'community', 'HR Services': 'hr', 'Presence in India': 'locations', 'Life at HCC': 'life', 'Have your say': 'say', 'Quizzes and Games': 'games', 'Local news': 'local', 'Smart Search': 'search' };
function crumbs(...p) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#/home">Home</a>${p.map((x, i) => { const last = i === p.length - 1; const r = CRUMB_TO[x]; return `${ic('right', 14)}${last ? `<span aria-current="page">${x}</span>` : r && ROUTES[r] ? `<a href="#/${r}">${x}</a>` : `<span>${x}</span>`}`; }).join('')}</nav>`;
}
function pageHero(img, alt, kicker, title, text, extra) {
  return `<section class="ph-hero rv">${im(img, alt)}<div class="in"><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${text}</p>${extra || ''}</div></section>`;
}
function newsOrder(tab) {
  const score = (n) => (tab === 'function' ? (n.fn.includes('commercial') ? 2 : 0) : tab === 'location' ? (n.loc.includes('south') ? 2 : 0) : 0);
  return NEWS.map((n, i) => ({ n, i })).sort((a, b) => score(b.n) - score(a.n) || a.i - b.i).map((x) => x.n);
}
const reactBtn = (id) => {
  const r = S.reacts[id] || { on: false, c: 0 };
  return `<button class="react" data-act="react" data-id="${id}" aria-pressed="${r.on}" aria-label="Celebrate">${ic('sparkle', 16)}<span>${r.on ? 'Celebrated' : 'Celebrate'}${r.c ? ' ' + r.c : ''}</span></button>`;
};
function newsCard(n, i, big) {
  return `<article class="card lift ${big ? 'n-big' : 'n-sm'}"><button class="n-media" data-act="story" data-id="${n.id}" aria-label="Open story: ${esc(n.t)}" style="display:block;width:100%">${im(n.img, n.alt)}</button><span class="notch tl" aria-hidden="true"><span class="n-num inn">${i + 1}</span></span><div class="n-body"><div class="row" style="gap:8px"><span class="chip t-${n.col}">${n.tag}</span></div><h3>${esc(n.t)}</h3>${big ? `<p class="muted">${esc(n.s)}</p><div><button class="btn dark sm" data-act="story" data-id="${n.id}">Read the story ${ic('arrow', 16)}</button></div>` : ''}<div class="n-meta"><span>${n.read}</span><span style="margin-left:auto">${reactBtn(n.id)}</span></div></div></article>`;
}

/* ---------- HOME ---------- */
function qaCard(q, i) {
  return `<button class="qa" style="--tint:var(--${q.tint})" data-act="qa" data-i="${i}"><span class="qi" aria-hidden="true">${ic(q.icon, 22)}</span><strong>${q.t}</strong><span class="d">${q.d}</span><span class="notch" aria-hidden="true"><span class="nbtn">${ic('ext', 18)}</span></span></button>`;
}
function homeHero() {
  const h = new Date().getHours();
  const g = h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE');
  const tabs = [['you', t('foryou')], ['function', t('myfunc')], ['location', t('myloc')]];
  const ctx = { you: 'Showing what is trending across HCC for you.', function: 'Prioritizing Commercial, your function.', location: 'Prioritizing the South zone, your location.' }[S.tab];
  const msgT = { you: 'A message for you', function: 'A message for Commercial', location: 'A message for the South zone' }[S.tab];
  return `<section class="welcome rv" aria-label="Welcome">
    <div class="wl">
      <span class="eyebrow2">${DOW[dowOf(TODAY)]}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span>
      <h1>${g}, ${EKO_ME.firstH}<b class="dotr"></b></h1>
      <p class="muted">Here is a quick overview of what matters at HCC this week.</p>
      <div class="pills" role="tablist" aria-label="Personalize your homepage">${tabs.map(([k, l]) => `<button class="pill" role="tab" data-act="tab" data-v="${k}" data-fk="tab${k}" aria-selected="${S.tab === k}">${l}</button>`).join('')}</div>
      <div class="ctx2" aria-live="polite">${ctx}</div>
      <div class="qas">${QA.map(qaCard).join('')}</div>
      <div class="msg2"><span class="b" aria-hidden="true">${ic('mega', 20)}</span><div><strong>${msgT}</strong><span>Please complete the safety refresher on 14 October.</span></div></div>
    </div>
    <div class="car" id="car" role="region" aria-roledescription="carousel" aria-label="Featured stories">
      ${HERO.map((s, i) => `<div class="slide ${i === S.hero ? 'on' : ''}" data-i="${i}" aria-hidden="${i !== S.hero}">${im(s.img, s.alt, 'im')}<div class="cap"><div class="grow"><span class="eyebrow">${s.k}</span><h3>${s.t}</h3></div>${s.act ? `<button class="btn light" data-act="${s.act}">${s.cta} ${ic('arrow', 16)}</button>` : `<a class="btn light" href="#${s.go}">${s.cta} ${ic('arrow', 16)}</a>`}</div></div>`).join('')}
      <div class="dots">${HERO.map((s, i) => `<button data-act="hero:go" data-i="${i}" aria-label="Show slide ${i + 1}" aria-current="${i === S.hero}"></button>`).join('')}</div>
      <span class="notch"><span class="car-ctl"><button data-act="hero:prev" aria-label="Previous slide">${ic('left', 20)}</button><button data-act="hero:next" aria-label="Next slide">${ic('right', 20)}</button></span></span>
    </div>
  </section>`;
}
function homeStart() {
  const done = CHECKS.filter((c) => S.checks[c.id]).length;
  const p = Math.round((done / CHECKS.length) * 100);
  const opts = ['Half Time Surprise', 'Sprite, Scan. Laugh. Chill.', 'Fanta Mangta'];
  return `<section class="duo rv"><article class="card pad"><div class="row"><span class="chip t-yellow">Pulse poll</span><span class="chip">Takes 5 seconds</span></div><h3 style="margin:12px 0 4px">Which campaign should we feature next?</h3><p class="muted" style="font-size:.9rem">Your vote helps shape the homepage.</p><div role="group" aria-label="Poll options">${opts.map((o, i) => `<button class="opt" data-act="vote" data-v="${i}" data-fk="opt${i}" aria-pressed="${S.poll === i}">${ic(S.poll === i ? 'check' : 'poll', 18)} ${o}</button>`).join('')}</div><p class="muted" style="font-size:.84rem;margin-top:12px" aria-live="polite">${S.poll == null ? 'Results are shared after the poll closes.' : 'Thanks, your vote is in. Results are shared after the poll closes.'}</p></article>
  <article class="card pad"><div class="row" style="gap:18px;flex-wrap:nowrap"><div class="ring" style="--p:${p}"><b>${done}/${CHECKS.length}</b></div><div><h3>Your start checklist</h3><p class="muted" style="font-size:.9rem">Four quick steps to make eKO yours.</p></div></div><div class="cl" role="group" aria-label="Start checklist">${CHECKS.map((c) => `<button data-act="check" data-id="${c.id}" data-fk="chk${c.id}" role="checkbox" aria-checked="${!!S.checks[c.id]}"><span class="bx">${S.checks[c.id] ? ic('check', 16, 3) : ''}</span><span class="t">${c.t}</span></button>`).join('')}</div></article></section>`;
}
function homeNews() {
  const list = newsOrder(S.tab);
  return `<section class="rv" id="news">${secH(t('news'), { chip: 'Weekly', chip2: 'Week of ' + fmt(TODAY), more: ['All news and campaigns', '/news'] })}<div class="bento">${list.map((n, i) => newsCard(n, i, i === 0)).join('')}</div></section>`;
}
function homeBrands() {
  return `<section class="rv">${secH('Our brands in the market', { sub: 'Campaign spotlights you will see on shelves, screens and the street.', more: ['Open Brand Assets', '/assets'] })}<div class="strip" tabindex="0" aria-label="Brand campaigns">${BRANDS.map((b) => `<a class="bcard" href="#/assets" aria-label="${esc(b.t)}">${im(b.img, b.alt)}<div class="lb"><span>${esc(b.t)}</span><span>${b.tag}</span></div></a>`).join('')}</div></section>`;
}
function homeLeaderVideo() {
  return `<section class="lv rv"><div><div class="sec-h" style="margin-bottom:16px"><h2>${t('leader')}</h2><span class="chip k">Monthly</span><span class="chip">October</span><div class="spec" aria-hidden="true"></div></div>
    <article class="leader">${im('ceo', 'Portrait of the HCC CEO', 'pt')}<div><span class="chip">CEO, HCC</span><h3>Hemant Rupani</h3><p>His personal picks on food, movies, holidays, apps and a favorite quote, as featured in the press.</p></div><span class="notch"><button class="nbtn" data-act="modal" data-type="clip" aria-label="Read the feature">${ic('ext', 18)}</button></span></article></div>
    <div><div class="sec-h" style="margin-bottom:16px"><h2>${t('video')}</h2><span class="chip k">Weekly</span><div class="spec" aria-hidden="true"></div></div>
    <button class="video" data-act="modal" data-type="video" aria-label="Play Video of the Week: leadership conversation">${im('video', 'A leader speaking in an interview', 'im')}<div class="tg"><span class="chip t-yellow">Leadership conversation</span></div><span class="pl" aria-hidden="true">${ic('play', 30)}</span><div class="vt"><h3>In conversation with our leaders</h3><span style="font-size:.84rem;opacity:.9">Watch the full interview</span></div></button></div></section>`;
}
function homeCalendar() {
  const start = new Date(TODAY);
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  const evs = eventsOn(S.day);
  const sd = parseISO(S.day);
  const up = EVENTS.filter((e) => e.up).slice(0, 3);
  return `<section class="cg rv" id="cal"><div>${secH(t('cal'), { chip: 'Personalized', more: ['Open the calendar', '/calendar'] })}
    <article class="card pad"><div class="row" style="justify-content:space-between"><strong style="font-family:var(--font-d)">${MON[start.getMonth()]} ${start.getFullYear()}</strong><div class="pills"><span class="chip">Trainings</span><span class="chip">Campaigns</span></div></div>
    <div class="week" role="group" aria-label="Pick a day">${days.map((d) => { const s = iso(d); const e = eventsOn(s); return `<button class="day" data-act="day" data-d="${s}" data-fk="day${s}" aria-pressed="${s === S.day}"><small>${DOW[dowOf(d)]}</small><b>${d.getDate()}</b><span class="dts">${e.slice(0, 2).map((x) => `<i class="${x.k === 'campaign' || x.k === 'holiday' ? 'h' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
    <h4 style="margin:6px 0 4px">${DOW[dowOf(sd)]}, ${fmt(sd)}</h4>
    ${evs.length ? evs.map(evRow).join('') : '<p class="muted" style="padding:12px 4px">Nothing scheduled.</p>'}</article></div>
    <div>${secH('Coming up', { more: ['Calendar', '/calendar'] })}${up.map((e) => { const d = parseISO(e.d); return `<a class="lrow" href="#/calendar" style="text-decoration:none"><span class="dtb">${d.getDate()}<small>${MON[d.getMonth()].slice(0, 3).toUpperCase()}</small></span><span><strong>${esc(e.t)}</strong><span class="m">${e.sub}</span></span></a>`; }).join('')}</div></section>`;
}
function evRow(e) {
  const d = parseISO(e.d); const k = EV_KIND[e.k];
  return `<div class="ev"><div class="dt ${k[1]}">${d.getDate()}<small>${MON[d.getMonth()].slice(0, 3)}</small></div><div><strong>${esc(e.t)}</strong><span class="m">${k[0]}${e.time ? ', ' + e.time : ''}${e.place ? ', ' + e.place : ''}</span></div></div>`;
}
function ergCard(e) {
  const j = S.joined[e.id];
  return `<article class="card lift erg"><div class="mm">${im(e.img, e.alt)}</div><div class="bd"><div class="row" style="gap:10px"><span class="b b-${e.col}" style="width:38px;height:38px;border-radius:12px;display:grid;place-items:center;color:#111111">${ic(e.icon, 20)}</span><h3>${e.t}</h3></div><p class="muted" style="font-size:.9rem">${e.d}</p><p style="font-size:.84rem;font-weight:600">${e.next}</p><div class="row" style="margin-top:auto;justify-content:space-between"><span class="av-st" aria-hidden="true"><span class="avatar b-yellow" style="color:#111111">AB</span><span class="avatar b-green" style="color:#111111">CD</span><span class="avatar b-blue">EF</span></span><button class="btn sm ${j ? 'ghost' : 'dark'}" data-act="join" data-id="${e.id}" aria-pressed="${!!j}">${j ? 'Joined' : 'Join'}</button></div></div></article>`;
}
function postHtml(p) {
  const r = S.reacts[p.id] || { on: false, c: 0 };
  return `<div class="post"><div class="hd"><span class="avatar ${p.col}" style="${p.col === 'b-yellow' ? 'color:#111111' : ''}">${p.ini}</span><div><strong>${p.who}</strong><span>${p.when}</span></div></div><p>${p.txt}</p>${p.img ? `<div class="pi">${im(p.img, p.alt)}</div>` : ''}<div class="acts">${reactBtn(p.id)}<button class="react" data-act="toast" data-m="Comments open in Viva Engage">${ic('chat', 16)}<span>Comment</span></button><button class="react" data-act="toast" data-m="Link copied">${ic('share', 16)}<span>Share</span></button></div></div>`;
}
function homeCommunity() {
  return `<section class="cm rv">${'<div>' + secH(t('erg'), { sub: 'Find your people. Every group has its own page and a Viva Engage community.', more: ['All groups', '/community'] }) + `<div class="grid g3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${ERGS.map(ergCard).join('')}</div></div>`}
    <div>${secH('Social feed', { chip: 'Viva Engage', more: ['Open the feed', '/community'] })}<article class="card"><div class="compose">${EKO_ME.av}<input aria-label="Share something with your colleagues" placeholder="Share something with your colleagues" data-act="toast" data-m="Posting opens in Viva Engage"></div>${POSTS.slice(0, 1).map(postHtml).join('')}</article></div></section>`;
}
function homeIndia() {
  return `<section class="rv">${secH(t('india'), { chip: 'Factories and zones', more: ['Open the map', '/locations'] })}<div class="india"><div class="photo-card">${im('factory', 'Employees standing in front of the HCC plant')}<div class="ov"><span class="eyebrow">Our people, our plants</span><h3 style="font-size:1.5rem;margin-top:6px">Find a factory, a zone office or a distribution center</h3></div></div>${mapPanel()}</div></section>`;
}
function mapPanel() {
  const pins = [['34%', '24%', 'red'], ['46%', '40%', 'dk'], ['28%', '52%', 'dk'], ['60%', '60%', 'red'], ['42%', '72%', 'dk'], ['68%', '32%', 'dk'], ['22%', '68%', 'dk']];
  return `<div class="ph-map"><div class="gridbg"></div>${pins.map((p) => `<span class="pin ${p[2]}" style="left:${p[0]};top:${p[1]}">${ic('pin', 28)}</span>`).join('')}<div style="position:absolute;left:16px;right:16px;bottom:16px;text-align:left;background:rgba(0,0,0,.72);padding:12px 16px;border-radius:14px;font-size:.84rem">Factories, zone offices and distribution centers across India.</div></div>`;
}
function homeThrive() {
  const th = [['Growth', 'Curiosity drives innovation.', 'b-green'], ['Belongingness', 'Mutual respect builds belonging.', 'b-orange'], ['Wellbeing', 'Holistic practices keep us well.', 'b-teal'], ['Impact', 'Agility heightens individual impact.', 'b-yellow']];
  return `<section class="rv">${secH('Thrive at HCC', { sub: 'The four pillars behind how we work.', more: ['Our HCC', '/ourHccb'] })}<div class="thrive">${th.map((x, i) => `<div class="th ${x[2]}"><span class="n">0${i + 1}</span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>`;
}

/* ---------- OUR HCC ---------- */
function pageOur() {
  const th = [['Growth', 'Curiosity drives innovation, so we keep learning and keep asking why.', 'b-green', 'sparkle'], ['Belongingness', 'Mutual respect lets everyone bring their whole selves to work.', 'b-orange', 'users'], ['Wellbeing', 'Holistic practices keep our people, and our families, well.', 'b-teal', 'heart'], ['Impact', 'Fast paced agility heightens the impact each of us makes.', 'b-yellow', 'target']];
  return `${crumbs('Our HCC')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Who we are', 'On a mission to refresh the nation', 'Since 14 February 1997, in Bengaluru, we have been the reason behind joyous moments and smiles shared by millions.')}
  <section class="rv">${secH('Thrive, our way of working', { sub: 'Built on four pillars. Source: hccb.in' })}<div class="grid g4">${th.map((x) => `<article class="card pad lift"><span class="b ${x[2]}" style="width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#111111">${ic(x[3], 26)}</span><h3 style="margin:14px 0 6px">${x[0]}</h3><p class="muted">${x[1]}</p></article>`).join('')}</div></section>
  <section class="lv rv"><article class="card" style="display:flex;flex-direction:column">${im('gptw', 'Colleagues celebrating, Great Place To Work Certified badge', 'im')}<div style="padding:22px"><span class="chip t-orange">Recognition</span><h3 style="margin:10px 0 6px">A Great Place To Work</h3><p class="muted">Teamwork makes the dream work. We are Great Place To Work Certified, India 2023.</p></div></article>
  <article class="card" style="display:flex;flex-direction:column">${im('factory', 'Employees outside the HCC plant', 'im')}<div style="padding:22px"><span class="chip t-green">Our people</span><h3 style="margin:10px 0 6px">People behind every bottle</h3><p class="muted">From the plant floor to the shelf, thousands of colleagues work as one team.</p></div></article></section>
  <section class="rv">${secH('Keep exploring', {})}<div class="grid g3">${[['Our leadership', '/leadership', 'users', 'b-teal', 'Meet the leadership team'], ['Functions', '/functions', 'grid', 'b-green', 'See how the work is organized'], ['HR policies and documentation', '/hr', 'doc', 'b-yellow', 'Policies, handbooks and forms']].map((x) => `<a class="task" href="#${x[1]}"><span class="b ${x[3]}">${ic(x[2], 24)}</span><strong>${x[0]}</strong><span>${x[4]}</span></a>`).join('')}</div></section>`;
}
/* ---------- LEADERSHIP ---------- */
function pageLead() {
  return `${crumbs('Our leadership')}${pageHero('video', 'A leader speaking in an interview', 'Our leadership', 'The people steering HCC', 'Meet the leadership team, read their stories and hear them in their own words.')}
  <section class="lv rv"><article class="leader">${im('ceo', 'Portrait of the HCC CEO', 'pt')}<div><span class="chip">CEO, HCC</span><h3>Hemant Rupani</h3><p>His personal picks, from food to holidays, featured in the press.</p><button class="btn dark sm" data-act="modal" data-type="clip">Read the feature ${ic('arrow', 16)}</button></div></article>
  <button class="video" data-act="modal" data-type="video" aria-label="Play leadership conversation">${im('video', 'A leader speaking in an interview', 'im')}<div class="tg"><span class="chip t-yellow">Leadership conversation</span></div><span class="pl" aria-hidden="true">${ic('play', 30)}</span><div class="vt"><h3>In conversation with our leaders</h3></div></button></section>
  <section class="rv">${secH('Leadership team', { sub: 'Photos, names and roles are provided by HCC.' })}<div class="grid g3">${[['Deepthi Donald', 'Chief Financial Officer', 'DD'], ['Rakshith Sharma', 'VP, Integrated Supply Chain', 'RS'], ['Niraj Kumar', 'VP, Commercial', 'NK'], ['Dharmendra Singh', 'VP, Manufacturing', 'DS'], ['Karthik G', 'Chief Digital Officer', 'KG'], ['Sangita D Gopinath', 'Chief Human Resources Officer', 'SG']].map((L, i) => `<article class="card pad lift" style="text-align:center"><span class="avatar ${['b-yellow', 'b-green', 'b-orange', 'b-teal'][i % 4]}" style="width:84px;height:84px;font-size:1.2rem;margin:0 auto 12px;color:#111111">${L[2]}</span><h3 style="font-size:1.05rem">${L[0]}</h3><p class="muted" style="font-size:.88rem">${L[1]}, HCC</p></article>`).join('')}</div></section>`;
}
/* ---------- FUNCTIONS ---------- */
function pageFunc() {
  const f = FUNCS[S.fnTab];
  return `${crumbs('Functions')}<section class="rv">${secH('Functions', { sub: 'Choose a function to see its teams and contacts.' })}<div class="pills" role="tablist" aria-label="Functions">${Object.entries(FUNCS).map(([k, v]) => `<button class="pill" role="tab" data-act="fn" data-v="${k}" data-fk="fn${k}" aria-selected="${S.fnTab === k}">${v.t}</button>`).join('')}</div></section>
  <section class="lv rv"><article class="card" style="display:flex;flex-direction:column;min-height:100%">${im(f.img, f.alt, 'im')}<div style="padding:24px"><span class="chip k">Function</span><h2 style="font-size:1.8rem;margin:10px 0 6px">${f.t}</h2><p class="muted">${f.d}</p></div></article>
  <div><h3 style="margin-bottom:12px">Teams</h3><div class="grid g2">${f.teams.map((tm, i) => `<article class="card pad lift"><span class="b ${['b-yellow', 'b-green', 'b-orange', 'b-teal'][i]}" style="width:42px;height:42px;border-radius:12px;display:grid;place-items:center;color:#111111">${ic('users', 22)}</span><h4 style="margin:12px 0 4px">${tm}</h4><p class="muted" style="font-size:.86rem">${{ 'Sales': 'Distributors, outlets and the daily beat', 'Modern Trade': 'Supermarkets and e-commerce partners', 'Key Accounts': 'Large customers and partnerships', 'Marketing Activation': 'Campaigns in market and at retail', 'Manufacturing': 'Bottling lines, safety and output', 'Planning': 'Demand, supply and production plans', 'Logistics': 'Warehouses, fleets and distribution', 'Quality': 'Standards from water to finished pack', 'Finance': 'Budgets, reporting and controls', 'Human Resources': 'Hiring, growth and wellbeing', 'Legal': 'Contracts, compliance and governance', 'Digital and IT': 'Systems, data and devices' }[tm] || 'Part of the HCC team'}</p></article>`).join('')}</div><h3 style="margin:22px 0 12px">Key contacts</h3><article class="card">${PEOPLE.map((p) => `<div class="ev"><span class="avatar b-yellow" style="color:#111111;width:42px;height:42px">${p.ini}</span><div><strong>${p.n}</strong><span class="m">${p.r}</span></div></div>`).join('')}</article></div></section>
  <section class="rv"><article class="card pad row" style="justify-content:space-between"><div><h3>HR policies and documentation</h3><p class="muted">Handbooks, policies and forms for every function.</p></div><a class="btn dark" href="#/hr">Open HR Services ${ic('arrow', 16)}</a></article></section>`;
}
/* ---------- ASSETS ---------- */
function pageAssets() {
  const types = ['All', 'Campaign', 'Photography', 'Social tile', 'Video'];
  const q = S.assetQ.toLowerCase();
  const list = ASSETS.filter((a) => (S.assetType === 'All' || a.type === S.assetType) && (!q || a.name.toLowerCase().includes(q)));
  return `${crumbs('Brand Assets')}<section class="rv">${secH('Brand Assets', { sub: 'Download approved campaign visuals, photography and social tiles. Upload and approval queues arrive in Phase 2.' })}
  <div class="row" style="margin-bottom:22px;justify-content:space-between"><div class="pills" role="group" aria-label="Filter by type">${types.map((x) => `<button class="pill" data-act="assetType" data-v="${x}" data-fk="at${x}" aria-pressed="${S.assetType === x}">${x}</button>`).join('')}</div><div class="row"><input class="field" style="width:240px" id="assetq" data-in="assetQ" value="${esc(S.assetQ)}" placeholder="Search assets" aria-label="Search assets"><button class="btn ghost" disabled title="Arrives in Phase 2">${ic('plus', 16)} Upload, Phase 2</button></div></div>
  ${list.length ? `<div class="assets">${list.map((a) => `<button class="asset" data-act="modal" data-type="asset" data-id="${a.id}" aria-label="Open ${esc(a.name)}">${im(a.img, a.name)}<div class="ov"><span class="btn light sm">${ic('download', 16)} Details</span></div><div class="meta"><strong>${esc(a.name)}</strong><span class="chip">${a.type}</span></div></button>`).join('')}</div>` : `<p class="muted">No assets match your search.</p>`}</section>`;
}
/* ---------- NEWS ---------- */
function pageNews() {
  const topics = ['All'].concat(TOPICS);
  const list = NEWS.filter((n) => S.newsTopic === 'All' || n.tag === S.newsTopic);
  return `${crumbs('News and campaigns')}${pageHero('qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'News and campaigns', 'What is happening across HCC', 'The Top Five News of the week, campaign spotlights and the stories behind them.')}
  <section class="rv">${secH('Follow your topics', { sub: 'Pick a topic to filter the stories. Your picks also tune your homepage.' })}<div class="pills">${topics.map((x) => `<button class="pill" data-act="topic" data-v="${x}" data-fk="tp${x}" aria-pressed="${S.newsTopic === x}">${x}</button>`).join('')}</div></section>
  <section class="rv">${secH('Top Five News in HCC', { chip: 'Weekly', chip2: 'Week of ' + fmt(TODAY) })}${list.length ? `<div class="bento">${list.map((n, i) => newsCard(n, i, i === 0 && list.length > 1)).join('')}</div>` : '<p class="muted">No stories in this topic this week.</p>'}</section>
  <section class="rv">${secH('Campaign spotlights', {})}<div class="strip" tabindex="0">${BRANDS.map((b) => `<a class="bcard" href="#/assets">${im(b.img, b.alt)}<div class="lb"><span>${esc(b.t)}</span><span>${b.tag}</span></div></a>`).join('')}</div></section>`;
}
/* ---------- CALENDAR ---------- */
function pageCal() {
  const c = S.cal; const first = new Date(c.y, c.m, 1); const lead = dowOf(first);
  const dim = new Date(c.y, c.m + 1, 0).getDate();
  const cells = []; for (let i = 0; i < lead; i++) cells.push(null); for (let d = 1; d <= dim; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  const kinds = [['all', 'All'], ['training', 'Trainings'], ['campaign', 'Campaigns'], ['event', 'Events'], ['erg', 'Community'], ['holiday', 'Holidays']];
  const show = (e) => c.kind === 'all' || e.k === c.kind;
  const sel = EVENTS.filter((e) => e.d === c.sel && show(e));
  const monthList = EVENTS.filter((e) => e.d.startsWith(c.y + '-' + String(c.m + 1).padStart(2, '0')) && show(e));
  return `${crumbs('Calendar')}<section class="rv">${secH(t('cal'), { chip: 'Personalized', sub: 'Events, trainings, internal campaigns, special days and holidays.' })}
  <div class="row" style="justify-content:space-between;margin-bottom:18px"><div class="pills" role="group" aria-label="Filter calendar">${kinds.map((k) => `<button class="pill" data-act="calKind" data-v="${k[0]}" data-fk="ck${k[0]}" aria-pressed="${c.kind === k[0]}">${k[1]}</button>`).join('')}</div><button class="pill" data-act="calMine" aria-pressed="${c.mine}">${ic('user', 16)} Only mine</button></div>
  <div class="calp"><article class="card pad"><div class="row" style="justify-content:space-between;margin-bottom:12px"><button class="xbtn" data-act="calNav" data-v="-1" aria-label="Previous month">${ic('left', 18)}</button><h3>${MON[c.m]} ${c.y}</h3><button class="xbtn" data-act="calNav" data-v="1" aria-label="Next month">${ic('right', 18)}</button></div>
  <div class="mgrid">${DOW.map((d) => `<div class="hd">${d}</div>`).join('')}${cells.map((d) => { if (!d) return '<div></div>'; const s = c.y + '-' + String(c.m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'); const ev = EVENTS.filter((e) => e.d === s && show(e)); return `<button class="cell ${s === iso(TODAY) ? 'today' : ''}" data-act="calDay" data-d="${s}" data-fk="cd${s}" aria-pressed="${c.sel === s}" aria-label="${d} ${MON[c.m]}, ${ev.length} items"><b>${d}</b><span class="em">${ev.slice(0, 2).map((e) => `<span class="e" style="background:${EV_KIND[e.k][2]}"></span>`).join('')}</span></button>`; }).join('')}</div>
  <div class="pills" style="margin-top:16px">${Object.values(EV_KIND).map((k) => `<span class="chip"><i style="width:9px;height:9px;border-radius:50%;background:${k[2]};display:inline-block"></i> ${k[0]}</span>`).join('')}</div></article>
  <div><article class="card pad"><h3 style="margin-bottom:6px">${fmt(parseISO(c.sel))}</h3>${sel.length ? sel.map(evRow).join('') : '<p class="muted">Nothing on this day.</p>'}</article><article class="card pad" style="margin-top:20px"><h3 style="margin-bottom:6px">This month</h3>${monthList.length ? monthList.map(evRow).join('') : '<p class="muted">No items in this view.</p>'}</article></div></div></section>`;
}
/* ---------- COMMUNITY ---------- */
function pageComm() {
  const tabs = [['general', 'General'], ['dept', 'By department']];
  return `${crumbs('Community')}<section class="rv">${secH('Community', { sub: 'Social feed, groups and Viva Engage, signed in with your HCC account.' })}
  <div class="cm"><div><div class="pills" role="tablist" style="margin-bottom:16px">${tabs.map((x) => `<button class="pill" role="tab" data-act="feedTab" data-v="${x[0]}" data-fk="ft${x[0]}" aria-selected="${S.feedTab === x[0]}">${x[1]}</button>`).join('')}</div><article class="card"><div class="compose">${EKO_ME.av}<input aria-label="Share something" placeholder="Share something with your colleagues" data-act="toast" data-m="Posting opens in Viva Engage"></div>${POSTS.map(postHtml).join('')}</article></div>
  <div><h3 style="margin-bottom:14px">Groups</h3><div class="grid">${ERGS.map(ergCard).join('')}</div><article class="card pad" style="margin-top:20px"><span class="chip t-blue">Viva Engage</span><h3 style="margin:10px 0 6px">Open the full community</h3><p class="muted" style="margin-bottom:14px">Join conversations, follow communities and see every thread.</p><button class="btn dark" data-act="toast" data-m="Opens Viva Engage in a new tab">Open Viva Engage ${ic('arrow', 16)}</button></article></div></div></section>`;
}
/* ---------- HR ---------- */
function pageHr() {
  return `${crumbs('HR Services')}<section class="rv">${secH('HR Services and utilities', { sub: 'Everything people ask HR for, in one place. These services arrive in Phase 2.' })}<div class="grid g3">${HR.map((h) => `<article class="card pad lift"><span class="b ${h.col}" style="width:52px;height:52px;border-radius:16px;display:grid;place-items:center;color:${h.col === 'b-blue' ? '#FFFFFF' : '#111111'}">${ic(h.icon, 26)}</span><h3 style="margin:14px 0 6px">${h.t}</h3><p class="muted" style="margin-bottom:16px">${h.d}</p><button class="btn ghost sm" data-act="toast" data-m="${h.t} arrives in Phase 2">Open ${ic('arrow', 16)}</button></article>`).join('')}</div></section>`;
}
/* ---------- LOCATIONS ---------- */
function pageLoc() {
  const list = SITES.filter((s) => S.zone === 'all' || s.z === S.zone);
  return `${crumbs('Presence in India')}<section class="rv">${secH('Presence in India', { chip: 'Factories and zones', sub: 'Filter by zone to see factories, zone offices and distribution centers.' })}<div class="pills" role="tablist" style="margin-bottom:18px">${ZONES.map((z) => `<button class="pill" role="tab" data-act="zone" data-v="${z.id}" data-fk="z${z.id}" aria-selected="${S.zone === z.id}">${z.n}</button>`).join('')}</div>
  <div class="india">${mapPanel()}<article class="card pad"><h3 style="margin-bottom:8px">${S.zone === 'all' ? 'All zones' : ZONES.find((z) => z.id === S.zone).n}</h3>${list.map((s) => `<div class="zl"><span class="dotp" style="background:${s.k === 'Zone office' ? 'var(--red)' : 'var(--ink)'}"></span><div style="flex:1"><strong>${s.n}</strong><br><span class="muted" style="font-size:.86rem">${s.c}</span></div><span class="chip">${s.k}</span></div>`).join('')}</article></div></section>
  <section class="photo-card rv" style="min-height:360px">${im('factory', 'Employees outside the HCC plant')}<div class="ov"><span class="eyebrow">Our people, our plants</span><h3 style="font-size:1.6rem;margin-top:6px">Thousands of colleagues, one team</h3></div></section>`;
}
/* ---------- SEARCH ---------- */
function searchIndex() {
  const out = [];
  PAGES.forEach((p) => out.push({ t: p.t, k: 'Pages', go: p.go, icon: p.icon, col: p.col, d: p.d }));
  NEWS.forEach((n) => out.push({ t: n.t, k: 'News', act: 'story', id: n.id, icon: 'mega', col: 'b-yellow', d: n.tag }));
  ASSETS.forEach((a) => out.push({ t: a.name, k: 'Assets', act: 'asset', id: a.id, icon: 'image', col: 'b-red', d: a.type }));
  EVENTS.forEach((e) => out.push({ t: e.t, k: 'Events', go: '/calendar', icon: 'calendar', col: 'b-blue', d: fmt(parseISO(e.d)) }));
  ERGS.forEach((e) => out.push({ t: e.t, k: 'Groups', go: '/community', icon: e.icon, col: 'b-green', d: 'Employee Resource Group' }));
  HR.forEach((h) => out.push({ t: h.t, k: 'HR', go: '/hr', icon: h.icon, col: h.col, d: 'HR Services' }));
  DEPTS.forEach((d) => d.items.forEach((x) => out.push({ t: x.t, k: 'Departments', go: x.go || '/home', icon: x.icon, col: d.col, d: I18N.en[d.k] })));
  PEOPLE.forEach((p) => out.push({ t: p.n + ', ' + p.r, k: 'People', go: '/functions', icon: 'user', col: 'b-soft', d: p.r }));
  return out;
}
function runSearch(q) {
  q = q.trim().toLowerCase(); if (!q) return [];
  return searchIndex().filter((x) => (x.t + ' ' + x.d + ' ' + x.k).toLowerCase().includes(q));
}
function pageSearch() {
  const q = S.q.q || ''; const res = runSearch(q);
  const kinds = ['All'].concat([...new Set(res.map((r) => r.k))]);
  const sel = S.q.k || 'All';
  const list = res.filter((r) => sel === 'All' || r.k === sel);
  return `${crumbs('Smart Search')}<section class="rv">${secH('Smart Search', { sub: q ? `${res.length} results for <strong>${esc(q)}</strong>` : 'Search news, people, functions and brand assets.' })}
  <div class="row" style="margin-bottom:16px"><input class="field" style="max-width:520px" id="sq" data-in="searchQ" value="${esc(q)}" placeholder="${t('search')}" aria-label="Search"><div class="pills">${kinds.map((k) => `<button class="pill" data-act="sKind" data-v="${k}" data-fk="sk${k}" aria-pressed="${sel === k}">${k}</button>`).join('')}</div></div>
  <article class="card">${list.length ? list.map((r) => `<button class="pop it" style="position:static;width:100%;border-radius:0;box-shadow:none" data-act="${r.act ? 'open:' + r.act : 'go'}" data-to="${r.go || ''}" data-id="${r.id || ''}"><span class="b ${r.col}">${ic(r.icon, 20)}</span><div><strong>${esc(r.t)}</strong><span>${r.k}, ${esc(r.d)}</span></div></button>`).join('') : '<p class="muted" style="padding:24px">Try a brand name, a campaign or a function.</p>'}</article></section>`;
}

/* ===================== v4 HOME — immersive folds ===================== */
const V4_ROT = ['news', 'people', 'brands', 'moments'];
function fhead(k, title, o) {
  o = o || {};
  return `<div class="fh${o.light ? ' l' : ''}"><div class="fh-t">${k ? `<span class="eyb${o.light ? ' l' : ''} up">${k}</span>` : ''}<h2 class="up" style="--d:1">${title}</h2>${o.sub ? `<p class="fsub up" style="--d:2">${o.sub}</p>` : ''}</div>${o.right ? `<div class="fh-r up" style="--d:2">${o.right}</div>` : ''}</div>`;
}
const slNav = (id) => `<div class="sl-nav"><button data-sl="${id}" data-dir="-1" aria-label="Previous">${ic('left', 20)}</button><button data-sl="${id}" data-dir="1" aria-label="Next">${ic('right', 20)}</button></div>`;
const avs = () => `<span class="av-st" aria-hidden="true"><span class="avatar b-yellow" style="color:#111111">AB</span><span class="avatar b-green" style="color:#111111">CD</span><span class="avatar b-blue">EF</span></span>`;

function v4Hero() {
  const h = new Date().getHours();
  const g = h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE');
  const tabs = [['you', t('foryou')], ['function', t('myfunc')], ['location', t('myloc')]];
  const ctx = { you: 'Showing what is trending across HCC for you.', function: 'Prioritizing Commercial, your function.', location: 'Prioritizing the South zone, your location.' }[S.tab];
  const msgT = { you: 'A message for you', function: 'For Commercial', location: 'For the South zone' }[S.tab];
  return `<section class="fold f-hero rv" id="hero" aria-label="Welcome">
    <div class="hz-bg" aria-hidden="true"><i class="blob bl1" data-depth="-36"></i><i class="blob bl2" data-depth="44"></i><i class="blob bl3" data-depth="-20"></i><div class="hfizz" id="hfizz"></div></div>
    <div class="fw hz">
      <div class="hz-l">
        <span class="eyb l up">${DOW[dowOf(TODAY)]}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span>
        <h1 class="up" style="--d:1">${g},<br>${EKO_ME.firstH}<b class="dotw"></b></h1>
        <p class="hz-rot up" style="--d:2">Everything that moves HCC, in one place: <span class="rw">${V4_ROT.map((w) => `<b>${w}.</b>`).join('')}</span></p>
        <div class="hz-tabs up" style="--d:3" role="tablist" aria-label="Personalize your homepage">${tabs.map(([k, l]) => `<button class="pill" role="tab" data-act="tab" data-v="${k}" data-fk="tab${k}" aria-selected="${S.tab === k}">${l}</button>`).join('')}</div>
        <p class="hz-ctx up" style="--d:3" aria-live="polite">${ctx}</p>
        <div class="hz-cta up" style="--d:4"><button class="bt bt-w" data-act="jump" data-to="news-f">See what's new ${ic('arrow', 18)}</button><button class="bt bt-gl" data-act="tour:start">${ic('play', 16)} Take the tour</button></div>
      </div>
      <div class="hz-r" aria-hidden="false"></div>
    </div>
    <div class="hz-art" data-depth="12">
      <span class="arc a1" aria-hidden="true"></span><span class="arc a2" aria-hidden="true"></span>
      <figure class="hz-circ">${im('team', 'Colleagues laughing together at a colorful tiled wall')}</figure>
      <button class="hz-play" data-act="modal" data-type="video" aria-label="Play Video of the Week"><span>${ic('play', 26)}</span></button>
      <span class="hz-hatch" aria-hidden="true"></span>
    </div>
    <button class="cue" data-act="jump" data-to="ql-f" aria-label="Scroll to your shortcuts"><span></span></button>
  </section>`;
}
function v4Quick() {
  return `<section class="fold f-ql rv" id="ql-f" aria-label="Your shortcuts"><div class="fw">
    ${fhead('Jump right in', 'Your <em>shortcuts.</em>', { right: `<button class="lnk" data-act="side">All departments &amp; tools ${ic('arrow', 16)}</button>` })}
    <div class="qlr">${qlOrder().map((k, i) => { const q = QL_ALL[k]; return `<button class="qx up" style="--d:${i}" data-act="qlGo" data-k="${k}"><span class="qc ${q.col}">${ic(q.icon, 28, 1.7)}</span><span class="ql-t">${q.t}</span><span class="ql-d">${esc(q.d || '')}</span></button>`; }).join('')}</div>
    <div class="qa4">${QA.map((q, i) => `<button class="qa-l up" style="--d:${i}" data-act="qa" data-i="${i}"><span class="n">0${i + 1}</span><span class="t">${q.t}</span><span class="d">${q.d}</span><span class="ar">${ic('ext', 20)}</span></button>`).join('')}</div>
  </div></section>`;
}
function v4News() {
  const list = newsOrder(S.tab);
  return `<section class="fold f-news rv" id="news-f" aria-label="${t('news')}">
    <div class="fw">${fhead('Top five · Today, ' + DOW[dowOf(TODAY)] + ' ' + TODAY.getDate() + ' ' + MON[TODAY.getMonth()].slice(0, 3) + ' ' + TODAY.getFullYear(), 'News that moved <em>HCC.</em>', { right: slNav('ns') + `<a class="lnk" href="#/news">All news ${ic('arrow', 16)}</a>` })}</div>
    <div class="sl" data-slider id="ns" tabindex="0" aria-label="Top five news. Drag, or use the arrow keys"><div class="sl-track">${list.map((n, i) => `<article class="nc4" data-tilt><button class="nc-media" data-act="story" data-id="${n.id}" aria-label="Open story: ${esc(n.t)}">${im(n.img, n.alt)}</button><span class="nc-n" aria-hidden="true">0${i + 1}</span><div class="nc-b"><span class="chip t-${n.col}">${n.tag}</span><h3>${esc(n.t)}</h3><div class="nc-m"><span>${n.read}</span>${reactBtn(n.id)}</div></div></article>`).join('')}</div></div>
    <div class="fw"><div class="sl-prog" data-for="ns"><i></i></div></div>
  </section>`;
}
function v4Leader() {
  const sl = [{ img: 'ceo', alt: 'Hemant Rupani, Chief Executive Officer, HCC' }];
  const k = S.ldI || 0;
  return `<section class="fold f-lead ldq rv" aria-label="${t('leader')}"><div class="fw ldq-g">
    <div class="ldq-l">
      <span class="eyb up">${t('leader')} · Monthly</span>
      <h2 class="ldq-name up" style="--d:1">Hemant<br>Rupani</h2>
      <p class="ldq-role up" style="--d:2">Chief Executive Officer</p>
      <p class="ldq-d up" style="--d:2">His personal picks on food, movies, holidays, apps and a favorite quote, as featured in the press.</p>
      <button class="bt bt-k up" style="--d:3" data-act="modal" data-type="clip">Read the feature ${ic('ext', 18)}</button>
      <button class="ldq-v up" style="--d:4" data-act="modal" data-type="video" aria-label="Play Video of the Week: leadership conversation">
        <span class="ldq-vim">${im('video', 'A leader speaking in an interview')}</span>
        <span class="ldq-pl" aria-hidden="true">${ic('play', 26)}</span>
        <span class="ldq-vt"><span>${t('video')} · Weekly</span><strong>In conversation with our leaders</strong></span>
      </button>
    </div>
    <div class="ldq-art up" style="--d:2">
      <span class="ldq-b b1" aria-hidden="true"></span><span class="ldq-b b2" aria-hidden="true"></span>
      <figure class="ldq-ph" id="ldsl" aria-roledescription="carousel" aria-label="Leader in Focus">${sl.map((n, i) => `<div class="ldq-im ${i === k ? 'on' : ''}" aria-hidden="${i !== k}">${im(n.img, n.alt)}</div>`).join('')}${sl.length > 1 ? `<div class="ldq-seg" aria-hidden="true">${sl.map((n, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div>` : ''}</figure>
      <span class="ldq-hatch" aria-hidden="true"></span>
      <div class="ldq-card">
        <span class="ldq-k"><span class="chip t-yellow">Chief Executive Officer</span>${t('leader')} · Monthly</span>
        <h3>Hemant Rupani</h3>
        <button class="ldq-r" data-act="modal" data-type="clip">Read the feature ${ic('arrow', 14)}</button>
        ${sl.length > 1 ? `<div class="ldq-nav"><div class="ldq-dots" role="tablist" aria-label="Choose a picture">${sl.map((n, i) => `<button role="tab" aria-selected="${i === k}" aria-label="Picture ${i + 1}" data-act="ldGo" data-v="${i}"><i></i></button>`).join('')}</div>
        <div class="ldq-ar"><button data-act="ldGo" data-v="prev" aria-label="Previous picture">${ic('left', 16)}</button><button data-act="ldGo" data-v="next" aria-label="Next picture">${ic('right', 16)}</button></div></div>` : ''}
      </div>
    </div>
  </div></section>`;
}
function ldSet(i) {
  const n = $$('#ldsl .ldq-im').length; if (!n) return;
  S.ldI = (i + n) % n;
  $$('#ldsl .ldq-im').forEach((e, j) => { e.classList.toggle('on', j === S.ldI); e.setAttribute('aria-hidden', j !== S.ldI); });
  $$('.ldq-dots button').forEach((e, j) => e.setAttribute('aria-selected', j === S.ldI));
  $$('#ldsl .ldq-seg i').forEach((e, j) => { e.classList.remove('on'); void e.offsetWidth; e.classList.toggle('on', j === S.ldI); });
}
function v4Stats() {
  const st = [[184, '', 'Safe days at Nagpur', 'green'], [12, '', 'New joiners, South zone', 'yellow'], [3240, '+', 'Learning hours logged', 'orange'], [62, '%', 'Town-hall response', 'teal']];
  return `<section class="fold f-stats rv" aria-label="${t('glance')}"><div class="fw">
    ${fhead(t('glance'), 'September, by the <span style="color:var(--yellow)">numbers.</span>', { light: 1, sub: 'A quick pulse of HCC, from our plants to our people.' })}
    <div class="st4">${st.map((s, i) => `<div class="sx up" style="--d:${i}"><span class="sv" data-count="${s[0]}" data-suf="${s[1]}" data-k="st${i}">${fmtN(s[0])}${s[1]}</span><span class="sl4 c-${s[3]}">${s[2]}</span></div>`).join('')}</div>
  </div></section>`;
}
function v4Say() {
  const pv = S.say.poll, qv = S.say.quiz;
  const counts = SAY_POLL.base.map((c, i) => c + (pv === i ? 1 : 0)); const tot = counts.reduce((a, b) => a + b, 0);
  const poll = pv == null
    ? SAY_POLL.opts.map((o, i) => `<button class="op" data-act="sayPoll" data-v="${i}" data-fk="sp${i}">${o}</button>`).join('') + '<p class="note">Tap an option to vote</p>'
    : SAY_POLL.opts.map((o, i) => { const p = Math.round((counts[i] / tot) * 100); return `<div class="op res ${pv === i ? 'me' : ''}"><span class="fill" style="width:${p}%"></span>${pv === i ? ic('check', 18) : ''}<span>${o}</span><span class="pcp">${p}%</span></div>`; }).join('') + `<p class="note" aria-live="polite">Thanks for voting. ${tot} responses so far.</p>`;
  const quiz = SAY_QUIZ.opts.map((o, i) => { const c = qv == null ? '' : i === SAY_QUIZ.ans ? 'ok' : i === qv ? 'no' : ''; return `<button class="op ${c}" data-act="sayQuiz" data-v="${i}" data-fk="sq${i}" ${qv != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('') + `<p class="note" aria-live="polite">${qv == null ? 'Pick an answer to check it' : (qv === SAY_QUIZ.ans ? 'Correct! ' : 'Not quite. ') + SAY_QUIZ.why}</p>`;
  return `<section class="fold f-say rv" aria-label="Have your say"><div class="fw">
    ${fhead('Have your say', 'Quizzes &amp; <em>polls.</em>', { sub: 'A live poll and a quick quiz. Results update instantly.' })}
    <div class="say4"><div class="sv4 up"><span class="kk">${ic('poll', 16)} Live poll · 62% have responded</span><h3>${SAY_POLL.q}</h3><div class="o4" role="group" aria-label="Poll options">${poll}</div></div>
    <div class="sv4 up" style="--d:2"><span class="kk">${ic('target', 16)} Quick quiz · Safety Champion series</span><h3>${SAY_QUIZ.q}</h3><div class="o4" role="group" aria-label="Quiz options">${quiz}</div></div></div>
  </div></section>`;
}
function v4Conveyor() {
  const AW = [
    { id: 'award-top-employer', t: 'Top Employer 2026', d: 'Our people practices, now recognised globally' },
    { id: 'award-et-shark', t: 'ET BrandEquity Shark Awards 2026', d: 'GreenSweep: Driving Sustainability Through Community Engagement' },
    { id: 'award-pro-mfg', t: 'Pro MFG Manufacturing Confluence 2026', d: 'Leading with Safety, Winning with Purpose' },
    { id: 'award-bidadi-boiler', t: 'Best Boiler Award', d: 'Bidadi factory wins Best Boiler Award' }
  ];
  const col = { 'lt-red': 'c-red', 'lt-teal': 'c-teal', 'lt-ochre': 'c-ochre' };
  const S5 = SHOUTS.map((s) => (dupe) => `<article class="cvb-p"${dupe ? ' aria-hidden="true"' : ''}><span class="cvb-av ${col[s.col] || 'c-teal'}">${s.ini ? s.ini : ic(s.icon2 || s.icon, 22)}</span><p class="cvb-t">${s.html}</p><span class="cvb-tag">${ic(s.icon, 16)} ${s.tag}</span></article>`);
  const A4 = AW.map((a) => (dupe) => `<button type="button" class="cvb-p cvb-aw" data-eko-read="${a.id}"${dupe ? ' aria-hidden="true" tabindex="-1"' : ''}><span class="cvb-av c-ochre">${ic('award', 22)}</span><span class="cvb-t"><strong>${a.t}</strong>. ${a.d}</span><span class="cvb-tag">${ic('award', 16)} Award</span></button>`);
  const rowA = [S5[0], A4[0], S5[1], A4[1], S5[2]], rowB = [S5[3], A4[2], S5[4], A4[3]];
  const belt = (arr, rev) => `<div class="cvb-belt${rev ? ' rev' : ''}"><div class="cvb-win"><div class="cvb-track">${arr.map((f) => f(false)).join('')}${arr.map((f) => f(true)).join('')}</div></div>
      <span class="cvb-run top" aria-hidden="true"></span><span class="cvb-run bot" aria-hidden="true"></span>
      <span class="cvb-cap l" aria-hidden="true"><img src="/eko/content/conveyor/cap-ring.svg" alt=""></span><span class="cvb-cap r" aria-hidden="true"><img src="/eko/content/conveyor/cap-ring.svg" alt=""></span>
      <img class="cvb-gear l" src="/eko/content/conveyor/rotator.svg" alt="" aria-hidden="true"><img class="cvb-gear r" src="/eko/content/conveyor/rotator.svg" alt="" aria-hidden="true"><span class="cvb-frame" aria-hidden="true"></span></div>`;
  return `<section class="fold f-conv rv cvb" aria-label="On the conveyor">
    <div class="fw">${fhead('Shoutouts &amp; Milestones', 'On the Conveyor.', { light: 1, sub: 'Moments from the eKO community, rolling past.', right: '' })}</div>
    <div class="cvb-belts ${S.beltPaused ? 'paused' : ''}" id="belts">${belt(rowA, false)}${belt(rowB, true)}
      <button class="belt-pp cvb-pp" data-act="beltPP" aria-pressed="${!!S.beltPaused}" aria-label="${S.beltPaused ? 'Play the conveyor' : 'Pause the conveyor'}">${ic(S.beltPaused ? 'play' : 'pause', 20)}</button>
    </div>
  </section>`;
}
function v4Cal() {
  const off = Math.max(-3, Math.min(12, S.calOff || 0));
  const cm = new Date(TODAY.getFullYear(), TODAY.getMonth() + off, 1), y = cm.getFullYear(), m = cm.getMonth();
  const mk = y + '-' + String(m + 1).padStart(2, '0');
  const evs = eventsOn(S.day);
  const up = off === 0 ? EVENTS.filter((e) => e.d >= iso(TODAY)).slice(0, 5) : EVENTS.filter((e) => e.d.slice(0, 7) === mk).slice(0, 8);
  const title = MON[m] + ' ' + y;
  const nav = `<button class="eko-calnav" data-act="calMo" data-v="-1" aria-label="Previous month"${off <= -3 ? ' disabled' : ''}>${ic('left', 18)}</button><button class="eko-calnav" data-act="calMo" data-v="1" aria-label="Next month"${off >= 12 ? ' disabled' : ''}>${ic('right', 18)}</button>`;
  return `<section class="fold f-cal rv" id="cal" aria-label="${t('cal')}"><div class="fw">
    ${fhead('', 'Upcoming holidays and events', { light: 1, sub: 'Dates That Matter', right: '' })}
    <div class="cal4">
      <div class="wk4 up"><div class="eko-calmo"><p class="mo" aria-live="polite">${title}</p>${nav}</div>
        <div class="mg4" role="group" aria-label="${title}, pick a day">${DOW.map((d) => `<span class="hd">${d}</span>`).join('')}${(() => { const lead = dowOf(new Date(y, m, 1)); const dim = new Date(y, m + 1, 0).getDate(); let h = ''; for (let i = 0; i < lead; i++) h += '<span></span>'; for (let d = 1; d <= dim; d++) { const dt = new Date(y, m, d); const s = iso(dt); const e = eventsOn(s); h += `<button class="dd ${s === iso(TODAY) ? 'today' : ''} ${dt < TODAY ? 'past' : ''} ${e.length ? 'has' : ''}" data-act="day" data-d="${s}" data-fk="day${s}" aria-pressed="${s === S.day}" aria-label="${d} ${MON[m]}${e.length ? ', ' + e.length + (e.length > 1 ? ' events' : ' event') : ''}"><b>${d}</b><span class="dts">${e.slice(0, 3).map((x) => `<i style="background:${EV_KIND[x.k][2]}"></i>`).join('')}</span></button>`; } return h; })()}</div>
        <div class="evd evd59" aria-live="polite">${evs.length ? evs.map((e) => `<p><span>On this day</span><b>${esc(e.t)}</b></p>`).join('') : (up[0] ? `<p><span>${off === 0 ? 'Coming up' : 'This month'}</span><b>${esc(up[0].t)}</b></p>` : '')}</div>
      </div>
      <ol class="up4">${up.length ? up.map((e, i) => { const d = parseISO(e.d); return `<li class="up" style="--d:${i}"><a class="up4-nl"><span class="ud"><b>${d.getDate()}</b><small>${MON[d.getMonth()].slice(0, 3)}</small></span><span class="ut"><strong>${esc(e.t)}</strong><small>${EV_KIND[e.k][0]} · ${e.time}${e.place ? ' · ' + esc(e.place) : ''}</small></span></a></li>`; }).join('') : `<li class="up eko-cal0"><span class="ut"><strong>No holidays or events in ${MON[m]}</strong></span></li>`}</ol>
    </div>
  </div></section>`;
}
function v4Comm() {
  return `<section class="fold f-comm rv" aria-label="${t('erg')}">
    <div class="fw">${fhead('Want to join a new community?', 'Employee resource <em>groups.</em>', { sub: 'Every group has its own page and a Viva Engage community. Join on request, and a moderator approves.', right: slNav('es') })}</div>
    <div class="sl" data-slider id="es" tabindex="0" aria-label="Groups and social feed. Drag, or use the arrow keys"><div class="sl-track">
      ${ERGS.map((e) => { const j = S.joined[e.id]; return `<article class="ec4" data-tilt><div class="ec-im">${im(e.img, e.alt)}</div><div class="ec-b"><span class="ec-i b-${e.col}">${ic(e.icon, 22)}</span><h3>${e.t}</h3><p>${e.d}</p><p class="nx">${e.next}</p><button class="bt sm ${j ? 'bt-o' : 'bt-k'}" data-act="join" data-id="${e.id}" aria-pressed="${!!j}">${j ? 'Joined ' + ic('check', 16) : 'Join the group'}</button></div></article>`; }).join('')}
      ${(() => { const p = POSTS[0]; return `<article class="ec4 feed" data-tilt><div class="ec-im">${im(p.img, p.alt)}</div><div class="ec-b"><span class="ec-i b-red">${ic('chat', 22)}</span><h3>Social feed</h3><p><strong style="color:var(--ink)">${p.who}</strong> · ${p.when}</p><p>${p.txt}</p><div class="fd-bot"><div class="compose">${EKO_ME.av}<input aria-label="Share something with your colleagues" placeholder="Share something…" data-act="toast" data-m="Posting opens in Viva Engage"></div><div class="acts">${reactBtn(p.id)}<button class="react" data-act="toast" data-m="Comments open in Viva Engage">${ic('chat', 16)}<span>Comment</span></button><button class="react" data-act="toast" data-m="Link copied">${ic('share', 16)}<span>Share</span></button></div></div></div></article>`; })()}
    </div></div>
    <div class="fw"><div class="sl-prog" data-for="es"><i></i></div></div>
  </section>`;
}
function v4Brands() {
  const words = ['Coca-Cola', 'Sprite', 'Fanta', 'Thums Up', 'Schweppes', 'Limca', 'Maaza', 'Kinley'];
  return `<section class="fold f-brands rv" aria-label="Our brands in the market">
    <div class="mq" aria-hidden="true"><div class="mq-tr">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>
    <div class="fw">${fhead('Our brands in the market', 'On shelves, screens and the street.', { light: 1, right: slNav('bs') })}</div>
    <div class="sl" data-slider id="bs" tabindex="0" aria-label="Brand campaigns. Drag, or use the arrow keys"><div class="sl-track">${BRANDS.map((b) => `<a class="bc4" href="#/assets" draggable="false" aria-label="${esc(b.t)}">${im(b.img, b.alt)}<span class="bc-l"><span>${b.tag}</span><strong>${esc(b.t)}</strong></span></a>`).join('')}</div></div>
    <div class="fw"><div class="sl-prog l" data-for="bs"><i></i></div></div>
  </section>`;
}
function v4Yours() {
  const done = CHECKS.filter((c) => S.checks[c.id]).length; const p = Math.round((done / CHECKS.length) * 100);
  const opts = ['Half Time Surprise', 'Sprite, Scan. Laugh. Chill.', 'Fanta Mangta'];
  return `<section class="fold f-yours rv" aria-label="Make eKO yours"><div class="fw"><div class="yo">
    <div class="yo-l"><div class="bigring up ${p === 100 ? 'full' : ''}" style="--p:${p}"><b>${done}<small>/${CHECKS.length}</small></b></div><span class="eyb up">Your start checklist</span><h2 class="up" style="--d:1">Make eKO<br><span class="grad">yours.</span></h2>
      <div class="cl4" role="group" aria-label="Start checklist">${CHECKS.map((c) => `<button data-act="check" data-id="${c.id}" data-fk="chk${c.id}" role="checkbox" aria-checked="${!!S.checks[c.id]}"><span class="bx">${S.checks[c.id] ? ic('check', 16, 3) : ''}</span><span class="t">${c.t}</span></button>`).join('')}</div></div>
    <div class="yo-r up" style="--d:2"><span class="kk">${ic('poll', 16)} Pulse poll · takes 5 seconds</span><h3>Which campaign should we feature next?</h3><div class="o4" role="group" aria-label="Poll options">${opts.map((o, i) => `<button class="op" data-act="vote" data-v="${i}" data-fk="opt${i}" aria-pressed="${S.poll === i}">${ic(S.poll === i ? 'check' : 'poll', 18)} ${o}</button>`).join('')}</div><p class="note" aria-live="polite">${S.poll == null ? 'Your vote helps shape the homepage. Results are shared after the poll closes.' : 'Thanks, your vote is in. Results are shared after the poll closes.'}</p></div>
  </div></div></section>`;
}
const MAP_FILL = '/eko/img/aabbde6c10.webp';
const MAP_LINE = '/eko/img/33190d13c1.webp';
const HCCB_LOCS = [
  ['Corporate office', 'Gurugram, Haryana', 33.47, 30.04, 'o'],
  ['Head office', 'Bengaluru, Karnataka', 35.58, 82.54, 'o'],
  ['Pilukhedi plant', 'Pilukhedi, Rajgarh, Madhya Pradesh', 32.90, 46.99, 'p', '1999'],
  ['Khurda plant', 'Khurda, Orissa', 60.70, 58.10, 'p', '2006'],
  ['Goblej plant', 'Goblej, Gujarat', 19.81, 49.20, 'p', '1997'],
  ['Lote plant', 'Lote, Ratnagiri, Maharashtra', 22.30, 66.90, 'p', '2024'],
  ['Pirangut plant', 'Pirangut, Pune, Maharashtra', 22.87, 63.76, 'p', '1997'],
  ['Wada plant', 'Wada, Maharashtra', 21.20, 59.89, 'p', '1997'],
  ['Avinya plant', 'Avinya, Telangana', 38.89, 65.33, 'p', '2021'],
  ['Ameenpur plant', 'Ameenpur, Telangana', 37.57, 67.13, 'p', '1998'],
  ['Verna plant', 'Verna, Goa', 23.72, 74.46, 'p', '1998'],
  ['Atmakuru plant', 'Atmakuru, Andhra Pradesh', 44.63, 70.83, 'p', '1997'],
  ['Srikalahasti plant', 'Srikalahasti, Andhra Pradesh', 41.89, 79.93, 'p', '2007'],
  ['Aranya plant', 'Aranya, Karnataka', 27.20, 74.10, 'p', '2011'],
  ['Bidadi plant', 'Bidadi, Karnataka', 34.60, 83.15, 'p', '2010'],
  ['Nemam plant', 'Nemam, Tamil Nadu', 43.06, 82.31, 'p', '2000']
];
/* Kerala is marked on the map only, with no card */
const KERALA_PT = ['Kerala', 'Kerala', 31.3, 90.9, 'k'];
const SITE_ADDR = { 'Head office': 'Brigade Magnum, B-Wing, 7th–9th Floor, Bellary Road, Kodigehalli Gate, Bengaluru, Karnataka 560092' };
HCCB_LOCS.push(["Bhubaneswar zonal office", "Bhubaneswar, Odisha", 61.6, 57.2, "z"]); HCCB_LOCS.push(["Ahmedabad zonal office", "Ahmedabad, Gujarat", 18.9, 47.6, "z"]); HCCB_LOCS.push(["Mumbai zonal office", "Mumbai, Maharashtra", 20.3, 61.8, "z"]); HCCB_LOCS.push(["Hyderabad zonal office", "Hyderabad, Telangana", 38.6, 66.6, "z"]); HCCB_LOCS.push(["Chennai zonal office", "Chennai, Tamil Nadu", 44.3, 81.6, "z"]); SITE_ADDR["Bhubaneswar zonal office"] = "HCC, Room 425, 4th Floor, DLF Cybercity, Patia, Bhubaneswar, Odisha – 751031"; SITE_ADDR["Ahmedabad zonal office"] = "16, Amul Society, opp. Municipal Garden, Nr. Sharda Nagar Post Office, Sukhipura, Paldi, Ahmedabad – 380007"; SITE_ADDR["Mumbai zonal office"] = "HCC, Kanakia Wall Street, A Wing, Unit No. 814, 8th Floor, Andheri Kurla Road, Chakala, Andheri, Mumbai – 400093"; SITE_ADDR["Hyderabad zonal office"] = "HCC, 44-69, Moula Ali, Hyderabad – 500040"; SITE_ADDR["Chennai zonal office"] = "HCC, SKCL Harmony Square, New No. 48 & 50, Old No. 17 & 18, 6th Floor, Prakasam Street, T. Nagar, Chennai – 600017"; try { if (window.PLANT_IMG && PLANT_IMG["Khurda plant"]) PLANT_IMG["Bhubaneswar zonal office"] = PLANT_IMG["Khurda plant"]; if (window.PLANT_IMG && PLANT_IMG["Goblej plant"]) PLANT_IMG["Ahmedabad zonal office"] = PLANT_IMG["Goblej plant"]; if (window.PLANT_IMG && PLANT_IMG["Wada plant"]) PLANT_IMG["Mumbai zonal office"] = PLANT_IMG["Wada plant"]; if (window.PLANT_IMG && PLANT_IMG["Ameenpur plant"]) PLANT_IMG["Hyderabad zonal office"] = PLANT_IMG["Ameenpur plant"]; if (window.PLANT_IMG && PLANT_IMG["Nemam plant"]) PLANT_IMG["Chennai zonal office"] = PLANT_IMG["Nemam plant"]; } catch (e) { /* ignore */ }
/* figures from hindustancoca-cola.com/our-business */
const HCC_FOOT = [['14', 'Manufacturing plants'], ['10', 'States'], ['8', 'Co-packers'], ['2000+', 'Distributors'], ['1200+', 'Towns'], ['1.7M+', 'Outlets served']];
function v4India() {
  const nP = HCCB_LOCS.filter((l) => l[4] === 'p').length, nO = HCCB_LOCS.length - nP;
  const sl = S.inSlide || 0;
  return `<section class="fold f-india rv" aria-label="${t('india')}"><div class="fw"><div class="in4">
    <div class="in-tx">${fhead(t('india'), 'Our people, <span style="color:var(--yellow)">our plants.</span>', { light: 1, sub: 'Find a factory, a zone office or a distribution center.' })}
      <div class="in-stats up" style="--d:3"><div><b>${nP}</b><span><i class="lg-p"></i>Plants</span></div><div><b>${nO}</b><span><i class="lg-o"></i>Offices</span></div></div>
      <div class="in-btns up" style="--d:4"><a class="bt bt-w" href="#/leadOrg">Our Network ${ic('arrow', 18)}</a><a class="bt bt-gl" href="#/locations">Our operations in India ${ic('arrow', 18)}</a></div></div>
    <div class="icar up" id="icar" style="--d:1" aria-roledescription="carousel" aria-label="Our people and our locations">
      <div class="icar-tr" style="transform:translateX(-${sl * 100}%)">
        <div class="isl" aria-hidden="${sl !== 0}"><figure class="in-ph2">${im('factory', 'HCC colleagues standing in front of the plant')}<figcaption><span class="eyb l">Our people</span><strong>Thousands of colleagues, one team</strong></figcaption></figure></div>
        <div class="isl" aria-hidden="${sl !== 1}"><div class="in-mapbox"><div class="imap" role="img" aria-label="Map of India with ${nP} HCC plants and ${nO} offices">
          <div class="imap-fill" style="-webkit-mask-image:url(${MAP_FILL});mask-image:url(${MAP_FILL})"></div>
          <div class="imap-line" style="background-image:url(${MAP_LINE})"></div>
          ${HCCB_LOCS.map((l, i) => `<span class="mp ${l[4]}" style="left:${l[2]}%;top:${l[3]}%;--i:${i}" tabindex="0" aria-label="${l[0]}, ${l[1]}"><i></i><em>${l[0]}<small>${l[1]}</small></em></span>`).join('')}
        </div></div></div>
      </div>
      <div class="icar-ctl"><div class="icar-tabs" role="tablist">${['Our people', 'Our locations'].map((x, i) => `<button role="tab" data-act="inGo" data-v="${i}" aria-selected="${sl === i}">${x}</button>`).join('')}</div>
        <div class="sl-nav"><button data-act="inGo" data-v="prev" aria-label="Previous slide">${ic('left', 20)}</button><button data-act="inGo" data-v="next" aria-label="Next slide">${ic('right', 20)}</button></div></div>
    </div>
  </div></div></section>`;
}
function crownPts(cx, cy, R, r, n) { const p = []; for (let i = 0; i < n * 2; i++) { const a = Math.PI * 2 * i / (n * 2) - Math.PI / 2, rr = i % 2 ? r : R; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return p.join(' '); }
function v4Cta() {
  const all = CHECKS.every((c) => S.checks[c.id]);
  const pops = S.pops || 0;
  return `<section class="fold f-cta rv" aria-label="Pop it on eKO"><div class="ctafz" id="ctafz" aria-hidden="true"></div><div class="fw c">
    <span class="eyb l up">${all ? 'Cap’s off' : 'Got something to share?'}</span>
    <h2 class="up cap-h" style="--d:1"><span>Pop it on</span><button class="popcap ${all ? 'done' : ''}" id="popcap" data-act="popcap" aria-label="Pop the cap"><img src="${CAP_IMG}" alt=""></button></h2>
    <p class="up" style="--d:2">${all ? 'You’re all caught up, ' + EKO_ME.firstH + '. Tap the cap to celebrate.' : 'Shoutouts, wins and moments from your plant or team, straight to the community.'}</p>
    <span class="pops up" id="popCount" style="--d:2">${pops} ${pops === 1 ? 'pop' : 'pops'} this session</span>
    <div class="hz-cta up" style="--d:3"><button class="bt bt-w" data-act="toast" data-m="Posting opens in Viva Engage">Share a moment ${ic('arrow', 18)}</button><a class="bt bt-gl" href="#/assets">Open Brand Assets</a></div>
  </div></section>`;
}


/* ---------- v4 motion: parallax, sliders, counters, tilt ---------- */
const V4 = { px: [], dp: [], raf: 0, sliders: [], done: {} };
const v4Reduce = () => !S.motion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function hdrSolid() { document.body.classList.toggle('hdr-solid', S.route !== 'home' || window.scrollY > 40); }
function pxUpdate() {
  V4.raf = 0; const vh = window.innerHeight;
  V4.px.forEach((el) => { const host = el.parentElement; if (!host) return; const r = host.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return; const c = r.top + r.height / 2 - vh / 2; el.style.setProperty('--py', (-c * +el.dataset.speed).toFixed(1) + 'px'); });
}
function pxTick() { if (!V4.raf) V4.raf = requestAnimationFrame(pxUpdate); }
function bubbles(host, n) { if (!host) return; for (let i = 0; i < n; i++) { const b = document.createElement('i'); const sz = 4 + Math.random() * 16, dur = 7 + Math.random() * 9; b.style.cssText = `left:${Math.random() * 100}%;width:${sz}px;height:${sz}px;--dx:${Math.random() * 60 - 30}px;animation-duration:${dur}s;animation-delay:${-Math.random() * dur}s`; host.appendChild(b); } }
const fmtN = (n) => Number(n).toLocaleString('en-IN');
function countUp(el) {
  const to = +el.dataset.count, suf = el.dataset.suf || '', t0 = performance.now(), dur = 1700;
  const step = (now) => { const p = Math.min(1, (now - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.textContent = fmtN(Math.round(to * e)) + suf; if (p < 1) requestAnimationFrame(step); else V4.done[el.dataset.k] = 1; };
  requestAnimationFrame(step);
}
function initSlider(sl) {
  const tr = sl.querySelector('.sl-track'); if (!tr) return;
  const prog = document.querySelector(`.sl-prog[data-for="${sl.id}"] i`);
  const st = { x: 0 };
  const max = () => Math.max(0, tr.scrollWidth - sl.clientWidth);
  const set = (v, anim) => {
    st.x = Math.max(-max(), Math.min(0, v));
    tr.style.transition = anim ? 'transform .7s cubic-bezier(.2,.7,.2,1)' : 'none';
    tr.style.transform = `translate3d(${st.x}px,0,0)`;
    if (prog) { const m = max(); const vis = Math.min(1, sl.clientWidth / tr.scrollWidth); prog.style.width = (vis * 100) + '%'; prog.style.transform = `translateX(${m ? (-st.x / m) * (1 / vis - 1) * 100 : 0}%)`; }
  };
  const cards = () => Array.from(tr.children);
  const snap = () => { const c = cards(); const o0 = c[0].offsetLeft; let best = 0, bd = 1e9; c.forEach((k) => { const p = k.offsetLeft - o0; const d = Math.abs(p + st.x); if (d < bd) { bd = d; best = p; } }); set(-best, true); };
  const step = (dir) => { const c = cards(); const o0 = c[0].offsetLeft; const pos = c.map((k) => k.offsetLeft - o0); const cur = -st.x; let tgt; if (dir > 0) tgt = pos.find((p) => p > cur + 4); else tgt = pos.slice().reverse().find((p) => p < cur - 4); set(-(tgt == null ? (dir > 0 ? max() : 0) : tgt), true); };
  let drag = false, moved = false, sx = 0, sxx = 0, last = 0, vel = 0;
  const dc = document.getElementById('dragc');
  const mv = (e) => { if (!drag) return; const d = e.clientX - sx; if (Math.abs(d) > 6) moved = true; if (moved) { vel = e.clientX - last; last = e.clientX; set(sxx + d, false); } if (dc) dc.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; };
  const up = () => { if (!drag) return; drag = false; sl.classList.remove('drag'); if (dc) dc.classList.remove('dn'); window.removeEventListener('pointermove', mv); if (moved) { st.x += vel * 6; snap(); } };
  sl.addEventListener('pointerdown', (e) => { if (e.button !== 0 || sl.id === 'bs') return; drag = true; moved = false; sx = last = e.clientX; sxx = st.x; vel = 0; sl.classList.add('drag'); if (dc) dc.classList.add('dn'); window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up, { once: true }); });
  sl.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  sl.addEventListener('dragstart', (e) => e.preventDefault());
  sl.addEventListener('keydown', (e) => { if (e.target !== sl) return; if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  if (dc && sl.id !== 'bs') {
    sl.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { dc.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; dc.classList.add('on'); } });
    sl.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !drag) { dc.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; dc.classList.toggle('on', !e.target.closest('button,a,input')); } });
    sl.addEventListener('pointerleave', () => { if (!drag) dc.classList.remove('on'); });
  }
  $$(`[data-sl="${sl.id}"]`).forEach((b) => { b.onclick = () => step(+b.dataset.dir); });
  sl._set = () => set(st.x, false);
  set(0, false);
  V4.sliders.push(sl);
}
let inTimer = null;
function inSet(i) {
  S.inSlide = i; const c = $('#icar'); if (!c) return;
  c.querySelector('.icar-tr').style.transform = `translateX(-${i * 100}%)`;
  $$('.isl', c).forEach((n, k) => n.setAttribute('aria-hidden', k !== i));
  $$('.icar-tabs button', c).forEach((n, k) => n.setAttribute('aria-selected', k === i));
}
function inAuto() {
  clearInterval(inTimer); const c = $('#icar'); if (!c || v4Reduce()) return;
  let hold = false; c.onmouseenter = () => { hold = true; }; c.onmouseleave = () => { hold = false; };
  c.onfocusin = () => { hold = true; }; c.onfocusout = () => { hold = false; };
  inTimer = setInterval(() => { if (!hold && !document.hidden && $('#icar')) inSet(((S.inSlide || 0) + 1) % 2); }, 6000);
}
function v4After() {
  document.body.classList.toggle('r-home', S.route === 'home');
  hdrSolid();
  V4.sliders = [];
  const dc = document.getElementById('dragc'); if (dc) dc.classList.remove('on');
  if (S.route !== 'home') return;
  const red = v4Reduce();
  V4.px = red ? [] : $$('#main [data-speed]');
  V4.dp = $$('#hero [data-depth]');
  if (!red) pxUpdate();
  const hero = $('#hero');
  if (hero && !red && window.matchMedia('(pointer:fine)').matches) {
    hero.onmousemove = (e) => { const r = hero.getBoundingClientRect(); const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5; V4.dp.forEach((el) => { const d = +el.dataset.depth; el.style.setProperty('--mx', (dx * d).toFixed(1) + 'px'); el.style.setProperty('--my', (dy * d).toFixed(1) + 'px'); }); };
    hero.onmouseleave = () => V4.dp.forEach((el) => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
  }
  if (!red) { bubbles($('#hfizz'), 26); bubbles($('#ctafz'), 22); }
  inAuto();
  const ic0 = $('#icar'); if (ic0) { let sx = null; ic0.addEventListener('pointerdown', (e) => { sx = e.clientX; }); ic0.addEventListener('pointerup', (e) => { if (sx == null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) { inSet(((S.inSlide || 0) + (d < 0 ? 1 : 1)) % 2); inAuto(); } }); }
  $$('#main [data-slider]').forEach(initSlider);
  const cs = $$('#main [data-count]');
  const fin = (c) => { c.textContent = fmtN(+c.dataset.count) + (c.dataset.suf || ''); };
  if (red || !('IntersectionObserver' in window)) cs.forEach(fin);
  else { const o = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { countUp(en.target); o.unobserve(en.target); } }), { threshold: 0.4 }); cs.forEach((c) => { if (V4.done[c.dataset.k]) fin(c); else o.observe(c); }); }
  if (!red && window.matchMedia('(pointer:fine)').matches) $$('#main [data-tilt]').forEach((el) => {
    el.onmousemove = (e) => { if (el.closest('.sl.drag')) return; const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; el.style.transform = `perspective(1000px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) translateY(-6px)`; };
    el.onmouseleave = () => { el.style.transform = ''; };
  });
}
window.addEventListener('scroll', () => { hdrSolid(); if (V4.px.length) pxTick(); }, { passive: true });
window.addEventListener('resize', () => { V4.sliders.forEach((s) => s._set && s._set()); if (V4.px.length) pxTick(); });



/* ---------- persistence ---------- */
const KEY = 'eko_portal_prefs_v1' + (window.EKO_ME && EKO_ME.id ? ':' + EKO_ME.id : '');
function load() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || '{}');
    ['theme', 'scale', 'contrast', 'motion', 'lang', 'checks', 'poll', 'joined', 'tourDone', 'ql', 'say', 'sideMini', 'fav', 'onb', 'hide', 'order'].forEach((k) => { if (p[k] !== undefined) S[k] = p[k]; });
  } catch (e) { /* ignore */ }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ theme: S.theme, scale: S.scale, contrast: S.contrast, motion: S.motion, lang: S.lang, checks: S.checks, poll: S.poll, joined: S.joined, tourDone: S.tourDone, ql: S.ql, say: S.say, sideMini: S.sideMini, logoLayout: S.logoLayout, fav: S.fav, onb: S.onb, hide: S.hide, order: S.order })); } catch (e) { /* ignore */ }
}
function applyPrefs() {
  const r = document.documentElement;
  S.theme = 'light'; r.dataset.theme = 'light'; r.dataset.contrast = S.contrast ? 'high' : 'normal';
  r.style.setProperty('--scale', S.scale);
  document.body.classList.toggle('nomotion', !S.motion);
  document.body.classList.remove('side-mini');
  document.body.classList.remove('logo-stacked'); document.body.classList.add('logo-inline');
  r.lang = S.lang;
}

/* ---------- shell ---------- */
function renderTicker() {
  const msgs = ['Templates and presentations were updated in Brand Assets', 'Book Club meets on Thursday at 5:30 PM', 'Safety refresher session on 14 October', 'Quality and safety town hall on 3 December'];
  $('#ticker').innerHTML = `<span class="chip-live">Announcement</span><div class="roll"><div class="track" id="track" style="animation-play-state:${S.paused ? 'paused' : 'running'}">${msgs.concat(msgs).map((m, i) => `<span ${i >= msgs.length ? 'aria-hidden="true"' : ''}>${m}</span>`).join('')}</div></div><button class="pause" data-act="pause" aria-label="${S.paused ? 'Play' : 'Pause'}">${ic(S.paused ? 'play' : 'pause', 16)}</button>`;
}
function renderPv() {
  $('#pv').innerHTML = S.previewBar ? `<div class="pv"><span>Welcome to the new eKO portal.</span><button data-act="dismissPv" aria-label="Dismiss preview note">${ic('x', 14)}</button></div>` : '';
}
function navLink(k, route, label) { return `<a href="#/${route}" ${S.route === route ? 'aria-current="page"' : ''}>${label}</a>`; }
function renderHeader() {
  const l = LANGS.find((x) => x.id === S.lang);
  const m = S.menu;
  $('#hdr').innerHTML = `<div class="hdr-top">
    <button class="ibtn menu-btn" data-act="side" aria-label="Open departments and tools" aria-controls="rail" title="Departments and tools">${ic('menu', 23)}</button>
    <a class="brand" href="#/home" aria-label="eKO home"><img class="hdr59-cap" src="${CAP_IMG}" alt="eKO, the Hindustan Coca-Cola employee portal"></a>
    <div class="nav-row"><nav class="nav" id="nav-main" aria-label="Main">${navLink('h', 'home', t('home'))}${navLink('o', 'ourHccb', t('our'))}${navLink('l', 'leadership', t('lead'))}${navLink('f', 'functions', t('func'))}</nav>
    ${S.qlMega ? `<div class="mega" role="menu" aria-label="${t('quick')}">${qlMegaHtml()}</div>` : ''}
    ${S.mega ? `<div class="mega" role="menu" aria-label="More">${MEGA.map((x) => `<a role="menuitem" href="#${x.go}"><span class="b ${x.col}">${ic(x.icon, 22)}</span><div><strong>${x.t}</strong><span>${x.d}</span></div></a>`).join('')}</div>` : ''}</div>
    <div class="tools">
      <button class="ibtn" id="search-btn" data-act="palette:open" aria-haspopup="dialog" aria-label="Open Smart Search, Ctrl K" title="Search · Ctrl K">${ic('search', 18)}</button>
      <div class="rel"><button class="ibtn" id="lang-btn" data-act="menu" data-v="lang" aria-haspopup="true" aria-expanded="${m === 'lang'}" aria-label="Language, ${l.name}">${ic('globe', 18)}<span class="hide-m">${l.name}</span>${ic('down', 14)}</button>
        ${m === 'lang' ? `<div class="pop" role="menu" aria-label="Choose language"><h4>Language, ${LANGS.length} available</h4>${LANGS.map((x) => `<button class="it" role="menuitemradio" aria-checked="${x.id === S.lang}" data-act="lang" data-v="${x.id}"><span class="b ${x.id === S.lang ? 'b-yellow' : 'b-soft'}">${x.id === S.lang ? ic('check', 18) : ic('globe', 18)}</span><div><strong>${x.name}</strong><span>${x.live ? 'Available' : 'Translation to be supplied'}</span></div></button>`).join('')}</div>` : ''}</div>
      <div class="rel"><button class="ibtn" data-act="menu" data-v="notif" aria-haspopup="true" aria-expanded="${m === 'notif'}" aria-label="Notification Center, 3 new">${ic('bell', 18)}<span class="dot"></span></button>
        ${m === 'notif' ? `<div class="pop" role="menu" aria-label="Notification Center"><h4>Notification Center</h4>${NOTIFS.map((n) => `<button class="it" role="menuitem" data-act="toast" data-m="Notification opened"><span class="b ${n.col}">${ic(n.icon, 18)}</span><div><strong>${n.t}</strong><span>${n.s}</span></div></button>`).join('')}</div>` : ''}</div>
      <div class="rel"><button class="ibtn" id="profile-btn" data-act="menu" data-v="profile" aria-haspopup="true" aria-expanded="${m === 'profile'}" aria-label="My Profile and Settings">${EKO_ME.av}<span class="hide-m">${EKO_ME.firstH}</span>${ic('down', 14)}</button>
        ${m === 'profile' ? `<div class="pop" role="menu" aria-label="My Profile and Settings"><h4>${EKO_ME.firstH}</h4><button class="it" role="menuitem" data-act="toast" data-m="Profile opens here"><span class="b b-yellow">${ic('user', 18)}</span><div><strong>My profile</strong><span>Details, photo, interests</span></div></button><button class="it" role="menuitem" data-act="drawer" data-v="a11y"><span class="b b-blue">${ic('access', 18)}</span><div><strong>Settings and accessibility</strong><span>Text size, contrast, motion, theme</span></div></button><button class="it" role="menuitem" data-act="signout"><span class="b b-soft">${ic('lock', 18)}</span><div><strong>Sign out</strong><span>Back to the sign in page</span></div></button></div>` : ''}</div>
    </div></div>`;
}
let SIDE = [];
function sideGroups() {
  const g = [];
  g.push({ id: 'ql', lbl: t('quick'), icon: 'link', col: 'b-yellow', mob: true, items: qlOrder().map((k) => { const q = QL_ALL[k]; return { t: q.t, icon: q.icon, go: q.go, m: q.m }; }) });
  g.push({ id: 'more', lbl: t('more'), icon: 'grid', col: 'b-soft', mob: true, items: MEGA.map((x) => ({ t: x.t, icon: x.icon, go: x.go })) });
  DEPTS.forEach((d) => g.push({ id: d.id, lbl: t(d.k), icon: d.icon, col: d.col, items: d.items.map((x) => ({ t: x.t, icon: x.icon, go: x.go, ext: x.ext, xo: x.xo, href: x.href, soon: x.soon, m: x.m || (x.t + (x.ext ? ' opens in a new tab' : ' opens here')) })) }));
  g.push({ id: 'tasks', lbl: t('dTasks'), icon: 'target', col: 'b-orange', items: TOP_TASKS.map((x) => ({ t: x.t, icon: x.icon, go: x.go })) });
  g.push({ id: 'apps', lbl: t('dApps'), icon: 'grid', col: 'b-teal', items: APPS.map((a) => ({ t: a.t, dot: a.col, m: a.t + ' opens with your HCC sign in' })) });
  return g;
}
function sgHtml(g) {
  const open = S.sideOpen === g.id;
  return `<div class="sg ${open ? 'open' : ''} ${g.mob ? 'mob' : ''}" data-g="${g.id}">
    <button class="sg-h" data-act="sideGrp" data-v="${g.id}" data-fk="sg${g.id}" aria-expanded="${open}" aria-controls="sgp${g.id}" title="${esc(g.lbl)}" style="--tint:var(--${TINT[g.col] || 'card2'})"><span class="b ${g.col}">${ic(g.icon, 20)}</span><span class="lb">${g.lbl}</span><span class="cv" aria-hidden="true">${ic('down', 16)}</span></button>
    <div class="sgp" id="sgp${g.id}" ${open ? '' : 'inert'}><div class="sgi"><div class="sgl">${g.items.map((x, i) => {
      const inner = `<span class="ii">${x.dot ? `<i style="background:${x.dot}"></i>` : ic(x.icon, 16)}</span><span>${esc(x.t)}</span>${x.soon ? '<span class="eko-soon">Coming soon</span>' : ''}${x.ext ? `<span class="ex" aria-label="opens in a new tab">${ic('ext', 13)}</span>` : ''}`;
      return x.go ? `<a href="#${x.go}" data-act="sideGo" data-g="${g.id}" data-i="${i}">${inner}</a>` : `<button data-act="sideGo" data-g="${g.id}" data-i="${i}">${inner}</button>`;
    }).join('')}</div></div></div></div>`;
}
function renderRail() {
  SIDE = sideGroups();
  const mainNav = [['home', t('home'), 'home'], ['assets', t('brand'), 'image'], ['toolkit', 'Toolkit', 'briefcase']];
  $('#rail').innerHTML = `<div class="side-top"><span class="side-k"><span class="kd">${t('tiles')}</span><span class="km">Menu</span></span><button class="side-mini-btn" data-act="sideMini" aria-label="${S.sideMini ? 'Expand menu' : 'Collapse menu'}" title="${S.sideMini ? 'Expand menu' : 'Collapse menu'}">${ic('left', 16)}</button><button class="side-x" data-act="side" aria-label="Close menu">${ic('x', 18)}</button></div>
    <nav class="side-nav-m" aria-label="Main">${mainNav.map((m) => `<a href="#/${m[0]}" data-act="sideGo" ${S.route === m[0] ? 'aria-current="page"' : ''}><span class="ii">${ic(m[2], 18)}</span>${m[1]}</a>`).join('')}</nav>
    ${SIDE.filter((g) => g.mob).map(sgHtml).join('')}
    <div class="side-k side-k2 mob">${t('deptK')}</div>
    ${SIDE.filter((g) => !g.mob).map(sgHtml).join('')}
    <div class="side-tools" role="group" aria-label="Page tools"><button data-act="sdOpen">Show or hide sections</button><button data-act="fbtab">Give feedback</button></div>`;
  const fc = $('#rail .fzcard');
  if (fc) for (let i = 0; i < 7; i++) { const b = document.createElement('i'); b.className = 'bub'; const sz = 4 + Math.random() * 9, dur = 5 + Math.random() * 6; b.style.cssText = `left:${Math.random() * 95}%;width:${sz}px;height:${sz}px;--dx:${Math.random() * 20 - 10}px;animation-duration:${dur}s;animation-delay:${-Math.random() * dur}s`; fc.appendChild(b); }
}
function setSideOpen(id) {
  S.sideOpen = id;
  $$('#rail .sg').forEach((n) => {
    const on = n.dataset.g === id; n.classList.toggle('open', on);
    n.querySelector('.sg-h').setAttribute('aria-expanded', on);
    const p = n.querySelector('.sgp'); if (on) p.removeAttribute('inert'); else p.setAttribute('inert', '');
  });
}
function sideClose() { document.body.classList.remove('side-open'); }
function measureHdr() { const h = $('#hdr'); if (h) document.documentElement.style.setProperty('--hh', h.offsetHeight + 'px'); }
function renderFooter() {
  $('#ftr').innerHTML = `<div class="wrap"><div class="cols"><div><span class="wordmark" style="color:#FFFFFF">eKO<b class="dotr"></b></span><p style="color:#C9C9D0;max-width:34ch;margin-top:12px">One place for news, people, brands and the everyday tools that keep HCC moving.</p><div class="soc"><a href="#" data-act="toast" data-m="Instagram link to be confirmed">${ic('insta', 18)} Instagram</a><a href="#" data-act="toast" data-m="LinkedIn link to be confirmed">${ic('linkedin', 18)} LinkedIn</a></div></div>
   <div><h4>Explore</h4><a href="#/ourHccb">Our HCC</a><a href="#/leadership">Our leadership</a><a href="#/functions">Functions</a><a href="#/assets">Brand Assets</a></div>
   <div><h4>Work</h4><a href="#/news">News and campaigns</a><a href="#/calendar">Calendar</a><a href="#/community">Community</a><a href="#/hr">HR Services</a></div>
   <div><h4>Help</h4><a href="#" data-act="drawer" data-v="a11y">Accessibility</a><a href="#/locations">Presence in India</a></div></div>
   <div class="bt"><span>© 2026 HCC. All Rights Reserved.</span></div></div>`;
}
function renderLogin() {
  $('#login').innerHTML = `<main class="lg47" aria-label="Sign in to eKO">
  <section class="lg47-form">
    <img class="fz-logo" src="${LOGO_BLACK}" alt="HCC" onerror="this.style.visibility='hidden'">
    <h1>Welcome</h1>
    <p class="fz-sub">Sign in to your account</p>
    <button type="button" class="fz-sso" data-act="sso"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span>Continue with HCC SSO</span></button><p class="fz-or"><span>or</span></p><form id="lform" novalidate="false">
      <div class="fz-field"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg><input type="email" placeholder="Email address" aria-label="Email address" autocomplete="username" required></div>
      <div class="fz-field"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.2"/></svg><input id="pw" type="password" placeholder="Password" aria-label="Password" autocomplete="current-password" required>
        <button type="button" class="eye" aria-label="Show password" aria-pressed="false" data-act="togglePw"><svg viewBox="0 0 24 24" width="22" height="22" style="stroke:#555555;fill:none;stroke-width:1.8;stroke-linecap:round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><line id="pwslash" x1="4" y1="4" x2="20" y2="20"/></svg></button></div>
      <button class="fz-btn" type="submit" id="msbtn"><div class="gloss"></div><span id="mstxt">Pop In &rarr;</span></button>
      <div class="fz-row"><label><input type="checkbox"> Remember me</label></div>
    </form>
  </section>
  <section class="lg47-art" aria-hidden="true">
    <div class="lg47-ph"><img class="lg47-img" alt="" src="${(window.NH_IMG && NH_IMG.zDSC07052) || ''}"></div>
    <div class="fizz lg48-fz" id="fizz"></div>
    <span class="lg47-bar">${['#F50002', '#E48040', '#F49900', '#D7B959', '#FD6310', '#6BCE7F', '#6AC6CD', '#000000', '#FFB655', '#343434'].map((c) => `<i style="background:${c}"></i>`).join('')}</span>
  </section>
  </main>`;
  const R = (a, b) => a + Math.random() * (b - a), fz = $('#fizz');
  if (fz) for (let i = 0; i < 12; i++) { const sz = R(6, 14), dur = R(7, 13), el = document.createElement('i'); el.style.cssText = `left:${R(6, 96)}%;width:${sz}px;height:${sz}px;--dx:${R(-24, 24)}px;animation-duration:${dur}s;animation-delay:${-R(0, dur)}s`; fz.appendChild(el); }
}
function renderMain() {
  const fn = ROUTES[S.route] || pageHome;
  const mn = $('#main'); mn.className = S.route === 'home' ? 'home4' : 'pg4';
  mn.innerHTML = fn();
  after();
  v4After();
}
function renderAll() { renderTicker(); renderPv(); renderHeader(); renderRail(); renderMain(); renderFooter(); renderOverlay(); }
function keep(fn) {
  const a = document.activeElement; const k = a && a.dataset && a.dataset.fk; const id = a && a.id; const y = window.scrollY;
  fn();
  if (k) { const n = document.querySelector(`[data-fk="${k}"]`); if (n) n.focus({ preventScroll: true }); } else if (id) { const n = document.getElementById(id); if (n) n.focus({ preventScroll: true }); }
  window.scrollTo(0, y);
}

/* ---------- after render: reveal, hero ---------- */
let io = null, heroTimer = null;
function after() {
  if (io) io.disconnect();
  const els = $$('.rv');
  if (!S.motion || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); } else {
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.06 });
    els.forEach((e) => io.observe(e));
  }
  startHero();
}
function heroSet(i) {
  S.hero = (i + HERO.length) % HERO.length;
  $$('#car .slide').forEach((s, k) => { s.classList.toggle('on', k === S.hero); s.setAttribute('aria-hidden', k !== S.hero); });
  $$('#car .dots button').forEach((d, k) => d.setAttribute('aria-current', k === S.hero));
}
function startHero() {
  clearInterval(heroTimer);
  const car = $('#car'); if (!car || !S.motion) return;
  let hold = false;
  car.onmouseenter = () => { hold = true; }; car.onmouseleave = () => { hold = false; };
  car.onfocusin = () => { hold = true; }; car.onfocusout = () => { hold = false; };
  heroTimer = setInterval(() => { if (!hold && !document.hidden) heroSet(S.hero + 1); }, 6500);
}

/* ---------- overlays ---------- */
const STORY = {
  n1: 'Our colleagues stepped on stage at the QuPID Manufacturing Confluence 2024 to receive recognition. Thank you to every team behind the moment.',
  n2: 'A morning of digging, planting and watering on site. Join the Green Team for the next drive and bring a friend.',
  n3: 'Disabilities are diverse. Avoid assuming everyone shares the same experiences. Small changes in how we speak, plan and build make the workplace work for everyone.',
  n4: 'Teamwork makes the dream work. HCC is Great Place To Work Certified in India, 2023. Thank you for building a place people want to work.',
  n5: 'Thums Up XFORCE arrives as a new can: all thunder, no sugar. Find it on the shelves near you and tell us what you think in the community.'
};
function modalHtmlBase() {
  const m = S.modal; if (!m) return '';
  if (m.type === 'story') { const n = NEWS.find((x) => x.id === m.id); return `<div class="scrim" data-act="modal:close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(n.t)}"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div class="two"><div style="background:#000000">${im(n.img, n.alt, 'im')}</div><div class="info"><span class="chip t-${n.col}" style="width:fit-content">${n.tag}</span><h2 style="font-size:1.7rem">${esc(n.t)}</h2><p class="muted">${n.read}</p><p>${STORY[n.id]}</p><div class="row">${reactBtn(n.id)}<button class="btn ghost sm" data-act="toast" data-m="Link copied">${ic('link', 16)} Copy link</button></div></div></div></div>`; }
  if (m.type === 'asset') { const a = ASSETS.find((x) => x.id === m.id); return `<div class="scrim" data-act="modal:close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(a.name)}"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div class="two"><div style="background:#000000;display:grid;place-items:center">${im(a.img, a.name, 'im" style="object-fit:contain;max-height:70vh')}</div><div class="info"><span class="chip k" style="width:fit-content">${a.type}</span><h2 style="font-size:1.5rem">${esc(a.name)}</h2><div class="setrow"><div class="tx"><strong>Dimensions</strong><span>${a.dims}</span></div></div><div class="setrow"><div class="tx"><strong>Format</strong><span>${a.fmt}</span></div></div><div class="setrow"><div class="tx"><strong>Version history</strong><span>Version 1, current. Up to 10 versions are kept.</span></div></div><div class="row"><button class="btn red" data-act="download" data-id="${a.id}">${ic('download', 16)} Download</button><button class="btn ghost" data-act="toast" data-m="Link copied">${ic('link', 16)} Copy link</button></div></div></div></div>`; }
  if (m.type === 'video') return `<div class="scrim" data-act="modal:close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="Video of the Week"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div class="vid">${im('video', 'A leader speaking in an interview', 'im')}</div><div class="ctl"><span>${ic('play', 18)}</span><div class="bar"><i></i></div><span>Preview</span></div><div class="info"><h2 style="font-size:1.4rem">In conversation with our leaders</h2><p class="muted">Watch the full conversation, with captions and a transcript.</p></div></div>`;
  if (m.type === 'clip') return `<div class="scrim" data-act="modal:close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="Leader in Focus feature" style="width:min(760px,94vw)"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div style="background:#FFFFFF;display:grid;place-items:center">${im('clip', 'Press feature with the CEO personal picks on food, movies, holidays, apps and a quote', 'im" style="max-height:78vh;object-fit:contain')}</div><div class="info"><h2 style="font-size:1.3rem">My picks, in the press</h2><p class="muted">As featured in the press.</p></div></div>`;
  return '';
}
function drawerHtml() {
  const d = S.drawer; if (!d || d === 'dept') return '';
  let title = '', body = '';
  if (d === 'a11y') {
    title = t('a11y');
    const sw = (id, on, a, b) => `<div class="setrow"><div class="tx"><strong>${a}</strong><span>${b}</span></div><button class="sw" role="switch" aria-checked="${on}" aria-label="${a}" data-act="${id}"></button></div>`;
    body = `<p class="muted">Make eKO comfortable for you. Changes apply instantly and are remembered.</p>
    <div class="setrow"><div class="tx"><strong>Text size</strong><span>${Math.round(S.scale * 100)} percent</span></div><div class="stepper"><button data-act="scale" data-v="-" aria-label="Smaller text">A</button><button data-act="scale" data-v="0" aria-label="Reset text size">${ic('check', 16)}</button><button data-act="scale" data-v="+" aria-label="Larger text" style="font-size:1.2rem">A</button></div></div>
    ${sw('contrast', S.contrast, 'High contrast', 'Stronger borders and text')}${sw('motion', !S.motion, 'Reduce motion', 'Stop animations and autoplay')}
    <div class="setrow"><div class="tx"><strong>Keyboard shortcuts</strong><span>Ctrl K opens search. Esc closes anything open.</span></div></div>`;
  }
  if (!title) return '';
  return `<div class="scrim" data-act="drawer:close"></div><aside class="drawer" role="dialog" aria-modal="true" aria-label="${title}"><header><h3>${title}</h3><button class="xbtn" data-act="drawer:close" aria-label="Close">${ic('x', 18)}</button></header><div class="bd">${body}</div></aside>`;
}
function paletteResults() {
  const q = S.pq.trim();
  let items;
  if (!q) items = PAGES.slice(0, 6).map((p) => ({ t: p.t, k: 'Suggested', go: p.go, icon: p.icon, col: p.col, d: p.d }));
  else items = runSearch(q).slice(0, 12);
  S.items = items; S.psel = Math.min(S.psel, Math.max(items.length - 1, 0));
  if (!items.length) return `<p class="muted" style="padding:22px">No matches for <strong>${esc(q)}</strong>. Try a brand, a campaign or a function.</p>`;
  let g = '';
  return items.map((x, i) => { const head = x.k !== g ? `<div class="grp">${x.k}</div>` : ''; g = x.k; return `${head}<button class="it" id="po${i}" role="option" aria-selected="${i === S.psel}" data-i="${i}" data-act="pick"><span class="b ${x.col}">${ic(x.icon, 18)}</span><span><strong>${esc(x.t)}</strong></span><small>${esc(x.d)}</small></button>`; }).join('');
}
function paletteHtml() {
  if (!S.palette) return '';
  return `<div class="scrim" data-act="palette:close"></div><div class="palette" role="dialog" aria-modal="true" aria-label="Smart Search"><div class="in">${ic('search', 22)}<input id="pin" data-in="pq" value="${esc(S.pq)}" placeholder="${t('search')}" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="pres"><button class="xbtn" data-act="palette:close" aria-label="Close search">${ic('x', 18)}</button></div><div class="res" id="pres" role="listbox">${paletteResults()}</div><div class="ft"><span>Up and Down to move</span><span>Enter to open</span><span>Esc to close</span></div></div>`;
}
function renderOverlay() {
  $('#overlay').innerHTML = paletteHtml() + modalHtml() + drawerHtml() + xoHtml();
  const f = $('#overlay .palette input') || $('#overlay .xbtn');
  if (f && (S.palette || S.modal || S.drawer)) f.focus();
}
function toast(m) {
  const w = $('#toasts'); const e = document.createElement('div'); e.className = 'toast'; e.textContent = m; w.appendChild(e);
  setTimeout(() => e.remove(), 2600);
}
function burst(x, y) {
  if (!S.motion) return;
  const cols = ['#F50002', '#D7B959', '#6BCE7F', '#343434', '#F49900', '#6AC6CD'];
  for (let i = 0; i < 26; i++) {
    const e = document.createElement('i'); e.className = 'conf'; e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.background = cols[i % cols.length]; document.body.appendChild(e);
    const a = Math.random() * Math.PI * 2, v = 80 + Math.random() * 140;
    e.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 90}px) rotate(${Math.random() * 540}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => e.remove();
  }
}

/* ---------- tour ---------- */
const TOUR = [
  { sel: '#nav-main', t: 'Task bar', d: 'Home, Our HCC, Our Leadership, Functions, Brand Assets and Toolkit sit at the top of each page. Once you scroll, find them in the menu.' },
  { sel: '.menu-btn', t: 'Menu icon', d: 'On the left, always. Open it for HR, finance, procurement, compliance, conveyance, learning and community.' },
  { sel: '#hz-search', t: 'Intuitive search', d: 'Ask for a policy, a template, a person or a location. Search is also in the top bar.' },
  { sel: '#profile-btn', t: 'Profile and support', d: 'Your profile, language and settings live here, along with Contact support. Support is also in the menu, after Community.' },
  { sel: '#FCADAE-btn', t: 'Shortcuts', d: 'One floating button opens HR Helpdesk, IT Support, Leave and attendance, Payslips and Events.' },
  { sel: '.fbtab', t: 'Give feedback', d: 'Tell us what works and what does not, by category.' }
];
let tourStep = -1;
function tourRender() {
  const host = $('#tour');
  if (tourStep < 0) { host.innerHTML = ''; return; }
  const s = TOUR[tourStep]; const el = $(s.sel);
  if (!el || el.offsetParent === null) { tourStep = Math.min(tourStep + 1, TOUR.length); if (tourStep >= TOUR.length) return tourEnd(true); return tourRender(); }
  el.scrollIntoView({ block: 'center', behavior: 'instant' in window ? 'instant' : 'auto' });
  const r = el.getBoundingClientRect(); const pad = 8;
  const below = r.bottom + 230 < window.innerHeight;
  const top = below ? r.bottom + pad + 14 : Math.max(12, r.top - pad - 14 - 190);
  const left = Math.min(Math.max(12, r.left), window.innerWidth - Math.min(360, window.innerWidth * 0.92) - 12);
  host.innerHTML = `<div class="tour-mask" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + pad * 2}px;height:${r.height + pad * 2}px"></div>
  <div class="tour-card" role="dialog" aria-label="Welcome tour" style="top:${top}px;left:${left}px"><span class="st">Step ${tourStep + 1} of ${TOUR.length}</span><h3>${s.t}</h3><p class="muted">${s.d}</p><div class="row" style="justify-content:space-between"><button class="btn ghost sm" data-act="tour:skip">Skip tour</button><div class="row" style="gap:8px">${tourStep > 0 ? '<button class="btn ghost sm" data-act="tour:prev">Back</button>' : ''}<button class="btn red sm" data-act="tour:next" id="tournext">${tourStep === TOUR.length - 1 ? 'Finish' : 'Next'}</button></div></div></div>`;
  const nb = $('#tournext'); if (nb) nb.focus();
}
function tourStart() { S.menu = null; S.mega = false; S.qlMega = false; renderHeader(); window.scrollTo(0, 0); tourStep = 0; setTimeout(tourRender, 60); }
function tourEnd(done) {
  tourStep = -1; $('#tour').innerHTML = '';
  if (done) { S.tourDone = true; S.checks.c1 = true; save(); keep(renderMain); toast('Tour complete. Welcome to eKO.'); } else { S.tourDone = true; save(); }
}

/* ---------- router ---------- */
const EKO_SLUG = {"home": "home", "about": "about-us", "who": "who-we-are", "what": "what-we-do", "ourHccb": "our-hcc", "leadership": "our-leadership", "leadOrg": "organisation-structure", "leadTeam": "leadership-team", "leadMsg": "leader-messages", "toolkit": "toolkit", "kitMsg": "welcome-message", "acronyms": "acronyms", "assets": "brand-assets", "news": "news", "local": "local-news", "calendar": "calendar", "community": "community", "life": "life-at-hcc", "say": "have-your-say", "games": "quizzes", "hr": "hr-services", "svc": "services", "locations": "presence-in-india", "search": "search", "functions": "functions", "isc": "integrated-supply-chain", "commercial": "commercial", "enabling": "enabling-functions", "holidays": "holidays", "ebj": "employer-brand-journey", "campaign-assets": "campaign-assets"}; window.EKO_SLUG = EKO_SLUG;
const EKO_ROUTE = {}; Object.keys(EKO_SLUG).forEach((k) => { EKO_ROUTE[EKO_SLUG[k]] = k; }); window.EKO_ROUTE = EKO_ROUTE;
function ekoUrl(to) {
  const s = String(to || '').replace(/^#/, '').replace(/^\/+/, ''); const i = s.indexOf('?');
  const p = i < 0 ? s : s.slice(0, i); const q = i < 0 ? '' : s.slice(i);
  return '/' + (EKO_SLUG[p] || EKO_SLUG[EKO_ROUTE[p]] || p || 'home') + q;
}
window.ekoUrl = ekoUrl;
function parseHash() {
  let h;
  if (location.hash.indexOf('#/') === 0) h = location.hash.slice(2);
  else { const seg = location.pathname.replace(/^\/+|\/+$/g, ''); h = (EKO_ROUTE[seg] || seg) + location.search; } const [p, qs] = h.split('?');
  const q = {}; (qs || '').split('&').forEach((kv) => { if (!kv) return; const [k, v] = kv.split('='); q[decodeURIComponent(k)] = decodeURIComponent((v || '').replace(/\+/g, ' ')); });
  return { p: p || 'home', q };
}
function signedIn() { try { return sessionStorage.getItem('eko_in') === '1'; } catch (e) { return S.signed; } }
function route() {
  const { p, q } = parseHash();
  if (p !== 'login' && !signedIn()) { location.replace('/login'); if (S.route !== 'login') { S.route = 'login'; document.body.classList.add('is-login'); } return; }
  sideClose();
  const was = S.route; S.route = (p === 'login' || ROUTES[p]) ? p : 'home'; S.q = q;
  document.body.classList.toggle('is-login', S.route === 'login');
  S.menu = null; S.mega = false; S.qlMega = false; S.palette = false; S.modal = null; S.drawer = null; S.dept = null; S.railExtra = null; S.dd = null; if (S.xo !== 'onb') S.xo = null; document.body.classList.remove('fab-open');
  const names = { toolkit: 'Toolkit', home: 'Home', ourHccb: 'Our HCC', leadership: 'Our leadership', functions: 'Functions', assets: 'Brand Assets', news: 'News and campaigns', calendar: 'Calendar', community: 'Community', hr: 'HR Services', locations: 'Presence in India', search: 'Smart Search', login: 'Sign in', about: 'About us', who: 'Who we are', what: 'What we do', leadOrg: 'Our Network', leadTeam: 'Leadership team', leadMsg: 'Message from the leaders', isc: 'Integrated Supply Chain', commercial: 'Commercial', enabling: 'Enabling Functions', svc: 'Services', kitMsg: 'Welcome message', acronyms: 'Know your acronyms', life: 'Life at HCC', say: 'Have your say', games: 'Quizzes and Games', local: 'Local news', holidays: 'Holidays' };
  document.title = (names[S.route] || 'Home') + ' | eKO, HCC Employee Portal';
  if (S.route === 'assets' && !S.checks.c4) { S.checks.c4 = true; save(); }
  renderHeader(); renderRail(); renderMain(); renderOverlay(); measureHdr(); setTimeout(btlUpdate, 60);
  if (was !== S.route) { window.scrollTo(0, 0); const m = $('#main'); if (m) m.focus({ preventScroll: true }); }
}
function go(to) { const u = ekoUrl(to); if (location.pathname + location.search !== u) history.pushState(null, '', u); dispatchEvent(new HashChangeEvent('hashchange')); }
addEventListener('popstate', () => dispatchEvent(new HashChangeEvent('hashchange')));

/* ---------- fizzy sign-in transition ---------- */
function fizzTransition(x, y, mid, done) {
  const W = window.innerWidth, H = window.innerHeight;
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40;
  const ov = document.createElement('div'); ov.className = 'fzt'; ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '<div class="glow"></div><div class="c"><div class="w fz52-cap"><img src="' + CAP_IMG + '" alt="eKO"></div></div>';
  document.body.appendChild(ov);
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 70; i++) {
    const b = document.createElement('i'); const sz = rnd(5, 26);
    b.style.cssText = `left:${rnd(0, 100)}%;width:${sz}px;height:${sz}px`; ov.appendChild(b);
    const dx = rnd(-60, 60), dur = rnd(900, 1900), del = rnd(0, 900);
    b.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${dx}px,${-(H + 120)}px) scale(1)`, opacity: .9 }], { duration: dur, delay: del, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' });
  }
  ov.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 680, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });
  const c = ov.querySelector('.c');
  c.animate([{ transform: 'scale(.55) translateY(20px)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 620, delay: 360, easing: 'cubic-bezier(.2,.8,.2,1.2)', fill: 'both' });
  setTimeout(mid, 760);
  setTimeout(() => {
    c.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) scale(.96)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
    const a = ov.animate([{ transform: 'translateY(0)', borderRadius: '0 0 0 0 / 0 0 0 0' }, { transform: 'translateY(-112%)', borderRadius: '0 0 50% 50% / 0 0 180px 180px' }], { duration: 820, delay: 120, easing: 'cubic-bezier(.75,0,.25,1)', fill: 'forwards' });
    a.onfinish = () => { ov.remove(); done && done(); };
  }, 1500);
}

/* ---------- actions ---------- */
const ACT = {
  go: (el) => go(el.dataset.to),
  pick: (el) => { const x = S.items[+el.dataset.i]; if (!x) return; S.palette = false; renderOverlay(); if (x.act === 'story') { S.modal = { type: 'story', id: x.id }; renderOverlay(); } else if (x.act === 'asset') { S.modal = { type: 'asset', id: x.id }; renderOverlay(); } else go(x.go); },
  'open:story': (el) => { S.modal = { type: 'story', id: el.dataset.id }; renderOverlay(); },
  'open:asset': (el) => { S.modal = { type: 'asset', id: el.dataset.id }; renderOverlay(); },
  'palette:open': () => { S.palette = true; S.pq = ''; S.psel = 0; S.menu = null; S.drawer = null; renderHeader(); renderOverlay(); },
  'palette:close': () => { S.palette = false; renderOverlay(); const b = $('#search-btn'); if (b) b.focus(); },
  mega: () => { S.mega = !S.mega; S.qlMega = false; S.menu = null; keep(renderHeader); },
  qlMega: () => { S.qlMega = !S.qlMega; S.mega = false; S.menu = null; keep(renderHeader); },
  qlMegaClose: () => { S.qlMega = false; keep(renderHeader); },
  menu: (el) => { S.menu = S.menu === el.dataset.v ? null : el.dataset.v; S.mega = false; S.qlMega = false; keep(renderHeader); },
  lang: (el) => { const l = LANGS.find((x) => x.id === el.dataset.v); S.menu = null; if (!l.live) { renderHeader(); return toast('Interface text for ' + l.name + ' will be supplied by HCC'); } S.lang = l.id; S.checks.c2 = true; save(); applyPrefs(); renderAll(); toast(l.id === 'hi' ? 'भाषा हिन्दी में बदली गई' : 'Language set to English'); },
  theme: () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); applyPrefs(); keep(() => { renderHeader(); renderRail(); renderOverlay(); }); },
  drawer: (el) => { S.drawer = el.dataset.v; if (el.dataset.d) S.dept = el.dataset.d; S.menu = null; sideClose(); renderHeader(); renderOverlay(); },
  'drawer:close': () => { S.drawer = null; renderOverlay(); },
  scale: (el) => { const v = el.dataset.v; S.scale = v === '0' ? 1 : Math.min(1.3, Math.max(0.9, +(S.scale + (v === '+' ? 0.1 : -0.1)).toFixed(2))); save(); applyPrefs(); renderOverlay(); },
  contrast: () => { S.contrast = !S.contrast; save(); applyPrefs(); renderOverlay(); },
  motion: () => { S.motion = !S.motion; save(); applyPrefs(); renderOverlay(); keep(renderMain); },
  pause: () => { S.paused = !S.paused; renderTicker(); },
  dismissPv: () => { S.previewBar = false; renderPv(); },
  tab: (el) => { S.tab = el.dataset.v; keep(renderMain); },
  'hero:next': () => { heroSet(S.hero + 1); startHero(); },
  'hero:prev': () => { heroSet(S.hero - 1); startHero(); },
  'hero:go': (el) => { heroSet(+el.dataset.i); startHero(); },
  check: (el) => { S.checks[el.dataset.id] = !S.checks[el.dataset.id]; save(); keep(renderMain); },
  vote: (el) => { S.poll = +el.dataset.v; save(); keep(renderMain); toast('Thanks for voting'); },
  react: (el, e) => { const id = el.dataset.id; const r = S.reacts[id] || { on: false, c: 0 }; r.on = !r.on; r.c = r.on ? 1 : 0; S.reacts[id] = r; if (r.on) { const b = el.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2); } keep(() => { renderMain(); if (S.modal) renderOverlay(); }); },
  story: (el) => { S.modal = { type: 'story', id: el.dataset.id }; renderOverlay(); },
  modal: (el) => { S.modal = { type: el.dataset.type, id: el.dataset.id }; renderOverlay(); },
  'modal:close': () => { S.modal = null; renderOverlay(); },
  download: (el) => { const a = ASSETS.find((x) => x.id === el.dataset.id); const l = document.createElement('a'); l.href = IMG[a.img]; l.download = a.name.replace(/[^A-Za-z0-9]+/g, '_') + '.webp'; document.body.appendChild(l); l.click(); l.remove(); toast('Download started'); },
  day: (el) => { S.day = el.dataset.d; keep(renderMain); },
  join: (el) => { const id = el.dataset.id; S.joined[id] = !S.joined[id]; save(); keep(renderMain); toast(S.joined[id] ? 'You joined the group' : 'You left the group'); },
  fn: (el) => { S.fnTab = el.dataset.v; keep(renderMain); },
  assetType: (el) => { S.assetType = el.dataset.v; keep(renderMain); },
  topic: (el) => { S.newsTopic = el.dataset.v; keep(renderMain); },
  calKind: (el) => { S.cal.kind = el.dataset.v; keep(renderMain); },
  calMine: () => { S.cal.mine = !S.cal.mine; keep(renderMain); toast(S.cal.mine ? 'Showing items for Commercial and the South zone' : 'Showing everything'); },
  calNav: (el) => { const d = new Date(S.cal.y, S.cal.m + +el.dataset.v, 1); S.cal.y = d.getFullYear(); S.cal.m = d.getMonth(); keep(renderMain); },
  calDay: (el) => { S.cal.sel = el.dataset.d; keep(renderMain); },
  feedTab: (el) => { S.feedTab = el.dataset.v; keep(renderMain); },
  zone: (el) => { S.zone = el.dataset.v; keep(renderMain); },
  sKind: (el) => { const q = Object.assign({}, S.q, { k: el.dataset.v }); S.q = q; keep(renderMain); },
  toast: (el) => { if (S.railExtra) { S.railExtra = null; renderRail(); } toast(el.dataset.m); },
  deptRail: (el) => { S.dept = S.dept === el.dataset.v ? null : el.dataset.v; S.railExtra = null; S.drawer = null; keep(renderRail); },
  deptToggle: (el) => { S.dept = S.dept === el.dataset.v ? null : el.dataset.v; keep(renderRail); },
  deptGo: (el) => { const g = DEPTS.find((x) => x.id === el.dataset.g); const x = g.items[+el.dataset.i]; S.dept = null; S.railExtra = null; keep(renderRail); if (x.go) go(x.go); else toast(x.t + (x.ext ? ' opens in a new tab' : ' opens here')); },
  railExtra: (el) => { S.railExtra = S.railExtra === el.dataset.v ? null : el.dataset.v; S.dept = null; keep(renderRail); },
  railExtraClose: () => { S.railExtra = null; keep(renderRail); },
  qlEdit: () => { S.qlEdit = !S.qlEdit; if (!S.qlEdit) toast('Quick links saved'); keep(renderMain); },
  qlGo: (el) => { const q = QL_ALL[el.dataset.k]; S.qlMega = false; keep(renderHeader); if (q.go) go(q.go); else toast(q.m); },
  qlMove: (el) => { const o = qlOrder(); const i = o.indexOf(el.dataset.k); const j = i + +el.dataset.v; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; S.ql = o; save(); keep(renderMain); const n = document.querySelector(`[data-fk="qlm${el.dataset.k}${el.dataset.v}"]`) ; if (n && !n.disabled) n.focus(); },
  sayPoll: (el) => { if (S.say.poll != null) return; S.say = Object.assign({}, S.say, { poll: +el.dataset.v }); save(); keep(renderMain); toast('Thanks for voting'); },
  sayQuiz: (el) => { if (S.say.quiz != null) return; S.say = Object.assign({}, S.say, { quiz: +el.dataset.v }); save(); keep(renderMain); if (+el.dataset.v === SAY_QUIZ.ans) { const b = el.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2); } },
  'tour:start': () => { S.menu = null; S.drawer = null; renderOverlay(); tourStart(); },
  'tour:next': () => { if (tourStep >= TOUR.length - 1) return tourEnd(true); tourStep++; tourRender(); },
  'tour:prev': () => { tourStep = Math.max(0, tourStep - 1); tourRender(); },
  'tour:skip': () => tourEnd(false),
  togglePw: (el) => { const pw = $('#pw'), show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; $('#pwslash').style.display = show ? 'none' : ''; el.setAttribute('aria-pressed', show); el.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); },
  signin: () => {
    const b = $('#msbtn'); $('#mstxt').textContent = 'Popping in…'; b.disabled = true;
    S.signed = true; try { sessionStorage.setItem('eko_in', '1'); } catch (e) { /* ignore */ }
    const r = b.getBoundingClientRect();
    const done = () => { preMaybe(() => onbMaybe(true)); };
    const reduce = !S.motion || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduce) { go('/home'); return done(); }
    fizzTransition(r.left + r.width / 2, r.top + r.height / 2, () => { go('/home'); window.scrollTo(0, 0); }, done);
  },
  signout: () => { S.menu = null; S.signed = false; try { sessionStorage.removeItem('eko_in'); } catch (e) { /* ignore */ } go('/login'); renderLogin(); },
  side: () => { const on = !document.body.classList.contains('side-open'); document.body.classList.toggle('side-open', on); if (on) { const x = $('#rail .side-x'); if (x) setTimeout(() => x.focus(), 60); } },
  sideMini: () => { S.sideMini = !S.sideMini; save(); applyPrefs(); keep(renderRail); },
  sideGrp: (el) => { if (S.sideMini && window.innerWidth > 1100) { S.sideMini = false; save(); applyPrefs(); S.sideOpen = el.dataset.v; renderRail(); const h = $(`[data-fk="sg${el.dataset.v}"]`); if (h) h.focus(); return; } setSideOpen(S.sideOpen === el.dataset.v ? null : el.dataset.v); },
  sideGo: (el) => { const g = SIDE.find((x) => x.id === el.dataset.g); const x = g && g.items[+el.dataset.i]; sideClose(); if (x && x.xo) { S.xo = x.xo; renderOverlay(); return; } if (x && !x.go) toast(x.m); },
  beltPP: (el) => { S.beltPaused = !S.beltPaused; const w = $('#belts'); if (w) w.classList.toggle('paused', S.beltPaused); el.setAttribute('aria-pressed', S.beltPaused); el.setAttribute('aria-label', S.beltPaused ? 'Play the conveyor' : 'Pause the conveyor'); el.innerHTML = ic(S.beltPaused ? 'play' : 'pause', 20); },
  inGo: (el) => { const v = el.dataset.v; const n = 2; let i = S.inSlide || 0; i = v === 'next' ? (i + 1) % n : v === 'prev' ? (i - 1 + n) % n : +v; inSet(i); inAuto(); },
  logoLayout: () => { S.logoLayout = S.logoLayout === 'inline' ? 'stacked' : 'inline'; save(); applyPrefs(); S.menu = null; renderHeader(); measureHdr(); toast(S.logoLayout === 'inline' ? 'Logos side by side' : 'HCC logo in its own row'); },
  popcap: (el) => { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); S.pops = (S.pops || 0) + 1; const c = $('#popCount'); if (c) c.textContent = S.pops + (S.pops === 1 ? ' pop' : ' pops') + ' this session'; setTimeout(() => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); burst(r.left + r.width / 2, r.top + r.height / 2); }, 180); },
  refill: () => {
    const b = $('#btl'); const reduce = v4Reduce();
    const w = $('#btlw'); if (w) { w.classList.add('refilling'); setTimeout(() => w.classList.remove('refilling'), 1800); }
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => { const r = b && b.getBoundingClientRect(); if (r && !reduce) burst(r.left + r.width / 2, r.top + r.height * 0.3); toast('Fizz refilled. Enjoy the rest of eKO.'); }, reduce ? 50 : 900);
  },
  jump: (el) => { const n = document.getElementById(el.dataset.to); if (n) n.scrollIntoView({ behavior: v4Reduce() ? 'auto' : 'smooth', block: 'start' }); },
  qa: (el) => { const q = QA[+el.dataset.i]; if (q.go) go(q.go); else toast(q.m); }
};
document.addEventListener('click', (e) => {
  const inRel = e.target.closest('.nvw') || e.target.closest('.rel') || e.target.closest('.mega') || e.target.closest('[data-act="mega"]') || e.target.closest('[data-act="qlMega"]');
  if ((S.menu || S.mega || S.qlMega) && !inRel) { S.menu = null; S.mega = false; S.qlMega = false; renderHeader(); }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
  if (el.tagName === 'INPUT') return;
  const f = ACT[el.dataset.act]; if (f) f(el, e);
});
document.addEventListener('focusin', (e) => { const el = e.target; if (el.tagName === 'INPUT' && el.dataset.act === 'toast') { toast(el.dataset.m); el.blur(); } });
document.addEventListener('input', (e) => {
  const el = e.target; const k = el.dataset && el.dataset.in; if (!k) return;
  const pos = el.selectionStart;
  if (k === 'pq') { S.pq = el.value; S.psel = 0; $('#pres').innerHTML = paletteResults(); return; }
  if (k === 'assetQ') { S.assetQ = el.value; renderMain(); }
  if (k === 'searchQ') { S.q = Object.assign({}, S.q, { q: el.value }); renderMain(); }
  const n = document.getElementById(el.id); if (n) { n.focus(); n.setSelectionRange(pos, pos); }
});
document.addEventListener('keydown', (e) => {
  const k = e.key;
  if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'k') { e.preventDefault(); ACT['palette:open'](); return; }
  if (k === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !S.palette) { e.preventDefault(); ACT['palette:open'](); return; }
  if (k === 'Escape') {
    if (document.body.classList.contains('side-open')) { sideClose(); const mb = $('.menu-btn'); if (mb) mb.focus(); return; }
    if (tourStep >= 0) return tourEnd(false);
    if (S.palette) return ACT['palette:close']();
    if (S.modal) return ACT['modal:close']();
    if (S.drawer) return ACT['drawer:close']();
    if (S.dept || S.railExtra) { S.dept = null; S.railExtra = null; return keep(renderRail); }
    if (S.menu || S.mega || S.qlMega) { S.menu = null; S.mega = false; S.qlMega = false; return keep(renderHeader); }
  }
  if (S.palette && S.items && S.items.length) {
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); S.psel = (S.psel + (k === 'ArrowDown' ? 1 : -1) + S.items.length) % S.items.length; $('#pres').innerHTML = paletteResults(); const a = $('#po' + S.psel); if (a) a.scrollIntoView({ block: 'nearest' }); }
    if (k === 'Enter') { e.preventDefault(); ACT.pick({ dataset: { i: S.psel } }); }
  } else if (S.palette && k === 'Enter' && S.pq.trim()) { S.palette = false; renderOverlay(); go('/search?q=' + encodeURIComponent(S.pq)); }
  if (k === 'Tab' && (S.modal || S.drawer || S.palette)) {
    const box = $('#overlay .modal, #overlay .drawer, #overlay .palette'); if (!box) return;
    const f = $$('a[href],button:not([disabled]),input', box); if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
let qlDrag = null;
document.addEventListener('dragstart', (e) => { const it = e.target.closest && e.target.closest('.qli'); if (!it) return; qlDrag = it.dataset.k; it.classList.add('drag'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', qlDrag); } catch (x) { /* ignore */ } });
document.addEventListener('dragover', (e) => { if (qlDrag && e.target.closest && e.target.closest('.qli')) e.preventDefault(); });
document.addEventListener('drop', (e) => { const it = e.target.closest && e.target.closest('.qli'); if (!qlDrag || !it) return; e.preventDefault(); const o = qlOrder(); const from = o.indexOf(qlDrag); const to = o.indexOf(it.dataset.k); if (from > -1 && to > -1 && from !== to) { o.splice(to, 0, o.splice(from, 1)[0]); S.ql = o; save(); keep(renderMain); toast('Quick links reordered'); } qlDrag = null; });
document.addEventListener('dragend', () => { qlDrag = null; $$('.qli.drag').forEach((n) => n.classList.remove('drag')); });
document.addEventListener('submit', (e) => { if (e.target.id === 'lform') { e.preventDefault(); ACT.signin(); } });

/* ---------- bottle scroll progress ---------- */
let btlRaf = 0;
let btlOpen = false, btlFzT = 0, btlAC = null;
['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, () => { try { if (!btlAC) btlAC = new (window.AudioContext || window.webkitAudioContext)(); if (btlAC.state === 'suspended') btlAC.resume(); } catch (e) {} }, { passive: true }));
/* greeting and map headline rotate English → Hindi → the language of the person's state (from their location) */
const HELLO71 = { en: 'Hello', hi: 'नमस्ते', kn: 'ನಮಸ್ಕಾರ', ta: 'வணக்கம்', te: 'నమస్కారం', mr: 'नमस्कार', ml: 'നമസ്കാരം', gu: 'નમસ્તે', or: 'ନମସ୍କାର' };
const PLANTS71 = { en: 'Our people,<br><span class="in-hl">our plants.</span>', hi: 'हमारे लोग,<br><span class="in-hl">हमारे प्लांट।</span>', kn: 'ನಮ್ಮ ಜನರು,<br><span class="in-hl">ನಮ್ಮ ಘಟಕಗಳು.</span>', ta: 'நம் மக்கள்,<br><span class="in-hl">நம் ஆலைகள்.</span>', te: 'మన ప్రజలు,<br><span class="in-hl">మన ప్లాంట్లు.</span>', mr: 'आमची माणसे,<br><span class="in-hl">आमचे प्लांट.</span>', ml: 'നമ്മുടെ ആളുകൾ,<br><span class="in-hl">നമ്മുടെ പ്ലാന്റുകൾ.</span>', gu: 'અમારા લોકો,<br><span class="in-hl">અમારા પ્લાન્ટ.</span>', or: 'ଆମ ଲୋକ,<br><span class="in-hl">ଆମ ପ୍ଲାଣ୍ଟ.</span>' };
function stateLang71() {
  const loc = ((S.onb && S.onb.loc) || 'Bengaluru head office').toLowerCase();
  const m = [[/karnataka|bengaluru|bangalore|bidadi|aranya/, 'kn'], [/tamil|chennai|nemam/, 'ta'], [/telangana|hyderabad|ameenpur|avinya|andhra|srikalahasti|atmakur/, 'te'], [/maharashtra|mumbai|pune|wada|pirangut|lote|goa|verna/, 'mr'], [/kerala|kochi/, 'ml'], [/gujarat|goblej|ahmedabad/, 'gu'], [/odisha|orissa|khurda/, 'or']];
  const hit = m.find((x) => x[0].test(loc)); return hit ? hit[1] : 'hi';
}
const langs71 = () => [...new Set([S.lang === 'hi' ? 'hi' : 'en', 'en', 'hi', stateLang71()])];
let lang71i = 0;
function swap71(el, html, lang) {
  if (v4Reduce()) { el.innerHTML = html; el.setAttribute('lang', lang); return; }
  el.classList.add('out');
  setTimeout(() => { el.innerHTML = html; el.setAttribute('lang', lang); el.classList.remove('out'); el.classList.add('in'); void el.offsetWidth; el.classList.remove('in'); }, 450);
}
setInterval(() => {
  if (document.hidden) return; const L = langs71(); lang71i = (lang71i + 1) % L.length; const lg = L[lang71i];
  const w = document.querySelector('.hs70-w'); if (w) swap71(w, HELLO71[lg] || 'Hello', lg);
  
}, 3200);
/* the map search opens from its icon */
document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-im71-s]'); if (!b) return;
  const box = b.parentElement, open = !box.classList.contains('open'); box.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  if (open) { const i = box.querySelector('input'); if (i) setTimeout(() => i.focus(), 50); }
});
function hdr70() {
  const br0 = document.querySelector('.hdr-top .brand'); if (br0) br0.style.transform = 'none'; return;
  const top = document.querySelector('.hdr-top'), br = top && top.querySelector('.brand'), mb = top && top.querySelector('.menu-btn'), nv = document.querySelector('.nav-row nav, .nav-row');
  if (!br || !mb) return; br.style.transform = '';
  if (!nv || !nv.offsetParent || innerWidth < 1000) return;
  const n = nv.querySelector('a, button') || nv, a = mb.getBoundingClientRect(), c = n.getBoundingClientRect(), b = br.getBoundingClientRect();
  const dx = Math.round((a.right + c.left) / 2 - (b.left + b.width / 2)); if (dx > 0) br.style.transform = `translateX(${dx}px)`;
}
window.addEventListener('resize', () => { clearTimeout(hdr70.t); hdr70.t = setTimeout(hdr70, 120); });
window.addEventListener('load', hdr70); setTimeout(hdr70, 300);
/* the header is redrawn on some route changes; re-centre the logo if that happens */

function btlPopSound() {
  const ac = btlAC; if (!ac || ac.state !== 'running' || S.mute) return;
  const t = ac.currentTime, out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination);
  const noise = (dur) => { const b = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const n = ac.createBufferSource(); n.buffer = b; return n; };
  const click = noise(.05), cf = ac.createBiquadFilter(), cg = ac.createGain(); cf.type = 'highpass'; cf.frequency.value = 2500; cg.gain.setValueAtTime(.9, t); cg.gain.exponentialRampToValueAtTime(.001, t + .05); click.connect(cf).connect(cg).connect(out); click.start(t);
  const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(520, t + .02); o.frequency.exponentialRampToValueAtTime(90, t + .14); og.gain.setValueAtTime(.0001, t + .02); og.gain.exponentialRampToValueAtTime(.8, t + .03); og.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(og).connect(out); o.start(t + .02); o.stop(t + .2);
  const fz = noise(2.4), ff = ac.createBiquadFilter(), fg = ac.createGain(); ff.type = 'bandpass'; ff.frequency.value = 5200; ff.Q.value = .7; fg.gain.setValueAtTime(.0001, t + .08); fg.gain.exponentialRampToValueAtTime(.35, t + .22); fg.gain.exponentialRampToValueAtTime(.001, t + 2.3); fz.connect(ff).connect(fg).connect(out); fz.start(t + .08);
}
function btlUpdate() {
  btlRaf = 0; const b = $('#btl'), w = $('#btlw'); if (!b || !w) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  /* the cap stays on through the first section and pops once the reader is past it */
  const first = document.querySelector('#main [data-nh-root] > *') || document.querySelector('#main section');
  const openAt = Math.min(max * 0.5, first ? Math.max(120, first.offsetTop + first.offsetHeight - window.innerHeight * 0.55) : 200);
  const open = window.scrollY > openAt;
  if (open !== btlOpen) {
    btlOpen = open; w.classList.toggle('open', open); w.classList.toggle('reclose', !open);
    if (open) { w.classList.add('fizzing'); clearTimeout(btlFzT); btlFzT = setTimeout(() => w.classList.remove('fizzing'), 2400); try { btlPopSound(); } catch (e) { /* sound blocked: stay silent */ } }
    if (!open) setTimeout(() => w.classList.remove('reclose'), 700);
  }
  const prog = open ? Math.min(1, Math.max(0, (window.scrollY - openAt) / Math.max(1, max - openAt))) : 0;
  const fill = 1 - prog;
  if (window.bt93) window.bt93.set(fill, open, window.scrollY);
  b.classList.toggle('empty', fill < 0.02);
  w.classList.toggle('at-end', fill < 0.03); w.classList.add('show');
  b.setAttribute('aria-label', 'Page progress: bottle ' + (open ? Math.round(fill * 100) + '% full' : 'full and closed') + '. Click to go back to the top');
}
window.addEventListener('scroll', () => { if (!btlRaf) btlRaf = requestAnimationFrame(btlUpdate); }, { passive: true });
window.addEventListener('resize', () => { if (!btlRaf) btlRaf = requestAnimationFrame(btlUpdate); });
window.addEventListener('hashchange', route);
window.addEventListener('resize', () => { if (tourStep >= 0) tourRender(); });

/* =====================================================================
   v19 UPDATE: homepage and inner pages follow the latest EKO sitemaps
   (main sitemap v11, Our HCC, Functions and Home page details)
   ===================================================================== */
Object.assign(S, {
  dd: null, xo: null, fav: { hrdesk: 1, it: 1, leave: 1, pay: 1, dir: 1, docs: 1, learn: 1, events: 1 }, mlTab: 'fav',
  newsCat: 'All', localScope: 'all', leadTab: 0, locSel: 0, acrQ: '', lifeQ: '', fbCat: 'Portal experience', fbRate: 0,
  onb: { done: false, step: 0, fn: 'commercial', zone: 'south', lang: 'en', photo: null },
  qz: { i: 0, score: 0, pick: null, done: false }, mem: null, kitQ: '', sigName: EKO_ME.name, sigRole: EKO_ME.role || 'Commercial, South zone', sigPhone: EKO_ME.phone || '+91 00000 00000', sigMail: EKO_ME.email,
  svcDone: {}, phoneAssets: {}
});

/* ---------- navigation model: the new top task bar (dropdowns only) ---------- */
const NAVX = [
  { id: 'home', t: 'Home', route: 'home' },
  { id: 'our', t: 'Our HCC', route: 'ourHccb', d: 'Who we are, what we do and the story behind HCC.', items: [
    { t: 'About us', go: '/about', icon: 'building', d: 'Corporate video, Corporate PPT and boilerplate' },
    { t: 'Own Grow Win', go: '/who', icon: 'target', d: 'Mission, values and behaviours' },
    { t: 'What we do', go: '/what', icon: 'sparkle', d: 'How we work, end to end' }] },
  { id: 'lead', t: 'Our Leadership', route: 'leadership', d: 'The people steering HCC.', items: [
    { t: 'Leadership team', go: '/leadTeam', icon: 'users', d: 'Photo, name and designation' },
    { t: 'Our Network', go: '/leadOrg', icon: 'grid', d: 'How leadership is organised' }] },
  { id: 'func', t: 'Functions', route: 'functions', d: 'Three groups, one HCC.', items: [
    { t: 'Integrated Supply Chain', go: '/isc', icon: 'building', d: 'Factories, procurement and operations' },
    { t: 'Commercial', go: '/commercial', icon: 'briefcase', d: 'Commercial and Modern Trade' },
    { t: 'Enabling Functions', go: '/enabling', icon: 'doc', d: 'Legal, PACs, Finance, HR and Digital' }] },
  { id: 'brand', t: 'Brand Assets', route: 'assets', d: 'Everything to represent HCC with confidence.', items: [
    { t: 'Logos, fonts, colours and guidelines', go: '/assets?s=guide', icon: 'target', d: 'Official logos, fonts, colour palettes and brand guidelines' },
    { t: 'PowerPoint, Word and letterhead templates', go: '/assets?s=templates', icon: 'doc', d: 'Corporate PowerPoint templates (16:9), Word headers and letterheads' },
    { t: 'Email signature generator', go: '/assets?s=signature', icon: 'mail', d: 'Official email signature generator or standard template' },
    { t: 'Virtual backgrounds', go: '/assets?s=backgrounds', icon: 'image', d: 'Teams and Zoom meeting backgrounds' },
    { t: 'Brand Ambassador Program', go: '/assets?s=ambassador', icon: 'award', d: 'Become a brand ambassador' },
    { t: 'Social media guidelines', go: '/assets?s=social', icon: 'share', d: 'How to share HCC updates on LinkedIn safely' }] },
];
const navCur = (n) => (n.route === S.route) || (n.items && n.items.some((x) => x.go.split('?')[0].slice(1) === S.route));
function ddHtml(n) {
  return `<div class="ddm" role="menu" aria-label="${esc(n.t)}"><p class="ddm-d">${n.d}</p>${n.items.map((x) => `<a class="ddm-i" role="menuitem" href="#${x.go}" data-act="ddGo"><span class="b b-soft">${ic(x.icon, 20)}</span><div><strong>${x.t}</strong><span>${x.d}</span></div></a>`).join('')}<a class="ddm-all" role="menuitem" href="#/${n.route}" data-act="ddGo">Explore ${n.t} ${ic('arrow', 16)}</a></div>`;
}
function navHtml() {
  return NAVX.map((n) => {
    const cur = navCur(n) ? ' aria-current="page"' : '';
    if (!n.items) return `<a class="nv" href="#/${n.route}"${cur}>${n.t}</a>`;
    const open = S.dd === n.id;
    return `<div class="nvw"><button class="nv" data-act="dd" data-v="${n.id}" data-fk="dd${n.id}" aria-haspopup="true" aria-expanded="${open}"${cur}>${n.t}${ic('down', 14)}</button>${open ? ddHtml(n) : ''}</div>`;
  }).join('');
}
function renderHeader() {
  const l = LANGS.find((x) => x.id === S.lang); const m = S.menu;
  const av = S.onb.photo ? `<span class="avatar avph" style="background-image:url(${S.onb.photo})"></span>` : EKO_ME.av;
  $('#hdr').innerHTML = `<div class="hdr-top">
    <button class="ibtn menu-btn" data-act="side" aria-label="Open the menu" aria-controls="rail" title="Menu">${ic('menu', 23)}</button>
    <a class="brand" href="#/home" aria-label="eKO home"><img class="hdr59-cap" src="${CAP_IMG}" alt="eKO, the Hindustan Coca-Cola employee portal"></a>
    <div class="nav-row"><nav class="nav" id="nav-main" aria-label="Main">${navHtml()}</nav></div>
    <div class="tools">
      <button class="ibtn" id="search-btn" data-act="palette:open" aria-haspopup="dialog" aria-label="Open search, Ctrl K" title="Search">${ic('search', 18)}</button>
      <button class="ibtn tours-btn" data-act="tour:start" aria-label="Tours" title="Tours">${ic('play', 16)}<span class="hide-m">Tours</span></button>
      <div class="rel"><button class="ibtn" id="lang-btn" data-act="menu" data-v="lang" aria-haspopup="true" aria-expanded="${m === 'lang'}" aria-label="Language, ${l.name}">${ic('globe', 18)}<span class="hide-m">${l.name}</span>${ic('down', 14)}</button>
        ${m === 'lang' ? `<div class="pop" role="menu" aria-label="Choose language"><h4>Language, ${LANGS.length} available</h4>${LANGS.map((x) => `<button class="it" role="menuitemradio" aria-checked="${x.id === S.lang}" data-act="lang" data-v="${x.id}"><span class="b ${x.id === S.lang ? 'b-yellow' : 'b-soft'}">${x.id === S.lang ? ic('check', 18) : ic('globe', 18)}</span><div><strong>${x.name}</strong><span>${x.live ? 'Available' : 'Translation to be supplied'}</span></div></button>`).join('')}</div>` : ''}</div>
      <div class="rel ntf"><button class="ibtn" data-act="menu" data-v="notif" aria-haspopup="true" aria-expanded="${m === 'notif'}" aria-label="Notification Center, 3 new">${ic('bell', 18)}<span class="dot"></span></button>
        ${m === 'notif' ? `<div class="pop" role="menu" aria-label="Notification Center"><h4>Notification Center</h4>${NOTIFS.map((n) => `<button class="it" role="menuitem" data-act="toast" data-m="Notification opened"><span class="b ${n.col}">${ic(n.icon, 18)}</span><div><strong>${n.t}</strong><span>${n.s}</span></div></button>`).join('')}</div>` : ''}</div>
      <div class="rel"><button class="ibtn" id="profile-btn" data-act="menu" data-v="profile" aria-haspopup="true" aria-expanded="${m === 'profile'}" aria-label="My Profile and Settings">${av}<span class="hide-m">${EKO_ME.firstH}</span>${ic('down', 14)}</button>
        ${m === 'profile' ? `<div class="pop" role="menu" aria-label="My Profile and Settings"><h4>${EKO_ME.firstH}</h4><button class="it" role="menuitem" data-act="xo" data-v="onb"><span class="b b-yellow">${ic('user', 18)}</span><div><strong>My profile</strong><span>Photo, function, location and language</span></div></button><button class="it" role="menuitem" data-act="xo" data-v="onb" data-step="3"><span class="b b-teal">${ic('globe', 18)}</span><div><strong>Language</strong><span>Choose your preferred language</span></div></button><button class="it" role="menuitem" data-act="tour:start"><span class="b b-green">${ic('play', 18)}</span><div><strong>Tours</strong><span>Replay the portal tour</span></div></button><button class="it" role="menuitem" data-act="drawer" data-v="a11y"><span class="b b-blue">${ic('access', 18)}</span><div><strong>Profile and settings</strong><span>Text size, contrast and motion</span></div></button><button class="it" role="menuitem" id="support-btn" data-act="xo" data-v="support"><span class="b b-red" style="color:#FFFFFF">${ic('chat', 18)}</span><div><strong>Contact support</strong><span>Chat, email or call the service desk</span></div></button><button class="it" role="menuitem" data-act="signout"><span class="b b-soft">${ic('lock', 18)}</span><div><strong>Sign out</strong><span>Back to the sign in page</span></div></button></div>` : ''}</div>
    </div></div>`;
}

/* ---------- hamburger menu: the five service groups ---------- */
function sideGroups() {
  const g = [];
  NAVX.filter((n) => n.items).forEach((n) => g.push({ id: 'n' + n.id, lbl: n.t, icon: n.id === 'our' ? 'building' : n.id === 'lead' ? 'users' : n.id === 'func' ? 'grid' : 'image', col: 'b-soft', mob: true, items: n.items.map((x) => ({ t: x.t, icon: x.icon, go: x.go })) }));
  DEPTS.forEach((d) => g.push({ id: d.id, lbl: d.lbl, icon: d.icon, col: d.col, items: d.items.map((x) => ({ t: x.t, icon: x.icon, go: x.go, ext: x.ext, xo: x.xo, href: x.href, soon: x.soon, m: x.m || (x.t + (x.ext ? ' opens in a new tab' : ' opens here')) })) }));
  return g;
}

/* ---------- search index covers every page ---------- */
const ACRONYMS = [['HCC', 'Hindustan Coca-Cola'], ['ISC', 'Integrated Supply Chain'], ['ERG', 'Employee Resource Group'], ['POC', 'Point of contact'], ['SSO', 'Single sign on'], ['CSR', 'Corporate social responsibility'], ['PPT', 'PowerPoint presentation'], ['CHRO', 'Chief Human Resources Officer'], ['CEO', 'Chief Executive Officer'], ['VP', 'Vice president']];
function searchIndex() {
  const out = [];
  PAGES.forEach((p) => out.push({ t: p.t, k: 'Pages', go: p.go, icon: p.icon, col: p.col, d: p.d }));
  NEWS.forEach((n) => out.push({ t: n.t, k: 'News', act: 'story', id: n.id, icon: 'mega', col: 'b-yellow', d: n.tag }));
  EVENTS.forEach((e) => out.push({ t: e.t, k: 'Events', go: '/calendar', icon: 'calendar', col: 'b-blue', d: fmt(parseISO(e.d)) }));
  ERGS.forEach((e) => out.push({ t: e.t, k: 'Groups', go: '/community', icon: e.icon, col: 'b-green', d: 'Employee Resource Group' }));
  DEPTS.forEach((d) => d.items.forEach((x) => out.push({ t: x.t, k: 'Services', go: x.go || '/home', icon: x.icon, col: d.col, d: d.lbl })));
  HCCB_LOCS.forEach((l) => out.push({ t: l[0] + ', ' + l[1], k: 'Locations', go: '/locations', icon: 'pin', col: 'b-orange', d: l[4] === 'p' ? 'Plant' : 'Office' }));
  ACRONYMS.forEach((a) => out.push({ t: a[0] + ': ' + a[1], k: 'Acronyms', go: '/acronyms', icon: 'book', col: 'b-teal', d: 'Know your acronyms' }));
  PEOPLE.forEach((p) => out.push({ t: p.n + ', ' + p.r, k: 'People', go: '/life', icon: 'user', col: 'b-soft', d: p.r }));
  return out;
}

/* ---------- footer: office address, social icons, accessibility statement ---------- */
function renderFooter() {
  const soc = [['Instagram', ic('insta', 20)], ['LinkedIn', ic('linkedin', 20)], ['YouTube', ic('play', 18)], ['Facebook', '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="18" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor" font-family="Montserrat,Arial,sans-serif">f</text></svg>'], ['X', '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="18" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Montserrat,Arial,sans-serif">X</text></svg>']];
  $('#ftr').innerHTML = `<div class="wrap"><div class="fx">
    <div class="fx-l"><div class="ft59-lg"><img src="${LOGO_WHITE}" alt="Hindustan Coca-Cola"><span class="ft59-div" aria-hidden="true"></span><span class="wordmark" style="color:#FFFFFF">eKO<b class="dotr"></b><small>Employee Portal</small></span></div><p>One place for news, people, brands and the everyday tools that keep HCC moving.</p></div>
    <address class="fx-a"><h4>Office address</h4><p>Hindustan Coca-Cola Beverages Pvt Ltd, Tower B, Prestige Tech Park, Outer Ring Road, Bengaluru, Karnataka 560103</p></address>
    <div class="fx-s"><h4>Social media</h4><div class="soc io" role="list" aria-label="Social media handles, icons only">${soc.map((s) => `<a href="#" role="listitem" data-act="toast" data-m="${s[0]} opens in a new tab" aria-label="${s[0]}" title="${s[0]}">${s[1]}</a>`).join('')}</div></div>
    <div class="fx-b"><h4>Help</h4><button class="lnk l" data-act="drawer" data-v="a11y">Accessibility statement ${ic('arrow', 16)}</button></div></div>
    <div class="bt"><span>© 2026 HCC. All Rights Reserved.</span></div></div>`;
}

/* ---------- overlays: contact support, feedback, first visit ---------- */
const FB_CATS = ['Portal experience', 'Content', 'Ideas and suggestions', 'Report an issue', 'Other'];
function xoHtml() {
  const x = S.xo; if (!x) return '';
  if (x === 'support') return `<div class="scrim" data-act="xo:close"></div><div class="modal sm" role="dialog" aria-modal="true" aria-label="Contact support"><button class="xbtn" data-act="xo:close" aria-label="Close">${ic('x', 18)}</button><div class="xo-b"><span class="chip k">Contact support</span><h2>We are here to help</h2><p class="muted">Pick the way that suits you.</p>
    <button class="xo-opt" data-act="toast" data-m="A request form opens in a new tab"><span class="b b-yellow">${ic('doc', 22)}</span><div><strong>Raise a request ${ic('ext', 14)}</strong><span>Tracked from start to finish</span></div></button>
    <button class="xo-opt" data-act="toast" data-m="Your email app opens"><span class="b b-teal">${ic('mail', 22)}</span><div><strong>Email the portal team</strong><span>eko.support@hccb.in</span></div></button>
    <button class="xo-opt" data-act="toast" data-m="Your phone dialler opens"><span class="b b-green">${ic('clock', 22)}</span><div><strong>Call the service desk</strong><span>1800 425 0505 · Mon to Sat, 9 AM to 6 PM</span></div></button></div></div>`;
  if (x === 'feedback') return `<div class="scrim" data-act="xo:close"></div><div class="modal sm" role="dialog" aria-modal="true" aria-label="Submit your feedback"><button class="xbtn" data-act="xo:close" aria-label="Close">${ic('x', 18)}</button><div class="xo-b"><span class="chip k">Give feedback</span><h2>Submit your feedback</h2><p class="muted">Choose a category, then tell us what works and what does not. Categories are sample and to be defined.</p>
    <div class="pills" role="group" aria-label="Feedback category">${FB_CATS.map((c) => `<button class="pill" data-act="fbCat" data-v="${c}" data-fk="fc${c}" aria-pressed="${S.fbCat === c}">${c}</button>`).join('')}</div>
    <div class="rate" role="group" aria-label="Rating">${[1, 2, 3, 4, 5].map((n) => `<button data-act="fbRate" data-v="${n}" aria-pressed="${S.fbRate === n}" aria-label="${n} out of 5">${n}</button>`).join('')}</div>
    <label class="sr" for="fbt">Your feedback</label><textarea id="fbt" class="fld" rows="4" placeholder="Your feedback"></textarea>
    <div class="row" style="margin-top:14px"><button class="btn dark" data-act="fbSend">Send feedback ${ic('arrow', 16)}</button></div></div></div>`;
  if (x === 'onb') return onbHtml();
  return '';
}
function onbHtml() {
  const o = S.onb, st = o.step, N = 4;
  const dots = `<div class="onb-dots" aria-label="Step ${st + 1} of ${N}">${Array.from({ length: N }, (_, i) => `<i class="${i === st ? 'on' : i < st ? 'dn' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (st === 0) body = `<span class="chip k">Welcome message</span><h2>Welcome to eKO, ${EKO_ME.firstH}</h2><p class="muted">Signed in with your HCC single sign on. In a minute, we will make eKO yours.</p>
    <ul class="onb-l"><li>${ic('check', 18)}<span>News, people and brand assets in one place</span></li><li>${ic('check', 18)}<span>Shortcuts to HR, IT, leave, payslips and events</span></li><li>${ic('check', 18)}<span>Your language and your photo, in a few taps</span></li></ul>`;
  if (st === 1) body = `<span class="chip k">Spotlight: personalised employee data</span><h2>Is this you?</h2><p class="muted">We use this to show the right news, holidays and local events.</p>
    <div class="onb-f"><label>Name<input class="fld" value="${EKO_ME.nameH}" aria-label="Name" readonly></label>
    <label>Function<select class="fld" data-in-sel="fn" aria-label="Function">${[['isc', 'Integrated Supply Chain'], ['commercial', 'Commercial'], ['enabling', 'Enabling Functions']].map((x) => `<option value="${x[0]}" ${o.fn === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>
    <label>Location<select class="fld" data-in-sel="zone" aria-label="Location">${[['south', 'South zone'], ['west', 'West zone']].map((x) => `<option value="${x[0]}" ${o.zone === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label></div>`;
  if (st === 2) body = `<span class="chip k">Upload your photo</span><h2>Add a photo</h2><p class="muted">A clear face photo helps colleagues find and recognise you. You can add it later.</p>
    <div class="onb-ph"><span class="onb-av ${o.photo ? 'has' : ''}" ${o.photo ? `style="background-image:url(${o.photo})"` : ''}>${o.photo ? '' : EKO_ME.initialsH}</span><label class="btn ghost sm"><input type="file" accept="image/*" data-in-file="photo" class="sr">${ic('plus', 16)} Choose a photo</label></div>`;
  if (st === 3) body = `<span class="chip k">Preferred language</span><h2>Choose your language</h2><p class="muted">7 languages are planned. English and Hindi have sample text here.</p>
    <div class="onb-lg" role="radiogroup" aria-label="Preferred language">${LANGS.map((x) => `<button role="radio" aria-checked="${o.lang === x.id}" data-act="onbLang" data-v="${x.id}"><span class="b ${o.lang === x.id ? 'b-yellow' : 'b-soft'}">${o.lang === x.id ? ic('check', 18) : ic('globe', 18)}</span>${x.name}</button>`).join('')}</div>`;
  const last = st === N - 1;
  return `<div class="scrim"></div><div class="modal sm onb" role="dialog" aria-modal="true" aria-label="First visit"><div class="xo-b">${dots}${body}
    <div class="onb-act"><div class="row"><button class="lnk" data-act="onbSkip">Skip</button><button class="lnk" data-act="onbLater">Remind me later</button></div><div class="row">${st > 0 ? `<button class="btn ghost sm" data-act="onbBack">Back</button>` : ''}<button class="btn dark" data-act="${last ? 'onbDone' : 'onbNext'}" id="onb-next">${last ? 'Finish' : 'Continue'} ${ic('arrow', 16)}</button></div></div></div></div>`;
}
function onbMaybe(first) {
  let skip = false; try { skip = sessionStorage.getItem('eko_onb_skip') === '1' || localStorage.getItem('eko_onb_seen') === '1' || (+localStorage.getItem('eko_onb_later') || 0) > Date.now(); } catch (e) { /* ignore */ }
  if (S.route === 'login') return;
  if (!S.onb.done && !skip) { S.onb.step = 0; S.xo = 'onb'; renderOverlay(); }
}
function onbFinish(kind) {
  if (kind === 'skip' || kind === 'done') { S.onb.done = true; S.tourDone = true; try { localStorage.setItem('eko_onb_seen', '1'); } catch (e) { /* ignore */ } }
  if (kind === 'later') { try { sessionStorage.setItem('eko_onb_skip', '1'); localStorage.setItem('eko_onb_later', String(Date.now() + 7 * 864e5)); } catch (e) { /* ignore */ } }
  S.xo = null; save(); renderHeader(); renderOverlay();
  if (kind === 'done') toast('All set. eKO is yours, ' + EKO_ME.first + '. You can take the tour any time from your profile menu.');
}

/* ---------- new actions ---------- */
Object.assign(ACT, {
  dd: (el) => { S.dd = S.dd === el.dataset.v ? null : el.dataset.v; S.menu = null; keep(renderHeader); },
  ddGo: () => { S.dd = null; renderHeader(); },
  xo: (el) => { S.xo = el.dataset.v; S.menu = null; S.dd = null; if (S.xo === 'onb') S.onb.step = +(el.dataset.step || 0); renderHeader(); renderOverlay(); },
  'xo:close': () => { S.xo = null; renderOverlay(); },
  fbCat: (el) => { S.fbCat = el.dataset.v; keep(renderOverlay); },
  fbRate: (el) => { S.fbRate = +el.dataset.v; keep(renderOverlay); },
  fbSend: () => { S.xo = null; S.fbRate = 0; renderOverlay(); toast('Thank you. Your feedback is on its way.'); },
  onbNext: () => { S.onb.step = Math.min(3, S.onb.step + 1); keep(renderOverlay); },
  onbBack: () => { S.onb.step = Math.max(0, S.onb.step - 1); keep(renderOverlay); },
  onbLang: (el) => { S.onb.lang = el.dataset.v; keep(renderOverlay); },
  onbSkip: () => onbFinish('skip'), onbLater: () => onbFinish('later'),
  onbDone: () => { const l = LANGS.find((x) => x.id === S.onb.lang); if (l && l.live) { S.lang = l.id; S.checks.c2 = true; save(); applyPrefs(); renderAll(); } else if (l) toast('Text for ' + l.name + ' will be supplied by HCC'); onbFinish('done'); },
  sso: () => { ACT.signin(); },
  fab: () => { const on = !document.body.classList.contains('fab-open'); document.body.classList.toggle('fab-open', on); const b = $('#FCADAE-btn'); if (b) b.setAttribute('aria-expanded', on); },
  sc: (el) => { document.body.classList.remove('fab-open'); const k = el.dataset.k; if (k === 'hr') go('/hr'); else if (k === 'leave') go('/hr'); else if (k === 'events') go('/calendar'); else if (k === 'it') toast('IT Support / Ticket opens in ServiceNow'); else toast('Payslips open in Workday in a new tab'); },
  ml: (el) => { S.mlTab = el.dataset.v; keep(renderMain); },
  fav: (el) => { const k = el.dataset.k; S.fav[k] = !S.fav[k]; save(); keep(renderMain); toast(S.fav[k] ? 'Added to favorites' : 'Removed from favorites'); },
  iw: (el) => { const q = IWANT[+el.dataset.i]; if (q.go) go(q.go); else if (q.xo) ACT.xo({ dataset: { v: q.xo } }); else toast(q.m); },
  newsCat: (el) => { S.newsCat = el.dataset.v; keep(renderMain); },
  localScope: (el) => { S.localScope = el.dataset.v; keep(renderMain); },
  leadTab: (el) => { S.leadTab = +el.dataset.v; keep(renderMain); },
  locSel: (el) => { S.locSel = +el.dataset.v; keep(renderMain); },
  qzPick: (el) => { if (S.qz.pick != null) return; S.qz.pick = +el.dataset.v; if (S.qz.pick === QUIZ[S.qz.i].ans) S.qz.score++; keep(renderMain); },
  qzNext: () => { if (S.qz.i >= QUIZ.length - 1) S.qz.done = true; else { S.qz.i++; S.qz.pick = null; } keep(renderMain); },
  qzReset: () => { S.qz = { i: 0, score: 0, pick: null, done: false }; keep(renderMain); },
  memFlip: (el) => { memFlip(+el.dataset.v); }, memReset: () => { S.mem = null; keep(renderMain); },
  kitMsg: (el) => { S.kitMsgTab = +el.dataset.v; keep(renderMain); },
  copyText: (el) => { const txt = el.dataset.txt || ''; try { navigator.clipboard.writeText(txt); } catch (e) { /* ignore */ } toast(el.dataset.m || 'Copied'); },
  svcDone: (el) => { S.svcDone[el.dataset.v] = !S.svcDone[el.dataset.v]; keep(renderMain); toast(S.svcDone[el.dataset.v] ? 'Request sent to the service team' : 'Request withdrawn'); },
  cue: (el) => { const c = el.closest('.cue-card'); if (c) c.classList.toggle('flip'); },
  fbtab: () => ACT.xo({ dataset: { v: 'feedback' } }),
});
const _menu = ACT.menu; ACT.menu = (el, e) => { S.dd = null; _menu(el, e); };
document.addEventListener('click', (e) => { if (S.dd && !e.target.closest('.nvw')) { S.dd = null; renderHeader(); } });
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (S.dd) { S.dd = null; renderHeader(); } else if (S.xo) { S.xo = null; renderOverlay(); } if (document.body.classList.contains('fab-open')) { document.body.classList.remove('fab-open'); const b = $('#FCADAE-btn'); if (b) b.focus(); } });
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset && el.dataset.inSel) { S.onb[el.dataset.inSel] = el.value; }
  if (el.dataset && el.dataset.inFile === 'photo' && el.files && el.files[0]) { const r = new FileReader(); r.onload = () => { S.onb.photo = r.result; keep(renderOverlay); }; r.readAsDataURL(el.files[0]); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form]'); if (!f) return; e.preventDefault();
  const k = f.dataset.form; const v = (f.querySelector('input') || {}).value || '';
  if (k === 'hsearch') { S.palette = true; S.pq = v; S.psel = 0; S.menu = null; renderHeader(); renderOverlay(); }
  if (k === 'lifeq') { S.palette = true; S.pq = v; S.psel = 0; renderOverlay(); }
});
document.addEventListener('input', (e) => {
  const el = e.target; const k = el.dataset && el.dataset.in2; if (!k) return;
  const pos = el.selectionStart;
  if (k === 'hs') { const box = $('#hz-sugs'); if (box) { const r = el.value.trim() ? runSearch(el.value).slice(0, 5) : []; box.innerHTML = r.map((x) => `<a href="#${x.go || '/home'}" ${x.act ? `data-act="story" data-id="${x.id}"` : ''}><span class="b ${x.col}">${ic(x.icon, 16)}</span><span>${esc(x.t)}</span><small>${x.k}</small></a>`).join(''); box.classList.toggle('on', r.length > 0); } return; }
  if (k === 'acr') { S.acrQ = el.value; renderMain(); }
  if (k === 'kit') { S.kitQ = el.value; const box = $('#kit-res'); if (box) box.innerHTML = kitRes(); return; }
  if (k === 'sig') { S[el.dataset.f] = el.value; const p = $('#sig-prev'); if (p) p.innerHTML = sigHtml(); return; }
  if (k === 'life') { S.lifeQ = el.value; const box = $('#life-res'); if (box) box.innerHTML = lifeRes(); return; }
  const n = document.getElementById(el.id); if (n) { n.focus(); n.setSelectionRange(pos, pos); }
});

/* ===================== HOME: 13 blocks, in the order of the sitemap ===================== */
const NEWS_CATS = ['News and announcements', 'Employee stories', 'Initiatives', 'CSR and community initiatives', 'Leadership updates', 'Milestones'];
(function seedNews() {
  const cat = { n1: 'Milestones', n2: 'CSR and community initiatives', n3: 'Initiatives', n4: 'Employee stories', n5: 'News and announcements' };
  NEWS.forEach((n) => { n.cat = cat[n.id] || 'News and announcements'; });
  const n5 = NEWS.find((n) => n.id === 'n5'); if (n5) { Object.assign(n5, { tag: 'Our people', col: 'orange', img: 'factory', alt: 'Employees standing in front of the HCC plant', t: 'People behind every bottle', s: 'From the plant floor to the shelf, thousands of colleagues work as one team.', read: '2 min read' }); STORY.n5 = 'From the plant floor to the shelf, thousands of colleagues work as one team. This week we celebrate the people behind every bottle.'; }
  NEWS.push(
    { id: 'n6', tag: 'Leadership update', col: 'teal', img: 'video', alt: 'A leader speaking in an interview', t: 'In conversation with our leaders', s: 'Hear how our leaders think about the year ahead.', read: '3 min watch', fn: [], loc: [], cat: 'Leadership updates' },
    { id: 'n7', tag: 'Milestone', col: 'orange', img: 'clip', alt: 'Press feature with the CEO personal picks on food, movies, holidays, apps and a quote', t: 'The CEO, in his own picks', s: 'Food, movies, holidays, apps and a favorite quote, as featured in the press.', read: '2 min read', fn: [], loc: [], cat: 'Milestones' },
    { id: 'n8', tag: 'Employee stories', col: 'green', img: 'team', alt: 'Four colleagues laughing together at a colorful tiled wall', t: 'From trainee to line lead in three years', s: 'Rakshith Sharma on learning every machine on Line 3 at Bidadi.', read: '3 min read', fn: [], loc: [], cat: 'Employee stories' });
  Object.assign(STORY, { n6: 'Hear how our leaders think about the year ahead, in their own words.', n7: 'Food, movies, holidays, apps and a favorite quote. Our CEO shares his personal picks, as featured in the press.', n8: 'Rakshith Sharma joined Bidadi as a graduate trainee. Three years later he leads Line 3, and still knows every machine by its sound.' });
})();

/* 1. Welcome message and search */
function v4Hero() {
  const h = new Date().getHours(); const g = h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE');
  return `<section class="fold f-hero rv" id="hero" aria-label="Welcome">
    <div class="hz-bg" aria-hidden="true"><i class="blob bl1" data-depth="-36"></i><i class="blob bl2" data-depth="44"></i><i class="blob bl3" data-depth="-20"></i><div class="hfizz" id="hfizz"></div></div>
    <div class="fw hz"><div class="hz-l">
      <span class="eyb l up">${DOW[dowOf(TODAY)]}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span>
      <h1 class="up" style="--d:1">${g},<br>${EKO_ME.firstH}<b class="dotw"></b></h1>
      <p class="hz-rot up" style="--d:2">Welcome back. <b class="ask">What can I help you with?</b></p>
      <form class="hz-search up" style="--d:3" id="hz-search" role="search" data-form="hsearch" autocomplete="off"><label class="sr" for="hs">Search eKO</label><span class="hs-i">${ic('search', 22)}</span><input id="hs" data-in2="hs" type="search" placeholder="Search news, people, policies, templates, locations" aria-describedby="hz-sugs"><button class="bt bt-k" type="submit">Search</button></form>
      <div class="hz-sugs" id="hz-sugs" aria-live="polite"></div>
      <div class="hz-chips up" style="--d:3" aria-label="Try searching for">${['HR policies', 'Templates', 'Factory locations', 'Acronyms', 'Payslips'].map((c) => `<button class="pill" data-act="qsearch" data-v="${c}">${c}</button>`).join('')}</div>
      <div class="hz-cta up" style="--d:4"><button class="bt bt-w" data-act="jump" data-to="news-f">See what's new ${ic('arrow', 18)}</button><button class="bt bt-gl" data-act="tour:start">${ic('play', 16)} Take the tour</button></div>
    </div><div class="hz-r"></div></div>
    <div class="hz-art" data-depth="12"><span class="arc a1" aria-hidden="true"></span><span class="arc a2" aria-hidden="true"></span>
      <figure class="hz-circ">${im('team', 'Colleagues laughing together at a colorful tiled wall')}</figure>
      <button class="hz-play" data-act="modal" data-type="video" aria-label="Play Video of the Week"><span>${ic('play', 26)}</span></button><span class="hz-hatch" aria-hidden="true"></span></div>
    <button class="cue" data-act="jump" data-to="news-f" aria-label="Scroll to the top highlights"><span></span></button>
  </section>`;
}
ACT.qsearch = (el) => { S.palette = true; S.pq = el.dataset.v; S.psel = 0; S.menu = null; renderHeader(); renderOverlay(); };

/* 2. Top highlights (5 to 10 stories) and Recent news by category */
function v4News() {
  return `<section class="fold f-news rv" id="news-f" aria-label="Top highlights and Recent news">
    <div class="fw">${fhead('Top highlights · ' + NEWS.length + ' stories · Scroll here', 'News that moved <em>HCC.</em>', { right: slNav('ns') + `<a class="lnk" href="#/news">Recent news ${ic('arrow', 16)}</a>` })}
      <div class="cats up" role="group" aria-label="Recent news by category"><span class="cats-k">Recent news by category</span>${NEWS_CATS.map((c) => `<a class="pill" href="#/news?c=${encodeURIComponent(c)}">${c}</a>`).join('')}</div></div>
    <div class="sl" data-slider id="ns" tabindex="0" aria-label="Top highlights. Drag, or use the arrow keys"><div class="sl-track">${NEWS.map((n, i) => `<article class="nc4" data-tilt><button class="nc-media" data-act="story" data-id="${n.id}" aria-label="Open story: ${esc(n.t)}">${im(n.img, n.alt)}</button><span class="nc-n" aria-hidden="true">${i < 9 ? '0' : ''}${i + 1}</span><div class="nc-b"><span class="chip t-${n.col}">${n.tag}</span><h3>${esc(n.t)}</h3><div class="nc-m"><span>${n.read}</span>${reactBtn(n.id)}</div></div></article>`).join('')}</div></div>
    <div class="fw"><div class="sl-prog" data-for="ns"><i></i></div></div>
  </section>`;
}

/* 5. Life at HCC: Find your people */
function lifeRes() {
  const q = (S.lifeQ || '').toLowerCase();
  const all = PEOPLE.concat(ERGS.map((e) => ({ n: e.t, r: 'Employee Resource Group', ini: 'ERG' })));
  const list = all.filter((p) => !q || (p.n + ' ' + p.r).toLowerCase().includes(q)).slice(0, 5);
  return list.length ? list.map((p) => `<div class="ppl"><span class="avatar b-yellow" style="color:#111111">${p.ini}</span><div><strong>${esc(p.n)}</strong><span>${esc(p.r)}</span></div></div>`).join('') : '<p class="muted">No match yet. Try a function, a location or an interest.</p>';
}
function v4Life() {
  const tiles = [['team', 'Colleagues laughing together at a colorful tiled wall', 'Book Club', 'go:/community'], ['factory', 'Employees outside the HCC plant', 'People behind every bottle', 'story:n5'], ['sustain', 'Colleagues planting saplings', 'Green Team', 'story:n2'], ['diverse', 'Disabilities are diverse campaign poster', 'Inclusion', 'story:n3'], ['gptw', 'Colleagues celebrating, Great Place To Work Certified', 'A Great Place To Work', 'story:n4'], ['qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'On stage together', 'story:n1']];
  return `<section class="fold f-life rv" id="life-f" aria-label="Life at HCC"><div class="fw">
    ${fhead('Life at HCC', 'Find your <em>people.</em>', { sub: 'Meet colleagues across plants, functions and communities.', right: '' })}
    <div class="life4"><div class="lf-find up"><h3>Find your people</h3><form data-form="lifeq" role="search" class="lf-form"><label class="sr" for="lq">Find a colleague, a group or a team</label><span>${ic('search', 18)}</span><input id="lq" data-in2="life" type="search" placeholder="A name, a function, a group" value="${esc(S.lifeQ)}"></form>
      <div class="lf-chips">${['By function', 'By location', 'By interest', 'Groups'].map((c) => `<button class="pill" data-act="qsearch" data-v="${c.replace('By ', '')}">${c}</button>`).join('')}</div><div id="life-res" class="lf-res">${lifeRes()}</div></div>
      <div class="lf-mos">${tiles.map((x, i) => { const [k, a] = x[3].split(':'); return `<button class="lf-t up${x[0] === 'diverse' ? ' art' : ''}" style="--d:${i}" ${k === 'story' ? `data-act="story" data-id="${a}"` : `data-act="go" data-to="${a}"`} aria-label="${esc(x[2])}">${im(x[0], x[1])}<span class="lf-c">${esc(x[2])}</span></button>`; }).join('')}</div></div>
  </div></section>`;
}

/* 6. Employee Tool Kit */
function kitRes() {
  const q = (S.kitQ || '').toLowerCase();
  const l = ACRONYMS.filter((a) => !q || (a[0] + ' ' + a[1]).toLowerCase().includes(q)).slice(0, 4);
  return l.length ? l.map((a) => `<div class="acr"><b>${a[0]}</b><span>${a[1]}</span></div>`).join('') : '<p class="muted">No match. Open the full list to see more.</p>';
}
function miniMap() {
  return `<div class="in-mapbox mini"><div class="imap" role="img" aria-label="Map of India with HCC locations"><div class="imap-fill" style="-webkit-mask-image:url(${MAP_FILL});mask-image:url(${MAP_FILL})"></div><div class="imap-line" style="background-image:url(${MAP_LINE})"></div>${HCCB_LOCS.map((l, i) => `<span class="mp ${l[4]}" style="left:${l[2]}%;top:${l[3]}%;--i:${i}"><i></i></span>`).join('')}</div></div>`;
}
IMG['kv0'] = "/eko/content/toolkit/ritesh-portrait.webp";
const KIT_VIDEOS = [{"t": "Welcome to HCC, from our CHRO", "d": "4:12", "img": "kv0", "alt": "Ritesh Pratap Singh, Chief Human Resources Officer", "pos": "center 22%"}];
const KIT_DOCS = [
  ['Employee handbook 2026', 'PDF', '2.4 MB'], ['Code of conduct', 'PDF', '1.1 MB'], ['Leave and attendance policy', 'PDF', '640 KB'],
  ['POSH policy', 'PDF', '820 KB'], ['IT and data security guidelines', 'PDF', '910 KB'], ['Induction checklist', 'XLSX', '48 KB']
];
const KIT_ASSETS = [
  ['Induction deck', 'PPTX', 'file', 'The slides from your induction call'], ['Corporate PowerPoint template', 'PPTX', 'file', '16:9, with the HCC master'],
  ['Email signature', 'Tool', 'go:/assets?s=signature', 'Make yours in a minute'], ['Virtual backgrounds', 'ZIP', 'go:/assets?s=backgrounds', 'Teams and Zoom'],
  ['Know your acronyms', 'Guide', 'go:/acronyms', 'HCC, ISC, ERG and more'], ['Our location guide', 'Guide', 'go:/locations', 'Plants, offices and site POCs']
];
function v4Kit() {
  const v = S.kitVid || 0, fv = KIT_VIDEOS[v];
  return `<section class="fold f-kit rv" id="kit-f" aria-label="Employee Tool Kit"><div class="fw">
    ${fhead('Employee Tool Kit', 'Everything from your <em>induction.</em>', { sub: 'The videos, documents and assets shared on your induction call, in one place. Watch again or download any time.', right: `<span class="kit-prog">${ic('check', 16, 2.6)} ${KIT_VIDEOS.length} videos · ${KIT_DOCS.length} documents · ${KIT_ASSETS.length} assets</span>` })}
    <div class="kit4">
      <article class="kv up"><span class="kk">${ic('play', 15)} Induction videos</span>
        <button class="kv-main" data-act="modal" data-type="video" aria-label="Play: ${esc(fv.t)}">${im(fv.img, fv.alt)}<span class="kv-play">${ic('play', 26)}</span><span class="kv-cap"><strong>${esc(fv.t)}</strong><span>${fv.d} · Induction call</span></span></button>
        <div class="kv-list" role="tablist" aria-label="Induction videos">${KIT_VIDEOS.map((x, i) => `<button role="tab" aria-selected="${i === v}" data-act="kitVid" data-v="${i}" data-fk="kv${i}"><span class="kv-th">${im(x.img, '')}<i>${ic('play', 12)}</i></span><span class="kv-t"><strong>${esc(x.t)}</strong><span>${x.d}</span></span></button>`).join('')}</div>
      </article>
      <article class="kd up" style="--d:1"><span class="kk">${ic('doc', 15)} Induction documents</span><h3>Read and keep</h3>
        <div class="kd-list">${KIT_DOCS.map((x) => `<button class="kd-i" data-act="toast" data-m="${esc(x[0])} is downloading"><span class="ft ft-${x[1].toLowerCase()}">${x[1]}</span><span class="kd-t"><strong>${esc(x[0])}</strong><span>${x[2]}</span></span><span class="kd-dl">${ic('download', 17)}</span></button>`).join('')}</div>
      </article>
      <article class="kd up" style="--d:2"><span class="kk">${ic('image', 15)} Induction assets</span><h3>Templates and guides</h3>
        <div class="kd-list">${KIT_ASSETS.map((x) => { const go = x[2].startsWith('go:') ? x[2].slice(3) : null; const inner = `<span class="ft ft-${x[1].toLowerCase()}">${x[1]}</span><span class="kd-t"><strong>${esc(x[0])}</strong><span>${esc(x[3])}</span></span><span class="kd-dl">${ic(go ? 'arrow' : 'download', 17)}</span>`; return go ? `<a class="kd-i" href="#${go}">${inner}</a>` : `<button class="kd-i" data-act="toast" data-m="${esc(x[0])} is downloading">${inner}</button>`; }).join('')}</div>
      </article>
    </div></div></section>`;
}
ACT.kitVid = (el) => { S.kitVid = +el.dataset.v; keep(renderMain); };

/* 10. Submit your feedback */
function v4Feedback() {
  return `<section class="fold f-fb rv" id="fb-f" aria-label="Submit your feedback"><div class="fw"><div class="fb4">
    <div class="fb-tx">${fhead('Submit your feedback', 'Help us make eKO <em>better.</em>', { sub: 'Choose a category and tell us what works and what does not. It also opens from the Give feedback tab on every page.' })}<button class="bt bt-k up" style="--d:3" data-act="xo" data-v="feedback">Submit your feedback ${ic('arrow', 18)}</button></div>
    <div class="fb-cats up" style="--d:2" role="group" aria-label="Feedback categories">${FB_CATS.map((c, i) => `<button class="fcat" data-act="fbStart" data-v="${c}"><span class="b ${['b-yellow', 'b-green', 'b-orange', 'b-red', 'b-teal'][i]}">${ic(['sparkle', 'doc', 'target', 'shield', 'chat'][i], 20)}</span><strong>${c}</strong></button>`).join('')}<p class="note">Categories are sample and to be defined.</p></div>
  </div></div></section>`;
}
ACT.fbStart = (el) => { S.fbCat = el.dataset.v; ACT.xo({ dataset: { v: 'feedback' } }); };

/* 11. My links: Favorites and I want to */
const IWANT = [
  { t: 'Find an HR policy', icon: 'doc', go: '/svc?k=hrpolicies' }, { t: 'Get a PowerPoint template', icon: 'download', go: '/assets?s=templates' }, { t: 'Refer a friend', icon: 'users', go: '/svc?k=referral' }, { t: 'Claim conveyance', icon: 'card', go: '/svc?k=conveyance' },
  { t: 'Find a factory location', icon: 'pin', go: '/locations' }, { t: 'Look up an acronym', icon: 'book', go: '/acronyms' }, { t: 'Join a group', icon: 'chat', go: '/community' }, { t: 'Ask for help', icon: 'chat', xo: 'support' },
];
function v4MyLinks() {
  const favs = Object.keys(QL_ALL).filter((k) => S.fav[k]);
  const body = S.mlTab === 'fav'
    ? (favs.length ? `<div class="qlr">${favs.map((k, i) => { const q = QL_ALL[k]; return `<div class="qx2 up" style="--d:${i}"><button class="qx" data-act="qlGo" data-k="${k}"><span class="qc ${q.col}">${ic(q.icon, 28, 1.7)}</span><span class="ql-t">${q.t}</span><span class="ql-d">${esc(q.d || '')}</span></button><button class="heart on" data-act="fav" data-k="${k}" aria-pressed="true" aria-label="Remove ${esc(q.t)} from favorites">${ic('heart', 18)}</button></div>`; }).join('')}</div>` : '<p class="muted">No favorites yet. Tap the heart on any shortcut to keep it here.</p>')
    : `<div class="qa4">${IWANT.map((q, i) => `<button class="qa-l up" style="--d:${i}" data-act="iw" data-i="${i}"><span class="n">${ic(q.icon, 22)}</span><span class="t">${q.t}</span><span class="ar">${ic('arrow', 20)}</span></button>`).join('')}</div>`;
  const more = Object.keys(QL_ALL).filter((k) => !S.fav[k]);
  return `<section class="fold f-ml rv" id="ml-f" aria-label="My links"><div class="fw">
    ${fhead('My links', 'Your <em>shortcuts.</em>', { right: `<div class="tabs2" role="tablist" aria-label="My links">${[['fav', 'Favorites'], ['want', 'I want to…']].map((x) => `<button role="tab" data-act="ml" data-v="${x[0]}" data-fk="ml${x[0]}" aria-selected="${S.mlTab === x[0]}">${x[1]}</button>`).join('')}</div><button class="lnk" data-act="side">All departments and tools ${ic('arrow', 16)}</button>` })}
    ${body}
    ${S.mlTab === 'fav' && more.length ? `<div class="ml-more"><span>Add to favorites</span>${more.map((k) => `<button class="pill" data-act="fav" data-k="${k}">${ic('heart', 14)} ${QL_ALL[k].t}</button>`).join('')}</div>` : ''}
  </div></section>`;
}

/* 12. Quizzes and Games */
const QUIZ_BANK = [{"q": "Coca-Cola Zero got a new name, look and recipe in the U.S. What is it called now?", "opts": ["Coca-Cola Zero Sugar", "Diet Coke", "Coca-Cola Light"], "ans": 0, "why": "Coca-Cola Zero became Coca-Cola Zero Sugar: the taste of Coke with zero sugar and zero calories."}, {"q": "When did Coca-Cola Zero Sugar reach U.S. shelves nationwide?", "opts": ["August 2017", "March 2012", "January 2021"], "ans": 0, "why": "It reached U.S. shelves nationwide in August 2017."}, {"q": "Which of these is The Coca-Cola Company's sparkling mineral water brand?", "opts": ["Topo Chico", "Fresca", "Fuze Tea"], "ans": 0, "why": "Topo Chico Sparkling Mineral Water, plus the flavored Topo Chico Sabores line."}, {"q": "How much added sugar is there in Topo Chico Sabores?", "opts": ["None", "A teaspoon per can", "The same as a regular soda"], "ans": 0, "why": "Topo Chico Sabores has no added sugars."}, {"q": "Which flavor pairing is part of Topo Chico Sabores?", "opts": ["Lime with Mint Extract", "Mango with Chili", "Apple with Cinnamon"], "ans": 0, "why": "The pairings are Lime with Mint, Blueberry with Hibiscus and Tangerine with Ginger."}, {"q": "What makes club soda different from sparkling water?", "opts": ["Added mineral salts", "Added sugar", "It has no bubbles"], "ans": 0, "why": "Club soda is sparkling water with mineral salts, which give it a slightly salty or tangy taste."}, {"q": "Are sparkling water and carbonated water the same thing?", "opts": ["Yes, only the source of the bubbles differs", "No, carbonated water is sweetened", "No, sparkling water is always flavored"], "ans": 0, "why": "They are the same; the only difference is whether the carbonation is natural or added."}, {"q": "Which brand born in India is one of the company's billion-dollar sparkling soft drinks?", "opts": ["Thums Up", "Limca", "Kinley"], "ans": 0, "why": "Thums Up sits alongside Coca-Cola, Sprite and Fanta among the billion-dollar sparkling brands."}, {"q": "Which mango drink is a billion-dollar brand for The Coca-Cola Company?", "opts": ["Maaza", "Rimzim", "Kinley"], "ans": 0, "why": "Maaza is in the juice, value-added dairy and plant-based group of billion-dollar brands."}, {"q": "Which of these is a no-calorie option?", "opts": ["Sprite Zero", "Fanta Orange", "Maaza"], "ans": 0, "why": "Sprite Zero is one of the low and no-calorie options, with Diet Coke and Coca-Cola Zero Sugar."}, {"q": "fairlife is a billion-dollar brand in which group?", "opts": ["Juice, dairy and plant-based", "Sparkling soft drinks", "Water and sports drinks"], "ans": 0, "why": "fairlife is in the juice, value-added dairy and plant-based group."}, {"q": "Which of these is a coffee brand in the billion-dollar portfolio?", "opts": ["Costa", "Fresca", "Aquarius"], "ans": 0, "why": "Costa (and Georgia) are the coffee brands; Aquarius is a sports drink and Fresca a soft drink."}, {"q": "Which still waters does the company suggest trying?", "opts": ["Dasani, smartwater and vitaminwater", "Thums Up, Sprite and Fanta", "Costa, Georgia and Gold Peak"], "ans": 0, "why": "Dasani, smartwater and vitaminwater are its still waters and water beverages."}, {"q": "Besides sodas, what else does The Coca-Cola Company make?", "opts": ["Water, dairy, juices, teas and coffees", "Only colas", "Only bottled water"], "ans": 0, "why": "It calls itself a total beverage company: still and sparkling drinks, water, dairy, juices, sports and plant-based drinks, teas and coffees."}, {"q": "Powerade belongs to which billion-dollar group?", "opts": ["Water, sports, coffee and tea", "Sparkling soft drinks", "Juice and dairy"], "ans": 0, "why": "Powerade sits with BODYARMOR, Dasani and Costa in the water, sports, coffee and tea group."}];
const QUIZ_WEEK = Math.floor((Date.now() / 864e5 + 3) / 7); window.EKO_QUIZ_WEEK = QUIZ_WEEK;  // changes every Monday
const QUIZ = (() => { const n = QUIZ_BANK.length, sets = Math.floor(n / 3), k = (QUIZ_WEEK % sets) * 3; return QUIZ_BANK.slice(k, k + 3).map((x, j) => { const r = (QUIZ_WEEK + j + k) % x.opts.length; const opts = x.opts.slice(r).concat(x.opts.slice(0, r)); return { q: x.q, opts, ans: (x.ans - r + opts.length) % opts.length, why: x.why }; }); })();
const MEM_BRANDS = { 'Coca-Cola': ['#F50002', '#FFFFFF'], 'Thums Up': ['#343434', '#FFFFFF'], 'Sprite': ['#6BCE7F', '#FFFFFF'], 'Fanta': ['#E48040', '#FFFFFF'], 'Limca': ['#6BCE7F', '#343434'], 'Maaza': ['#F49900', '#343434'], 'Kinley': ['#343434', '#FFFFFF'], 'Schweppes': ['#D7B959', '#1A1A1A'], 'Minute Maid': ['#E48040', '#FFFFFF'], 'Charged': ['#141414', '#D7B959'], 'Rimzim': ['#F50002', '#FFFFFF'], 'smartwater': ['#343434', '#FFFFFF'] };
const MEM_ICONS = [];
function memInit() { const pool = Object.keys(MEM_BRANDS).sort(() => Math.random() - 0.5).slice(0, 6); MEM_ICONS.length = 0; MEM_ICONS.push(...pool); const a = MEM_ICONS.concat(MEM_ICONS).map((k) => ({ k })); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } S.mem = { cards: a, open: [], matched: [], moves: 0, lock: false }; }
function memPaint() {
  const m = S.mem, grids = document.querySelectorAll('.mem');
  if (!m || !grids.length) { keep(renderMain); return; }
  let ok = true;
  grids.forEach((g) => {
    const bs = g.querySelectorAll('.mc'); if (bs.length !== m.cards.length) { ok = false; return; }
    bs.forEach((b, i) => {
      const c = m.cards[i], on = m.open.includes(i) || m.matched.includes(c.k), was = b.classList.contains('on');
      b.classList.toggle('ok', m.matched.includes(c.k));
      if (on === was) return;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', on ? c.k : 'Hidden card ' + (i + 1));
      b.innerHTML = on ? `<span class="mb" style="--bc:${MEM_BRANDS[c.k][0]};--bt:${MEM_BRANDS[c.k][1]}"><b>${c.k}</b></span>` : `<span>${ic('sparkle', 22)}</span>`;
    });
    const won = m.matched.length === MEM_ICONS.length, n = g.parentElement && g.parentElement.querySelector('.note[aria-live]');
    if (n) n.textContent = won ? 'All matched in ' + m.moves + ' moves.' : 'Moves: ' + m.moves;
  });
  if (!ok) keep(renderMain);
}
function memFlip(i) {
  if (!S.mem) memInit(); const m = S.mem;
  if (m.lock || m.open.includes(i) || m.matched.includes(m.cards[i].k)) return;
  m.open.push(i);
  if (m.open.length === 2) {
    m.moves++; const [a, b] = m.open;
    if (m.cards[a].k === m.cards[b].k) { m.matched.push(m.cards[a].k); m.open = []; if (m.matched.length === MEM_ICONS.length) toast('You matched them all in ' + m.moves + ' moves'); } else { m.lock = true; memPaint(); setTimeout(() => { m.open = []; m.lock = false; memPaint(); }, 750); return; }
  }
  memPaint();
}
function v4Games() {
  const z = S.qz; const q = QUIZ[z.i]; if (!S.mem) memInit(); const m = S.mem;
  const quiz = z.done ? `<div class="qz-end"><span class="qz-sc">${z.score}<small>/${QUIZ.length}</small></span><p>${z.score === QUIZ.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-act="qzReset">Play again</button></div>`
    : `<div class="qz-p" aria-label="Question ${z.i + 1} of ${QUIZ.length}">${QUIZ.map((x, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${q.q}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => { const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : ''; return `<button class="op ${c}" data-act="qzPick" data-v="${i}" data-fk="qz${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('')}</div>
      <p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + q.why}</p>${z.pick != null ? `<button class="bt bt-k sm" data-act="qzNext">${z.i >= QUIZ.length - 1 ? 'See my score' : 'Next question'} ${ic('arrow', 16)}</button>` : ''}`;
  const won = m.matched.length === MEM_ICONS.length;
  const game = `<div class="mem" role="group" aria-label="Memory game">${m.cards.map((c, i) => { const on = m.open.includes(i) || m.matched.includes(c.k); return `<button class="mc ${on ? 'on' : ''} ${m.matched.includes(c.k) ? 'ok' : ''}" data-act="memFlip" data-v="${i}" aria-label="${on ? c.k : 'Hidden card ' + (i + 1)}" aria-pressed="${on}">${on ? `<span class="mb" style="--bc:${MEM_BRANDS[c.k][0]};--bt:${MEM_BRANDS[c.k][1]}"><b>${c.k}</b></span>` : `<span>${ic('sparkle', 22)}</span>`}</button>`; }).join('')}</div><div class="row" style="justify-content:space-between"><span class="note" aria-live="polite">${won ? 'All matched in ' + m.moves + ' moves.' : 'Moves: ' + m.moves}</span><button class="bt bt-o sm" data-act="memReset">Shuffle</button></div>`;
  const words = ['Coca-Cola', 'Thums Up', 'Sprite', 'Limca', 'Fanta', 'Maaza', 'Schweppes', 'Kinley', 'Minute Maid', 'Charged'];
  return `<section class="fold f-games rv" id="games-f" aria-label="Quizzes and Games">
    <div class="mq" aria-hidden="true"><div class="mq-tr">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>
    <div class="fw">
    ${fhead('Quizzes and Games', 'Short quizzes and <span style="color:var(--yellow)">quick games.</span>', { light: 1, sub: 'Take a quick quiz or match our brands. Just for fun, no sign up needed.' })}
    <div class="gm2"><article class="gm up"><span class="kk">${ic('target', 16)} This week’s brand quiz · new every Monday</span>${quiz}</article><article class="gm up" style="--d:2"><span class="kk">${ic('sparkle', 16)} Match the brands</span><h3>Memory game</h3>${game}</article></div>
  </div></section>`;
}

/* 13. Local news for my plant or zone */
const LOCALN = [
  { scope: 'plant', tag: 'Bidadi plant', img: 'factory', alt: 'Colleagues outside the plant', t: 'Safety walk at the plant: what we learned', when: '2 days ago' },
  { scope: 'plant', tag: 'Bidadi plant', img: 'sustain', alt: 'Colleagues planting saplings', t: 'Plantation drive: join the next one', when: 'This week' },
  { scope: 'zone', tag: 'South zone', img: 'team', alt: 'Colleagues talking at a counter', t: 'Zone town hall: key takeaways for your team', when: 'Last week' },
  { scope: 'zone', tag: 'South zone', img: 'qupid', alt: 'Colleagues on stage holding a trophy', t: 'Zone team recognised on stage', when: 'Last week' },
];
function v4Local() {
  const list = LOCALN.filter((x) => S.localScope === 'all' || x.scope === S.localScope);
  return `<section class="fold f-local rv" id="local-f" aria-label="Local news for my plant or zone"><div class="fw">
    ${fhead('For your plant and zone', 'Local <em>news.</em>', { sub: 'Stories from the place you work. Each plant and zone has its own owner.', right: `<div class="tabs2" role="group" aria-label="Filter local news">${[['all', 'All'], ['plant', 'My plant'], ['zone', 'My zone']].map((x) => `<button data-act="localScope" data-v="${x[0]}" data-fk="ls${x[0]}" aria-pressed="${S.localScope === x[0]}">${x[1]}</button>`).join('')}</div>` })}
    <div class="grid g4 loc4">${list.map((x, i) => `<button class="lc4 up" style="--d:${i}" data-act="toast" data-m="Local story pages open here"><span class="lc-im">${im(x.img, x.alt)}</span><span class="lc-b"><span class="row" style="gap:8px"><span class="chip">${x.tag}</span><span class="chip">Sample</span></span><strong>${esc(x.t)}</strong><span class="muted">${x.when}</span></span></button>`).join('')}</div>
  </div></section>`;
}

function pageHome() { return v4Hero() + v4News() + v4Leader() + v4Comm() + v4Life() + v4Kit() + v4Say() + v4Conveyor() + v4Cal() + v4Games() + v4India(); }

/* ===================== INNER PAGES ===================== */
const pgCard = (href, icon, col, title, text, chips) => `<a class="card pad lift pgc" href="#${href}"><span class="b ${col}" style="width:54px;height:54px;border-radius:18px;display:grid;place-items:center;color:#111111">${ic(icon, 26)}</span><h3>${title}</h3><p class="muted">${text}</p>${chips ? `<div class="row" style="gap:6px">${chips.map((c) => `<span class="chip">${c}</span>`).join('')}</div>` : ''}<span class="lnk">Open ${ic('arrow', 16)}</span></a>`;
const person = (name, role, col, photo) => `<article class="card pad lift pcard"><span class="avatar ${col}" style="width:84px;height:84px;font-size:1.2rem;margin:0 auto 12px;color:#111111">${name.replace(/[^A-Za-z ]/g, '').split(' ').map((x) => x[0]).slice(0, 2).join('') || 'LN'}</span><h3 style="font-size:1.05rem">${name}</h3><p class="muted" style="font-size:.88rem">${role}</p>${photo ? `<span class="chip" style="margin-top:8px">${ic('image', 14)} Photo to be supplied</span>` : ''}</article>`;
const msgCard = (name, role, ini, text) => `<article class="card pad mcard"><span class="avatar b-yellow" style="width:72px;height:72px;font-size:1.1rem;color:#111111;flex:none">${ini}</span><div><span class="chip k">Message from ${name}</span><p class="quote">${text}</p><strong>${name}</strong><span class="muted"> · ${role}</span><div class="row" style="margin-top:12px"><button class="btn dark sm" data-act="toast" data-m="The full message opens here">Read the full message ${ic('arrow', 16)}</button><button class="btn ghost sm" data-act="modal" data-type="video">${ic('play', 16)} Watch</button></div></div></article>`;

/* ---------- OUR HCC ---------- */
function pageOur() {
  return `${crumbs('Our HCC')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'Who we are and what we do', 'Three pages tell the HCC story: About us, Who we are and What we do.')}
  <section class="rv">${secH('Choose a page', { sub: 'Each page opens from the Our HCC menu on the task bar.' })}<div class="grid g3">
  ${pgCard('/about', 'building', 'b-orange', 'About us', 'Meet HCC in a video, a presentation and a short boilerplate.', ['Corporate video', 'Corporate PPT', 'HCC boilerplate'])}
  ${pgCard('/who', 'target', 'b-yellow', 'Who we are', 'Our mission, values and behaviours, on one page with cue cards.', ['Mission', 'Values', 'Behaviours'])}
  ${pgCard('/what', 'sparkle', 'b-green', 'What we do', 'The story of how we work, from end to end.', ['How we work, end to end'])}</div></section>`;
}
const BOILER = 'Hindustan Coca-Cola Beverages Pvt Ltd (HCC) is the Coca-Cola bottling partner in India. Established on 14 February 1997 and headquartered in Bengaluru, HCC is the reason behind joyous moments and smiles shared by millions. Today we run plants across India and serve millions of retail outlets with brands people love.';
function pageAbout() {
  const sl = ['Cover', 'Who we are', 'What we do', 'Our people', 'Our locations', 'Thank you'];
  return `${crumbs('Our HCC', 'About us')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'About us', 'The HCC story, in a video, a presentation and a boilerplate you can reuse.')}
  <section class="rv">${secH('Corporate video', { chip: 'Video', sub: 'A short film about HCC.' })}<button class="video" data-act="modal" data-type="video" aria-label="Play the corporate video">${im('video', 'A leader speaking in an interview', 'im')}<div class="tg"><span class="chip t-yellow">Corporate video</span></div><span class="pl" aria-hidden="true">${ic('play', 30)}</span><div class="vt"><h3>HCC corporate video</h3></div></button></section>
  <section class="rv">${secH('Corporate PPT', { chip: 'Presentation', sub: 'The official HCC presentation. Sample slide thumbnails are shown here.' })}<div class="deck"><div class="deck-main"><span class="eyb l">HCC</span><h3>${sl[S.deckI || 0]}</h3><p>Slide ${(S.deckI || 0) + 1} of ${sl.length}</p></div><div class="deck-th" role="tablist" aria-label="Slides">${sl.map((x, i) => `<button role="tab" data-act="deck" data-v="${i}" aria-selected="${(S.deckI || 0) === i}"><b>${i + 1}</b><span>${x}</span></button>`).join('')}</div></div>
  <div class="row" style="margin-top:16px"><button class="btn dark" data-act="toast" data-m="Corporate PPT download starts">${ic('download', 16)} Download the PPT</button><button class="btn ghost" data-act="toast" data-m="The full screen viewer opens here">View full screen</button></div></section>
  <section class="rv">${secH('HCC boilerplate', { chip: 'Text', sub: 'Use this approved text when you write about HCC.' })}<article class="card pad boil"><p>${BOILER}</p><div class="row" style="margin-top:14px"><button class="btn dark sm" data-act="copyText" data-txt="${esc(BOILER)}" data-m="Boilerplate copied">${ic('link', 16)} Copy the boilerplate</button></div></article></section>`;
}
function pageWho() {
  const th = [['Growth', 'Curiosity drives innovation, so we keep learning and keep asking why.', 'b-green', 'sparkle'], ['Belongingness', 'Mutual respect lets everyone bring their whole selves to work.', 'b-orange', 'users'], ['Wellbeing', 'Holistic practices keep our people, and our families, well.', 'b-teal', 'heart'], ['Impact', 'Fast paced agility heightens the impact each of us makes.', 'b-yellow', 'target']];
  return `${crumbs('Our HCC', 'Who we are')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'Who we are', 'Our mission, values and behaviours, on one page with cue cards.')}
  <section class="rv">${secH('Mission', {})}<article class="card pad mission"><span class="eyb">Our mission</span><h2>On a mission to refresh the nation</h2><p class="muted">Since 14 February 1997, in Bengaluru, we have been the reason behind joyous moments and smiles shared by millions.</p></article></section>
  <section class="rv">${secH('Values', { sub: 'Thrive is our way of working. Source: hccb.in' })}<div class="grid g4">${th.map((x) => `<article class="card pad lift"><span class="b ${x[2]}" style="width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#111111">${ic(x[3], 26)}</span><h3 style="margin:14px 0 6px">${x[0]}</h3><p class="muted">${x[1]}</p></article>`).join('')}</div></section>
  <section class="rv">${secH('Behaviours', { chip: 'Cue cards', sub: 'Tap a card to turn it over. Behaviour names and examples are to be supplied by HCC.' })}<div class="grid g4">${[1, 2, 3, 4].map((i) => `<div class="cue-card"><button class="cc" data-act="cue" aria-label="Turn cue card ${i}"><span class="cc-f"><span class="n">0${i}</span><strong>${['Act like owners', 'Be curious', 'Empower people', 'Win together'][i - 1]}</strong><small>Tap to turn over</small></span><span class="cc-b"><strong>What it looks like</strong><span>${['Fix the small thing on the line before it becomes a big thing.', 'Ask why twice, then try a better way.', 'Give your team the call, and back them when they make it.', 'Share the credit across plants, sales and support teams.'][i - 1]}</span></span></button></div>`).join('')}</div></section>`;
}
function pageWhat() {
  const ch = [['Source', 'leaf', 'b-green'], ['Make', 'building', 'b-orange'], ['Move', 'clock', 'b-yellow'], ['Sell', 'cart', 'b-teal'], ['Serve', 'users', 'b-red'], ['Give back', 'heart', 'b-green']];
  return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Employees outside the HCC plant', 'Our HCC', 'What we do', 'How we work, end to end, told in short chapters.')}
  <section class="rv">${secH('How we work, end to end', { chip: 'Story', sub: 'Six chapters, from the first ingredient to the community we serve. Chapter text is to be supplied by HCC.' })}<ol class="story">${ch.map((c, i) => `<li class="card pad"><span class="b ${c[2]}" style="width:54px;height:54px;border-radius:18px;display:grid;place-items:center;color:#111111">${ic(c[1], 26)}</span><div><span class="eyb">Chapter ${i + 1}</span><h3>${c[0]}</h3><p class="muted">${['Founded on 14 February 1997 in Bengaluru, bringing much-loved brands closer to every home.', 'New plants and lines took our brands to every corner of India.', 'Today we focus on people, water, packaging and the communities around our plants.', 'The next chapter is digital, sustainable and built by all of us.'][i % 4]}</p></div></li>`).join('')}</ol></section>`;
}

/* ---------- OUR LEADERSHIP ---------- */
function pageLead() {
  return `${crumbs('Our Leadership')}${pageHero('video', 'A leader speaking in an interview', 'Our Leadership', 'The people steering HCC', 'See how leadership is organised, meet the team and read the monthly message.')}
  <section class="rv">${secH('Choose a page', {})}<div class="grid g3">
  ${pgCard('/leadOrg', 'grid', 'b-teal', 'Our Network', 'How leadership at HCC is organised.')}
  ${pgCard('/leadTeam', 'users', 'b-yellow', 'Leadership team', 'Photo, name and designation of each leader.')}
  ${pgCard('/leadMsg', 'mega', 'b-orange', 'Message from the leaders', 'The monthly message from our leaders.')}</div></section>`;
}
function pageLeadOrgBase() {
  return `${crumbs('Our Leadership', 'Our Network')}<section class="rv">${secH('Our Network', { chip: 'Sample', sub: 'How leadership is organised. Names and designations are to be supplied by HCC.' })}
  <div class="org"><article class="card pad org-top"><span class="avatar b-yellow" style="width:64px;height:64px;color:#111111">HR</span><strong>Hemant Rupani</strong><span class="muted">CEO, HCC</span></article><span class="org-l" aria-hidden="true"></span>
  <div class="org-row">${[['Integrated Supply Chain', '/isc', 'building', 'Rakshith Sharma'], ['Commercial', '/commercial', 'briefcase', 'Niraj Kumar'], ['Enabling Functions', '/enabling', 'doc', 'Sangita D Gopinath']].map((f) => `<a class="card pad lift org-n" href="#${f[1]}"><span class="b b-soft" style="width:46px;height:46px;border-radius:14px;display:grid;place-items:center">${ic(f[2], 22)}</span><strong>${f[0]}</strong><span class="muted">${f[3]}</span></a>`).join('')}</div>
  <div class="row org-s" style="justify-content:center">${['Legal', 'PACs', 'Finance', 'HR', 'Digital'].map((x) => `<span class="chip">${x}</span>`).join('')}</div></div></section>`;
}
function pageLeadTeam() {
  return `${crumbs('Our Leadership', 'Leadership team')}<section class="rv">${secH('Leadership team', { sub: 'As on the HCC website. Photos, names and roles are provided by HCC.', more: null })}
  <div class="grid g3">${[['Deepthi Donald', 'Chief Financial Officer', 'DD'], ['Rakshith Sharma', 'VP, Integrated Supply Chain', 'RS'], ['Niraj Kumar', 'VP, Commercial', 'NK'], ['Dharmendra Singh', 'VP, Manufacturing', 'DS'], ['Karthik G', 'Chief Digital Officer', 'KG'], ['Sangita D Gopinath', 'Chief Human Resources Officer', 'SG']].map((L, i) => `<article class="card pad lift pcard"><span class="avatar ${['b-yellow', 'b-green', 'b-orange', 'b-teal'][i % 4]}" style="width:84px;height:84px;font-size:1.2rem;margin:0 auto 12px;color:#111111">${L[2]}</span><h3 style="font-size:1.05rem">${L[0]}</h3><p class="muted" style="font-size:.88rem">${L[1]}, HCC</p></article>`).join('')}</div>
  <p class="note" style="margin-top:16px"><a class="lnk" href="https://www.hccb.in/leadership-team" target="_blank" rel="noopener">Leadership team on hccb.in ${ic('ext', 14)}</a></p></section>`;
}
function pageLeadMsg() {
  const tabs = [['CEO', 'Hemant Rupani', 'Chief Executive Officer', 'HR', 'Every bottle we ship starts with someone on this team. Let’s keep raising the bar, together.'], ['CFO', 'Deepthi Donald', 'CFO, HCC', 'DD', 'Sample message. The monthly note from the CFO appears here, in two or three lines.'], ['Commercial', 'Niraj Kumar', 'Commercial leader, HCC', 'NK', 'Sample message. The monthly note from the commercial leader appears here, in two or three lines.']];
  const x = tabs[S.leadTab];
  return `${crumbs('Our Leadership', 'Message from the leaders')}<section class="rv">${secH('Message from the leaders', { chip: 'Monthly · October', sub: 'A new message every month from our leaders.' })}
  <div class="pills" role="tablist" aria-label="Choose a leader" style="margin-bottom:18px">${tabs.map((tb, i) => `<button class="pill" role="tab" data-act="leadTab" data-v="${i}" data-fk="lt${i}" aria-selected="${S.leadTab === i}">${tb[0]}</button>`).join('')}</div>
  ${msgCard(x[1], x[2], x[3], x[4])}</section>
  <section class="rv">${secH('Previous months', { chip: 'Sample' })}<article class="card">${[['September', 'Juan Pablo Rodriguez'], ['August', 'Deepthi Donald'], ['July', 'Niraj Kumar']].map(([m, w]) => `<div class="ev"><span class="avatar b-yellow" style="color:#111111;width:42px;height:42px">${m.slice(0, 3)}</span><div><strong>Message of the month, ${m}</strong><span class="m">${w}</span></div></div>`).join('')}</article></section>`;
}

/* ---------- FUNCTIONS ---------- */
const fnImg = (k) => (FUNCS[k] && FUNCS[k].img) || 'gptw';
function pageFunc() {
  return `${crumbs('Functions')}${pageHero('factory', 'Employees outside the HCC plant', 'Functions', 'Three groups, one HCC', 'Choose a function to read its story, meet its leaders and find its teams.')}
  <section class="rv">${secH('Choose a function', {})}<div class="grid g3">
  ${pgCard('/isc', 'building', 'b-orange', 'Integrated Supply Chain', (FUNCS.isc && FUNCS.isc.d) || 'Plants, planning, logistics and distribution.', ['Message', 'Leaders', 'Our operations in India'])}
  ${pgCard('/commercial', 'briefcase', 'b-yellow', 'Commercial', 'Commercial and Modern Trade.', ['Message', 'Leaders'])}
  ${pgCard('/enabling', 'doc', 'b-teal', 'Enabling Functions', 'Legal, PACs, Finance, HR and Digital.', ['Legal', 'PACs', 'Finance', 'HR', 'Digital'])}</div></section>`;
}
function locGuide() {
  const L = HCCB_LOCS; const i = Math.min(S.locSel, L.length - 1); const s = L[i]; const nP = L.filter((l) => l[4] === 'p').length;
  return `<div class="lg2"><div class="in-mapbox"><div class="imap" role="group" aria-label="Map of India with ${L.length} HCC locations"><div class="imap-fill" style="-webkit-mask-image:url(${MAP_FILL});mask-image:url(${MAP_FILL})"></div><div class="imap-line" style="background-image:url(${MAP_LINE})"></div>${L.map((l, k) => `<button class="mp ${l[4]}" style="left:${l[2]}%;top:${l[3]}%;--i:${k}" data-act="locSel" data-v="${k}" aria-pressed="${k === i}" aria-label="${l[0]}, ${l[1]}"><i></i><em>${l[0]}<small>${l[1]}</small></em></button>`).join('')}</div></div>
  <article class="card pad fsheet"><span class="chip k">Factsheet</span><h3>${s[0]}</h3><dl><dt>Location</dt><dd>${s[1]}</dd><dt>Type</dt><dd>${s[4] === 'p' ? 'Plant' : 'Office'}</dd><dt>Started</dt><dd>${2001 + (S.locSel || 0) % 12}</dd><dt>About</dt><dd>A close-knit team running bottling lines around the clock, with a strong safety record and an active Green Team.</dd></dl>
  <h4 style="margin:14px 0 8px">Local site POCs</h4><div class="pocs">${[1, 2].map((n) => `<div class="poc"><span class="avatar b-yellow" style="color:#111111">${ic('user', 16)}</span><div><strong>${n === 1 ? 'Dharmendra Singh' : 'Karthik G'}</strong><span>${n === 1 ? 'Plant HR lead' : 'Site admin and facilities'}</span></div></div>`).join('')}</div></article></div>
  <p class="note" style="margin:14px 0 8px">${L.length} locations: ${nP} plants and ${L.length - nP} offices. Tap a pin or a name to see its factsheet.</p><div class="pills lg-pills">${L.map((l, k) => `<button class="pill" data-act="locSel" data-v="${k}" data-fk="lp${k}" aria-pressed="${k === i}">${l[0]}</button>`).join('')}</div>`;
}
function pageIsc() {
  const f = FUNCS.isc || {};
  return `${crumbs('Functions', 'Integrated Supply Chain')}${pageHero('factory', 'Team standing outside the HCC plant', 'Functions', 'Integrated Supply Chain', 'Factories, procurement and operations across India.')}
  <section class="rv">${secH('Brief paragraph', {})}<article class="card pad"><p>${f.d || 'Plants, planning, logistics and distribution that keep shelves full.'} Our plants run bottling lines around the clock, while planning, logistics and quality teams make sure the right pack reaches the right shelf on time.</p></article></section>
  <section class="rv">${secH('Message from Avinash K Kant', { chip: 'Message' })}${msgCard('Avinash K Kant', 'Integrated Supply Chain', 'AK', 'Sample message. A short note from the function head appears here, in two or three lines.')}</section>
  <section class="rv">${secH('Leaders in Supply Chain', { chip: 'VPs' })}<div class="grid g4">${[['Deeptha', 'b-yellow'], ['Suresh', 'b-green'], ['N Sasi', 'b-orange'], ['Anup', 'b-teal']].map((p) => person(p[0], 'Vice President, Supply Chain', p[1], true)).join('')}</div></section>
  <section class="rv">${secH('Our operations in India', { chip: 'Map and factsheets', sub: 'Map of locations with a factory factsheet and local site POCs, with photos.' })}${locGuide()}</section>`;
}
function pageCommercial() {
  const f = FUNCS.commercial || {};
  return `${crumbs('Functions', 'Commercial')}${pageHero('team', 'Colleagues collaborating at a bar counter', 'Functions', 'Commercial', 'Commercial and Modern Trade.')}
  <section class="rv">${secH('Brief paragraph', { chip: 'Commercial and Modern Trade' })}<article class="card pad"><p>${f.d || 'Brands, sales, customers and the go to market engine.'} The Commercial team works with distributors, retailers and modern trade partners to bring our brands to millions of outlets across India.</p></article></section>
  <section class="rv">${secH('Message from Vinay Nair', { chip: 'Message' })}${msgCard('Vinay Nair', 'Commercial', 'VN', 'Sample message. A short note from the function head appears here, in two or three lines.')}</section>
  <section class="rv">${secH('Leaders in Commercial', { chip: 'VPs, with photos' })}<div class="grid g3">${[['Vijay', 'b-yellow'], ['Sunil', 'b-green'], ['Sharad', 'b-orange']].map((p) => person(p[0], 'Vice President, Commercial', p[1], true)).join('')}</div></section>`;
}
function pageEnabling() {
  const e = [['Legal', 'shield', 'b-red'], ['PACs', 'mega', 'b-yellow'], ['Finance', 'rupee', 'b-green'], ['HR', 'users', 'b-orange'], ['Digital', 'laptop', 'b-teal']];
  return `${crumbs('Functions', 'Enabling Functions')}${pageHero(fnImg('enabling'), 'Colleagues celebrating together', 'Functions', 'Enabling Functions', 'Legal, PACs, Finance, HR and Digital, enabling everyone else to do their best work.')}
  <section class="rv">${secH('Brief paragraph', {})}<article class="card pad"><p>Finance, HR, Legal, Public Affairs and Digital keep HCC running smoothly, so every plant and sales team can focus on what they do best.</p></article></section>
  <section class="rv">${secH('Our enabling teams', {})}<div class="grid g3 en-teams">${e.map((x) => `<article class="card pad lift en-card ${x[2]}-c"><span class="b ${x[2]}" style="width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#111111">${ic(x[1], 24)}</span><h3 style="margin:14px 0 6px">${x[0]}</h3><p class="muted">[Short description of the ${x[0]} team]</p></article>`).join('')}</div></section>
  <section class="rv">${secH('Bangalore office location', { chip: 'Head office' })}<article class="card pad office"><div class="off-m" aria-hidden="true">${ic('pin', 40)}</div><div><h3>Bangalore office</h3><p class="muted">Tower B, Prestige Tech Park, Outer Ring Road, Marathahalli, Bengaluru, Karnataka 560103</p><div class="row" style="margin-top:12px"><button class="btn dark sm" data-act="toast" data-m="Directions open in a new tab">${ic('pin', 16)} Get directions</button><a class="btn ghost sm" href="#/locations">Open the location guide</a></div></div></article></section>`;
}

/* ---------- BRAND ASSETS: six sections ---------- */
const PAL = [['Red', '#F50002'], ['Orange', '#FD6310'], ['Burnt orange', '#E48040'], ['Amber', '#F49900'], ['Gold', '#D7B959'], ['Sand', '#FFB655'], ['Green', '#6BCE7F'], ['Aqua', '#6AC6CD'], ['Black', '#000000'], ['Charcoal', '#343434']];
const BA_SEC = [['guide', 'Logos, fonts, colours and guidelines'], ['templates', 'Templates'], ['signature', 'Email signature'], ['backgrounds', 'Virtual backgrounds'], ['ambassador', 'Brand Ambassador Program'], ['social', 'Social media guidelines']];
function sigText() { return `${S.sigName}\n${S.sigRole}\nHindustan Coca-Cola Beverages Pvt Ltd\n${S.sigPhone} | ${S.sigMail}`; }
function sigHtml() { return `<strong>${esc(S.sigName)}</strong><span>${esc(S.sigRole)}</span><span class="sg-co">Hindustan Coca-Cola Beverages Pvt Ltd</span><span>${esc(S.sigPhone)} · ${esc(S.sigMail)}</span>`; }
function pageAssets() {
  setTimeout(() => { const n = S.q.s && document.getElementById('ba-' + S.q.s); if (n) n.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 120);
  const bg = [['b1', 'Colour bar'], ['b2', 'Charcoal'], ['b3', 'Sunrise'], ['b4', 'Clean white']];
  return `${crumbs('Brand Assets')}${pageHero('gptw', 'Colleagues celebrating together', 'Brand Assets', 'Represent HCC with confidence', 'Official logos, fonts, colour palettes, templates, an email signature generator, virtual backgrounds and guidelines.')}
  <nav class="ba-nav" aria-label="Brand Assets sections">${BA_SEC.map((s) => `<a class="pill" href="#/assets?s=${s[0]}" ${S.q.s === s[0] ? 'aria-current="true"' : ''}>${s[1]}</a>`).join('')}</nav>
  <section class="rv ba" id="ba-guide">${secH('Official logos, fonts, colour palettes and brand guidelines', { chip: '1' })}
    <div class="grid g2"><article class="card pad"><h3>Logos</h3><div class="logos"><span class="lgt dk"><img src="${LOGO_WHITE}" alt="Coca-Cola logo, white"></span><span class="lgt lt"><img src="${LOGO_BLACK}" alt="Hindustan Coca-Cola logo" onerror="this.replaceWith(document.createTextNode('HCC logo'))"></span></div><div class="row eko-dl"><a class="btn dark sm" href="/eko/content/brand/HCC-Logo-Transparent.zip" download>${ic('download', 16)} Logo pack, transparent</a><a class="btn sm" href="/eko/content/brand/HCC-Logo-With-Background.zip" download>${ic('download', 16)} Logo pack, with background</a></div></article>
    <article class="card pad"><h3>Fonts</h3><p class="tccc-h">Aa Bb Cc Dd Ee</p><p class="tccc-b">TCCC Unity Headline Bold</p><p class="tccc-t">TCCC Unity Text is open and functional, designed to bring geometric simplicity.</p><button class="btn dark sm" data-act="toast" data-m="Font pack download starts">${ic('download', 16)} Download the fonts</button></article></div>
    <article class="card pad" style="margin-top:20px"><h3>Colour bar and palette</h3><p class="muted">Our colour bar reflects the depth of our beverage brand portfolio, and the diversity of our talent.</p><div class="cbar" aria-hidden="true"></div><div class="swatches">${PAL.map((p) => `<button class="swt" data-act="copyText" data-txt="${p[1]}" data-m="${p[0]} ${p[1]} copied" aria-label="Copy ${p[0]} ${p[1]}"><i style="background:${p[1]}"></i><strong>${p[0]}</strong><span>${p[1]}</span></button>`).join('')}</div>
    <div class="row" style="margin-top:16px"><a class="btn dark" href="/eko/content/brand/HCC-Design-Philosophy.pdf" target="_blank" rel="noopener">${ic('download', 16)} Brand guidelines: Design Philosophy (PDF)</a><a class="btn" href="/eko/content/brand/HCC-Company-Profile.pdf" target="_blank" rel="noopener">${ic('download', 16)} Company profile (PDF)</a><a class="btn" href="/eko/content/brand/HCC-Vision-and-Values.pdf" target="_blank" rel="noopener">${ic('download', 16)} Vision and values (PDF)</a></div></article></section>
  <section class="rv ba" id="ba-templates">${secH('Corporate templates', { chip: '2', sub: 'Corporate PowerPoint templates (16:9), Word document headers and letterheads.' })}<div class="grid g3">${[['PowerPoint template', '16:9 widescreen', 'PPTX', 'doc'], ['Word document header', 'For reports and memos', 'DOCX', 'doc'], ['Letterhead', 'For official letters', 'DOCX', 'doc']].map((x, i) => `<article class="card pad lift tpl"><div class="tpl-th ${i === 0 ? 'w16' : 'a4'}" aria-hidden="true"><i></i><i></i><i></i></div><span class="chip">${x[2]}</span><h3>${x[0]}</h3><p class="muted">${x[1]}</p><button class="btn dark sm" data-act="toast" data-m="${x[0]} download starts">${ic('download', 16)} Download</button></article>`).join('')}</div></section>
  <section class="rv ba" id="ba-signature">${secH('Official email signature generator', { chip: '3', sub: 'Fill in your details and download a signature that follows the brand rules.' })}<div class="sig"><article class="card pad"><div class="sig-f">${[['sigName', 'Name'], ['sigRole', 'Designation, function'], ['sigPhone', 'Phone'], ['sigMail', 'Email']].map((f) => `<label>${f[1]}<input class="fld" data-in2="sig" data-f="${f[0]}" value="${esc(S[f[0]])}" aria-label="${f[1]}"></label>`).join('')}</div></article><article class="card pad"><span class="chip k">Preview</span><div class="sig-prev" id="sig-prev">${sigHtml()}</div><div class="row" style="margin-top:14px"><button class="btn dark sm" data-act="sigCopy">${ic('download', 16)} Download the signature</button><button class="btn ghost sm" data-act="toast" data-m="Standard template download starts">Use the standard template</button></div></article></div></section>
  <section class="rv ba" id="ba-backgrounds">${secH('Virtual background collection', { chip: '4', sub: 'Meeting backgrounds for Teams and Zoom.' })}<div class="grid g4">${bg.map((b) => `<article class="card lift vbg"><div class="vb-im ${b[0]}"><span>HCC</span></div><div class="vb-b"><strong>${b[1]}</strong><span class="muted">Teams and Zoom · 1920 x 1080</span><button class="btn dark sm" data-act="toast" data-m="${b[1]} background download starts">${ic('download', 16)} Download</button></div></article>`).join('')}</div></section>
  <section class="rv ba" id="ba-ambassador">${secH('Brand Ambassador Program', { chip: '5' })}<article class="card pad amb"><span class="b b-yellow" style="width:60px;height:60px;border-radius:20px;display:grid;place-items:center;color:#111111">${ic('award', 30)}</span><div><h3>Become a brand ambassador</h3><p class="muted">Represent HCC on your plant, in your team and online. Ambassadors get early access to news and brand toolkits. Ambassadors meet once a month and get a toolkit each quarter.</p></div><button class="btn ${S.joined.amb ? 'ghost' : 'dark'}" data-act="join" data-id="amb" aria-pressed="${!!S.joined.amb}">${S.joined.amb ? 'You are in ' + '' : 'Join the programme'}</button></article></section>
  <section class="rv ba" id="ba-social">${secH('Social media guidelines for employees', { chip: '6', sub: 'How to share HCC updates on LinkedIn safely.' })}<div class="grid g2"><article class="card pad dd-do"><h3>${ic('check', 22)} Do</h3><ul>${['Share news that HCC has already published', 'Use the official hashtags and tag the HCC page', 'Be respectful and add your own view', 'Check facts and figures before you post'].map((x) => `<li>${x}</li>`).join('')}</ul></article><article class="card pad dd-dont"><h3>${ic('x', 22)} Do not</h3><ul>${['Share confidential or unreleased information', 'Post photos of plants or products that are not public', 'Speak on behalf of HCC unless you are authorised', 'Reply to media or legal questions yourself'].map((x) => `<li>${x}</li>`).join('')}</ul></article></div>
  <article class="card pad" style="margin-top:20px"><h3>Share on LinkedIn, step by step</h3><ol class="steps">${['Open the HCC post you want to share', 'Choose Repost with your thoughts', 'Add one or two lines in your own words', 'Check the do and do not list, then post'].map((x) => `<li>${x}</li>`).join('')}</ol></article></section>`;
}

/* ---------- TOOL KIT, SERVICES, LIFE, GAMES ---------- */
function pageKitMsg() {
  const tabs = [['CEO', 'Hemant Rupani', 'Chief Executive Officer', 'HR'], ['CHRO', 'Sangita D Gopinath', 'CHRO, HCC', 'SG']]; const x = tabs[S.kitMsgTab || 0];
  return `${crumbs('Employee Tool Kit', 'Welcome message')}<section class="rv">${secH('Welcome CHRO or CEO message', { chip: 'Employee Tool Kit', sub: 'A welcome from our leaders for every new colleague.' })}<div class="pills" role="tablist" aria-label="Choose a message" style="margin-bottom:18px">${tabs.map((tb, i) => `<button class="pill" role="tab" data-act="kitMsg" data-v="${i}" data-fk="km${i}" aria-selected="${(S.kitMsgTab || 0) === i}">${tb[0]}</button>`).join('')}</div>${msgCard(x[1], x[2], x[3], 'Sample message. A warm welcome to HCC appears here, in a few lines, along with what to expect in your first weeks.')}</section>`;
}
function pageAcr() {
  const q = (S.acrQ || '').toLowerCase(); const list = ACRONYMS.filter((a) => !q || (a[0] + ' ' + a[1]).toLowerCase().includes(q));
  return `${crumbs('Employee Tool Kit', 'Know your acronyms')}<section class="rv">${secH('Know your acronyms', { chip: 'Employee Tool Kit', sub: 'Short forms and what they stand for. This sample list is to be extended by HCC.' })}
  <label class="sr" for="acrq">Search acronyms</label><div class="acr-s"><span>${ic('search', 20)}</span><input id="acrq" class="fld" data-in2="acr" type="search" placeholder="Search an acronym or its meaning" value="${esc(S.acrQ)}"></div>
  <div class="grid g3" style="margin-top:20px">${list.map((a) => `<article class="card pad acr-c"><b>${a[0]}</b><span>${a[1]}</span></article>`).join('') || '<p class="muted">No match. Try another word.</p>'}</div></section>`;
}
function pageLoc() {
  return `${crumbs('Employee Tool Kit', 'Our location guide')}<section class="rv">${secH('Our location guide', { chip: 'Employee Tool Kit', sub: 'Factory locations, factsheets and local site POCs.' })}${locGuide()}</section>`;
}
const SVC = {
  hrpolicies: { t: 'HR policies', icon: 'doc', img: 'gptw', d: 'Policies, handbooks and forms from HR.', docs: ['Leave and attendance policy', 'Employee handbook 2026', 'Address change form', 'Hybrid work guidelines'] },
  referral: { t: 'Employee referral', icon: 'users', img: 'team', d: 'Refer a friend and help HCC grow.', docs: ['Employee referral policy', 'How referral rewards work'], act: 'Refer a friend' },
  finance: { t: 'Finance corner', icon: 'rupee', img: 'factory', d: 'Finance policies, calendars and help.', docs: ['Travel and expense policy', 'Reimbursement guide', 'Finance calendar 2026'] },
  procurement: { t: 'Procurement', icon: 'cart', img: 'factory', d: 'How to buy, vendor onboarding and approvals.', docs: ['Procurement policy', 'Vendor onboarding guide', 'Approval matrix'] },
  compliance: { t: 'Compliance policies', icon: 'shield', img: 'gptw', d: 'Compliance policies. Some are being revamped, so placeholders are shown for now.', docs: ['Anti-bribery policy', 'Code of business conduct', 'Gifts and hospitality policy (being revamped)'] },
  conveyance: { t: 'Conveyance', icon: 'card', img: 'team', d: 'Claim and track conveyance. This section name is to be revised.', docs: ['Conveyance policy', 'Conveyance claim form'], act: 'Start a conveyance claim' },
  utilities: { t: 'Utilities', icon: 'key', img: 'factory', d: 'Everyday utilities for your work. This section name is to be revised.', docs: ['Utilities guide', 'How to request a utility'] },
};
function pageSvc() {
  const k = S.q.k; const s = SVC[k] || SVC.hrpolicies; const kk = SVC[k] ? k : 'hrpolicies';
  return `${crumbs('Menu', s.t)}${pageHero(s.img, s.t, 'Menu', s.t, s.d)}
  <section class="rv">${secH('Documents and forms', { chip: 'Sample', sub: 'Document names are placeholders. HCC teams will supply the content.' })}<article class="card">${s.docs.map((d) => `<div class="ev"><span class="b b-yellow" style="width:42px;height:42px;border-radius:12px;display:grid;place-items:center;color:#111111;flex:none">${ic('doc', 20)}</span><div style="flex:1"><strong>${d}</strong><span class="m">PDF · [size]</span></div><button class="btn ghost sm" data-act="toast" data-m="Download starts">${ic('download', 16)} Download</button></div>`).join('')}</article>
  ${s.act ? `<div class="row" style="margin-top:18px"><button class="btn ${S.svcDone[kk] ? 'ghost' : 'dark'}" data-act="svcDone" data-v="${kk}" aria-pressed="${!!S.svcDone[kk]}">${S.svcDone[kk] ? 'Request sent ' + '' : s.act} ${ic('arrow', 16)}</button></div>` : ''}</section>
  <section class="rv"><article class="card pad row" style="justify-content:space-between"><div><h3>Need help?</h3><p class="muted">Contact support and we will point you to the right team.</p></div><button class="btn dark" data-act="xo" data-v="support">Contact support ${ic('arrow', 16)}</button></article></section>`;
}
function pageLife() {
  return `${crumbs('Life at HCC')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Life at HCC', 'Find your people', 'Meet colleagues across plants, functions and communities.')}
  <section class="rv">${secH('Find your people', { sub: 'Search by name, function, location or interest.' })}<article class="card pad"><form class="lf-form" data-form="lifeq" role="search"><label class="sr" for="lq2">Find a colleague, a group or a team</label><span>${ic('search', 18)}</span><input id="lq2" data-in2="life" type="search" placeholder="A name, a function, a group" value="${esc(S.lifeQ)}"></form><div id="life-res" class="lf-res">${lifeRes()}</div></article></section>
  <section class="rv">${secH('Groups to join', { more: ['All groups', '/community'] })}<div class="grid g3">${ERGS.map((e) => `<article class="card pad lift"><span class="b b-${e.col}" style="width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#111111">${ic(e.icon, 24)}</span><h3 style="margin:12px 0 6px">${e.t}</h3><p class="muted">${e.d}</p><button class="btn ${S.joined[e.id] ? 'ghost' : 'dark'} sm" data-act="join" data-id="${e.id}" aria-pressed="${!!S.joined[e.id]}" style="margin-top:12px">${S.joined[e.id] ? 'Joined' : 'Join the group'}</button></article>`).join('')}</div></section>`;
}
function pageNews() {
  const c = S.q.c || S.newsCat || 'All'; const list = NEWS.filter((n) => c === 'All' || n.cat === c);
  return `${crumbs('Recent news')}${pageHero('qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'Recent news', 'What is happening across HCC', 'News and announcements, employee stories, initiatives, CSR and community initiatives, leadership updates and milestones.')}
  <section class="rv">${secH('Recent news by category', {})}<div class="pills">${['All'].concat(NEWS_CATS).map((x) => `<a class="pill" href="#/news${x === 'All' ? '' : '?c=' + encodeURIComponent(x)}" aria-pressed="${c === x}">${x}</a>`).join('')}</div></section>
  <section class="rv">${secH(c === 'All' ? 'Top highlights' : c, { chip: list.length + ' stories' })}${list.length ? `<div class="bento">${list.map((n, i) => newsCard(n, i, i === 0 && list.length > 1)).join('')}</div>` : '<p class="muted">No stories in this category yet.</p>'}</section>`;
}
function pageSay() { return `${crumbs('Have your say')}${v4Say()}`; }
function pageGames() { return `${crumbs('Quizzes and Games')}${v4Games()}`; }
function pageLocal() { return `${crumbs('Local news')}${v4Local()}`; }
Object.assign(ACT, {
  deck: (el) => { S.deckI = +el.dataset.v; keep(renderMain); },
  sigCopy: () => { try { navigator.clipboard.writeText(sigText()); } catch (e) { /* ignore */ } toast('Signature copied. Paste it into your email settings.'); },
});
const ROUTES = { home: pageHome, ourHccb: pageOur, about: pageAbout, who: pageWho, what: pageWhat, leadership: pageLead, leadOrg: pageLeadOrg, leadTeam: pageLeadTeam, leadMsg: pageLeadMsg, functions: pageFunc, isc: pageIsc, commercial: pageCommercial, enabling: pageEnabling, assets: pageAssets, news: pageNews, calendar: pageCal, community: pageComm, hr: pageHr, locations: pageLoc, search: pageSearch, svc: pageSvc, kitMsg: pageKitMsg, acronyms: pageAcr, life: pageLife, say: pageSay, games: pageGames, local: pageLocal };


function fabHtmlBase() {
  const items = [['hr', 'HR Helpdesk · Coming soon', 'chat', 'b-red'], ['it', 'IT Support · Coming soon', 'monitor', 'b-blue'], ['leave', 'Attendance (Beeforce)', 'calendar', 'b-yellow'], ['pay', 'Payroll (Dayforce)', 'card', 'b-green'], ['events', 'Events', 'star', 'b-orange']];
  return `<div class="fab" id="fab"><div class="fab-list" role="menu" aria-label="Shortcuts">${items.map((x) => `<button role="menuitem" data-act="sc" data-k="${x[0]}"><span class="b ${x[3]}">${ic(x[2], 20)}</span>${x[1]}</button>`).join('')}</div><button class="fab-main" id="fab-btn" data-act="fab" aria-haspopup="true" aria-expanded="false" aria-label="Shortcuts: HR Helpdesk, IT Support, Leave and attendance, Payslips, Events">${ic('grid', 26)}</button></div><button class="fbtab" data-act="fbtab">${ic('chat', 16)}<span>Give feedback</span></button>`;
}


/* =====================================================================
   v21: sitemap update, preloader, onboarding form, highlights slider,
   top searches, Toolkit page, branch tree, About us content
   ===================================================================== */

/* ---------- top searches ("I need to…") ---------- */
const TOP_SEARCH = [
  { t: 'Apply for leave', icon: 'calendar', go: '/hr', d: 'Leave application, HR system' },
  { t: 'Download a policy', icon: 'doc', go: '/svc?k=hrpolicies', d: 'Policy hub' },
  { t: 'Raise an IT request', icon: 'monitor', m: 'The IT service desk opens in ServiceNow', d: 'IT service desk' },
  { t: 'Refer someone', icon: 'userplus', go: '/svc?k=referral', d: 'Employee referral' },
  { t: 'Find an open role', icon: 'briefcase', m: 'Internal job postings open in a new tab', d: 'Internal job postings' },
  { t: 'Submit a claim', icon: 'wallet', go: '/svc?k=finance', d: 'Claims and finance' }
];
const MORE_SEARCH = [
  { t: 'Register for an activity', icon: 'star', go: '/calendar', d: 'Current activities and registration' },
  { t: 'Access brand assets', icon: 'image', go: '/assets', d: 'Brand asset library' },
  { t: 'Find a colleague', icon: 'users', go: '/leadOrg', d: 'People directory' }
];
ACT.topGo = (el) => { const x = TOP_SEARCH.concat(MORE_SEARCH)[+el.dataset.i]; if (!x) return; S.palette = false; renderOverlay(); if (x.go) go(x.go); else toast(x.m); };
function topChips(cls) {
  return `<div class="${cls || 'hz-top'}" aria-label="Top searches"><span class="ts-k">${ic('search', 14)} Top searches</span><div class="ts-l">${TOP_SEARCH.map((x, i) => `<button class="pill" data-act="topGo" data-i="${i}">${x.t}</button>`).join('')}</div></div>`;
}
function paletteResults() {
  const q = S.pq.trim();
  if (!q) {
    S.items = [];
    const all = TOP_SEARCH.concat(MORE_SEARCH);
    return `<div class="grp">Top searches</div>${all.map((x, i) => `<button class="it" id="po${i}" role="option" aria-selected="${i === S.psel}" data-act="topGo" data-i="${i}"><span class="b b-soft">${ic(x.icon, 18)}</span><span><strong>${esc(x.t)}</strong></span><small>${esc(x.d)}</small></button>`).join('')}`;
  }
  const items = runSearch(q).slice(0, 12);
  S.items = items; S.psel = Math.min(S.psel, Math.max(items.length - 1, 0));
  if (!items.length) return `<p class="muted" style="padding:22px">No matches for <strong>${esc(q)}</strong>. Try one of the top searches.</p>`;
  let g = '';
  return items.map((x, i) => { const head = x.k !== g ? `<div class="grp">${x.k}</div>` : ''; g = x.k; return `${head}<button class="it" id="po${i}" role="option" aria-selected="${i === S.psel}" data-i="${i}" data-act="pick"><span class="b ${x.col}">${ic(x.icon, 18)}</span><span><strong>${esc(x.t)}</strong></span><small>${esc(x.d)}</small></button>`; }).join('');
}

/* ---------- announcements: important items only ---------- */
const ANN = [["Action required", "Complete the mandatory COBC and POSH training by 30 November"]];
function renderTicker() {
  const m = ANN.map((a) => `<b class="an-l ${a[0] === 'Action required' ? 'ar' : 'imp'}">${a[0]}</b>${a[1]}`);
  $('#ticker').innerHTML = `<span class="chip-live">Announcement</span><div class="roll"><div class="track" id="track" style="animation-play-state:${S.paused ? 'paused' : 'running'}">${m.concat(m).map((x, i) => `<span ${i >= m.length ? 'aria-hidden="true"' : ''}>${x}</span>`).join('')}</div></div><button class="pause" data-act="pause" aria-label="${S.paused ? 'Play' : 'Pause'}">${ic(S.paused ? 'play' : 'pause', 16)}</button>`;
}

/* ---------- languages from the master data ---------- */
LANGS.splice(0, LANGS.length,
  { id: 'en', name: 'English', live: true }, { id: 'hi', name: 'हिन्दी', live: true }, { id: 'bn', name: 'বাংলা', live: false },
  { id: 'te', name: 'తెలుగు', live: false }, { id: 'mr', name: 'मराठी', live: false }, { id: 'ta', name: 'தமிழ்', live: false },
  { id: 'gu', name: 'ગુજરાતી', live: false }, { id: 'ml', name: 'മലയാളം', live: false }, { id: 'or', name: 'ଓଡ଼ିଆ', live: false });

/* ---------- preloader: welcome message, 10 seconds ---------- */
const PRE_LINES = ['Catch up with the top highlights', 'Your holiday calendar, by location', 'Shortcuts to HR, IT, leave and payslips', 'Find your people across plants and functions', 'Your toolkit, from day one'];
function preMaybe(cb) { setTimeout(cb, 400); }
/* the original sign-in screen, held for 10 seconds with the welcome message under eKO */
const PRE_HOLD = 10000;
function fizzTransition(x, y, mid, done) {
  const W = window.innerWidth, H = window.innerHeight;
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40;
  const h = new Date().getHours(); const g = h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  const ov = document.createElement('div'); ov.className = 'fzt'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Welcome to eKO');
  ov.innerHTML = `<div class="glow"></div><div class="c"><div class="w fz52-cap"><img src="${CAP_IMG}" alt="eKO"></div>
    <p class="fz-p">One place for news, people, brands and the everyday tools that keep HCC moving.</p>
    <div class="fz-rot" aria-live="polite">${PRE_LINES.map((l, i) => `<span class="${i === 0 ? 'on' : ''}">${l}</span>`).join('')}</div>
    <div class="fz-bar" aria-hidden="true"><span></span></div>
    <button class="fz-skip">Skip ${ic('arrow', 15)}</button></div>`;
  document.body.appendChild(ov);
  const rnd = (a, b) => a + Math.random() * (b - a);
  for (let i = 0; i < 70; i++) {
    const b = document.createElement('i'); const sz = rnd(5, 26);
    b.style.cssText = `left:${rnd(0, 100)}%;width:${sz}px;height:${sz}px`; ov.appendChild(b);
    const dx = rnd(-60, 60), dur = rnd(2600, 5200), del = rnd(0, 2400);
    b.animate([{ transform: 'translate(0,0) scale(.6)', opacity: 0 }, { opacity: 1, offset: .15 }, { transform: `translate(${dx}px,${-(H + 120)}px) scale(1)`, opacity: .9 }], { duration: dur, delay: del, iterations: Infinity, easing: 'cubic-bezier(.3,.1,.3,1)', fill: 'both' });
  }
  ov.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 680, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' });
  const c = ov.querySelector('.c');
  c.animate([{ transform: 'scale(.55) translateY(20px)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1, offset: .7 }, { transform: 'scale(1)', opacity: 1 }], { duration: 620, delay: 360, easing: 'cubic-bezier(.2,.8,.2,1.2)', fill: 'both' });
  ov.querySelector('.fz-bar span').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: PRE_HOLD - 600, delay: 600, fill: 'both' });
  const lines = ov.querySelectorAll('.fz-rot span'); let li = 0;
  const rot = setInterval(() => { lines[li].classList.remove('on'); li = (li + 1) % lines.length; lines[li].classList.add('on'); }, 2000);
  setTimeout(mid, 760);
  let ended = false;
  const end = () => {
    if (ended) return; ended = true; clearInterval(rot); clearTimeout(tm);
    c.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-40px) scale(.96)' }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
    const a = ov.animate([{ transform: 'translateY(0)', borderRadius: '0 0 0 0 / 0 0 0 0' }, { transform: 'translateY(-112%)', borderRadius: '0 0 50% 50% / 0 0 180px 180px' }], { duration: 820, delay: 120, easing: 'cubic-bezier(.75,0,.25,1)', fill: 'forwards' });
    a.onfinish = () => { ov.remove(); done && done(); };
  };
  const tm = setTimeout(end, PRE_HOLD);
  ov.querySelector('.fz-skip').addEventListener('click', end);
  setTimeout(() => { const b = ov.querySelector('.fz-skip'); if (b) b.focus(); }, 900);
}

/* ---------- first visit popup: screen 1 is the welcome message with the form ---------- */
const ONB_LOCS = ["Adilabad", "Ahmedabad", "Ameenpur", "Anantapur", "Angul", "Atmakuru", "Aurangabad", "Aurangabad Depot", "Bandhitimmapur", "Bangalore", "Bangalore Support Center", "Baroda", "Baroda Depot", "Belgaum", "Berhampur", "Bharuch Upcountry", "Bhopal City Office", "Bhopal Plant", "Bhopal Upcountry", "Bhubaneshwar", "Bidadi DC", "Bidadi Greenfield", "Bidadi Plant", "Calicut Depot", "Chennai", "Chennai Upcountry", "Chittoor", "Cochin Depot", "Cochin Sales Office", "Coimbatore Depot", "Cuttack", "Devaryamjal Depot", "Devenegere", "Dharwad", "Ghatkesar", "Goa Depot", "Goa Plant", "Goblej", "Goblej Plant", "Gulbarga Depot", "Guntur", "Hassan", "Hospet", "Hosur", "Hubli", "Hyderabad Upcountry", "Indore Depot", "Indore Upcountry", "Jalgaon", "Kadapa", "Karimnagar", "Khurda", "Kolhapur", "Krishna", "Kurnool", "Latur", "Lote", "Madurai Depot", "Mahaboobnagar", "Mancheriyal", "Mangalore Depot", "Medak", "Mehsana", "Moula-Ali Depot", "Mumbai", "Mumbai - KDMC", "Mysore Depot", "Nalgonda", "Nanded", "Nashik", "Nelamangala Depot", "Nellore", "Nemam", "Nizamabad", "North Goa", "Odisha", "Palghar", "Pondicherry Depot", "Prakasam", "Pune", "Pune Plant", "Raigad", "Ratnagiri", "Redhills", "Rest of Guntur", "Rest of Krishna", "Rourkela Depot", "Salem Depot", "Satara", "Shamshabad", "Solapur", "South Goa", "South Karnataka", "Srikakulam Depot", "Srikalahasthi", "Surat", "Surat Sales Office", "Surat Upcountry", "Suryapet", "Tanjore", "Thane", "Tirunelveli Depot", "Tirupati", "Trichy Depot", "Trivandrum Depot", "Vapi", "Vashi", "Vellore", "Vijayanagaram", "Vijayawada Sales Office", "Vizag Plant", "Vizag Sales Office", "Vizag Upcountry", "Wada", "Warangal", "Zonal Office - Andhra Pradesh", "Zonal Office - Gujarat, Rajasthan & MP", "Zonal Office - Karnataka & Kerala", "Zonal Office - Maharashtra & Goa", "Zonal Office - Tamil Nadu"];
Object.assign(S.onb, { name: EKO_ME.name, desig: S.onb.desig || EKO_ME.jobTitle || 'Manager, Commercial Excellence', loc: S.onb.loc || window.EKO_MY_OFFICE || '' });
function onbHtml() {
  const o = S.onb, st = Math.min(o.step, 2), N = 3;
  const dots = `<div class="onb-dots" aria-label="Step ${st + 1} of ${N}">${Array.from({ length: N }, (_, i) => `<i class="${i === st ? 'on' : i < st ? 'dn' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (st === 0) body = `<span class="chip k">Welcome message</span><h2>Welcome to eKO, ${EKO_ME.firstH}</h2><p class="muted">Signed in with your HCC single sign on. Check your details so we show the right news, holidays and local events.</p>
    <div class="onb-f onb-f2"><label>Full name<input class="fld" data-in-txt="name" value="${esc(o.name)}" aria-label="Full name"></label>
    <label>Designation<input class="fld" data-in-txt="desig" value="${esc(o.desig)}" aria-label="Designation"></label>
    <label>Function<select class="fld" data-in-sel="fn" aria-label="Function">${[['isc', 'Integrated Supply Chain'], ['commercial', 'Commercial'], ['enabling', 'Enabling Functions']].map((x) => `<option value="${x[0]}" ${o.fn === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>
    <label>Location<select class="fld" data-in-sel="loc" aria-label="Location">${o.loc ? '' : '<option value="" selected disabled>Choose your location</option>'}${ONB_LOCS.map((x) => `<option ${o.loc === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>`;
  if (st === 1) body = `<span class="chip k">Upload your photo</span><h2>Add a photo</h2><p class="muted">A clear face photo helps colleagues find and recognise you. You can add it later.</p>
    <div class="onb-ph"><span class="onb-av ${o.photo ? 'has' : ''}" ${o.photo ? `style="background-image:url(${o.photo})"` : ''}>${o.photo ? '' : EKO_ME.initialsH}</span><label class="btn ghost sm"><input type="file" accept="image/*" data-in-file="photo" class="sr">${ic('plus', 16)} Choose a photo</label></div>`;
  if (st === 2) body = `<span class="chip k">Preferred language</span><h2>Choose your language</h2><p class="muted">${LANGS.length} languages are planned. English and Hindi have sample text here.</p>
    <div class="onb-lg" role="radiogroup" aria-label="Preferred language">${LANGS.map((x) => `<button role="radio" aria-checked="${o.lang === x.id}" data-act="onbLang" data-v="${x.id}"><span class="b ${o.lang === x.id ? 'b-yellow' : 'b-soft'}">${o.lang === x.id ? ic('check', 18) : ic('globe', 18)}</span>${x.name}</button>`).join('')}</div>`;
  const last = st === N - 1;
  return `<div class="scrim"></div><div class="modal sm onb" role="dialog" aria-modal="true" aria-label="First visit"><div class="xo-b">${dots}${body}
    <div class="onb-act"><div class="row"><button class="lnk" data-act="onbSkip">Skip</button><button class="lnk" data-act="onbLater">Remind me later</button></div><div class="row">${st > 0 ? `<button class="btn ghost sm" data-act="onbBack">Back</button>` : ''}<button class="btn dark" data-act="${last ? 'onbDone' : 'onbNext'}" id="onb-next">${last ? 'Finish' : 'Continue'} ${ic('arrow', 16)}</button></div></div></div></div>`;
}
ACT.onbNext = () => { S.onb.step = Math.min(2, S.onb.step + 1); keep(renderOverlay); };
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.inTxt) S.onb[el.dataset.inTxt] = el.value; });

/* ---------- header: Toolkit joins the task bar ---------- */
NAVX.forEach((n) => { if (n.id === 'our') n.items[0].d = 'Our story, corporate video, journey and milestones'; if (n.id === 'lead') n.items[0].d = 'The full branch tree, CEO to every team'; });
NAVX.push({ id: 'kit', t: 'Employee Toolkit', route: 'toolkit', d: 'Everything from your induction, and the guides you need after.', items: [
  { t: 'Induction documents and assets', go: '/toolkit?s=docs', icon: 'doc', d: 'Handbook, policies, templates and checklists' },
  { t: 'Welcome message', go: '/toolkit?s=welcome', icon: 'mega', d: 'A welcome from our CEO and CHRO' },
  { t: 'Know your acronyms', go: '/toolkit?s=acronyms', icon: 'book', d: 'HCC, ISC, ERG and more' },
  { t: 'Plan a market or factory visit', go: '/toolkit?s=visit', icon: 'pin', d: 'Six steps from approval to takeaway' }] });
function sideGroups() {
  const g = []; const icn = { our: 'building', lead: 'users', func: 'grid', brand: 'image', kit: 'briefcase' };
  NAVX.filter((n) => n.items).forEach((n) => g.push({ id: 'n' + n.id, lbl: n.t, icon: icn[n.id] || 'grid', col: 'b-soft', mob: true, items: n.items.map((x) => ({ t: x.t, icon: x.icon, go: x.go })) }));
  DEPTS.forEach((d) => g.push({ id: d.id, lbl: d.lbl, icon: d.icon, col: d.col, items: d.items.map((x) => ({ t: x.t, icon: x.icon, go: x.go, ext: x.ext, xo: x.xo, href: x.href, soon: x.soon, m: x.m || (x.t + (x.ext ? ' opens in a new tab' : ' opens here')) })) }));
  return g;
}
function hdrSolid() {
  const sc = window.scrollY > 40;
  document.body.classList.toggle('hdr-solid', S.route !== 'home' || sc);
  if (sc !== document.body.classList.contains('hdr-scrolled')) {
    document.body.classList.toggle('hdr-scrolled', sc);
    if (sc && S.dd) { S.dd = null; renderHeader(); }
  }
}

/* ---------- footer: Quick links are the top searches ---------- */
function renderFooter() {
  const soc = [['Instagram', ic('insta', 20)], ['LinkedIn', ic('linkedin', 20)], ['YouTube', ic('play', 18)], ['Facebook', '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="18" text-anchor="middle" font-size="19" font-weight="800" fill="currentColor" font-family="Montserrat,Arial,sans-serif">f</text></svg>'], ['X', '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="18" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Montserrat,Arial,sans-serif">X</text></svg>']];
  $('#ftr').innerHTML = `<div class="wrap"><div class="fx fx4">
    <div class="fx-l"><div class="ft59-lg"><img src="${LOGO_WHITE}" alt="Hindustan Coca-Cola"><span class="ft59-div" aria-hidden="true"></span><span class="wordmark" style="color:#FFFFFF">eKO<b class="dotr"></b><small>Employee Portal</small></span></div><p>One place for news, people, brands and the everyday tools that keep HCC moving.</p></div>
    <nav class="fx-q" aria-label="Quick links"><h4>Quick links</h4>${TOP_SEARCH.map((x, i) => `<button data-act="topGo" data-i="${i}">${x.t} ${ic('arrow', 14)}</button>`).join('')}<a class="ft-x" href="#viva-hub" target="_blank" rel="noopener">Viva Hub ${ic('ext', 14)}</a><a class="ft-x" href="https://teams.microsoft.com/l/app/ce8c2c75-42fb-49b8-b4ba-57e9adc3ccb1?source=app-profile-card" target="_blank" rel="noopener">KO Chat ${ic('ext', 14)}</a></nav>
    <div class="fx-s"><h4>Social media</h4><div class="soc io" role="list" aria-label="Social media handles, icons only">${soc.map((s) => `<a href="#" role="listitem" data-act="toast" data-m="${s[0]} opens in a new tab" aria-label="${s[0]}" title="${s[0]}">${s[1]}</a>`).join('')}</div></div>
    <div class="fx-b"><h4>Help</h4><button class="lnk l" data-act="xo" data-v="support">Contact support ${ic('arrow', 16)}</button><button class="lnk l" data-act="xo" data-v="feedback">Have feedback ${ic('arrow', 16)}</button><button class="lnk l" data-act="drawer" data-v="a11y">Accessibility statement ${ic('arrow', 16)}</button></div></div>
    <div class="bt"><span>© 2026 HCC. All Rights Reserved.</span></div></div>`;
}

/* ---------- 1. welcome message with the top 2 highlights ---------- */
function v4Hero() {
  const h = new Date().getHours(); const g = h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE');
  const top = NEWS.slice(0, 2); const k = S.hzI || 0;
  return `<section class="fold f-hero hz4 rv" id="hero" aria-label="Welcome">
    <div class="hz-bg" aria-hidden="true"><i class="blob bl1" data-depth="-36"></i><i class="blob bl2" data-depth="44"></i><i class="blob bl3" data-depth="-20"></i><div class="hfizz" id="hfizz"></div></div>
    <div class="hz4-ph"><figure class="hz-sl" id="hzsl" aria-roledescription="carousel" aria-label="Top highlights">${top.map((n, i) => `<div class="hs-im ${i === k ? 'on' : ''}" aria-hidden="${i !== k}">${im(n.img, n.alt)}</div>`).join('')}<div class="hz-seg" aria-hidden="true">${top.map((n, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div></figure></div>
    <span class="hz4-line" aria-hidden="true"></span>
    <div class="fw hz"><div class="hz-l">
      <span class="eyb l up">${DOW[dowOf(TODAY)]}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span>
      <h1 class="up" style="--d:1">${g},<br>${EKO_ME.firstH}<b class="dotw"></b></h1>
      <p class="hz-rot up" style="--d:2">Welcome back. <b class="ask">How can we help you today?</b></p>
      <form class="hz-search up" style="--d:3" id="hz-search" role="search" data-form="hsearch" autocomplete="off"><label class="sr" for="hs">Search eKO</label><span class="hs-i">${ic('search', 22)}</span><input id="hs" data-in2="hs" type="search" placeholder="Search news, people, policies, templates, locations" aria-describedby="hz-sugs"><button class="bt bt-k" type="submit">Search</button></form>
      <div class="hz-sugs" id="hz-sugs" aria-live="polite"></div>
      <div class="up" style="--d:3">${topChips()}</div>
    </div><div class="hz-r"></div></div>
    <div class="hz-card" aria-live="polite">${top.map((n, i) => `<button class="hc-s ${i === k ? 'on' : ''}" aria-hidden="${i !== k}" data-act="story" data-id="${n.id}" ${i !== k ? 'tabindex="-1"' : ''}><span class="hc-k"><span class="chip t-${n.col}">${n.tag}</span>Top highlight ${i + 1}/${top.length}</span><h3>${esc(n.t)}</h3><span class="hc-r">Read the story ${ic('arrow', 14)}</span></button>`).join('')}
      <div class="hc-nav"><div class="hc-dots" role="tablist" aria-label="Choose a highlight">${top.map((n, i) => `<button role="tab" aria-selected="${i === k}" aria-label="Highlight ${i + 1}" data-act="hzGo" data-v="${i}"><i></i></button>`).join('')}</div>
      <div class="hc-ar"><button data-act="hzGo" data-v="prev" aria-label="Previous highlight">${ic('left', 16)}</button><button data-act="hzGo" data-v="next" aria-label="Next highlight">${ic('right', 16)}</button></div></div></div>
    <button class="cue" data-act="jump" data-to="news-f" aria-label="Scroll to the top highlights"><span></span></button>
  </section>`;
}
function hzSet(i) {
  const n = NEWS.slice(0, 2).length; S.hzI = (i + n) % n;
  $$('#hzsl .hs-im').forEach((e, j) => { e.classList.toggle('on', j === S.hzI); e.setAttribute('aria-hidden', j !== S.hzI); });
  $$('.hz-card .hc-s').forEach((e, j) => { e.classList.toggle('on', j === S.hzI); e.setAttribute('aria-hidden', j !== S.hzI); e.tabIndex = j === S.hzI ? 0 : -1; });
  $$('.hc-dots button').forEach((e, j) => e.setAttribute('aria-selected', j === S.hzI));
  $$('#hzsl .hz-seg i').forEach((e, j) => { e.classList.remove('on'); void e.offsetWidth; e.classList.toggle('on', j === S.hzI); });
}
ACT.ldGo = (el) => { const v = el.dataset.v; const i = S.ldI || 0; ldSet(v === 'next' ? i + 1 : v === 'prev' ? i - 1 : +v); S.ldT = Date.now(); };
setInterval(() => { const a = document.querySelector('.ldq-art'); if (!a || a.matches(':hover') || (S.ldT && Date.now() - S.ldT < 6000) || matchMedia('(prefers-reduced-motion: reduce)').matches) return; ldSet((S.ldI || 0) + 1); }, 6500);
ACT.hzGo = (el) => { const v = el.dataset.v; const i = S.hzI || 0; hzSet(v === 'next' ? i + 1 : v === 'prev' ? i - 1 : +v); S.hzT = Date.now(); };


/* ---------- branch tree data (random names) ---------- */
const ORG_FIRST = ['Aarav', 'Ananya', 'Vikram', 'Meera', 'Rohan', 'Priya', 'Arjun', 'Kavya', 'Sameer', 'Nisha', 'Rahul', 'Divya', 'Imran', 'Pooja', 'Karan', 'Sneha', 'Aditya', 'Lakshmi', 'Varun', 'Farah', 'Siddharth', 'Neha', 'Manoj', 'Revathi', 'Harish', 'Asha', 'Tarun', 'Swati', 'Gautam', 'Ishita', 'Mohan', 'Bhavna', 'Yusuf', 'Kiran', 'Naveen', 'Rekha', 'Deepak', 'Shalini', 'Abhishek', 'Tanvi', 'Ravi', 'Jyoti', 'Sunil', 'Pallavi', 'Vinod', 'Smita'];
const ORG_LAST = ['Menon', 'Iyer', 'Kulkarni', 'Reddy', 'Nair', 'Sharma', 'Patel', 'Rao', 'Das', 'Joshi', 'Bhat', 'Pillai', 'Chopra', 'Shetty', 'Verma', 'Gupta', 'Hegde', 'Mishra', 'Naidu', 'Kapoor', 'Desai', 'Banerjee', 'Sinha', 'Mathew', 'Khan', 'Pandey', 'Jain', 'Gowda', 'Saxena', 'Agarwal'];
function orgRng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t2 = a; t2 = Math.imul(t2 ^ (t2 >>> 15), t2 | 1); t2 ^= t2 + Math.imul(t2 ^ (t2 >>> 7), t2 | 61); return ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296; }; }
function orgHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function orgName(key) { const r = orgRng(orgHash(key)); return ORG_FIRST[Math.floor(r() * ORG_FIRST.length)] + ' ' + ORG_LAST[Math.floor(r() * ORG_LAST.length)]; }
const ini = (n) => n.split(' ').map((x) => x[0]).slice(0, 2).join('').toUpperCase();
const ORG_PLANTS = ['Bidadi, Karnataka', 'Wada, Maharashtra', 'Ameenpur, Telangana', 'Siddipet, Telangana', 'Goblej, Gujarat', 'Nemam, Tamil Nadu'];
const ORG_SALES = ['Bengaluru', 'Chennai', 'Hyderabad', 'Mumbai', 'Pune', 'Ahmedabad'];
const ORG_DCS = ['Hoskote DC, Karnataka', 'Bhiwandi DC, Maharashtra', 'Medchal DC, Telangana', 'Sriperumbudur DC, Tamil Nadu'];
const ORG_OFFICES = ['Bengaluru head office', 'Gurugram corporate office', 'South zone office', 'West zone office'];
const ORG = {
  ceo: { n: orgName('ceo'), r: 'Chief Executive Officer' },
  top: [['cfo', 'Chief Financial Officer', 'enabling'], ['csco', 'Chief Supply Chain Officer', 'isc'], ['cco', 'Chief Commercial Officer', 'commercial'], ['chro', 'Chief Human Resources Officer', 'enabling'], ['cdo', 'Chief Digital Officer', 'enabling'], ['gc', 'General Counsel', 'enabling']].map((x) => ({ id: x[0], n: orgName(x[0]), r: x[1], f: x[2] })),
  fns: [
    { id: 'isc', t: 'Integrated Supply Chain', icon: 'building', col: '#F50002', lead: 'csco', depts: [['Manufacturing', ORG_PLANTS, 'Plant head', ['Line operations', 'Shift supervisors', 'Maintenance', 'Warehouse', 'Safety and environment']], ['Quality', ORG_PLANTS, 'Quality lead', ['Lab analysts', 'Line quality checks', 'Water treatment']], ['Planning', ORG_OFFICES.slice(0, 3), 'Planning lead', ['Demand planning', 'Supply planning', 'Production scheduling']], ['Logistics and Distribution', ORG_DCS, 'DC manager', ['Inbound', 'Dispatch', 'Fleet coordination', 'Inventory control']], ['Procurement', ORG_OFFICES.slice(0, 2), 'Procurement lead', ['Packaging materials', 'Ingredients', 'Indirect buying']], ['Engineering and Projects', ORG_PLANTS.slice(0, 4), 'Projects lead', ['Utilities', 'New lines', 'Automation']]] },
    { id: 'commercial', t: 'Commercial', icon: 'briefcase', col: '#FD6310', lead: 'cco', depts: [['Sales, General Trade', ORG_SALES, 'Area sales manager', ['Sales officers', 'Territory developers', 'Distributor partners']], ['Modern Trade', ORG_SALES.slice(0, 4), 'Modern trade manager', ['Key account executives', 'Merchandisers']], ['Key Accounts', ORG_SALES.slice(0, 3), 'Key account lead', ['Hotels and restaurants', 'Large format retail', 'E-commerce']], ['Marketing Activation', ORG_SALES.slice(0, 4), 'Activation lead', ['Visibility and visicoolers', 'Events and sampling']], ['Route to Market', ORG_OFFICES.slice(2, 4), 'RTM lead', ['Sales force automation', 'Image recognition analytics']], ['Customer Service', ORG_OFFICES.slice(0, 3), 'Customer service lead', ['Order management', 'Customer care']]] },
    { id: 'enabling', t: 'Enabling Functions', icon: 'doc', col: '#6BCE7F', lead: 'cfo', depts: [['Finance', ORG_OFFICES, 'Finance controller', ['Accounts payable', 'Reporting', 'Treasury and tax']], ['Human Resources', ORG_OFFICES, 'HR business partner', ['Talent acquisition', 'Learning', 'Employee relations', 'Payroll']], ['Legal', ORG_OFFICES.slice(0, 2), 'Legal counsel', ['Contracts', 'Compliance']], ['Public Affairs and Communications', ORG_OFFICES.slice(0, 2), 'Comms lead', ['Internal communications', 'CSR and community', 'Media relations']], ['Digital and IT', ORG_OFFICES.slice(0, 3), 'IT lead', ['Service desk', 'Applications', 'Data and analytics', 'Infrastructure']]] }
  ]
};
const ORG_LV = ['Leadership', 'Function', 'Department', 'Location', 'Team'];
function orgPath() { const p = S.orgP || []; const f = ORG.fns[p[0]]; const d = f && p.length > 1 ? f.depts[p[1]] : null; const l = d && p.length > 2 ? d[1][p[2]] : null; const tm = l && p.length > 3 ? d[3][p[3]] : null; return { p, f, d, l, tm }; }
function teamSize(key) { const r = orgRng(orgHash(key)); return 6 + Math.floor(r() * 60); }

/* ---------- Organisation structure: animated branch tree ---------- */
function orgNode(o) { // o: {n, r, sub, icon, col, act, v, big, kind}
  const inner = `${o.icon ? `<span class="on-ic" style="--c:${o.col || 'var(--red)'}">${ic(o.icon, 22)}</span>` : `<span class="avatar on-av" style="--c:${o.col || 'var(--red)'}">${ini(o.n)}</span>`}<span class="on-t"><strong>${esc(o.n)}</strong><span>${esc(o.r)}</span>${o.sub ? `<em>${o.sub}</em>` : ''}</span>${o.act ? `<span class="on-go">${ic('right', 16)}</span>` : ''}`;
  return o.act ? `<button class="onode ${o.big ? 'big' : ''} ${o.kind || ''}" ${o.attr || ''} data-act="${o.act}" data-v="${o.v}" style="--i:${o.i || 0}">${inner}</button>` : `<div class="onode ${o.big ? 'big' : ''} ${o.kind || ''}" ${o.attr || ''} style="--i:${o.i || 0}">${inner}</div>`;
}
function orgStage() {
  const { p, f, d, l, tm } = orgPath(); const lv = p.length;
  let parent = '', kids = '', extra = '', ktitle = '';
  if (lv === 0) {
    parent = orgNode({ n: ORG.ceo.n, r: ORG.ceo.r, big: 1, attr: 'data-par', act: 'pcard', v: 'ceo' });
    extra = `<div class="ot-row ot-top">${ORG.top.map((x, i) => orgNode({ n: x.n, r: x.r, i, attr: 'data-kid', kind: 'lead', act: 'pcard', v: 'top:' + i })).join('')}</div>`;
    ktitle = 'Three functions, one HCC. Choose one to go deeper.';
    kids = ORG.fns.map((x, i) => orgNode({ n: x.t, r: 'Led by ' + ORG.top.find((tt) => tt.id === x.lead).n, sub: x.depts.length + ' departments', icon: x.icon, col: x.col, act: 'orgGo', v: i, i, kind: 'fn' })).join('');
  } else if (lv === 1) {
    const ld = ORG.top.find((tt) => tt.id === f.lead);
    parent = orgNode({ n: f.t, r: 'Led by ' + ld.n + ', ' + ld.r, icon: f.icon, col: f.col, big: 1, attr: 'data-par' });
    ktitle = 'Departments in ' + f.t;
    kids = f.depts.map((x, i) => orgNode({ n: x[0], r: 'Head: ' + orgName(f.id + x[0]), sub: x[1].length + ' locations', icon: 'grid', col: f.col, act: 'orgGo', v: i, i, kind: 'dp', attr: 'data-kid' })).join('');
  } else if (lv === 2) {
    parent = orgNode({ n: d[0], r: 'Head: ' + orgName(f.id + d[0]) + ' · ' + f.t, icon: 'grid', col: f.col, big: 1, attr: 'data-par' });
    ktitle = d[0] + ', by location';
    kids = d[1].map((x, i) => orgNode({ n: x, r: d[2] + ': ' + orgName(f.id + d[0] + x), sub: d[3].reduce((a, tt) => a + teamSize(f.id + d[0] + x + tt), 0) + ' colleagues', icon: 'pin', col: f.col, act: 'orgGo', v: i, i, kind: 'lc', attr: 'data-kid' })).join('');
  } else if (lv === 3) {
    parent = orgNode({ n: l, r: d[0] + ' · ' + d[2] + ': ' + orgName(f.id + d[0] + l), icon: 'pin', col: f.col, big: 1, attr: 'data-par' });
    ktitle = 'Teams on the ground';
    kids = d[3].map((x, i) => orgNode({ n: x, r: 'Team lead: ' + orgName(f.id + d[0] + l + x), sub: teamSize(f.id + d[0] + l + x) + ' colleagues', icon: 'users', col: f.col, act: 'orgGo', v: i, i, kind: 'tm', attr: 'data-kid' })).join('');
  } else {
    const key = f.id + d[0] + l + tm; const size = teamSize(key); const show = Math.min(size, 12);
    parent = orgNode({ n: tm, r: l + ' · Team lead: ' + orgName(key), icon: 'users', col: f.col, big: 1, attr: 'data-par' });
    ktitle = size + ' colleagues in this team';
    kids = Array.from({ length: show }, (_, i) => { const n = i === 0 ? orgName(key) : orgName(key + i); return `<button class="opp" data-kid data-act="pcard" data-v="m:${i}" style="--i:${i}"><span class="avatar" style="--c:${f.col}">${ini(n)}</span><strong>${esc(n)}</strong><span>${i === 0 ? 'Team lead' : MEM_ROLES[i % 5]}</span></button>`; }).join('') + (size > show ? `<div class="opp more" data-kid style="--i:${show}"><span class="avatar">+${size - show}</span><strong>and ${size - show} more</strong><span>Open the directory</span></div>` : '');
  }
  return { parent, kids, extra, ktitle, lv };
}
function orgCrumbs() {
  const { p, f, d, l, tm } = orgPath();
  const items = [['HCC', -1], f && [f.t, 0], d && [d[0], 1], l && [l, 2], tm && [tm, 3]].filter(Boolean);
  return `<nav class="ot-crumbs" aria-label="Where you are in the structure">${items.map((x, i) => i === items.length - 1 ? `<span aria-current="true">${esc(x[0])}</span>` : `<button data-act="orgUp" data-v="${x[1]}">${esc(x[0])}</button>${ic('right', 14)}`).join('')}</nav>`;
}
function orgTree() {
  const s = orgStage();
  return `<div class="otree" id="otree" data-lv="${s.lv}">
    <div class="ot-bar"><ol class="ot-lv" aria-label="Levels">${ORG_LV.map((x, i) => `<li class="${i < s.lv ? 'dn' : i === s.lv ? 'on' : ''}"><i>${i + 1}</i><span>${x}</span></li>`).join('')}</ol>${s.lv ? `<button class="ot-back" data-act="orgUp" data-v="${s.lv - 2}">${ic('left', 16)} Back</button>` : ''}</div>
    ${orgCrumbs()}
    <div class="ot-stage" key="${(S.orgP || []).join('-')}">
      <svg class="ot-lines" aria-hidden="true"></svg>
      <div class="ot-par">${s.parent}${s.lv ? orgLeadBtn() : ''}</div>
      ${s.extra}
      <p class="ot-kt">${s.ktitle}</p>
      <div class="ot-row ot-kids ${s.lv === 4 ? 'ppl' : ''}">${s.kids}</div>
    </div></div>`;
}
function orgLines() {
  const st = document.querySelector('.ot-stage'); if (!st) return; const svg = st.querySelector('.ot-lines'); const r0 = st.getBoundingClientRect();
  const par = st.querySelector('.ot-par .onode'); if (!par) return; const pr = par.getBoundingClientRect();
  const x1 = pr.left + pr.width / 2 - r0.left, y1 = pr.bottom - r0.top;
  const tops = st.querySelectorAll('.ot-top .onode'); const kids = st.querySelectorAll('.ot-kids > *');
  let html = '';
  const path = (x2, y2, from, i, cls) => { const ym = from.y + (y2 - from.y) * 0.5; return `<path class="${cls || ''}" style="--i:${i}" d="M${from.x},${from.y} C${from.x},${ym} ${x2},${ym} ${x2},${y2}"/>`; };
  tops.forEach((k, i) => { const r = k.getBoundingClientRect(); html += path(r.left + r.width / 2 - r0.left, r.top - r0.top, { x: x1, y: y1 }, i, 'lt'); });
  let from = { x: x1, y: y1 };
  if (tops.length) { const kt = st.querySelector('.ot-kt').getBoundingClientRect(); from = { x: x1, y: kt.top - r0.top - 6 }; html += `<path class="lt" style="--i:6" d="M${x1},${y1} L${x1},${from.y}"/>`; }
  const row1 = kids.length ? kids[0].getBoundingClientRect().top : 0;
  if (kids.length <= 12 && !st.querySelector('.ot-kids.ppl')) kids.forEach((k, i) => { const r = k.getBoundingClientRect(); if (Math.abs(r.top - row1) > 4) return; html += path(r.left + r.width / 2 - r0.left, r.top - r0.top, from, i + (tops.length ? 7 : 0)); });
  svg.setAttribute('viewBox', `0 0 ${r0.width} ${r0.height}`); svg.setAttribute('width', r0.width); svg.setAttribute('height', r0.height);
  svg.innerHTML = html;
  svg.querySelectorAll('path').forEach((p2) => { const L2 = p2.getTotalLength(); p2.style.strokeDasharray = L2; p2.style.strokeDashoffset = S.motion ? L2 : 0; });
  requestAnimationFrame(() => svg.classList.add('draw'));
}
window.addEventListener('resize', () => { if (document.querySelector('.ot-stage')) orgLines(); });
const MEM_ROLES = ['Associate', 'Senior associate', 'Executive', 'Technician', 'Officer'];
function orgLeadBtn() {
  const { p, f, d, l, tm } = orgPath(); const lv = p.length;
  const ld = lv === 1 ? ORG.top.find((x) => x.id === f.lead).n : lv === 2 ? orgName(f.id + d[0]) : lv === 3 ? orgName(f.id + d[0] + l) : orgName(f.id + d[0] + l + tm);
  return `<button class="ot-lead" data-act="pcard" data-v="lead">${ic('user', 15)} Contact ${esc(ld)}</button>`;
}
/* ---------- contact card ---------- */
function personForBase(v) {
  const HQ = 'Bengaluru head office';
  if (v === 'ceo') return { n: ORG.ceo.n, r: ORG.ceo.r, dept: 'Leadership team', loc: HQ };
  if (v.startsWith('top:')) { const x = ORG.top[+v.slice(4)]; return { n: x.n, r: x.r, dept: 'Leadership team · ' + ORG.fns.find((f) => f.id === x.f).t, loc: x.id === 'cfo' || x.id === 'gc' ? 'Gurugram corporate office' : HQ }; }
  if (v.startsWith('q:')) return PEOPLE_IDX[+v.slice(2)];
  const { p, f, d, l, tm } = orgPath(); const lv = p.length;
  if (v === 'lead') {
    if (lv === 1) { const x = ORG.top.find((t2) => t2.id === f.lead); return { n: x.n, r: x.r, dept: f.t, loc: HQ }; }
    if (lv === 2) return { n: orgName(f.id + d[0]), r: 'Head of ' + d[0], dept: d[0] + ' · ' + f.t, loc: HQ };
    if (lv === 3) return { n: orgName(f.id + d[0] + l), r: d[2], dept: d[0] + ' · ' + f.t, loc: l };
    return { n: orgName(f.id + d[0] + l + tm), r: 'Team lead, ' + tm, dept: d[0] + ' · ' + f.t, loc: l };
  }
  const i = +v.slice(2); const key = f.id + d[0] + l + tm;
  return { n: i === 0 ? orgName(key) : orgName(key + i), r: (i === 0 ? 'Team lead' : MEM_ROLES[i % 5]) + ', ' + tm, dept: d[0] + ' · ' + f.t, loc: l };
}
function contactOf(pp) {
  const rr = orgRng(orgHash('ph' + pp.n + pp.loc)); const num = '+91 9' + String(Math.floor(rr() * 1e9)).padStart(9, '0');
  return { ph: num.slice(0, 9) + ' ' + num.slice(9), mail: pp.n.toLowerCase().replace(/[^a-z ]/g, '').trim().replace(/\s+/g, '.') + '@hccb.in' };
}
function pcardOpen(pp) {
  const c = contactOf(pp); const old = document.getElementById('pcard'); if (old) old.remove();
  const el = document.createElement('div'); el.id = 'pcard'; el.className = 'pc-wrap';
  el.innerHTML = `<div class="pc-scrim" data-pc="x"></div><div class="pc" role="dialog" aria-modal="true" aria-label="Contact card, ${esc(pp.n)}">
    <button class="xbtn" data-pc="x" aria-label="Close">${ic('x', 18)}</button>
    <div class="pc-top"><span class="avatar">${ini(pp.n)}</span><div><h3>${esc(pp.n)}</h3><span>${esc(pp.r)}</span></div></div>
    <dl class="pc-dl"><div><dt>${ic('grid', 16)} Department</dt><dd>${esc(pp.dept)}</dd></div><div><dt>${ic('briefcase', 16)} Position</dt><dd>${esc(pp.r)}</dd></div><div><dt>${ic('pin', 16)} Office location</dt><dd>${esc(pp.loc)}</dd></div>
    <div><dt>${ic('clock', 16)} Phone</dt><dd><a href="tel:${c.ph.replace(/\s/g, '')}">${c.ph}</a></dd></div><div><dt>${ic('mail', 16)} Email</dt><dd><a href="mailto:${c.mail}">${c.mail}</a></dd></div></dl>
    <div class="pc-act"><a class="btn dark sm" href="mailto:${c.mail}">${ic('mail', 16)} Email</a></div>
    <p class="pc-note">Sample contact details. Live data will come from the people directory.</p></div>`;
  document.body.appendChild(el); const last = document.activeElement;
  const close = () => { el.remove(); if (last && last.focus) last.focus(); document.removeEventListener('keydown', esc2); };
  const esc2 = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc2);
  el.addEventListener('click', (e) => { const t2 = e.target.closest('[data-pc]'); if (!t2) return; if (t2.dataset.pc === 'x') close(); else { try { navigator.clipboard.writeText(t2.dataset.txt); } catch (x) { /* ignore */ } toast('Contact details copied'); } });
  setTimeout(() => el.querySelector('.xbtn').focus(), 30);
}
ACT.pcard = (el) => { if (el.dataset.v.startsWith('q:')) peopleIdx(); const pp = personFor(el.dataset.v); if (pp) pcardOpen(pp); };
/* ---------- people search on the home tree card ---------- */
let PEOPLE_IDX = null;
function peopleIdxBase() {
  if (PEOPLE_IDX) return PEOPLE_IDX; const L = []; const HQ = 'Bengaluru head office';
  L.push({ n: ORG.ceo.n, r: ORG.ceo.r, dept: 'Leadership team', loc: HQ });
  ORG.top.forEach((x) => L.push({ n: x.n, r: x.r, dept: 'Leadership team', loc: HQ }));
  ORG.fns.forEach((f) => f.depts.forEach((d) => { L.push({ n: orgName(f.id + d[0]), r: 'Head of ' + d[0], dept: d[0] + ' · ' + f.t, loc: HQ });
    d[1].forEach((l) => { L.push({ n: orgName(f.id + d[0] + l), r: d[2], dept: d[0] + ' · ' + f.t, loc: l });
      d[3].forEach((tm) => { const key = f.id + d[0] + l + tm; const show = Math.min(teamSize(key), 12); for (let i = 0; i < show; i++) L.push({ n: i === 0 ? orgName(key) : orgName(key + i), r: (i === 0 ? 'Team lead' : MEM_ROLES[i % 5]) + ', ' + tm, dept: d[0] + ' · ' + f.t, loc: l }); }); }); }));
  PEOPLE_IDX = L; return L;
}
function psrchRender(q) {
  const box = document.getElementById('psrch-res'); if (!box) return;
  q = q.trim().toLowerCase(); if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  const idx = peopleIdx(); const out = [];
  for (let i = 0; i < idx.length && out.length < 6; i++) { const x = idx[i]; if ((x.n + ' ' + x.r + ' ' + x.dept + ' ' + x.loc).toLowerCase().includes(q)) out.push(i); }
  box.hidden = false;
  box.innerHTML = out.length ? out.map((i) => { const x = idx[i]; return `<button role="option" data-act="pcard" data-v="q:${i}"><span class="avatar">${ini(x.n)}</span><span><strong>${esc(x.n)}</strong><small>${esc(x.r)} · ${esc(x.loc)}</small></span></button>`; }).join('') : '<p class="muted">No one found. Try a first name, a team or a city.</p>';
}
document.addEventListener('input', (e) => { if (e.target && e.target.id === 'psrch') { peopleIdx(); psrchRender(e.target.value); } });
document.addEventListener('click', (e) => { const b = document.getElementById('psrch-res'); if (b && !b.hidden && !e.target.closest('.psr')) b.hidden = true; });
/* redraw the branch lines once web fonts settle, so they always meet the cards */
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (document.querySelector('.ot-stage')) orgLines(); });
if ('ResizeObserver' in window) { const ro = new ResizeObserver(() => { if (document.querySelector('.ot-stage')) { clearTimeout(ro.t); ro.t = setTimeout(orgLines, 80); } }); setInterval(() => { const st = document.querySelector('.ot-stage'); if (st && !st._ro) { st._ro = 1; ro.observe(st); } }, 400); }
ACT.orgGo = (el) => { S.orgP = (S.orgP || []).concat(+el.dataset.v); orgRerender(); };
ACT.orgUp = (el) => { const v = +el.dataset.v; S.orgP = (S.orgP || []).slice(0, v + 1); orgRerender(); };
ACT.orgOpen = (el) => { S.orgP = el.dataset.v === '' ? [] : [+el.dataset.v]; go('/leadOrg'); };
function orgRerender() {
  const t0 = document.getElementById('otree'); if (!t0) return;
  t0.classList.add('leaving');
  setTimeout(() => { t0.outerHTML = orgTree(); orgLines(); const tt = document.getElementById('otree'); if (tt && tt.getBoundingClientRect().top < 60) tt.scrollIntoView({ block: 'start', behavior: S.motion ? 'smooth' : 'auto' }); const fb = document.querySelector('#otree .ot-kids button, #otree .ot-back'); if (fb) fb.focus({ preventScroll: true }); }, S.motion ? 220 : 0);
}
function pageLeadOrgBase() {
  setTimeout(orgLines, 60);
  return `${crumbs('Our Leadership', 'Our Network')}<section class="rv">${secH('Our Network', { chip: 'Branch tree', sub: 'From the CEO to every team on the ground. Start with the leadership team, then pick a function, a department, a location and a team. Names shown are sample names.' })}${orgTree()}</section>`;
}

/* ---------- home: Life at HCC, the branch tree ---------- */
function v4Life() {
  const fl = ORG.fns;
  return `<section class="fold f-life rv" id="life-f" aria-label="Life at HCC"><div class="fw">
    ${fhead('Life at HCC', 'Find your people. <em>Join in.</em>', { sub: 'See how HCC fits together, then give back, play and have your say.' })}
    <div class="lh2">
      <div class="lh-c up"><div class="lh-h"><span class="eyb">Find your people</span><div class="psr"><label class="sr" for="psrch">Find a colleague by name, role, department or location</label><span class="psr-i">${ic('search', 16)}</span><input id="psrch" type="search" autocomplete="off" placeholder="Name, role, team or location" aria-controls="psrch-res"><div class="psr-res" id="psrch-res" role="listbox" hidden></div></div></div>
      <div class="btree" aria-label="HCC structure at a glance">
        <button class="bt-root" data-act="pcard" data-v="ceo"><span class="avatar">${ini(ORG.ceo.n)}</span><span><strong>${esc(ORG.ceo.n)}</strong><small>Chief Executive Officer</small></span></button>
        <div class="bt-team">${ORG.top.map((x, i) => `<button class="bt-ld" style="--i:${i}" data-act="pcard" data-v="top:${i}" title="${esc(x.n)}, ${esc(x.r)}"><span class="avatar">${ini(x.n)}</span><small>${esc(x.r.replace('Chief ', '').replace(' Officer', ''))}</small></button>`).join('')}</div>
        <svg class="bt-svg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0 V14 M50 40 V26 Q50 14 62 14 H238 Q250 14 250 26 V40 M150 14 V40"/></svg>
        <div class="bt-fns">${fl.map((f, i) => `<div class="bt-fn" style="--c:${f.col};--i:${i}"><button class="bt-fh" data-act="orgOpen" data-v="${i}"><span class="bt-fi">${ic(f.icon, 18)}</span><strong>${f.t}</strong></button><ul>${f.depts.slice(0, 4).map((d, j) => `<li style="--j:${j}">${d[0]}</li>`).join('')}<li class="mo" style="--j:4">+ ${f.depts.length > 4 ? f.depts.length - 4 + ' more' : 'locations and teams'}</li></ul></div>`).join('')}</div>
      </div><a class="bt bt-k sm lh-more" href="#/leadOrg">Open the full structure ${ic('arrow', 16)}</a></div>
      ${v4Engage()}
    </div>
  </div></section>`;
}

/* ---------- home: engagement (CSR, quizzes, games, poll) ---------- */
const CSR = [
  { t: 'Plantation drive', w: 'Bidadi plant · Sat, 8 November · 8:00 AM', img: 'sustain', alt: 'Colleagues planting saplings', n: 64 },
  { t: 'PET bottle collection drive', w: 'Bengaluru head office · Fri, 14 November', img: 'factory', alt: 'Colleagues outside the plant', n: 112 },
  { t: 'Water conservation day', w: 'Nemam plant · Sat, 22 November', img: 'team', alt: 'Colleagues talking together', n: 38 }
];
ACT.engTab = (el) => { S.engTab = el.dataset.v; keep(renderMain); };
ACT.csrJoin = (el) => { S.csr = S.csr || {}; const k = el.dataset.v; S.csr[k] = !S.csr[k]; keep(renderMain); toast(S.csr[k] ? 'You are registered. A calendar invite is on its way.' : 'Registration cancelled'); };
function v4Engage() {
  const tab = S.engTab || 'csr';
  let panel = '';
  if (tab === 'csr') panel = `<div class="csr-l">${CSR.map((c, i) => { const on = S.csr && S.csr[i]; return `<div class="csr-r"><span class="csr-t">${im(c.img, c.alt)}</span><span class="csr-b"><strong>${c.t}</strong><span>${c.w}</span><small>${c.n + (on ? 1 : 0)} registered</small></span><button class="bt ${on ? 'bt-o' : 'bt-k'} sm" data-act="csrJoin" data-v="${i}" aria-pressed="${!!on}">${on ? ic('check', 15) + ' Going' : 'Register'}</button></div>`; }).join('')}</div>`;
  else if (tab === 'quiz') {
    const z = S.qz; const q = QUIZ[z.i];
    panel = z.done ? `<div class="qz-end"><span class="qz-sc">${z.score}<small>/${QUIZ.length}</small></span><p>${z.score === QUIZ.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-act="qzReset">Play again</button></div>`
      : `<div class="qz-p" aria-label="Question ${z.i + 1} of ${QUIZ.length}">${QUIZ.map((x, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${q.q}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => { const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : ''; return `<button class="op ${c}" data-act="qzPick" data-v="${i}" data-fk="qz${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('')}</div>
      <p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + q.why}</p>${z.pick != null ? `<button class="bt bt-k sm" data-act="qzNext">${z.i >= QUIZ.length - 1 ? 'See my score' : 'Next question'} ${ic('arrow', 16)}</button>` : ''}`;
  } else if (tab === 'games') {
    if (!S.mem) memInit(); const m = S.mem; const won = m.matched.length === MEM_ICONS.length;
    panel = `<h3>Match the brands</h3><div class="mem" role="group" aria-label="Memory game">${m.cards.map((c, i) => { const on = m.open.includes(i) || m.matched.includes(c.k); return `<button class="mc ${on ? 'on' : ''} ${m.matched.includes(c.k) ? 'ok' : ''}" data-act="memFlip" data-v="${i}" aria-label="${on ? c.k : 'Hidden card ' + (i + 1)}" aria-pressed="${on}">${on ? `<span class="mb" style="--bc:${MEM_BRANDS[c.k][0]};--bt:${MEM_BRANDS[c.k][1]}"><b>${c.k}</b></span>` : `<span>${ic('sparkle', 20)}</span>`}</button>`; }).join('')}</div><div class="row" style="justify-content:space-between"><span class="note" aria-live="polite">${won ? 'All matched in ' + m.moves + ' moves.' : 'Moves: ' + m.moves}</span><button class="bt bt-o sm" data-act="memReset">Shuffle</button></div>`;
  } else {
    const pv = S.say.poll; const counts = SAY_POLL.base.map((c, i) => c + (pv === i ? 1 : 0)); const tot = counts.reduce((a, b) => a + b, 0);
    const poll = pv == null ? SAY_POLL.opts.map((o, i) => `<button class="op" data-act="sayPoll" data-v="${i}" data-fk="sp${i}">${o}</button>`).join('') + '<p class="note">Tap an option to vote · 62% have responded</p>'
      : SAY_POLL.opts.map((o, i) => { const pc = Math.round((counts[i] / tot) * 100); return `<div class="op res ${pv === i ? 'me' : ''}"><span class="fill" style="width:${pc}%"></span>${pv === i ? ic('check', 18) : ''}<span>${o}</span><span class="pcp">${pc}%</span></div>`; }).join('') + `<p class="note" aria-live="polite">Thanks for voting. ${tot} responses so far.</p>`;
    panel = `<h3>${SAY_POLL.q}</h3><div class="o4 say-o">${poll}</div>`;
  }
  const tabs = [['csr', 'CSR', 'leaf'], ['quiz', 'Quizzes', 'target'], ['games', 'Games', 'sparkle'], ['poll', 'Poll', 'poll']];
  return `<div class="lh-c lh-e up" style="--d:1" id="games-f" aria-label="Engagement: CSR, quizzes and games"><div class="lh-h"><span class="eyb l">Engagement</span><div class="tabs2 eng-tabs" role="tablist" aria-label="Engagement">${tabs.map((x) => `<button role="tab" data-act="engTab" data-v="${x[0]}" data-fk="eng${x[0]}" aria-selected="${tab === x[0]}">${ic(x[2], 15)} ${x[1]}</button>`).join('')}</div></div>
    <div class="gm eng-p">${panel}</div></div>`;
}

/* ---------- Employee Toolkit (home fold + its own page) ---------- */
function kitBody() {
  const v = S.kitVid || 0, fv = KIT_VIDEOS[v];
  return `<div class="kit4">
      <article class="up eko-kv" id="tk-videos"><span class="kk">${ic('play', 15)} Induction videos</span><div class="nh eko-k7"><div class="nhk7-pl"><div class="nhk7-strip" role="tablist" aria-label="Induction videos"><button class="nav" data-act="kitVid" data-v="${(v - 1 + KIT_VIDEOS.length) % KIT_VIDEOS.length}" aria-label="Previous video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><div class="trk">${KIT_VIDEOS.map((x, i) => `<button role="tab" data-act="kitVid" data-v="${i}" data-fk="kv${i}" aria-selected="${i === v}"><img src="${IMG[x.img]}" alt="" style="object-position:${x.pos || 'center 25%'}"><span><small>0${i + 1} · ${x.d}</small>${esc(x.t)}</span><i class="pb" style="--w:${i <= v ? 100 : 0}%"></i></button>`).join('')}</div><button class="nav" data-act="kitVid" data-v="${(v + 1) % KIT_VIDEOS.length}" aria-label="Next video"><svg class="nh-ic" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button></div><button class="nhk7-scr" data-act="modal" data-type="video" aria-label="Play: ${esc(fv.t)}"><img src="${IMG[fv.img]}" alt="${esc(fv.alt)}" style="object-position:${fv.pos || 'center 25%'}"><span class="nhk7-now">Now playing · 0${v + 1} / 0${KIT_VIDEOS.length}</span><span class="nhk7-play"><svg class="nh-ic f" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></span><span class="nhk7-cap"><b>${esc(fv.t)}</b>${fv.d} · From your induction call</span></button></div></div></article>
      <article class="kd up" style="--d:1" id="tk-docs"><span class="kk">${ic('doc', 15)} Induction documents</span><h3>Read and keep</h3>
        <div class="kd-list">${KIT_DOCS.map((x) => `<button class="kd-i" data-act="toast" data-m="${esc(x[0])} is downloading"><span class="ft ft-${x[1].toLowerCase()}">${x[1]}</span><span class="kd-t"><strong>${esc(x[0])}</strong><span>${x[2]}</span></span><span class="kd-dl">${ic('download', 17)}</span></button>`).join('')}</div>
      </article>
      <article class="kd up" style="--d:2"><span class="kk">${ic('image', 15)} Induction assets</span><h3>Templates and guides</h3>
        <div class="kd-list">${KIT_ASSETS.map((x) => { const g2 = x[2].startsWith('go:') ? x[2].slice(3) : null; const inner = `<span class="ft ft-${x[1].toLowerCase()}">${x[1]}</span><span class="kd-t"><strong>${esc(x[0])}</strong><span>${esc(x[3])}</span></span><span class="kd-dl">${ic(g2 ? 'arrow' : 'download', 17)}</span>`; return g2 ? `<a class="kd-i" href="#${g2}">${inner}</a>` : `<button class="kd-i" data-act="toast" data-m="${esc(x[0])} is downloading">${inner}</button>`; }).join('')}</div>
      </article>
    </div>`;
}
KIT_ASSETS.forEach((x) => { if (x[2] === 'go:/acronyms') x[2] = 'go:/toolkit?s=acronyms'; });
function v4Kit() {
  return `<section class="fold f-kit rv" id="kit-f" aria-label="Employee Tool Kit"><div class="fw">
    ${fhead('Employee Tool Kit', 'Everything from your <em>induction.</em>', { sub: 'The videos, documents and assets shared on your induction call, in one place. Watch again or download any time.', right: `<a class="lnk" href="#/toolkit">Open the Toolkit ${ic('arrow', 16)}</a>` })}
    ${kitBody()}</div></section>`;
}
const VISIT = [
  ['Get your manager’s approval', 'Agree the purpose and dates of the visit with your manager.'],
  ['Request the visit with the site POC', 'Write to the plant or sales office POC at least 5 working days ahead. Addresses and POCs are listed below.'],
  ['Complete the safety briefing', 'Watch the EHS induction video and sign the visitor safety declaration.'],
  ['Book travel and stay', 'Book through the travel desk, within the travel and expense policy.'],
  ['On the day', 'Carry your HCC ID, wear the PPE you are given and follow the site rules at all times.'],
  ['Share what you learned', 'Send a short visit note to your manager and the site POC within a week.']
];
function pageToolkit() {
  setTimeout(() => { const n = S.q.s && document.getElementById('tk-' + S.q.s); if (n) n.scrollIntoView({ behavior: 'auto', block: 'start' }); }, 120);
  const sec = [['videos', 'Induction videos'], ['docs', 'Documents and assets'], ['welcome', 'Welcome message'], ['acronyms', 'Know your acronyms'], ['locations', 'Location guide'], ['visit', 'Plan a visit'], ['addresses', 'Addresses'], ['linkedin', 'LinkedIn banners'], ['newsletters', 'Newsletters']];
  const q = (S.kitQ || '').toLowerCase(); const acr = ACRONYMS.filter((a) => !q || (a[0] + ' ' + a[1]).toLowerCase().includes(q));
  const tabs = [['CEO', ORG.ceo.n, 'CEO, HCC'], ['CHRO', ORG.top[3].n, 'CHRO, HCC']]; const mx = tabs[S.kitMsgTab || 0];
  return `${crumbs('Toolkit')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Employee Toolkit', 'Your toolkit, from day one', 'Everything from your induction call, plus the guides you will need after: acronyms, locations, market and factory visits, and addresses.')}
  <nav class="ba-nav" aria-label="Toolkit sections">${sec.map((s) => `<a class="pill" href="#/toolkit?s=${s[0]}" ${S.q.s === s[0] ? 'aria-current="true"' : ''}>${s[1]}</a>`).join('')}</nav>
  <section class="rv tk-sec" id="tk-videos-s">${secH('From your induction call', { chip: 'Videos, documents and assets', sub: 'Watch the induction videos again, and download the documents and assets that were shared with you.' })}${kitBody()}</section>
  <section class="rv tk-sec" id="tk-welcome">${secH('Welcome message', { chip: 'From our leaders' })}<div class="pills" role="tablist" aria-label="Choose a message" style="margin-bottom:18px">${tabs.map((tb, i) => `<button class="pill" role="tab" data-act="kitMsg" data-v="${i}" data-fk="km${i}" aria-selected="${(S.kitMsgTab || 0) === i}">${tb[0]}</button>`).join('')}</div>
    <article class="card pad tk-msg"><span class="avatar">${ini(mx[1])}</span><div><h3>${esc(mx[1])}</h3><span class="muted">${mx[2]} · Sample name</span><p>Welcome to HCC. You join a team that brings refreshing moments to millions of consumers every day. Take your first weeks to meet people, visit a plant or a market, and ask every question you have. We are glad you are here.</p></div></article></section>
  <section class="rv tk-sec" id="tk-acronyms">${secH('Know your acronyms', { chip: ACRONYMS.length + ' terms' })}<article class="card pad"><form class="lf-form" data-form="kitq" role="search"><label class="sr" for="kq2">Look up an acronym</label><span>${ic('search', 18)}</span><input id="kq2" data-in2="kit" type="search" placeholder="Try ISC or ERG" value="${esc(S.kitQ)}"></form><div class="acr-g" id="kit-res">${acr.map((a) => `<div class="acr"><b>${a[0]}</b><span>${a[1]}</span></div>`).join('') || '<p class="muted">No match yet.</p>'}</div></article></section>
  <section class="rv tk-sec" id="tk-locations">${secH('Our location guide', { chip: 'Plants and offices', more: ['Open the map', '/locations'] })}<div class="tk-loc"><div class="kc-map">${miniMap()}</div><div><h3>Factory locations, factsheets and local site POCs</h3><p class="muted">${HCCB_LOCS.filter((l) => l[4] === 'p').length} plants and ${HCCB_LOCS.filter((l) => l[4] !== 'p').length} offices across India. Open a location for its factsheet and POCs.</p><a class="btn dark sm" href="#/locations" style="margin-top:14px">${ic('pin', 16)} Open the location guide</a></div></div></section>
  <section class="rv tk-sec" id="tk-visit">${secH('Planning a market or factory visit', { chip: '6 steps' })}<ol class="visit6">${VISIT.map((v, i) => `<li class="up" style="--d:${i}"><span class="vn">${i + 1}</span><div><strong>${v[0]}</strong><p>${v[1]}</p></div></li>`).join('')}</ol></section>
  <section class="rv tk-sec" id="tk-addresses">${secH('Factory and sales office addresses', { chip: HCCB_LOCS.length + ' locations' })}<div class="addr">${HCCB_LOCS.map((l) => `<div class="ad-i"><span class="ad-k ${l[4] === 'p' ? 'p' : 'o'}">${l[4] === 'p' ? 'Plant' : 'Office'}</span><strong>${esc(l[0])}</strong><span class="muted">${esc(l[1])}</span><button class="lnk" data-act="copyText" data-txt="${esc(l[0] + ', ' + l[1])}" data-m="Address copied">${ic('link', 14)} Copy</button></div>`).join('')}</div></section>
  <section class="rv tk-sec" id="tk-linkedin">${secH('LinkedIn background brand images', { chip: '1584 x 396' })}<div class="grid g3">${[['Colour bar', 'lk1'], ['Refresh the nation', 'lk2'], ['Our people', 'lk3']].map((b) => `<article class="card lift lkb"><div class="lk-im ${b[1]}"><span>HCC</span></div><div class="vb-b"><strong>${b[0]}</strong><button class="btn dark sm" data-act="toast" data-m="${b[0]} banner download starts">${ic('download', 16)} Download</button></div></article>`).join('')}</div></section><section class="rv tk-sec" id="tk-newsletters">${secH('Newsletters', { chip: '6 issues', sub: 'Quality Chronicles and She Thrives. Each opens on Google Drive.' })}<div class="eko-nl"><a class="eko-nl-c" href="https://drive.google.com/file/d/1fQTkqpf8Aei_C2GQrawpUhsUNCkWNpm0/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/quality-chronicles-goblej.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>Quality Chronicles · Issue 2</small><strong>How Goblej cut consumer complaints by more than 70%</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a><a class="eko-nl-c" href="https://drive.google.com/file/d/14FxGXMPXW1KZwZiY1-QLmVBNYpnhX9n1/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/she-thrives-2026.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>She Thrives · Newsletter 2026</small><strong>Women in Supply Chain: cover story, frontline stories and women leads</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a><a class="eko-nl-c" href="https://drive.google.com/file/d/1ANeRdqqx64-ggQ_FjZg8QBVGei4pnmGo/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/she-thrives-q2.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>She Thrives · Q2 2026</small><strong>Quarterly edition celebrating women across our integrated supply chain</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a><a class="eko-nl-c" href="https://drive.google.com/file/d/1AspZg3nuB9dm8cdLCNKtt1lmdTaByLft/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/she-thrives-warehouse-champion.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>She Thrives · Warehouse Champion</small><strong>Women in Supply Chain: on the warehouse floor</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a><a class="eko-nl-c" href="https://drive.google.com/file/d/1_Fjbvd7GylXYnsdlFvBe-1Em3wreorvN/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/quality-chronicles-pulpy-orange.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>Quality Chronicles · Issue 3</small><strong>How Avinya improved pulp quality and consistency in Minute Maid Pulpy Orange</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a><a class="eko-nl-c" href="https://drive.google.com/file/d/1M42L8tLfLlnkDJfy9FDPE9Q7P7k5-sbv/view" target="_blank" rel="noopener"><span class="eko-nl-im"><img src="/eko/content/newsletters/quality-chronicles-closure-mold.webp" alt="" loading="lazy"></span><span class="eko-nl-b"><small>Quality Chronicles</small><strong>How Vijayawada fixed the closure mold issue</strong><span class="eko-nl-go">Read on Google Drive <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></span></a></div></section>`;
}

/* ---------- Brand Assets: copy colour codes, download fonts and documents ---------- */
PAL.splice(0, PAL.length, ['Red', '#F50002'], ['Orange', '#FD6310'], ['Copper', '#E48040'], ['Amber', '#F49900'], ['Gold', '#D7B959'], ['Tan', '#FFB655'], ['Green', '#6BCE7F'], ['Teal', '#6AC6CD'], ['Black', '#000000'], ['Charcoal', '#343434']);
const _pageAssets = pageAssets;
pageAssets = function () {
  let h = _pageAssets();
  const fonts = `<article class="card pad"><h3>Fonts</h3><p class="tccc-h">Aa Bb Cc Dd Ee</p><p class="muted">TCCC Unity, The Coca-Cola Company typeface. Web fallback: Poppins, then Arial.</p><div class="fnt">${[['Headline Regular', 400, 'h'], ['Headline Bold', 800, 'h'], ['Text Regular', 400, 't'], ['Text Bold', 700, 't']].map((f) => `<div class="fnt-i"><span style="font-weight:${f[1]}">Ag</span><strong>TCCC Unity ${f[0]}</strong><button class="lnk" data-act="toast" data-m="TCCC Unity ${f[0]} download starts">${ic('download', 14)} OTF</button></div>`).join('')}</div><button class="btn dark sm" data-act="toast" data-m="Font family download starts">${ic('download', 16)} Download the full font family</button></article>`;
  h = h.replace(/<article class="card pad"><h3>Fonts<\/h3>[\s\S]*?<\/article><\/div>/, fonts + '</div>');
  h = h.replace('<h3>Colour bar and palette</h3><p class="muted">', '<h3>Colour bar and palette</h3><p class="muted">Tap a colour to download it as an image. ');
  h = h.replace("['Letterhead', 'For official letters', 'DOCX', 'doc']]", "['Letterhead', 'For official letters', 'DOCX', 'doc']]");
  return h;
};

/* ---------- About us, Who we are, What we do (content from the master data) ---------- */
const MILES = [
  ['1997', 'Company incorporated', 'Our company was incorporated, marking the beginning of its re-entry journey in India.'],
  ['2000', 'Beginning commercial production', 'Commercial production began at Khurda, Odisha. We also established a bottling unit at Wada, Maharashtra. Kinley was launched.'],
  ['2007', 'Bringing Minute Maid to India', 'Minute Maid was introduced in India, diversifying our portfolio into carbonate-free beverages.'],
  ['2014', 'Introducing Coke Zero', 'Coke Zero was launched in India. We established a new bottling unit at Bidadi, Karnataka.'],
  ['2016', 'Innovating for greater access', 'The patented ASSP (Affordable Small Sparkling Package) line was established at Ameenpur, Telangana.'],
  ['2018', 'The launch of Monster', 'Monster was launched in India, expanding the portfolio into energy beverages.'],
  ['2022', 'Strengthening our manufacturing network', 'We established a new bottling unit in Siddipet, Telangana.'],
  ['2023', 'Making more choices accessible', 'We marked 25 years of operations in India, with a portfolio spanning 37 products across four beverage categories.'],
  ['2025', 'A new chapter in our journey', '']
];
ACT.mileGo = (el) => { const tr = document.getElementById('mtrack'); if (!tr) return; tr.scrollBy({ left: (+el.dataset.v) * tr.clientWidth * 0.8, behavior: S.motion ? 'smooth' : 'auto' }); };
function pageAbout() {
  return `${crumbs('Our HCC', 'About us')}
  <section class="ab-ban rv">${im('qupid', 'HCC team on stage at the QuPID Manufacturing Confluence')}<div class="in"><span class="eyebrow">About us</span><h1>Hindustan Coca-Cola</h1><p>Bringing refreshing moments to millions of consumers across Southern and Western India.</p></div></section>
  <section class="rv ab-who"><span class="eyb">Who we are</span><div class="ab-g"><h2>We are the largest non-alcoholic ready-to-drink (NARTD) beverage company in India<sup>*</sup></h2><div><p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, Juice and Energy beverages. Our portfolio includes iconic brands from The Coca-Cola Company and Monster.</p>
    <div class="ab-st">${[['1997', 'Incorporated'], ['37', 'Products'], ['4', 'Beverage categories'], ['29+', 'Years in India']].map((x) => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
    <button class="btn ghost sm" data-act="copyText" data-txt="${esc(BOILER)}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button></div></div></section>
  <section class="rv">${secH('Corporate video', { chip: 'Video' })}<button class="video" data-act="modal" data-type="video" aria-label="Play the corporate video">${im('video', 'A leader speaking in an interview', 'im')}<div class="tg"><span class="chip t-yellow">Corporate video</span></div><span class="pl" aria-hidden="true">${ic('play', 30)}</span><div class="vt"><h3>Hindustan Coca-Cola, the corporate film</h3></div></button></section>
  <section class="rv ab-road"><span class="eyb">Our journey</span><h2>On the road to making what’s next possible</h2><p class="muted">Our journey is shaped by what we believe, how we work and the future we want to create. We’re committed to growing together with our people, partners and communities, creating value and finding meaningful ways to make a difference along the way.</p>
    <div class="road"><svg viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path class="rd-b" d="M0 170 C150 170 180 60 330 60 S520 170 670 170 S860 60 1000 60"/><path class="rd-l" d="M0 170 C150 170 180 60 330 60 S520 170 670 170 S860 60 1000 60"/></svg>
    ${[['What we believe', 'Own, Grow, Win', 5, 209, 'dn'], ['How we work', 'Superlative execution, every day', 33, 100, 'up'], ['Growing together', 'People, partners and communities', 67, 210, 'dn'], ['What’s next', 'Making more choices accessible', 95, 101, 'up']].map((x, i) => `<div class="rd-s ${x[4]}" style="left:${x[2]}%;top:${x[3]}px;--i:${i}"><i></i><strong>${x[0]}</strong><span>${x[1]}</span></div>`).join('')}</div></section>
  <section class="rv ab-mile"><div class="sh"><div><span class="eyb">Our journey</span><h2>Milestones that shaped our growth</h2></div><div class="sl-nav"><button data-act="mileGo" data-v="-1" aria-label="Earlier milestones">${ic('left', 20)}</button><button data-act="mileGo" data-v="1" aria-label="Later milestones">${ic('right', 20)}</button></div></div>
    <div class="mtrack" id="mtrack" tabindex="0" aria-label="Milestones, scroll sideways"><ol>${MILES.map((m, i) => `<li style="--i:${i}"><span class="my">${m[0]}</span><i class="md"></i><strong>${m[1]}</strong>${m[2] ? `<p>${m[2]}</p>` : ''}</li>`).join('')}</ol></div></section>`;
}
function pageWho() {
  const vals = [['Own', 'We take responsibility, act like owners and keep our promises.', '#F50002'], ['Grow', 'We keep learning and help our people, partners and communities grow with us.', '#FD6310'], ['Win', 'We win together, with superlative execution in every market.', '#6BCE7F']];
  return `${crumbs('Our HCC', 'Who we are')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'Who we are', 'Our vision, our values and how we behave every day.')}
  <section class="rv">${secH('Our vision', {})}<article class="card pad mission"><span class="eyb">Vision</span><h2>To be India’s most celebrated beverage company</h2><p class="muted">Providing access to all refreshing moments for our consumers while creating sustainable value for our employees, customers and stakeholders through superlative execution.</p></article></section>
  <section class="rv">${secH('Our values', {})}<div class="grid g3">${vals.map((x) => `<article class="card pad lift val3" style="--c:${x[2]}"><b>${x[0]}</b><p class="muted">${x[1]}</p></article>`).join('')}</div></section>
  <section class="rv">${secH('Our behaviours', { chip: 'Cue cards', sub: 'Tap a card to turn it over.' })}<div class="grid g4">${[1, 2, 3, 4].map((i) => `<div class="cue-card"><button class="cc" data-act="cue" aria-label="Turn cue card ${i}"><span class="cc-f"><span class="n">0${i}</span><strong>${['Act like owners', 'Be curious', 'Empower people', 'Win together'][i - 1]}</strong><small>Tap to turn over</small></span><span class="cc-b"><strong>What it looks like</strong><span>${['Fix the small thing on the line before it becomes a big thing.', 'Ask why twice, then try a better way.', 'Give your team the call, and back them when they make it.', 'Share the credit across plants, sales and support teams.'][i - 1]}</span></span></button></div>`).join('')}</div></section>
  <section class="rv">${secH('Video bytes', { chip: '3 videos' })}<div class="grid g3">${[['video', 'What Own means to me'], ['team', 'Growing at HCC'], ['gptw', 'How we win together']].map((v) => `<button class="card lift vbyte" data-act="modal" data-type="video">${im(v[0], v[1])}<span class="pl">${ic('play', 22)}</span><strong>${v[1]}</strong></button>`).join('')}</div></section>
  <section class="rv"><article class="card pad row" style="justify-content:space-between;flex-wrap:wrap;gap:14px"><div><h3>Assets for associates</h3><p class="muted">Every collateral on our values and behaviours, in one place.</p></div><a class="btn dark" href="#/assets">Open Brand Assets ${ic('arrow', 16)}</a></article></section>`;
}
function pageWhat() {
  const cards = [['Prepare and Package', 'Technology-led preparation and packaging', 'We prepare and package NARTD beverages across Sparkling, Hydration, Juices and Energy using high-calibre technology and high-quality checks across our production and packaging processes.', 'building'], ['Distribute', 'Reaching markets across channels', 'Our extensive distribution network enables us to serve active outlets across traditional and modern trade channels in urban and rural markets.', 'cart'], ['Execute In-Market', 'Bringing brands to the point of purchase', 'Our in-store execution supports product availability, visibility and attractiveness through branded visicoolers, sales-force automation, image recognition and AI video analytics.', 'target'], ['Sell and Serve Customers', 'Connecting supply with market needs', 'Our streamlined order management system and understanding of the supply chain landscape help us implement the right channel strategy and respond to market opportunities.', 'users']];
  return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Employees outside the HCC plant', 'Our business', 'Serving consumers across India', '')}
  <section class="rv">${secH('How we deliver across the value chain', { chip: 'Strategic core drivers', sub: 'Our integrated approach brings together manufacturing, distribution, customer service and in-market execution to ensure our beverages are always within easy reach of consumers across the markets we serve.' })}<ol class="vc4">${cards.map((c, i) => `<li class="card pad up" style="--d:${i}"><span class="vc-n">0${i + 1}</span><span class="vc-i">${ic(c[3], 24)}</span><span class="eyb">${c[0]}</span><h3>${c[1]}</h3><p class="muted">${c[2]}</p></li>`).join('')}</ol></section>`;
}

/* ---------- home page order, as per the revised sitemap ---------- */
function pageHome() { return v4Hero() + v4News() + v4Cal() + v4Leader() + v4Comm() + v4Life() + v4Kit() + v4Conveyor() + v4Brands() + v4India(); }
Object.assign(ROUTES, { toolkit: pageToolkit, leadOrg: pageLeadOrg, about: pageAbout, who: pageWho, what: pageWhat, assets: pageAssets });


/* ===================== v32: navigation, page banners, smoother updates ===================== */
ORG.ceo.n = 'Hemant Rupani';
function navHtml() {
  return NAVX.map((n) => {
    const cur = navCur(n) ? ' aria-current="page"' : '';
    if (!n.items || n.id === 'brand' || n.id === 'kit') return `<a class="nv" href="#/${n.route}"${cur}>${n.t}</a>`;
    const open = S.dd === n.id;
    return `<div class="nvw"><button class="nv" data-act="dd" data-v="${n.id}" data-fk="dd${n.id}" aria-haspopup="true" aria-expanded="${open}"${cur}>${n.t}${ic('down', 14)}</button>${open ? ddHtml(n) : ''}</div>`;
  }).join('');
}
function renderMain() {
  const fn = ROUTES[S.route] || pageHome;
  const key = S.route + '|' + location.search.slice(1);
  const same = S._rk === key; S._rk = key;
  const mn = $('#main'); mn.className = S.route === 'home' ? 'home4' : 'pg4';
  if (same) mn.classList.add('instant');
  mn.innerHTML = fn();
  if (same) { $$('#main .rv').forEach((e) => e.classList.add('in')); requestAnimationFrame(() => requestAnimationFrame(() => mn.classList.remove('instant'))); }
  after();
  v4After();
}
function pageHero(img, alt, kicker, title, text, extra) {
  return `<section class="ph2 rv"><div class="ph2-ph">${im(img, alt)}</div><span class="ph2-ln" aria-hidden="true"></span><div class="ph2-tx"><span class="ph2-k">${kicker}</span><h1>${title}</h1><p>${text}</p>${extra || ''}</div></section>`;
}
const autoRot = (sel, getI, setI, ms) => setInterval(() => { const a = document.querySelector(sel); if (!a || document.hidden || !S.motion || a.matches(':hover') || a.contains(document.activeElement)) return; setI(getI() + 1); }, ms);

/* ---------- Home: Find your people ---------- */
function v4Life() {
  const fl = ORG.fns; const k = Math.min(S.fypT || 0, fl.length - 1); const f = fl[k]; const li = ORG.top.findIndex((x) => x.id === f.lead); const ld = ORG.top[li];
  return `<section class="fold f-life rv" id="life-f" aria-label="Life at HCC"><div class="fw">
    ${fhead('Life at HCC', 'Find your people. <em>Join in.</em>', { sub: 'See how HCC fits together, then give back, play and have your say.' })}
    <div class="lh2">
      <div class="lh-c fyp up"><div class="lh-h"><span class="eyb">Find your people</span><div class="psr"><label class="sr" for="psrch">Find a colleague by name, role, department or location</label><span class="psr-i">${ic('search', 16)}</span><input id="psrch" type="search" autocomplete="off" placeholder="Name, role, team or location" aria-controls="psrch-res"><div class="psr-res" id="psrch-res" role="listbox" hidden></div></div></div>
        <div class="fyp-top">
          <button class="fyp-ceo" data-act="pcard" data-v="ceo"><span class="fyp-ph">${im('ceo', 'Hemant Rupani')}</span><span><small>Chief Executive Officer</small><strong>${esc(ORG.ceo.n)}</strong></span></button>
          <div class="fyp-team"><span class="fyp-lbl">Leadership team</span><div class="fyp-stack">${ORG.top.map((x, i) => `<button class="avatar" style="--i:${i}" data-act="pcard" data-v="top:${i}" title="${esc(x.n)}, ${esc(x.r)}" aria-label="${esc(x.n)}, ${esc(x.r)}">${ini(x.n)}</button>`).join('')}</div></div>
        </div>
        <div class="fyp-tabs" role="tablist" aria-label="Functions">${fl.map((x, i) => `<button role="tab" aria-selected="${i === k}" data-act="fypTab" data-v="${i}" data-fk="fyp${i}" style="--c:${x.col}"><span class="fyp-ic">${ic(x.icon, 18)}</span><span>${x.t}</span></button>`).join('')}</div>
        <div class="fyp-p" role="tabpanel" aria-label="${esc(f.t)}" style="--c:${f.col}">
          <button class="fyp-lead" data-act="pcard" data-v="top:${li}"><span class="avatar">${ini(ld.n)}</span><span><small>Led by</small><strong>${esc(ld.n)}</strong><em>${esc(ld.r)}</em></span>${ic('right', 16)}</button>
          <div class="fyp-d">${f.depts.map((d, j) => `<button data-act="fypDept" data-v="${k}:${j}" style="--j:${j}"><span><strong>${d[0]}</strong><small>${d[1].length} locations · ${d[3].length} teams</small></span>${ic('arrow', 15)}</button>`).join('')}</div>
        </div>
        <a class="bt bt-k sm lh-more" href="#/leadOrg">Open the full structure ${ic('arrow', 16)}</a></div>
      ${v4Engage()}
    </div>
  </div></section>`;
}
ACT.fypTab = (el) => { S.fypT = +el.dataset.v; keep(renderMain); };
ACT.fypDept = (el) => { const v = el.dataset.v.split(':').map(Number); S.orgP = v; go('/leadOrg'); };

/* ---------- Our HCC: About us ---------- */
const JR = [['What we believe', 'Own, Grow, Win'], ['How we work', 'Superlative execution, every day'], ['Growing together', 'People, partners and communities'], ['What’s next', 'Making more choices accessible']];
function jrSet(i) {
  const n = JR.length; S.jrI = (i + n) % n; const k = S.jrI;
  $$('.jr-stop').forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.classList.toggle('dn', j < k); });
  const fl = document.querySelector('.jr-fill'); if (fl) fl.style.width = (k / (n - 1)) * 100 + '%';
  const car = document.querySelector('.jr-car'); if (car) car.style.left = (12.5 + k * 25) + '%';
  const d = document.querySelector('.jr-det'); if (d) { d.classList.remove('swp'); void d.offsetWidth; d.classList.add('swp'); d.querySelector('.jr-n').textContent = '0' + (k + 1); d.querySelector('h3').textContent = JR[k][0]; d.querySelector('p').textContent = JR[k][1]; }
}
ACT.jrGo = (el) => { const v = el.dataset.v; jrSet(v === 'next' ? (S.jrI || 0) + 1 : v === 'prev' ? (S.jrI || 0) - 1 : +v); S.jrT = Date.now(); };
autoRot('.ab-jr', () => S.jrI || 0, (i) => { if (Date.now() - (S.jrT || 0) > 6000) jrSet(i); }, 4500);
function msSet(i) {
  const n = MILES.length; S.msI = Math.max(0, Math.min(n - 1, i)); const k = S.msI; const m = MILES[k];
  $$('.ms-y').forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.classList.toggle('dn', j < k); if (j === k) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: S.motion ? 'smooth' : 'auto' }); });
  const c = document.querySelector('.ms-card'); if (!c) return;
  c.classList.remove('swp'); void c.offsetWidth; c.classList.add('swp');
  c.querySelector('.ms-big').textContent = m[0]; c.querySelector('h3').textContent = m[1]; c.querySelector('p').textContent = m[2] || 'The next milestone is being written by all of us.'; c.querySelector('.ms-of').textContent = (k + 1) + ' of ' + n;
  const pv = document.querySelector('[data-act="msGo"][data-v="prev"]'), nx = document.querySelector('[data-act="msGo"][data-v="next"]'); if (pv) pv.disabled = k === 0; if (nx) nx.disabled = k === n - 1;
  const pr = document.querySelector('.ms-prog i'); if (pr) pr.style.width = ((k + 1) / n) * 100 + '%';
}
ACT.msGo = (el) => { const v = el.dataset.v; msSet(v === 'next' ? (S.msI || 0) + 1 : v === 'prev' ? (S.msI || 0) - 1 : +v); };
document.addEventListener('keydown', (e) => { if (!e.target.closest || !e.target.closest('.ms-years')) return; if (e.key === 'ArrowRight') { msSet((S.msI || 0) + 1); document.querySelector('.ms-y[aria-selected="true"]').focus(); e.preventDefault(); } if (e.key === 'ArrowLeft') { msSet((S.msI || 0) - 1); document.querySelector('.ms-y[aria-selected="true"]').focus(); e.preventDefault(); } });
function pageAbout() {
  const j = S.jrI || 0, mI = S.msI || 0, m = MILES[mI], n = JR.length;
  return `${crumbs('Our HCC', 'About us')}${pageHero('qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'About us', 'Hindustan Coca-Cola', 'Bringing refreshing moments to millions of consumers across Southern and Western India.')}
  <section class="ab2-who rv"><div class="ab2-l"><span class="eyb">Who we are</span><h2>We are the largest non-alcoholic ready-to-drink (NARTD) beverage company in India<sup>*</sup></h2></div>
    <div class="ab2-r"><p>As the largest bottling partner within The Coca-Cola System in India, we bring refreshing moments to millions of consumers across Southern and Western India through a diverse portfolio of Sparkling, Hydration, Juice and Energy beverages. Our portfolio includes iconic brands from The Coca-Cola Company and Monster.</p>
    <dl class="ab2-st">${[['1997', 'Incorporated', 0], ['37', 'Products', 37], ['4', 'Beverage categories', 4], ['29+', 'Years in India', 29]].map((x, i) => `<div><dt>${x[2] ? `<span data-count="${x[2]}" data-suf="${x[0].endsWith('+') ? '+' : ''}" data-k="ab${i}">${x[0]}</span>` : x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
    <button class="bt bt-o sm" data-act="copyText" data-txt="${esc(BOILER)}" data-m="Boilerplate copied">${ic('link', 16)} Copy the HCC boilerplate</button></div></section>
  <section class="ab2-vid rv"><button class="ab2-v" data-act="modal" data-type="video" aria-label="Play the corporate video">${im('video', 'A leader speaking in an interview')}<span class="ab2-pl" aria-hidden="true">${ic('play', 30)}</span><span class="ab2-vt"><span>Corporate video</span><strong>Hindustan Coca-Cola, the corporate film</strong></span></button></section>
  <section class="ab-jr rv"><div class="jr-h"><span class="eyb l">Our journey</span><h2>On the road to making what’s next possible</h2><p>Our journey is shaped by what we believe, how we work and the future we want to create. We’re committed to growing together with our people, partners and communities, creating value and finding meaningful ways to make a difference along the way.</p></div>
    <div class="jr-road"><div class="jr-track"><span class="jr-fill" style="width:${(j / (n - 1)) * 100}%"></span></div><span class="jr-car" style="left:${12.5 + j * 25}%" aria-hidden="true"></span>
      <div class="jr-stops" role="tablist" aria-label="Our journey">${JR.map((x, i) => `<button class="jr-stop ${i < j ? 'dn' : ''}" role="tab" aria-selected="${i === j}" data-act="jrGo" data-v="${i}"><i></i><strong>${x[0]}</strong><span>${x[1]}</span></button>`).join('')}</div></div>
    <div class="jr-det swp" aria-live="polite"><span class="jr-n">0${j + 1}</span><div><h3>${JR[j][0]}</h3><p>${JR[j][1]}</p></div><div class="jr-nav"><button data-act="jrGo" data-v="prev" aria-label="Previous stop">${ic('left', 18)}</button><button data-act="jrGo" data-v="next" aria-label="Next stop">${ic('right', 18)}</button></div></div></section>
  <section class="ab-ms rv"><div class="ms-h"><div><span class="eyb">Our journey</span><h2>Milestones that shaped our growth</h2></div><div class="ms-nav"><button data-act="msGo" data-v="prev" aria-label="Earlier milestone" ${mI === 0 ? 'disabled' : ''}>${ic('left', 20)}</button><button data-act="msGo" data-v="next" aria-label="Later milestone" ${mI === MILES.length - 1 ? 'disabled' : ''}>${ic('right', 20)}</button></div></div>
    <div class="ms-years" role="tablist" aria-label="Milestones by year">${MILES.map((x, i) => `<button class="ms-y ${i < mI ? 'dn' : ''}" role="tab" aria-selected="${i === mI}" data-act="msGo" data-v="${i}"><i></i>${x[0]}</button>`).join('')}</div>
    <div class="ms-prog" aria-hidden="true"><i style="width:${((mI + 1) / MILES.length) * 100}%"></i></div>
    <div class="ms-card swp" aria-live="polite"><span class="ms-big" aria-hidden="true">${m[0]}</span><div class="ms-tx"><span class="ms-of">${mI + 1} of ${MILES.length}</span><h3>${m[1]}</h3><p>${m[2] || 'The next milestone is being written by all of us.'}</p></div></div></section>`;
}

/* ---------- Our HCC: Who we are ---------- */
document.addEventListener('mouseover', (e) => { const b = e.target.closest && e.target.closest('.wv-p'); if (b && !b.classList.contains('on') && matchMedia('(hover:hover)').matches) ACT.wvSet(b); });
ACT.wvSet = (el) => { S.wvI = +el.dataset.v; $$('.wv-p').forEach((p, i) => { p.classList.toggle('on', i === S.wvI); p.setAttribute('aria-expanded', i === S.wvI); }); };
function pageWho() {
  const vals = [['Own', 'We take responsibility, act like owners and keep our promises.', '#F50002'], ['Grow', 'We keep learning and help our people, partners and communities grow with us.', '#FD6310'], ['Win', 'We win together, with superlative execution in every market.', '#6BCE7F']];
  const bh = [['Act like owners', 'Fix the small thing on the line before it becomes a big thing.'], ['Be curious', 'Ask why twice, then try a better way.'], ['Empower people', 'Give your team the call, and back them when they make it.'], ['Win together', 'Share the credit across plants, sales and support teams.']];
  const w = S.wvI || 0;
  return `${crumbs('Our HCC', 'Who we are')}${pageHero('team', 'Colleagues laughing together at a colorful tiled wall', 'Our HCC', 'Who we are', 'Our vision, our values and how we behave every day.')}
  <section class="wh-vis rv"><span class="eyb l">Our vision</span><blockquote>To be India’s most <em>celebrated</em> beverage company</blockquote><p>Providing access to all refreshing moments for our consumers while creating sustainable value for our employees, customers and stakeholders through superlative execution.</p></section>
  <section class="rv"><div class="wh-h"><span class="eyb">Our values</span><h2>Three words we live by</h2><p class="muted">Hover or tap a value to open it.</p></div>
    <div class="wv">${vals.map((v, i) => `<button class="wv-p ${i === w ? 'on' : ''}" aria-expanded="${i === w}" data-act="wvSet" data-v="${i}" style="--c:${v[2]}"><span class="wv-n">0${i + 1}</span><b>${v[0]}</b><span class="wv-d">${v[1]}</span></button>`).join('')}</div></section>
  <section class="rv"><div class="wh-h"><span class="eyb">Our behaviours</span><h2>What it looks like, day to day</h2><p class="muted">Open a behaviour to see it in action.</p></div>
    <div class="wb">${bh.map((b, i) => `<details class="wb-i" ${i === 0 ? 'open' : ''}><summary><span class="wb-n">0${i + 1}</span><strong>${b[0]}</strong><span class="wb-pl" aria-hidden="true"></span></summary><p><span>What it looks like</span>${b[1]}</p></details>`).join('')}</div></section>
  <section class="rv"><div class="wh-h"><span class="eyb">Video bytes</span><h2>Hear it from our people</h2></div><div class="wh-vb">${[['video', 'What Own means to me'], ['team', 'Growing at HCC'], ['gptw', 'How we win together']].map((v, i) => `<button class="wvb up" style="--d:${i}" data-act="modal" data-type="video" aria-label="Play: ${v[1]}"><span class="wvb-im">${im(v[0], v[1])}<i>${ic('play', 20)}</i></span><strong>${v[1]}</strong></button>`).join('')}</div></section>
  <section class="rv wh-cta"><div><span class="eyb">Assets for associates</span><h3>Every collateral on our values and behaviours, in one place.</h3></div><a class="bt bt-k" href="#/assets">Open Brand Assets ${ic('arrow', 16)}</a></section>`;
}

/* ---------- Our HCC: What we do ---------- */
const VC = [['Prepare and Package', 'Technology-led preparation and packaging', 'We prepare and package NARTD beverages across Sparkling, Hydration, Juices and Energy using high-calibre technology and high-quality checks across our production and packaging processes.', 'building', '#F50002'], ['Distribute', 'Reaching markets across channels', 'Our extensive distribution network enables us to serve active outlets across traditional and modern trade channels in urban and rural markets.', 'cart', '#FD6310'], ['Execute In-Market', 'Bringing brands to the point of purchase', 'Our in-store execution supports product availability, visibility and attractiveness through branded visicoolers, sales-force automation, image recognition and AI video analytics.', 'target', '#F49900'], ['Sell and Serve Customers', 'Connecting supply with market needs', 'Our streamlined order management system and understanding of the supply chain landscape help us implement the right channel strategy and respond to market opportunities.', 'users', '#6BCE7F']];
function vcSet(i) {
  const n = VC.length; S.vcI = (i + n) % n; const k = S.vcI; const c = VC[k];
  $$('.vc-c').forEach((b, j) => b.setAttribute('aria-selected', j === k));
  const p = document.querySelector('.vc-pn'); if (!p) return;
  p.style.setProperty('--c', c[4]); p.classList.remove('swp'); void p.offsetWidth; p.classList.add('swp');
  p.querySelector('.vc-big').textContent = '0' + (k + 1); p.querySelector('.vc-ic').innerHTML = ic(c[3], 30); p.querySelector('.vc-k').textContent = c[0]; p.querySelector('h3').textContent = c[1]; p.querySelector('p').textContent = c[2];
  $$('.vc-dots i').forEach((d, j) => d.classList.toggle('on', j === k));
}
ACT.vcGo = (el) => { const v = el.dataset.v; vcSet(v === 'next' ? (S.vcI || 0) + 1 : v === 'prev' ? (S.vcI || 0) - 1 : +v); S.vcT = Date.now(); };
autoRot('.vc', () => S.vcI || 0, (i) => { if (Date.now() - (S.vcT || 0) > 7000) vcSet(i); }, 5500);
function pageWhat() {
  const k = S.vcI || 0, c = VC[k];
  return `${crumbs('Our HCC', 'What we do')}${pageHero('factory', 'Employees outside the HCC plant', 'Our business', 'Serving consumers across India', '')}
  <section class="vc rv"><div class="vc-h"><div><span class="eyb">Strategic core drivers</span><h2>How we deliver across the value chain</h2></div><p class="muted">Our integrated approach brings together manufacturing, distribution, customer service and in-market execution to ensure our beverages are always within easy reach of consumers across the markets we serve.</p></div>
    <div class="vc-ch" role="tablist" aria-label="The value chain, in four steps">${VC.map((x, i) => `<button class="vc-c" role="tab" aria-selected="${i === k}" data-act="vcGo" data-v="${i}" style="--c:${x[4]};--i:${i}"><span class="vc-cn">0${i + 1}</span><span class="vc-ci">${ic(x[3], 22)}</span><strong>${x[0]}</strong></button>`).join('')}</div>
    <div class="vc-pn swp" style="--c:${c[4]}" aria-live="polite"><span class="vc-big" aria-hidden="true">0${k + 1}</span><span class="vc-ic">${ic(c[3], 30)}</span><div class="vc-tx"><span class="vc-k">${c[0]}</span><h3>${c[1]}</h3><p>${c[2]}</p></div>
      <div class="vc-ft"><div class="vc-dots" aria-hidden="true">${VC.map((x, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div><div class="vc-nav"><button data-act="vcGo" data-v="prev" aria-label="Previous step">${ic('left', 18)}</button><button data-act="vcGo" data-v="next" aria-label="Next step">${ic('right', 18)}</button></div></div></div></section>`;
}

/* ---------- Our Leadership: Organisation structure (column explorer) ---------- */
ACT.ocPick = (el) => { const lv = +el.dataset.lv, v = +el.dataset.v; S.orgP = (S.orgP || []).slice(0, lv).concat(v); keep(renderMain); };
ACT.ocReset = () => { S.orgP = []; keep(renderMain); };
function pageLeadOrgBase() {
  const p = S.orgP || []; const fl = ORG.fns; const f = fl[p[0]]; const d = f && p.length > 1 ? f.depts[p[1]] : null; const l = d && p.length > 2 ? d[1][p[2]] : null; const tm = l && p.length > 3 ? d[3][p[3]] : null;
  setTimeout(() => { const c = document.querySelector('.oc-cols'); if (!c) return; const col = c.querySelectorAll('.oc-col')[Math.min(p.length, 4)]; const x = p.length ? Math.max(0, col.offsetLeft + col.offsetWidth - c.clientWidth) : 0; c.scrollTo({ left: x, behavior: S.motion ? 'smooth' : 'auto' }); }, 40);
  const it = (lv, i, t2, sub, icon, col, on) => `<button class="oc-i ${on ? 'on' : ''}" data-act="ocPick" data-lv="${lv}" data-v="${i}" data-fk="oc${lv}-${i}" aria-pressed="${on}" style="--c:${col}"><span class="oc-ic">${ic(icon, 18)}</span><span class="oc-t"><strong>${esc(t2)}</strong><small>${sub}</small></span>${ic('right', 16)}</button>`;
  const colH = (lv, title, body, hint) => `<div class="oc-col ${p.length === lv ? 'cur' : ''} ${p.length < lv ? 'off' : ''}" role="group" aria-label="${title}"><h3><i>${lv + 1}</i>${title}</h3><div class="oc-list">${body || `<p class="oc-hint">${ic('left', 16)} ${hint}</p>`}</div></div>`;
  const c1 = fl.map((x, i) => it(0, i, x.t, 'Led by ' + ORG.top.find((t2) => t2.id === x.lead).n + ' · ' + x.depts.length + ' departments', x.icon, x.col, p[0] === i)).join('');
  const c2 = f ? f.depts.map((x, i) => it(1, i, x[0], 'Head: ' + orgName(f.id + x[0]) + ' · ' + x[1].length + ' locations', 'grid', f.col, p[1] === i)).join('') : '';
  const c3 = d ? d[1].map((x, i) => it(2, i, x, d[2] + ': ' + orgName(f.id + d[0] + x), 'pin', f.col, p[2] === i)).join('') : '';
  const c4 = l ? d[3].map((x, i) => it(3, i, x, 'Team lead: ' + orgName(f.id + d[0] + l + x) + ' · ' + teamSize(f.id + d[0] + l + x) + ' people', 'users', f.col, p[3] === i)).join('') : '';
  let c5 = '';
  if (tm) { const key = f.id + d[0] + l + tm; const size = teamSize(key); const show = Math.min(size, 10); c5 = Array.from({ length: show }, (_, i) => { const nm = i === 0 ? orgName(key) : orgName(key + i); return `<button class="oc-pp" data-act="pcard" data-v="m:${i}" style="--c:${f.col}"><span class="avatar">${ini(nm)}</span><span class="oc-t"><strong>${esc(nm)}</strong><small>${i === 0 ? 'Team lead' : MEM_ROLES[i % 5]}</small></span></button>`; }).join('') + (size > show ? `<p class="oc-more">and ${size - show} more colleagues</p>` : ''); }
  const path = ['HCC', f && f.t, d && d[0], l, tm].filter(Boolean);
  return `${crumbs('Our Leadership', 'Our Network')}
  <section class="rv oc-top"><div class="oc-th"><span class="eyb">Organisation structure</span><h2>From the CEO to every team on the ground</h2><p class="muted">Pick a function, then a department, a location and a team. Tap any person for their contact card. Names below the leadership team are sample names.</p></div>
    <div class="oc-lead"><button class="oc-ceo" data-act="pcard" data-v="ceo"><span class="oc-cph">${im('ceo', 'Hemant Rupani')}</span><span><small>Chief Executive Officer</small><strong>${esc(ORG.ceo.n)}</strong></span></button>
      <div class="oc-team">${ORG.top.map((x, i) => `<button class="oc-tm" data-act="pcard" data-v="top:${i}"><span class="avatar">${ini(x.n)}</span><span><strong>${esc(x.n)}</strong><small>${esc(x.r)}</small></span></button>`).join('')}</div></div></section>
  <section class="rv oc-ex"><div class="oc-bar"><nav class="oc-path" aria-label="Your selection">${path.map((x, i) => `<span ${i === path.length - 1 ? 'aria-current="true"' : ''}>${esc(x)}</span>`).join(ic('right', 14))}</nav>${p.length ? `<button class="bt bt-o sm" data-act="ocReset">${ic('left', 15)} Start again</button>` : ''}</div>
    <div class="oc-cols">${colH(0, 'Function', c1)}${colH(1, 'Department', c2, 'Pick a function')}${colH(2, 'Location', c3, 'Pick a department')}${colH(3, 'Team', c4, 'Pick a location')}${colH(4, 'People', c5, 'Pick a team')}</div></section>`;
}

/* ---------- Our Leadership: Leadership team ---------- */
function pageLeadTeam() {
  const L = [['Deepthi Donald', 'Chief Financial Officer', 'DD', 'Enabling Functions'], ['Rakshith Sharma', 'VP, Integrated Supply Chain', 'RS', 'Integrated Supply Chain'], ['Niraj Kumar', 'VP, Commercial', 'NK', 'Commercial'], ['Dharmendra Singh', 'VP, Manufacturing', 'DS', 'Integrated Supply Chain'], ['Karthik G', 'Chief Digital Officer', 'KG', 'Enabling Functions'], ['Sangita D Gopinath', 'Chief Human Resources Officer', 'SG', 'Enabling Functions']];
  const cols = ['b-yellow', 'b-green', 'b-orange', 'b-teal'];
  return `${crumbs('Our Leadership', 'Leadership team')}
  <section class="rv lt-h"><span class="eyb">Leadership team</span><h2>The people steering HCC</h2><p class="muted">As on the HCC website. Photos, names and roles are provided by HCC.</p></section>
  <section class="rv lt-ceo"><span class="lt-cph">${im('ceo', 'Hemant Rupani')}</span><div><span class="lt-k">Chief Executive Officer</span><h3>Hemant Rupani</h3><p class="muted">Leads Hindustan Coca-Cola and its leadership team.</p></div></section>
  <section class="rv"><div class="lt-g">${L.map((x, i) => `<article class="lt up" style="--d:${i}"><span class="avatar ${cols[i % 4]}" style="width:84px;height:84px;font-size:1.2rem;color:#111111">${x[2]}</span><div class="lt-tx"><span class="lt-f">${x[3]}</span><h3>${x[0]}</h3><p>${x[1]}, HCC</p><div class="lt-a"><button data-act="toast" data-m="Email opens" aria-label="Email ${x[0]}">${ic('mail', 16)}</button><button data-act="toast" data-m="LinkedIn opens in a new tab" aria-label="${x[0]} on LinkedIn">${ic('linkedin', 16)}</button></div></div></article>`).join('')}</div>
  <p class="note" style="margin-top:20px"><a class="lnk" href="https://www.hccb.in/leadership-team" target="_blank" rel="noopener">Leadership team on hccb.in ${ic('ext', 14)}</a></p></section>`;
}

/* ---------- Functions: shared blocks ---------- */
const fnIntro = (lead, rest, chips) => `<section class="rv fx-in"><span class="eyb">About the function</span><div class="fx-g"><p class="fx-big">${lead}</p><div><p class="muted">${rest}</p>${chips ? `<div class="fx-ch">${chips.map((c) => `<span>${c}</span>`).join('')}</div>` : ''}</div></div></section>`;
const fnMsg = (name, role, ini2, text) => `<section class="rv fx-msg"><span class="fx-q" aria-hidden="true">“</span><div class="fx-mb"><span class="eyb">Message from ${name}</span><p class="fx-mt">${text}</p><div class="fx-by"><span class="avatar b-yellow" style="color:#111111">${ini2}</span><span><strong>${name}</strong><small>${role}</small></span></div><div class="fx-act"><button class="bt bt-k sm" data-act="toast" data-m="The full message opens here">Read the full message ${ic('arrow', 16)}</button><button class="bt bt-o sm" data-act="modal" data-type="video">${ic('play', 15)} Watch</button></div></div></section>`;
const fnLeaders = (title, chip, list, role) => `<section class="rv"><div class="wh-h"><span class="eyb">${chip}</span><h2>${title}</h2></div><div class="lt-g ${list.length === 4 ? 'lt-g4' : ''}">${list.map((p, i) => `<article class="lt up" style="--d:${i}"><span class="avatar ${p[1]}" style="width:84px;height:84px;font-size:1.2rem;color:#111111">${p[0][0]}</span><div class="lt-tx"><h3>${p[0]}</h3><p>${role}</p><span class="lt-ph">${ic('image', 14)} Photo to be supplied</span></div></article>`).join('')}</div></section>`;
function locGuide() {
  const L = HCCB_LOCS; const i = Math.min(S.locSel, L.length - 1); const s = L[i]; const nP = L.filter((l) => l[4] === 'p').length;
  const pocs = [['Plant HR lead', 'hr'], ['Site admin and facilities', 'ad']].map((x) => { const pp = { n: orgName(s[0] + x[1]), r: x[0], dept: s[4] === 'p' ? 'Plant team' : 'Office team', loc: s[0] + ', ' + s[1] }; return { pp, c: contactOf(pp) }; });
  S._pocs = pocs.map((x) => x.pp);
  return `<div class="lg2"><div class="in-mapbox"><div class="imap" role="group" aria-label="Map of India with ${L.length} HCC locations"><div class="imap-fill" style="-webkit-mask-image:url(${MAP_FILL});mask-image:url(${MAP_FILL})"></div><div class="imap-line" style="background-image:url(${MAP_LINE})"></div>${L.map((l, k) => `<button class="mp ${l[4]}" style="left:${l[2]}%;top:${l[3]}%;--i:${k}" data-act="locSel" data-v="${k}" aria-pressed="${k === i}" aria-label="${l[0]}, ${l[1]}"><i></i><em>${l[0]}<small>${l[1]}</small></em></button>`).join('')}</div></div>
  <article class="card pad fsheet"><span class="chip k">Factsheet</span><h3>${s[0]}</h3><dl><dt>Location</dt><dd>${s[1]}</dd><dt>Type</dt><dd>${s[4] === 'p' ? 'Plant' : 'Office'}</dd><dt>Started</dt><dd>${2001 + (S.locSel || 0) % 12}</dd><dt>About</dt><dd>A close-knit team running bottling lines around the clock, with a strong safety record and an active Green Team.</dd></dl>
  <h4 style="margin:14px 0 8px">Local site POCs</h4><div class="pocs2">${pocs.map((x, k) => `<div class="poc2"><button class="poc2-h" data-act="pocCard" data-v="${k}"><span class="avatar b-yellow" style="color:#111111">${ini(x.pp.n)}</span><span><strong>${esc(x.pp.n)}</strong><small>${x.pp.r}</small></span></button><div class="poc2-c"><a href="tel:${x.c.ph.replace(/\s/g, '')}">${ic('clock', 14)} ${x.c.ph}</a><a href="mailto:${x.c.mail}">${ic('mail', 14)} ${x.c.mail}</a></div><div class="poc2-b"><a class="bt bt-k sm" href="tel:${x.c.ph.replace(/\s/g, '')}">Call</a><a class="bt bt-o sm" href="mailto:${x.c.mail}">Email</a></div></div>`).join('')}</div><p class="pc-note">Sample names and contact details. Live data will come from the people directory.</p></article></div>
  <p class="note" style="margin:14px 0 8px">${L.length} locations: ${nP} plants and ${L.length - nP} offices. Tap a pin or a name to see its factsheet.</p><div class="pills lg-pills">${L.map((l, k) => `<button class="pill" data-act="locSel" data-v="${k}" data-fk="lp${k}" aria-pressed="${k === i}">${l[0]}</button>`).join('')}</div>`;
}
ACT.pocCard = (el) => { const pp = S._pocs && S._pocs[+el.dataset.v]; if (pp) pcardOpen(pp); };
function pageIsc() {
  const f = FUNCS.isc || {};
  return `${crumbs('Functions', 'Integrated Supply Chain')}${pageHero('factory', 'Team standing outside the HCC plant', 'Functions', 'Integrated Supply Chain', 'Factories, procurement and operations across India.')}
  ${fnIntro(f.d || 'Plants, planning, logistics and distribution that keep shelves full.', 'Our plants run bottling lines around the clock, while planning, logistics and quality teams make sure the right pack reaches the right shelf on time.', ['Manufacturing', 'Quality', 'Planning', 'Logistics and Distribution', 'Procurement'])}
  ${fnMsg('Avinash K Kant', 'Integrated Supply Chain', 'AK', 'Sample message. A short note from the function head appears here, in two or three lines.')}
  ${fnLeaders('Leaders in Supply Chain', 'Vice presidents', [['Deeptha', 'b-yellow'], ['Suresh', 'b-green'], ['N Sasi', 'b-orange'], ['Anup', 'b-teal']], 'Vice President, Supply Chain')}
  <section class="rv"><div class="wh-h"><span class="eyb">Map and factsheets</span><h2>Our operations in India</h2><p class="muted">Tap a location for its factsheet and the people to contact on site.</p></div>${locGuide()}</section>`;
}
function pageCommercial() {
  const f = FUNCS.commercial || {};
  return `${crumbs('Functions', 'Commercial')}${pageHero('team', 'Colleagues collaborating at a bar counter', 'Functions', 'Commercial', 'Commercial and Modern Trade.')}
  ${fnIntro(f.d || 'Brands, sales, customers and the go to market engine.', 'The Commercial team works with distributors, retailers and modern trade partners to bring our brands to millions of outlets across India.', ['Sales, General Trade', 'Modern Trade', 'Key Accounts', 'Marketing Activation'])}
  ${fnMsg('Vinay Nair', 'Commercial', 'VN', 'Sample message. A short note from the function head appears here, in two or three lines.')}
  ${fnLeaders('Leaders in Commercial', 'Vice presidents', [['Vijay', 'b-yellow'], ['Sunil', 'b-green'], ['Sharad', 'b-orange']], 'Vice President, Commercial')}`;
}

const HERO_IMGS = [{"src": "/eko/img/8ad23e4914.webp", "alt": "Four colleagues in red Hindustan Coca-Cola polo shirts looking at a laptop together", "pos": "45% 40%"}, {"src": "/eko/img/4d8a9be872.webp", "alt": "Diet Coke cans moving along a production line conveyor", "pos": "48% 52%"}];
const IN_ST = [{"id":"an","n":"Andaman and Nicobar Islands","d":"m 537.188,685.44148 -0.041,0.4695 0.768,0.30627 0.104,2.47542 1.258,1.84675 -0.71,-0.0232 0.661,0.93295 -0.574,0.18739 -0.437,0.94503 0.103,1.88201 -0.409,0.42617 -0.663,-0.49065 -0.502,1.30269 -0.461,-0.2156 0.224,-1.08911 -0.606,-0.31434 -0.121,-1.2503 -0.813,-0.73346 0.069,-0.77879 -1.076,-1.12336 -0.646,0.17933 -0.121,-1.96159 0.365,-0.27304 -0.4,-0.27001 0.64,-1.36616 0.994,0.0584 0.564,-0.57427 0.878,0.27505 0.092,-0.68006 0.86,-0.14307 z m -2.826,-4.29496 0.895,1.77017 -2.249,2.47845 -0.57,-1.39035 0.238,-1.31478 1.704,-0.4695 -0.018,-1.07399 z m -6.972,-12.28743 0.62,0.37378 0.054,0.95511 0.372,-0.12392 0.733,0.79995 -0.07,1.22108 -0.819,-0.73849 -1.384,0.38789 -0.288,-0.63372 0.323,-0.48259 -0.855,0.17027 0.198,-1.45785 1.116,-0.47151 z m 3.502,-0.0695 0.743,0.76973 -0.11,1.34098 -1.472,-1.19389 0.529,-0.85234 0.383,0.60853 -0.073,-0.67301 z m 0.656,-2.05731 0.291,1.85178 -0.652,-1.69864 0.361,-0.15314 z m -1.091,-2.2447 0.394,0.70928 -0.884,1.04981 0.947,1.26743 0.041,1.10422 -0.412,-0.27001 -0.465,0.31837 -0.158,0.77476 -0.325,-0.99943 0.426,0.0796 0.114,-0.58536 0.146,0.45237 0.247,-0.67099 -0.938,0.56621 0.092,-0.83824 -0.627,-0.64883 -0.116,-1.08809 1.518,-1.22109 z m -6.096,-0.7264 0.087,0.94704 -0.404,-0.51281 0.317,-0.43423 z m -2.282,-1.91123 0.359,0.19848 -0.356,1.48404 1.639,1.28758 -0.11,0.45942 -1.593,-0.57024 -0.756,-1.02865 0.157,-1.47599 0.66,-0.35464 z m -1.725,-2.48851 0.285,0.72439 -0.466,-0.2005 0.181,-0.52389 z m 11.976,-2.12381 0.554,2.22556 -0.33,0.0282 -0.08,0.96619 -0.144,-3.21996 z m -17.337,-14.22082 0.765,1.02563 0.632,-0.27504 -0.606,0.35464 0.105,1.13444 -0.86,0.46244 -1.209,-0.15818 -0.228,-1.89409 0.96,-0.0353 0.151,-0.86645 0.29,0.25187 z m -5.693,-35.18985 0.303,0.69114 0.034,-0.42113 0.553,0.46244 0.043,1.32486 0.571,0.30426 0.19,2.31624 -1.188,1.3984 0.616,0.72339 -1.181,1.43165 -1.64,-0.7798 -1.035,0.34255 0.738,-1.75809 -0.843,-1.12537 -0.088,-2.43411 0.448,0.45035 1.244,-2.15202 0.892,-0.62565 0.231,0.45942 0.112,-0.60853 z m 2.629,-13.08436 0.929,1.5727 -0.763,0.62868 0.924,0.42415 -0.055,0.36472 -1.862,0.51684 -0.434,-0.43927 0.123,-0.72237 0.751,-0.10478 -0.195,-1.47195 0.582,-0.76872 z m -0.926,-0.67402 -0.284,0.15415 0.186,-0.91783 0.098,0.76368 z m -7.918,-1.08407 1.085,0.17632 -0.019,1.31679 -1.158,-0.1481 0.092,-1.34501 z m 6.716,-0.23474 0.622,0.3093 -0.822,0.74252 0.2,-1.05182 z m 10.071,-5.13723 1.075,0.16624 -0.465,0.49972 -0.716,-0.34457 0.106,-0.32139 z m -1.074,-4.07532 0.271,-0.21158 0.564,0.52793 0.933,2.47844 -0.237,0.44733 -0.886,-1.45482 -0.543,0.0383 -1.023,-1.01455 0.826,-1.1556 0.095,0.34457 z m 0.412,-1.48405 0.074,1.27046 -0.647,-0.61256 -0.046,-0.72641 0.619,0.0685 z m 0.807,-1.15963 0.371,2.3918 -0.807,-0.65185 0.006,-0.67401 -1.081,-0.74958 0.615,-0.12695 0.421,0.57831 0.475,-0.76772 z m 0.855,-1.16466 0.553,1.47598 -0.427,1.26038 -0.784,-1.06593 0.658,-1.67043 z m -7.699,-0.52088 0.06,1.5052 0.968,-0.15717 -0.584,2.06436 1.288,0.63271 -0.452,0.56521 -0.476,-0.43625 -0.055,0.53498 0.673,0.36169 -1.042,0.80298 0.111,2.37769 0.468,-1.74801 0.792,-0.0836 0.084,0.74555 -0.687,4.25768 -0.257,-0.22467 -0.058,0.48561 -0.813,-0.3637 0.133,0.79189 -0.88,0.34759 0.156,0.61356 0.294,-0.32945 0.144,0.38285 0.739,-0.78081 -0.176,-0.57931 0.734,0.44632 -0.947,4.02394 -0.272,-0.63674 -1.076,-0.31937 0.008,-1.07601 -0.615,0.20452 -0.202,-1.21806 0.583,0.0897 0.174,-0.4433 -0.264,-0.31233 -0.496,0.35061 -0.418,-1.78427 -0.55,0.50173 -0.324,-3.01141 -0.489,0.20553 -0.198,-0.48058 1.023,-2.1097 0.51,1.2624 0.312,-0.20553 0.053,0.83421 0.144,-0.28009 0.264,-4.95991 1.616,-2.84819 z m 0.75,0.37277 0.37,-0.0131 -0.121,0.73346 -0.526,-0.0897 0.277,-0.6307 z m 3.455,-0.807 0.246,0.70021 -0.456,-0.22971 -0.099,0.44733 -0.164,-0.60853 0.473,-0.3093 z m 3.685,-0.13097 0.187,0.52994 0.404,-0.49267 -0.109,1.20698 -0.783,-0.54102 0.301,-0.70323 z m -2.854,-0.40401 -0.404,1.06996 -0.432,-1.22915 0.529,0.16423 0.161,-0.64379 0.146,0.63875 z m -3.45,-0.63271 1.278,0.37076 0.601,-0.27102 0.48,0.85134 -0.638,0.43221 0.453,1.08709 -0.71,-0.0554 0.088,0.85738 -0.591,-0.16523 -0.426,0.74152 0.215,0.5108 -1.001,0.93596 -0.534,-0.67401 0.644,-3.04566 -0.578,-0.18639 0.169,-0.60651 0.297,0.21459 0.359,-0.45639 -0.106,-0.54103 z m 22.254,-0.22568 0.744,0.70223 0.114,1.10321 -1.131,-0.17632 -0.248,-0.86644 0.521,-0.76268 z m -18.511,-2.01398 -0.482,1.18481 -0.272,-0.10982 0.235,-1.08406 0.519,0.009 z m -5.117,-8.89721 0.142,2.36661 -0.486,-1.68957 0.344,-0.67704 z m 3.934,-1.86588 0.482,0.0766 -0.353,0.58737 0.48,0.0252 0.547,1.64928 -0.418,0.71431 0.97,1.37624 -0.47,1.44375 0.217,3.1313 -0.76,0.34254 -0.021,0.31938 0.562,-0.0403 -0.893,0.51483 -0.017,0.81204 -1.764,-0.46949 1.351,2.31019 -1.306,0.3758 -1.274,-0.36774 -0.351,0.51584 -0.719,-0.0997 -0.439,-0.60551 0.168,-5.76087 -0.481,-0.23978 0.412,0.0141 1.029,-1.36013 -0.528,-0.48057 0.377,-0.63069 -0.465,-2.24672 0.291,0.36068 1.548,-1.94044 0.653,0.52189 0,0 0.628,-0.14911 0,0 0.544,-0.70021 z m -4.254,-1.63618 0.507,0.29217 0.034,1.9344 -0.425,1.01455 -0.541,0.11385 0.285,0.41105 -0.437,0.73447 -0.419,-1.68957 0.448,-2.16209 0.548,-0.64883 z m 6.511,-0.1078 -0.569,0.64379 0.07,0.69819 -0.646,-0.12996 0.163,-1.03974 0.261,0.42416 0.721,-0.59644 z m 0.475,-12.41236 0.326,1.0357 -0.216,1.94044 0.222,0.67603 0.337,-0.37076 0.198,0.32341 -0.326,0.51483 0.739,0.99642 -0.519,0.70726 -0.691,-0.90876 -0.617,-0.1743 -0.355,0.52692 -0.337,-0.67502 -0.412,0.35161 1.233,0.51483 0.063,0.93395 0.704,-0.11384 -0.007,0.49065 0.437,-0.28714 -0.721,2.016 0.056,2.10668 -0.648,1.12739 -0.797,-0.13904 0.185,0.47655 -0.837,-1.03369 -0.385,0.14709 -0.306,0.69517 0.771,1.08609 -0.548,0.53195 -0.113,-0.82715 -0.517,0.0494 -0.583,1.18884 0.388,0.95007 0,0 -0.628,0.14911 0,0 -1.021,-0.81909 -10e-4,-1.5314 0.505,-0.0242 0.143,-0.55815 -0.769,-0.1209 0.174,-1.53039 0.535,-0.14911 -0.256,-0.65689 0.785,-0.26396 -0.791,-0.29923 0.378,-1.79838 0.559,-0.44229 -0.669,-0.43121 0.413,-0.53196 -0.431,-0.16825 0.372,-1.40042 0.576,-0.23172 -0.5,-0.35867 0.518,0 0.343,-0.59241 -0.262,-0.89869 1.21,-0.65286 -0.25,-0.74756 0.989,-0.1743 0.506,0.35867 -0.023,-0.97626 0.467,0.67099 0.404,-0.67804 z m -0.285,-2.21549 0.251,1.06089 -1.069,-0.6055 0.818,-0.45539 z m 13.096,-26.52437 -0.617,1.4518 0.021,-0.82615 0.596,-0.62565 z"},{"id":"ap","n":"Andhra Pradesh","d":"m 295.438,482.23741 -0.002,0.007 0,0 0.002,-0.007 z m 0.652,-0.0393 -0.389,2.49054 -0.753,-1.07903 -0.016,-0.80298 1.158,-0.60853 z m -0.652,0.0393 -0.122,-0.62767 -0.272,0.4433 -1.262,0.0977 -0.058,-0.73144 -0.901,0.58133 1.737,0.7667 0,0 -0.023,1.03873 0.454,0.14004 0.663,1.50017 -7.647,3.77106 -4.692,1.85681 -3.756,-1.06895 -3.105,0.36975 -2.669,1.33493 -2.599,5.73367 0.099,0.96921 -2.908,3.10007 -0.273,0.46546 0.384,0.87048 -0.948,0.83521 -3.03,0.41106 -0.866,-1.47094 0.261,-0.7788 0.373,0.006 -0.117,-0.58032 -2.482,-0.87249 -3.128,0.60651 -2.228,1.07097 -1.913,1.26945 -1.459,1.6402 -1.448,4.49646 -2.123,3.3872 -1.075,5.04353 1.396,7.50586 1.762,3.11215 -1.448,10.08303 2.407,6.52153 -0.174,3.87786 1.651,4.44205 -3.018,-5.51604 -0.564,-0.25692 -0.116,1.91022 -0.617,-0.62263 0.355,-0.61659 -0.401,-0.0776 -1.169,1.85077 2.315,2.12481 1.569,0.0363 1.581,1.4105 0,0 0.001,1.1425 -0.756,-0.42516 -0.956,-1.89007 -1.638,-0.0433 -1.73,-1.26642 -1.577,0.17228 -0.083,0.42113 0.891,0.17833 0.069,0.37378 -0.631,-0.0705 -0.22,0.60953 -0.702,0.17631 0.029,0.71936 -0.644,0.29217 0.441,0.65084 -0.587,0.82111 -1.556,0.70021 -1.065,-0.0191 -0.429,0.47957 -0.538,-0.44632 -0.687,0.65789 1.332,1.04982 -0.848,0.61457 -0.451,-0.57931 -0.714,0.31131 0.153,-0.57024 -0.476,0.0957 -0.1,-1.1294 -1.848,0.78685 -0.66,-0.46848 -0.271,-0.94604 -2.238,-0.27001 -1.136,0.44229 1.056,0.46748 -0.297,1.49009 0.529,-0.38084 0.197,0.28109 -0.5,0.17732 0.045,0.45338 -1.591,0.5249 0.142,0.71633 -0.976,0.70626 -0.849,-0.95309 -1.027,0.1219 -10e-4,0.68107 -0.615,0.41509 -0.758,1.66338 -1.751,-0.1471 -1.873,-1.34097 -1.365,0.1884 -0.438,0.70222 0.653,0.35464 -0.895,-0.0232 -0.123,-1.42964 -2.722,0.87753 -0.912,-0.23072 -0.182,1.11329 -0.893,-0.29117 -0.784,0.83925 0.691,1.28657 -0.439,-0.004 -0.916,3.18974 -0.762,0.57729 0.044,1.25333 -0.487,0.12694 -0.176,-0.51281 0,0 0,0 0,0 -0.114,0.0373 -0.358,-0.0363 -0.102,0.86242 -0.647,0.0222 0.041,0.96316 -1.911,0.1199 -1.63,-0.88257 -0.545,-0.83622 -1.561,0.22668 0.782,-0.72741 -0.137,-0.80398 0,0 0.428,-2.03716 1.298,0.005 0.886,-1.73995 0.689,0.70726 1.203,-0.11788 -0.275,-1.46087 0.738,0.11486 -0.133,-1.46792 1.11,-0.4564 -0.056,-0.62163 0.545,-0.33751 -0.402,-0.47957 1.263,-0.7939 -0.589,-0.66092 0.581,-0.36572 0.184,-1.24426 -0.457,-0.80499 -0.729,0.94402 -1.027,-1.12638 -0.749,0.20553 -0.241,-0.44632 -0.695,0.33147 -0.508,-0.35263 0.636,-0.26497 -0.884,-0.48964 0.746,-4.80576 -3.414,-0.19546 -0.93,0.66394 0.224,-1.28859 -0.7,-0.15616 -0.1,-0.54505 -1.57,0.28814 -0.469,-0.68308 0.12,-0.45741 0.865,0.0816 0.084,-0.55715 -0.512,-0.50173 0.697,-0.93798 -0.098,-1.37926 -1.516,-0.98936 -0.07,0.73144 -1.102,-0.18941 -0.406,0.89566 -0.444,0.005 -0.044,-1.30168 0.745,-0.28311 -0.243,-1.23519 -1.148,1.15157 -0.515,-0.73346 -1.438,-0.0796 -0.25,0.56722 0.447,1.03671 -1.082,0.53297 0.051,0.49669 -1.374,0.48259 -0.086,1.24527 -0.276,-0.6186 -0.666,0.19747 0.136,-0.54506 -0.442,0.0363 -0.809,0.44028 0.55,0.43624 -0.324,0.16926 -0.537,-0.3496 -0.828,0.58536 -0.762,-0.5914 -0.154,1.25534 -0.522,-0.45539 -0.092,0.58435 -0.695,0.0846 0.161,-2.61647 -1.021,-0.0473 0.332,-0.77477 -1.362,-0.22769 -0.826,0.4302 -0.274,-0.68006 -1.182,0.38385 -0.348,-1.1969 -0.467,0.72338 -0.138,-0.42617 -0.547,0.46042 -0.037,-1.24325 -0.441,0.37983 0.137,0.92488 -0.809,0.16422 0.803,0.61861 0.091,1.4246 -1.493,-0.134 -0.737,0.47554 -0.706,-0.70323 -0.313,0.83521 -0.395,-0.21157 -0.506,-1.54953 1.023,-1.70469 0.502,-0.0876 -0.114,-0.60853 -2.193,-2.09761 0.919,-0.91883 -1.005,-1.33897 -0.907,-0.0826 0.162,-0.6045 0.954,-0.14911 0.098,-0.50576 1.637,0.35766 -0.241,1.613 0.322,0.96921 2.039,0.23979 0.549,1.09212 3.478,-0.71733 0.843,0.91682 -0.114,1.85278 0.881,-0.0242 0.03,0.38487 0.744,-0.63372 -0.413,-0.58032 0.48,-0.70524 -1.151,-0.008 0.162,-0.82514 -1.197,-0.33651 1.45,-1.73994 -0.12,-0.32643 -0.946,0.48662 0.067,-0.61155 0.606,-0.11284 0.272,-0.77175 2.317,0.30931 -0.087,-2.61144 -0.87,-0.009 -0.259,-0.81305 -1.187,-0.32744 -0.223,0.64278 0.852,1.8004 -0.668,0.43524 -0.594,-0.82615 0.081,-0.84932 -1.667,-0.14709 0.033,-1.19086 -1.03,0.43423 -1.67,-0.5773 -0.842,1.08709 -0.143,1.60595 -0.623,0.0846 -0.538,-0.65286 -2.34,-0.0121 -0.271,-0.69316 0.528,-0.47251 -1.486,-1.13344 0.084,-0.94805 0.627,-0.50375 0.596,0.30326 0.046,-0.98634 0.62,-0.71835 -2.16,0.21258 -0.893,-1.1828 -0.583,-0.10075 -0.828,-1.60897 0.793,-2.87338 -0.371,-0.96821 1.432,-0.53598 0.329,-3.46982 -0.765,0.2821 -1.342,-0.40905 0.435,-1.01455 -0.216,-1.18784 0.475,-0.42113 1.67,1.34803 2.2,0.39796 0.395,-0.4171 0.967,0.008 -0.123,0.51584 0.792,0.11787 1.574,-2.61647 -0.459,-0.48158 0.536,-0.13601 0.01,-0.97425 -0.78,-0.59543 0.906,-0.82212 -0.34,-0.57729 -0.68,-0.0907 -0.12,-0.81406 -1.007,0.11788 -0.715,-2.46333 -1.193,-1.21202 0.032,-0.3355 1.145,0.13803 0.056,-2.91166 1.092,-0.41409 0.728,0.6045 0.184,-0.73849 -1.711,-1.64222 0.433,-1.93137 -0.871,-0.18841 0.915,-1.47195 1.622,-0.9007 2.208,-0.37378 5.454,0.80499 0,0 2.029,0.19847 1.101,0.76772 1.197,-0.21964 1.739,0.46345 1.853,-0.66696 2.39,0.79995 0.72,-0.93395 0.573,1.25333 0.961,0.37882 0.34,-0.47453 0.813,-0.001 0.321,-1.12135 1.213,-0.62364 0.391,-2.22858 1.247,0.0474 1.873,-1.13041 3.212,0.53599 1.212,-0.92791 2.023,1.57573 1.285,0.0655 1.287,-1.39136 0.028,-1.51326 0.525,0.0796 0.204,0.93697 0.792,0.1078 -0.105,-1.67345 0.42,-0.44532 2.207,-0.94704 3.049,0.62464 0.881,-0.49065 0.138,-5.86766 0.854,-1.16467 3.359,-0.45941 1.478,-1.04982 3.158,-0.69013 2.655,-1.478 0.74,0.85537 1.08,-0.16926 0.842,1.32183 1.174,-0.0927 1.879,-2.25578 0.456,-1.49815 -0.766,-0.85134 -0.867,-0.23575 0.375,-0.96417 0.76,-1.27247 1.842,-0.43927 1.01,-1.30673 0.4,0.69719 1.275,0.0554 0.82,1.19893 0.374,1.86084 0.825,0.35162 0.3,0.96014 0.56,-0.84629 1.107,0.7536 0.08,0.55413 2.228,0.59442 0.864,-0.54506 -1.037,-0.81103 0.218,-0.96921 0.456,-0.1068 -0.054,-1.15257 -1.944,-0.47554 -0.073,0.67401 -2.712,-1.16567 0.638,-0.95108 -0.455,-0.93193 0.588,-0.46043 0.533,1.1556 0.538,0.17127 0.753,-0.72942 0.291,-1.2634 1.341,-0.66092 2.02,1.10321 -0.357,0.71532 1.803,-0.20754 2.234,0.85335 0.552,-0.55211 0.24,-2.09358 0.9,0.008 -0.167,-1.21303 1.798,0.47353 1.157,-0.74857 2.434,-0.41106 0.393,-1.96865 1.792,0.0494 1.204,-1.55053 0.986,0.73446 0.917,-0.0977 1.628,-1.91526 0.167,-1.99081 0.466,-0.66696 -0.435,-0.44229 1.428,-2.15605 0.114,-0.84126 4.307,-2.33034 0.218,-0.45337 -0.722,-0.8997 0,0 0.895,-0.94201 3.155,-1.23418 1.526,-1.44979 2.84,0.31535 0.357,0.72842 1.346,0.68006 0.535,-0.1471 -0.006,-1.36415 0.648,-0.30225 0.16,0.53297 0.508,-0.0584 0.075,-2.24874 0.507,0.38184 0.159,-0.32139 -1.236,-1.23519 0.559,-0.4433 0.085,-1.11328 0.732,-0.1743 0.443,-0.71431 -1.227,-0.23576 1.047,-1.14754 -0.485,-0.90171 2.36,-2.80588 0.526,0.77678 0.502,-0.0484 0.147,1.53845 0.494,-0.0736 -0.389,1.06291 1.368,0.46043 0.226,0.49065 -0.729,0.87552 0.09,0.81103 0.966,0.91279 0.668,-1.2775 2.266,-0.98332 0.549,-1.40949 -0.357,-0.54707 0.48,-0.43524 0.958,0.65387 0.831,-0.0655 0.151,1.01354 0.854,0.34255 1.769,-0.73144 0.759,0.20251 0.102,-1.18784 -0.436,0.22366 -0.462,-0.56319 1.548,-2.06738 -1.19,-0.22065 -0.117,-0.44229 0.567,-0.41005 -0.962,-0.0433 0.074,-1.11933 0.825,-0.33449 1.716,-2.61848 1.439,0.66897 0.07,0.58335 0.3,-1.10523 0.978,0.19445 0.281,-0.72238 1.606,-0.23172 0.055,-0.70626 0.783,0.0282 0.314,-0.63472 -1.354,-1.49613 0.703,0.0796 -0.722,-0.74857 -0.351,0.88962 -0.496,-1.613 0.859,-0.44733 1.309,0.30426 0.977,1.12034 -0.146,-1.19691 0.546,-0.0151 0.07,-0.46345 -0.389,-1.075 0.29,-0.17933 0.427,0.54707 0.246,-0.25893 0.173,0.8866 -0.421,-0.0443 0.039,0.34859 0.752,0.12594 0.315,-1.5183 0.677,0.53297 0.537,-0.85134 -0.212,-0.7133 0.607,-0.7385 1.544,3.04264 0.548,0.10277 -0.365,0.5914 0.838,1.48605 0.717,0.23072 -0.848,-1.56666 0.994,-0.66394 1.74,4.20932 1.457,0.4836 1.827,-0.12392 1.146,1.27348 0.862,-0.0786 0.594,-0.60853 3.787,-0.35967 0.079,-1.65532 0.552,0.34759 0.191,-0.35766 -0.421,-0.35464 0.758,0.1219 -0.468,-0.41105 0.681,0.22467 0.661,-0.61055 -0.289,-0.54001 0.524,-0.63977 -0.534,-1.04074 1.184,0.72439 0.372,-0.88055 1.605,-0.97828 0.451,1.15459 0.524,-0.9279 0.875,0.0564 -0.007,-0.63775 -0.72,0.10075 -0.586,-1.05082 1.452,0.0443 0.08,-0.77376 0.776,0.12392 -0.173,0.70122 0.527,0.52491 0,0 0.878,0.54405 -3.728,4.32417 -0.604,1.85279 -1.844,1.75808 -2.297,3.46075 -4.825,4.53576 -0.023,0.93294 -8.484,4.31511 -3.07,2.10768 -0.901,1.5183 -2.5,2.32631 0,0.73447 -1.373,1.87595 -2.744,2.95298 -12.682,6.47518 -5.007,3.89498 -1.482,1.88201 -0.541,2.01499 -0.477,0.23072 0.151,0.96115 1.163,1.01657 0.89,-0.24886 -0.238,2.48751 -0.903,0.51383 z"},{"id":"ar","n":"Arunachal Pradesh","d":"m 585.539,192.70394 0.586,0.92992 -0.057,0.84731 1.267,1.78327 1.034,-0.0161 1.469,-1.19893 0.621,0.70122 -0.973,2.05429 -1.803,0.26094 -1.561,1.57472 -1.49,0.40803 0.751,0.58737 0.722,1.56062 -0.829,1.21403 0.445,0.75663 1.713,-0.88458 2.06,-2.14496 1.865,-0.12795 1.871,-1.00045 -1,2.04522 0.212,0.68812 0.654,-0.135 0.39,2.08249 1.644,2.52781 -0.628,1.36315 -2.37,0.79894 0.447,1.1959 -1.382,1.22008 -0.568,-0.17128 0.119,0.72339 -1.089,0.0826 -0.606,0.63472 0.991,1.12135 -2.287,1.75808 1.174,0.64984 1.07,-0.19445 0.596,1.18683 0.491,-0.15415 0.742,-1.62811 1.087,0.0222 1.452,-1.06794 1.779,-0.0645 1.81,1.05082 0.488,1.13746 1.63,0.13601 0.971,-0.41912 0.571,0.97526 1.478,0.68611 2.011,-1.27449 1.703,1.68353 2.264,0.54304 2.48,1.80443 -0.774,0.0957 -0.687,0.79693 0.172,1.03369 -0.653,1.00951 1.376,0.16322 0.074,0.74051 0.798,0.35665 -0.776,0.90171 0.229,2.13187 -1.421,0.16321 -0.261,-0.96014 -1.092,0.4846 -3.224,2.75551 -0.127,1.03067 -1.421,0.0191 -1.053,1.83062 -0.752,0.10478 -0.936,1.10422 0.839,2.14798 -0.541,1.59386 5.44,7.69325 -0.53,0.80096 -0.792,-0.43423 -0.775,0.28512 -1.819,-1.3571 -2.282,-0.63271 -0.257,-0.6055 0.558,-0.4161 -0.103,-0.73346 -0.489,-0.1078 -1.243,-1.9344 -1.88,-0.62061 -0.282,0.35867 -1.812,-0.0907 -1.888,1.78025 -1.08,-0.43625 -4.949,0.65185 -4.142,2.0956 -2.098,3.37108 -1.236,0.7657 -1.45,0.001 -1.615,3.12928 -1.202,-0.53397 -1.294,2.09257 -1.649,-0.23475 -2.175,3.08194 -2.644,1.03369 -1.359,-0.7113 0,0 -0.449,-1.15156 0.601,-1.2221 -0.623,-0.25892 -0.136,-1.23016 -0.505,-0.33247 1.033,-0.61155 -0.803,-3.58065 0,0 1.104,0.29923 2.101,-1.75506 2.285,-0.72842 0.041,-1.83365 1.182,-1.30269 1.547,0.92287 4.526,-1.46792 1.134,-0.0584 0.701,0.73547 0.261,-0.68006 2.344,-1.79536 -0.85,-1.59789 -0.204,0.269 -0.38,-0.49468 -0.692,0.0443 -0.498,0.87753 -0.092,-0.89868 -0.445,0.63673 -0.377,-0.31131 0.842,-1.79435 -0.173,-1.11329 -0.868,-0.31635 -0.328,-0.86141 -0.776,-0.4836 0.3,-0.60551 -0.482,-0.55311 0.377,-0.37278 -0.801,-1.01958 0.62,-0.25893 -0.153,-0.38386 0.893,-1.21 2.18,-1.85077 1.05,-1.92936 -3.173,-0.21057 -4.587,0.46547 -1.901,1.80443 -2.755,0.94402 -1.42,-0.69114 -5.971,2.28601 -3.568,0.83622 -0.449,0.85234 -0.922,0.12896 -0.825,0.74756 -1.393,-0.0151 -0.144,0.4161 -4.663,2.17518 -0.602,-1.07399 -1.329,0.62364 -1.455,-0.65185 -0.46,0.25893 -0.498,-1.12638 -0.86,0.7123 0.949,1.26441 0.054,0.82413 -2.132,1.05283 -2.016,2.70614 -2.185,1.62509 -3.313,3.71767 0.569,0.42012 0.2,1.04478 -1.31,0.29922 -2.023,2.14799 -3.903,0.7657 -2.96,-0.58133 -6.879,1.09213 -2.126,-1.1153 -0.023,-0.48058 -0.926,-0.54203 -4.469,-0.72641 -0.416,0.4705 0.133,0.73145 -1.26,0.60248 -2.63,-0.0333 -1.253,0.87149 -0.977,-0.21863 -1.605,0.7788 -3.528,0.2025 0,0 -0.095,-2.67994 -1.456,-1.34501 -0.218,-2.2981 0.97,-1.44576 -0.63,-1.01555 1.299,-0.0584 0.397,-0.43524 -1.294,-0.93596 -0.091,-1.72181 -0.748,-1.88201 -1.661,0.45237 -1.599,-0.50778 -2.993,0.27706 -0.627,-0.7657 -0.893,0.42617 -1.688,-2.1369 0.196,-0.78786 -0.385,-0.59442 1.382,-1.71879 0.332,-1.40345 -0.24,-0.84529 -0.614,-0.47453 -0.698,0.13098 -0.451,-0.9541 2.47,-0.0645 0.997,1.06694 2.4,0.0695 0.761,1.74095 1.218,0.51785 1.363,-1.30168 1.498,0.25792 3.244,-2.36863 1.123,0.0252 1.088,1.89006 1.336,-0.39796 0.566,-0.64177 1.006,0.44632 0.972,-0.90675 1.243,0.48561 0.928,-1.34098 1.343,-0.53598 1.471,-2.12078 -1.602,-1.74398 0.503,-1.49815 2.358,-1.81954 0.561,0.71935 1.441,-0.77577 1.45,-1.36213 0.75,0.73849 0.699,-0.76973 -0.212,-0.9551 4.089,-0.72742 0.263,-1.59688 -1.023,-0.93697 1.953,-1.54752 0.614,-1.46691 -0.113,-0.79593 0.582,-0.20955 0.193,-0.76167 2.276,-0.85738 0.598,0.53599 0.354,-0.7254 0.895,0.60047 1.805,0.0272 2.334,-0.75462 0.913,0.4967 1.441,-0.93093 1.719,0.85234 1.576,-2.48247 -0.338,-0.54505 0.202,-1.03067 3.354,-2.71823 1.247,-3.10309 1.528,-1.53845 1.448,-0.10679 0.322,-0.90373 1.233,-0.88055 2.652,-0.0504 1.472,-2.87943 1.735,1.06593 1.388,1.52031 0.432,1.83869 1.545,-0.47252 3.161,1.2896 -0.529,-1.01858 2.111,0.70222 0.489,0.66092 2.7,0.15415 0.33,1.25332 3.007,0.56521 0.925,-0.0685 0.6,-0.8201 0.279,-1.66137 1.057,0.28009 -0.191,-2.05127 1.007,-0.0957 0.271,-1.05485 0.823,0.28915 2.922,-2.56408 0.394,0.4826 1.766,-1.32688 1.597,0.21158 2.584,-1.94347 z"},{"id":"as","n":"Assam","d":"m 453.917,283.49453 0.206,1.29161 -0.521,0.29318 0,0 0.315,-1.58479 z m 46.843,-31.55783 3.527,-0.20351 1.605,-0.7788 0.977,0.21863 1.253,-0.87149 2.63,0.0343 1.261,-0.60248 -0.133,-0.73145 0.415,-0.4705 4.47,0.72641 0.926,0.54203 0.023,0.48058 2.126,1.1153 6.879,-1.09213 2.96,0.58133 3.902,-0.7657 2.023,-2.14799 1.31,-0.29922 -0.199,-1.04478 -0.569,-0.42012 3.313,-3.71767 2.186,-1.62408 2.016,-2.70614 2.132,-1.05384 -0.054,-0.82413 -0.949,-1.26441 0.86,-0.7123 0.498,1.12638 0.46,-0.25893 1.455,0.65185 1.329,-0.62364 0.602,1.07399 4.663,-2.17518 0.145,-0.41711 1.393,0.0161 0.825,-0.74756 0.922,-0.12896 0.449,-0.85133 3.567,-0.83723 5.972,-2.28601 1.42,0.69114 2.755,-0.94402 1.9,-1.80443 4.588,-0.46547 3.173,0.21057 -1.05,1.92936 -2.181,1.85077 -0.893,1.21101 0.152,0.38285 -0.619,0.25893 0.801,1.01958 -0.377,0.37278 0.481,0.55311 -0.3,0.60652 0.776,0.48259 0.328,0.86141 0.867,0.31635 0.174,1.11329 -0.843,1.79334 0.377,0.31132 0.445,-0.63674 0.092,0.89869 0.498,-0.87753 0.692,-0.0443 0.38,0.49468 0.204,-0.269 0.85,1.59789 -2.344,1.79536 -0.261,0.68106 -0.701,-0.73547 -1.134,0.0584 -4.526,1.46893 -1.547,-0.92287 -1.182,1.30269 -0.041,1.83365 -2.285,0.72842 -2.102,1.75506 -1.104,-0.29923 0,0 -1.789,1.79032 -1.856,0.97727 -0.747,0.16826 -1.204,-0.79693 -0.878,0.46244 -1.759,2.97211 -2.42,1.72585 -1.22,0.32844 -0.506,-0.48461 -0.617,1.13344 -0.62,-0.46647 -1.614,0.96518 -0.114,0.807 -1.143,0.49569 -0.177,1.92432 -1.012,0.55513 -0.725,1.07097 -0.474,-0.41811 -0.086,-1.95454 -0.273,0.12392 -1.888,2.30515 -0.23,2.72327 -1.413,0.4171 -2.16,3.58165 -0.287,2.35049 -0.759,1.52434 0.514,2.04522 -1.33,0.74656 -0.694,0.97324 -0.846,-0.3899 -0.974,1.12537 -0.334,-0.74454 0.388,-1.478 -0.53,-1.31377 -0.443,0.69215 -1.344,0.62868 0.373,1.41755 -2.768,2.04622 -1.536,2.42706 -1.515,0.58334 -2.005,1.96865 1.343,1.9213 1.381,0.68409 0.342,1.27247 -0.551,0.82816 0.463,0.81003 0,0 -1.785,1.46994 -1.108,3.47788 -0.652,1.10824 -0.763,-0.0393 -0.405,0.71431 0.284,1.56062 -0.47,0.28915 0.278,0.46244 -0.506,0.96014 -0.668,0.48159 0.004,1.04477 -0.93,0.4967 -0.634,-0.69417 -0.27,0.23273 -0.054,1.56767 -0.656,0.72842 0.604,0.80801 -0.613,1.8266 0.661,0.29217 -0.961,0.2015 0.242,0.31635 -0.772,1.478 0.071,1.97772 -0.81,0.18235 0,0 -1.356,0.17833 -0.506,-0.39998 -0.133,0.42517 -0.886,-0.11586 -0.71,0.50072 -1.334,-3.29653 -1.561,3.82547 -1.391,0.50979 -0.266,1.82559 -1.275,0.17127 -0.4,1.57472 -0.956,0.3496 -0.104,0.47957 -0.927,-0.25389 -0.298,-2.31624 -2.632,0.0312 0,0 -1.754,0.0564 1.249,-2.99328 -0.867,-1.86689 -0.002,-1.0075 0,0 0.417,-3.52825 0.991,-1.83365 -1.209,-3.75796 1.212,-0.48259 1.948,1.62006 0.855,-0.0504 0.353,-0.58133 0.893,0.0746 0.271,-0.70122 -0.323,-1.1556 -0.432,0.27505 -0.348,-0.25389 0.453,-0.0846 -0.275,-0.44128 -0.672,0.0826 -0.054,-1.3712 0,0 0.782,-0.12292 0.44,-1.64222 1.228,0.19546 -0.383,-0.93597 2.03,0.51685 0.947,-1.37523 2.879,-0.9803 -0.832,-0.69517 0.576,-0.83119 -0.163,-1.09817 -0.499,-0.0635 -0.492,-1.06795 -0.396,0.14609 -0.929,-0.97828 -0.286,0.15717 -0.122,-0.58032 -0.945,0.43625 -0.229,-1.28053 -0.643,0.0977 1.617,-1.6261 0.184,-1.27348 -1.065,0.80902 -0.629,-0.0705 -0.312,-1.19893 -1.171,-0.25389 -0.759,-1.3853 -0.697,-0.19848 0.021,-0.94201 -1.007,-0.51483 -1.078,0.65991 -2.189,0.20956 -1.429,1.03168 -0.159,-3.28041 0.56,-1.33897 0.955,-0.85939 -1.294,-0.11083 -0.153,-0.76973 2.951,-3.13533 -1.176,0.38688 -1.316,-0.39594 -0.945,0.78484 -1.681,0.30527 -1.293,-0.19143 -1.443,0.96922 -1.088,-1.22915 0.118,-1.06392 -1.183,-0.49065 -1.843,1.39035 -0.231,2.45426 -1.065,1.13545 -1.218,-0.80499 0.562,-0.58133 -0.122,-1.34299 -1.179,-0.24986 -1.553,2.62252 0.622,-0.0685 -1.185,1.2231 0.691,0.0876 0.459,-0.51785 -0.09,0.3909 -1.696,0.74253 -0.534,-0.31938 -1.786,0.37076 -1.213,2.14093 -1.083,0.54707 -0.668,-0.14306 -0.253,-1.0891 0.347,-1.92735 -2.788,0.90071 -0.28,-0.19848 0.6,-0.55312 -0.616,0.0887 -1.012,0.61861 0.596,-1.53341 -1.293,0.0201 -0.518,-1.40849 -0.562,0.10277 0.067,0.69618 -0.756,-0.89667 -0.968,0.31635 -0.563,-0.32542 -0.666,1.02362 -0.785,-0.1612 0.144,-0.98231 -1.284,0.15213 -1.282,1.21101 -0.383,-0.31232 0.471,-0.58737 -0.975,-0.52189 -1.463,1.48203 0.458,-1.44173 -1.196,-1.33493 -1.019,0.61155 -0.673,-0.58636 -0.66,0.0897 -0.851,0.83925 -2.969,0.69819 -1.337,-0.39191 -2.385,1.92633 0.36,0.30628 -0.285,0.43625 -1.334,0.52087 0.223,1.16568 -0.455,0.69618 -0.855,0.22265 2.61,3.09101 -3.081,1.34803 0,0 0.316,-1.99082 -1.059,-2.03917 0.187,-1.1828 -0.608,-1.13444 1.588,-2.87439 -0.814,-0.14508 -0.209,-0.40804 0.71,-0.28411 -0.75,-0.80096 0.004,0.68711 -0.352,-0.0907 -0.396,-1.27147 -0.547,0.0574 0.534,-0.4836 -0.124,-0.66595 -0.805,-0.53498 0.242,-0.4302 -0.414,-0.6579 -0.673,-0.24381 0,0 0.322,-0.20956 -0.823,-0.32946 0.778,-0.54304 -0.728,-0.11586 0.659,-0.49065 -0.501,-0.74051 0.427,0.269 0.257,-0.2962 -0.411,-0.81003 0.854,0.38285 -0.17,-0.7526 0.635,-0.22064 0.024,-0.5239 1.576,-0.73044 -0.219,-0.42818 -0.409,0.14709 0.907,-1.48505 -0.376,-0.65386 0.195,-2.11273 0.325,-0.1491 -0.429,-0.91884 0.404,-0.61256 -0.406,-1.27448 0,0 0.113,-0.77981 1.997,0.32442 3.941,-0.74555 0.893,-0.36874 -0.098,-0.91985 0.645,-1.03369 1.814,0.12896 1.121,-1.12638 1.144,-0.13601 3.145,2.37164 3.189,0.78585 7.153,-0.27908 0.893,-0.94704 3.469,0.34758 1.549,0.59543 1.508,-1.31377 1.768,1.076 2.742,-0.74151 1.329,0.38083 2.4,-1.10422 1.169,-1.45784 0.826,-0.0494 1.849,1.36113 1.255,0.25187 0.909,-0.31635 0.403,-0.77477 z"},{"id":"br","n":"Bihar","d":"m 416.975,260.26064 0.017,0.0796 0,0 -0.017,-0.0796 z m -83.434,-22.94171 0.695,-0.0735 -0.041,0.73144 1.192,0.38487 0.057,0.63976 0.955,-0.22568 0.83,1.60091 6.826,1.08608 1.487,2.91268 -0.348,2.81293 -0.661,1.13545 2.388,1.05082 0.332,-0.35061 0.438,0.51785 0.757,-0.55916 1.293,1.17071 1.482,0.21964 0.336,0.47654 -0.225,0.56521 1.939,0.68913 -0.796,0.73547 3.627,-0.26296 -0.389,1.28557 0.694,1.2503 2.597,0.40602 1.534,-1.16869 0.964,0.21661 3.789,-2.11574 2.095,1.79334 -0.044,3.3187 1.783,1.21504 0.701,-0.16423 -0.025,0.96418 2.057,-1.05082 0.256,-0.88761 1.427,-0.36068 2.304,0.88559 -0.049,0.52692 1.174,-0.19243 0.525,0.6176 0.731,-0.67301 1.564,-0.0584 4.5,1.90417 0.598,0.96619 3.364,1.75405 0.716,-0.85335 1.425,0.46244 1.27,-0.53901 -0.049,-0.56419 0.799,-0.0826 0.06,-0.63774 1.729,-0.35867 0.619,-1.29363 0.564,0.0353 0.411,3.17563 1.489,1.08205 1.961,-0.16522 0.202,0.87249 0.975,0.0584 0.597,0.55211 0.584,-1.41049 2.046,-0.75664 2.918,1.39237 0.961,-0.2952 0.542,-0.9813 1.171,0.64681 0.685,-0.1078 0.488,-1.33091 1.234,0.76671 0.826,-1.17676 0.81,1.60394 1.357,0.60248 0.13,0.64379 0.674,0.002 0.097,-0.63473 1.261,-1.07097 0.183,-2.30011 0,0 0.822,0.57729 0.479,-0.6186 1.318,-0.34255 0.045,0.46043 -1.138,0.97929 0.309,0.43523 0.68,-0.0997 0.058,0.68208 0.814,0.59442 -0.784,0.65084 0.15,0.43524 0.627,-0.13601 0.509,0.63775 -1.625,1.69058 -1.461,0.67502 -1.563,1.80241 -0.678,-0.0463 -0.51,0.8604 -1.026,-0.25994 0.085,1.65028 -0.633,-0.0725 -0.142,0.3617 -0.381,-0.51483 -1.482,1.08608 -0.255,2.54393 -0.548,0.54405 0.399,0.94805 1.843,0.45942 -0.576,0.54002 0.568,0.32139 -0.252,1.04981 0.71,-0.0363 0.599,1.08709 1.834,0.79391 -0.272,1.25131 0.392,0.0927 -0.696,1.06794 0.308,1.16769 0.776,0.76268 -0.051,0.54405 -0.896,-0.13098 -0.42,-0.56319 -0.068,0.37983 -0.368,-0.19949 -0.013,-0.51583 -1.256,-0.26498 -0.566,0.74152 -0.414,-0.27202 -0.33,1.17575 -0.62,0.0191 -0.526,0.70625 -0.572,-0.2428 -0.466,0.91984 0.139,0.62868 0.484,0.13299 -0.102,0.92387 1.518,1.26844 -0.705,1.0075 0.29,0.81305 -1.027,-0.49267 0,0 -0.09,-0.59543 -1.581,-0.23676 -0.495,-1.24627 -1.616,-0.0292 -0.562,-0.85839 -0.684,0.40502 -0.161,1.14451 -1.219,-0.31434 0.297,0.75865 -0.482,0.50073 -0.011,1.07096 -1.682,-0.76166 -0.459,0.52087 -0.972,-0.41811 -0.678,3.10108 -0.849,-0.38386 -0.82,0.3768 -1.352,1.51125 0.237,3.20787 -0.149,0.62868 -0.765,0.0665 -0.752,0.76973 0.379,0.48058 -0.967,4.49545 -2.52,-0.83219 -0.67,1.29866 0.273,1.10422 -0.728,-0.65991 -0.456,0.38889 -0.368,-0.41005 -0.769,0.0846 0.115,-0.69014 -0.601,-0.58334 -0.55,0.0413 -0.403,0.97324 -1.323,0.35061 -1.37,-1.02563 -1.177,1.61602 -0.858,0.39897 -0.358,2.1369 -0.477,0.0715 -0.285,1.22612 -0.767,-0.24281 -1.357,-1.48606 -1.499,-0.42214 0.697,-1.07097 -0.176,-1.14754 0.394,-0.59543 -1.229,0.18941 -0.979,-0.82816 -0.469,0.61357 -1.291,-0.42416 -0.186,-2.34545 -0.793,-0.94906 -0.994,0.11485 0.241,-0.88357 -2.099,1.09615 -1.519,-1.57472 -2.104,0.0312 -0.848,-0.54808 -0.84,2.52277 -0.986,0.60853 0.317,2.42605 -1.845,-0.48662 -0.173,0.87249 -0.659,-10e-4 -0.388,0.93898 -0.666,-0.6045 -4.27,0.55413 -0.012,0.67905 -2.748,0.79189 0.392,0.76973 -1.674,1.15761 -0.502,-0.17429 0.224,-1.22411 -0.479,0.57024 -1.316,0.0665 -0.458,0.83521 -1.476,0.0887 -0.374,-2.08955 -0.958,0.23677 -0.037,-1.35912 -0.781,-0.41408 -2.437,1.68554 -0.433,1.44274 -1.796,-0.4292 -0.141,0.65387 -0.925,0.17732 0.083,0.8473 -0.669,1.20598 -0.817,-1.18784 -0.776,0.16724 0.106,-0.63976 -0.844,-0.70323 -0.97,-0.14105 -0.436,-0.63674 0.321,-0.17832 -0.779,-0.45237 0.021,-0.69014 0.674,-0.50677 -0.699,-1.45784 -0.497,0.0403 0.228,0.28411 -0.48,0.48763 -0.464,-0.51685 -0.366,0.41509 -0.611,-0.46546 -0.323,0.18941 0.134,0.84629 -0.695,-0.68912 -0.126,0.81808 -0.633,0.54002 -1.319,-3.01745 -1.142,-0.59442 -1.334,2.07846 -1.266,0.34658 -3.168,0.64379 -4.574,-0.50878 0,0 0.904,-2.28702 -0.918,-0.58838 0.339,-0.68107 -0.69,-0.56722 -0.019,-0.7395 -0.56,0.10478 -1.389,-1.17575 0.075,-1.12941 -0.762,-0.86745 -0.212,-3.23507 -0.538,-0.15818 0.82,-2.47542 -0.461,-1.32486 0.299,-0.40703 0.809,-0.18739 0.44,-0.9803 1.068,-0.0625 1.657,-1.52334 0.517,0.22064 1.219,-0.49568 0.583,-0.89265 0.812,-0.0776 -0.288,-0.16523 0.405,-0.41106 0.197,0.23072 0.596,-0.56723 0.616,0.52693 0.784,-0.53599 -0.104,-0.47957 0.921,-0.12292 -0.589,-0.67401 0.856,-0.18135 1.38,-1.97066 3.338,-1.83869 -0.144,-1.35105 0.519,-0.5773 1.126,-0.24683 0.965,0.64177 0.18,0.78585 1.731,0.18941 -0.042,-0.36371 0.732,0.1209 0.267,-1.69058 1.019,-0.0957 0.458,1.14552 0.982,-0.3496 0.829,0.85235 0.758,-0.15113 0.236,-0.9813 -0.094,0.78383 0.438,0.20452 0.069,-1.21907 1.569,0.1884 -0.629,-0.7526 0.412,-0.77879 -1.334,-1.01153 -0.618,0.0746 0.035,-1.01153 -2.205,-0.34255 -0.314,-0.90775 -1.191,-0.65286 -1.152,0.28814 -1.979,-1.2503 -0.745,0.21157 0.021,-0.7929 -1.595,-1.65934 -0.879,-0.0736 -0.647,-1.0619 -0.139,-2.23362 1.42,0.45538 0.704,-0.95208 0.97,0.37479 0.469,-1.66439 -0.217,-1.33291 -2.079,-0.24583 -1.278,-1.49916 -0.607,0.32441 -1.667,-0.36672 -0.002,-1.58983 1.263,0.22265 0.243,-0.54707 1.541,-0.27102 0.728,-1.31679 -0.016,-1.01455 3.986,1.02059 2.977,-0.65185 -0.255,-1.03369 -1.603,-0.30628 -0.578,-1.62006 -1.061,0.5632 -0.28,-0.2408 -0.196,-0.41307 0.579,-1.21303 -0.234,-1.2634 -0.667,-0.2015 -0.844,0.85738 -0.78,-0.4977 0.192,-0.75059 -0.842,-0.31131 -0.222,0.55714 -0.796,-0.34255 -0.091,-0.94402 -0.477,-0.2559 0.455,-0.45237 -0.122,-1.9485 -1.048,-0.56319 0.627,-0.63271 -1.702,0.0584 0.824,-2.53285 -0.509,-0.81708 -1.183,-0.57528 0.58,-1.05586 -0.188,-0.49972 -1.299,0.33348 -0.538,-0.27303 0.619,-0.66595 0,0 1.045,-0.78686 -0.694,-0.18034 -0.104,-0.86443 1.318,-0.49368 2.013,0.37278 1.427,-1.31982 0.048,-0.64682 0.423,0.0826 z"},{"id":"ch","n":"Chandigarh","d":"m 180.729,161.12496 -0.533,0.403 -1.425,-0.64883 -0.746,-1.56565 1.438,-0.95209 0.208,0.53801 0.562,-0.21359 -0.063,0.46949 0.734,0.0665 0,0 z"},{"id":"ct","n":"Chhattisgarh","d":"m 316.874,316.83966 2.131,0.404 0.466,0.94806 1.238,0.32743 0.755,2.9832 0.698,0.31736 -0.313,0.49166 2.81,0.97022 0.711,1.51024 -0.307,1.65431 1.259,1.90115 3.357,0.8342 0.055,-1.35911 1.447,-0.22669 0.328,2.015 -1.113,2.03212 -0.077,1.69562 0.852,0.64882 0.772,-0.4846 0.562,1.00649 -0.765,4.37153 2.004,1.29765 0.388,2.67994 0.878,-1.36314 0.569,1.07702 1.137,-0.28311 0.15,0.62868 1.925,-0.31434 0.387,0.82715 -0.401,1.69058 -0.845,0.11284 -0.926,2.18728 -0.65,0.009 -0.603,0.6327 -0.1,1.50621 -1.481,0.78383 -1.455,-0.0484 -1.577,1.52132 -0.053,1.10624 0,0 -0.469,-0.0272 -0.084,0.45035 1.371,0.86444 -0.782,2.18727 -2.997,0.54204 -2.266,2.28802 -1.252,-0.0605 -0.989,0.47353 -1.813,2.73434 0.862,0.86746 -1.297,0.22971 -0.068,2.07746 0.381,0.70827 0.987,0.48259 -0.606,0.88055 0.272,0.63774 -1.116,0.26397 0.112,0.85839 -0.954,-0.46547 -0.498,0.71835 0.355,0.92992 -1.348,1.50218 1.357,1.11429 -0.666,0.45942 -0.241,-0.9944 -1.267,0.82413 -0.965,2.64266 0.327,1.16165 0.911,1.00346 0.186,1.14855 -0.583,0.19143 -2.193,-0.78988 -0.333,1.41049 0.428,0.60148 -1.177,0.57327 -0.591,2.80285 -1.471,0.77477 -1.659,-0.40099 -1.77,-1.27247 -1.607,0.59443 -1.398,-0.21359 -0.495,0.43322 -0.765,-0.46042 -2.435,0.23273 0.19,1.06895 -0.747,0.68913 0.271,0.77678 -1.452,2.1369 -1.408,0.85234 -0.558,1.7873 -0.911,-0.0594 -0.295,-0.807 -1.148,-0.48058 -0.24,2.81192 0.693,3.01343 -0.925,1.5727 1.182,0.98533 0.159,1.28255 0.46,-0.46446 0.4,1.06291 -0.741,2.01902 0.742,1.17474 -0.505,0.43423 0.178,1.36919 -0.726,1.28859 0.25,1.89712 4.343,1.65028 0.7,-0.32139 1.585,0.21862 -0.146,2.16209 0.356,0.50174 -0.31,0.88659 -1.193,0.12594 -1.27,1.21101 -0.289,-1.14451 0.466,-0.93899 -3.164,-0.85839 -1.121,0.47352 -1.033,1.1546 -2.278,-3.74789 -1.092,0.44632 -2.524,-1.60293 -0.701,0.88962 -1.739,-2.05832 -1.566,1.478 -0.612,1.91828 0.258,0.93697 2.318,1.18784 0.414,1.31478 1.668,0.2821 -0.466,1.76312 0.179,3.68039 -0.496,0.81808 1.458,-0.17832 0.571,1.91122 1.334,0.14004 -0.35,1.14754 -0.534,0.0897 0.886,0.93798 -0.658,1.20396 0.566,2.36761 -0.398,0.71835 0.837,0.19948 0.259,0.59745 -0.377,0.67301 0.649,1.01253 0.302,2.30818 -1.398,0.33549 -0.243,2.3112 -0.671,0.73749 -0.998,0.0403 -0.059,0.9682 -0.939,-0.14911 -1.383,0.62465 -0.424,1.36717 -1.299,-0.47654 0.063,0.64983 1.385,0.75865 -0.16,0.60954 -0.801,-0.11284 -0.247,0.79189 -0.814,0.33952 -2.006,2.24874 -0.36,1.45684 -1.818,0.134 0.013,0.62263 -1.367,0.21661 -1.37,0.93093 -0.485,1.66237 0.373,0.58435 -0.292,1.43165 -0.728,1.40848 0.072,1.2896 -0.839,2.07242 -0.908,-0.20251 -0.186,1.72987 0,0 -2.741,-0.1219 -1.977,-0.89164 -1.8,1.46087 -0.861,-0.0756 -1.852,-6.41876 0.622,-1.9213 -2.338,0.78182 -0.289,-1.43266 0.404,-0.21259 -0.794,-0.5924 -0.663,1.49714 -1.326,-0.1199 -0.027,-1.03973 1.148,-0.77779 -0.911,-1.06291 -0.593,-1.78226 0.215,-0.57629 -0.744,-0.2287 0.165,-0.36875 -1.007,-0.80096 -0.379,-1.02966 -3.124,-2.41598 -2.964,0.92186 -1.556,-2.91065 0,0 -0.531,-0.92489 0.72,-0.11284 1.506,-1.30873 -1.692,-2.32329 0.001,-1.29766 1.139,-1.94145 0.057,-1.47799 1.294,-1.05385 -0.07,-1.11328 1.124,-0.48662 0.808,-1.64424 1.931,-1.46288 0.885,2.0825 1.293,-0.4292 0.349,0.95511 1.27,-0.0725 2.005,-1.64625 -1.194,-1.46289 2.179,-0.86745 -0.272,-1.18683 -0.705,-0.22467 -0.372,-0.74454 -1.281,-0.12594 -0.951,-0.89164 -1.343,-0.0866 0.188,-1.78025 -2.641,-1.83465 0.058,-0.99541 -1.534,-0.11989 0.187,1.16467 -0.537,-0.4564 -1.209,-0.0373 0.06,-0.4836 0.714,0.13299 1.378,-1.3037 -0.31,-0.672 -1.57,-0.15616 -0.029,-0.59241 0.783,-0.45035 0.77,0.55513 0.835,-0.0685 0.527,-1.25635 0.013,-1.75203 -0.121,-0.98534 -0.887,-0.64882 -2.181,-0.11486 -0.164,-0.41912 0.586,-0.61256 -0.65,-1.15056 2.677,-0.62364 0.654,-0.83219 1.585,-0.59946 -0.665,-1.38531 0.76,-4.66169 -1.151,-0.19142 -1.16,0.61155 -0.635,-0.71633 0.545,-0.84126 1.518,-0.64984 -0.724,-1.83263 -0.077,-3.78013 -1.806,0.0403 -0.667,-1.73995 0.495,-0.60853 -0.294,-1.3581 0.502,-1.70267 3.726,-1.73894 0.788,-1.08205 -0.343,-0.73145 0,0 1.542,-3.18167 -0.439,-2.58625 0.194,-2.82099 0.512,-1.04175 1.428,0.23676 0.429,-1.29463 0.102,-2.956 -0.379,-0.47856 0.572,-0.0927 1.362,-3.57964 0.831,0.13904 0.27,1.2372 0.747,-0.0715 0.096,-0.80096 -0.688,-0.40199 0.941,-0.40904 0.076,-2.18526 1.366,-0.39696 0.61,-1.08003 -0.08,-3.32575 1.467,-1.11329 0.802,0.8735 1.195,-1.08507 0.596,0.40199 0.397,-0.96619 1.169,0.43121 0.373,1.45281 0.583,-0.86141 0.494,0.27001 -0.209,-0.60349 0.875,0.0151 0.821,-1.05988 2.025,0.0222 0.163,-0.57427 0.526,-0.10579 0.164,-1.43165 1.057,-0.40099 0.333,-0.60349 0.368,0.63976 0.465,-0.35363 -0.338,-1.42964 0.789,-0.91279 -0.49,-1.53945 0.178,-0.89164 1.821,-0.39595 0.076,-0.54908 1.68,-0.95914 -0.456,-1.91021 0.411,-0.83925 1.8,-0.0524 0.901,-0.83723 1.021,0.29721 0.736,-0.86644 -0.18,-1.95959 0.984,-1.29866 -0.075,-0.93294 -1.006,-0.83219 -0.564,0.13702 -0.259,-0.95511 -1.105,0.45237 -0.653,-0.22971 0.031,-0.81205 -0.835,0.23677 -1.251,-2.72025 -1.867,0.47453 -0.472,-0.78887 -1.436,-0.49468 -0.899,1.00851 -0.807,-0.1884 -0.551,0.94301 -0.443,-0.37781 -0.028,-0.99742 -0.599,-0.10176 -0.154,-0.77073 0.69,-0.26094 0.221,-1.39539 0.625,0.0151 0.925,-1.3984 -0.277,-0.74656 -0.72,-0.39292 -0.191,-1.36818 -0.672,-0.52491 0.253,-1.22209 1.069,-0.42718 1.285,1.52837 -0.082,0.42517 1.331,0.65487 1.471,-0.28512 1.33,-1.11631 0.717,0.46144 1.047,-0.23576 0.935,0.97627 2.449,0.0141 0.869,-0.75764 -0.097,0.48259 0.563,0.57428 0.61,-0.34356 1.527,0.41811 2.758,-0.17732 1.177,0.62264 0.592,-0.2277 -0.359,-0.6861 1.227,0.0282 1.383,-0.77175 0.094,-1.17776 1.917,-0.33046 1.249,-0.93596 0,0 2.743,1.99988 3.095,-0.0524 2.154,-0.98533 0.555,-1.56666 1.256,-0.77779 0.272,-1.14049 z"},{"id":"dn","n":"Dadra and Nagar Haveli","d":"m 105.295,406.93205 -0.637,1.54248 -0.97,-0.70122 -1.651,-0.33046 -0.164,0.70122 -0.892,-0.9541 0.152,-0.54808 -0.591,0.48561 -0.336,-0.39191 0.282,-0.90474 -0.34,-0.91682 0,0 -0.959,-1.48303 0.447,-0.32946 0.798,0.48562 0.133,-0.4564 0.629,0.0262 -0.014,-0.5914 0.51,0.58737 0.132,-0.7123 0.846,-0.0856 0.345,-0.75764 0.115,1.24628 1.016,-0.27304 0.365,0.68611 -0.432,-0.0897 -1,1.30471 -0.703,0.0514 0.117,1.63618 0.231,-0.38688 0.658,0.38486 0.527,-0.36068 -0.091,-0.76268 1.343,0.2146 0.385,0.38486 -0.677,0.89768 z"},{"id":"dd","n":"Daman and Diu","d":"m 52.071,392.57824 0.11,-1.80846 1.311,-3.27739 0.615,0.65387 1.569,-0.2156 0.858,0.56822 0.278,1.33494 -1.744,0.77476 1.659,0.59241 -0.049,0.67603 -0.554,-0.008 -0.002,0.68208 -0.47,0.0121 0.915,1.21907 0,0 -0.379,-0.20049 0.07,0.31635 -1.076,0.30426 -3.111,-1.62408 z"},{"id":"dl","n":"Delhi","d":"m 188.413,205.10421 0.637,0.75563 -0.427,0.95813 0.581,0.18336 1.261,1.79838 0.807,-0.0816 -0.257,1.70468 0.523,0.85436 -0.887,1.00649 0.919,1.37926 0,0 -1.99,0.58233 -0.354,0.49166 0.312,0.83824 -1.567,0.48662 -0.994,-0.81003 -0.222,-1.22814 -0.737,-0.63069 -0.496,0.1209 -0.894,-0.65789 -0.011,0.67703 -0.776,-0.31333 -1.865,0.44129 -0.874,-1.14452 -0.055,-0.82212 0.415,-0.0222 0.484,-1.08206 1.171,-0.001 -0.343,-0.46849 0.776,-1.15056 -0.257,-2.76054 1.868,-0.38487 0.927,-1.14451 1.104,0.45841 0.223,0.56823 z"},{"id":"ga","n":"Goa","d":"m 115.005,503.84721 3.2,-0.29117 0.68,-1.30068 0.355,1.0478 1.317,0.17128 0.5,2.11675 0.616,0.72237 0.611,0.14307 2.054,-0.9944 0,0 0.993,-0.0383 0.35,-0.62968 0.483,0.69517 0.384,-0.38083 0.496,0.26799 0.278,0.97123 -0.298,0.95107 0.69,0.86645 -0.647,0.79391 0.548,1.00951 0.003,1.18482 0.957,0.46445 0.278,1.61603 -1.761,0.7667 1.029,0.74857 0.318,0.85033 -0.676,0.88761 -0.235,1.02664 0.502,1.21604 -0.851,1.06594 0.176,0.52289 -1.22,0.98231 -0.831,-0.64279 0.068,0.9128 -0.754,-0.24986 -0.879,0.538 0,0 -1.14,-0.49468 0.221,-0.86141 -1.814,-2.3384 -1.151,-0.39192 0.768,-1.34501 -1.122,-4.03704 -0.448,-0.8332 -0.681,0.21158 -1.221,-1.08608 1.971,0.2962 0.418,-0.39393 -1,-0.80902 -1.285,-0.20553 0.372,-0.7254 -0.854,0.006 -0.599,-2.60438 -1.169,-2.39986 z"},{"id":"gj","n":"Gujarat","d":"m 30.172,354.32358 0.616,0.71129 -0.43,0.49065 -1.012,-0.69215 0.826,-0.50979 z m -10.275,-0.41106 0.209,0.32744 -1.297,0.95813 0.18,-0.91985 0.908,-0.36572 z m 18.259,-2.62352 0.378,0.57427 -1.448,0.4161 0.151,-0.64379 0.919,-0.34658 z m -30.371,-16.4091 1.128,0.39292 0.058,0.57125 -0.89,0.24079 0.035,0.36069 -0.75,-0.59644 0.622,-0.2287 -0.203,-0.74051 z m 0.645,-1.3843 0.605,0.46344 -0.012,0.60349 -0.832,-0.5652 -0.204,-0.4564 0.443,-0.0453 z m -2.432,-2.42404 0.461,0.55916 -0.233,1.21302 -0.535,-0.34355 0.076,-0.81305 -0.843,0.76267 -0.186,-0.27303 1.26,-1.10522 z m 0.194,-2.66282 -0.018,0.81406 -1.064,1.22612 0.105,-1.13141 0.977,-0.90877 z m -0.542,-0.64177 0.215,0.54606 -0.546,0.33046 -0.122,-0.68006 0.453,-0.19646 z m -2.046,-4.12873 0.826,0.46446 0.593,-0.22971 -0.75,3.21895 -1.582,1.62812 -0.849,-0.19646 0.384,-0.19042 -0.407,-0.39494 -0.651,0.2549 0.169,0.35665 -0.60400002,0.0192 0.099,-0.38789 L 0.244,328.4158 0,327.77906 l 0.384,-0.53297 1.36,-0.0453 1.256,-1.69864 0.604,-1.86387 z m -0.816,0.14307 0.101,1.47901 -0.926,0.66595 -0.006,-1.94951 0.831,-0.19545 z m 3.706,-0.73547 0.425,1.75002 -1.663,0.3496 0.401,-0.79491 -0.181,-0.74454 1.018,-0.56017 z m -2.33,-0.72641 0.573,0.0151 0.292,1.1818 -1.24,-0.0836 -0.146,-0.52491 0.521,-0.58838 z m 1.187,-1.66438 0.003,1.48605 -1.355,-0.14105 -0.57,0.70122 0.06,-1.13645 1.862,-0.90977 z m 1.897,-0.0554 0.468,0.47655 0.559,0.13803 -1.35,1.24526 -0.547,-0.22366 0.057,-0.49871 0.92,-0.68006 -0.107,-0.45741 z m -1.056,-1.2634 0.762,1.56767 -1.57,1.74095 0.531,-1.89913 -0.271,-0.37781 -0.58,0.22467 0.413,-0.98735 0.715,-0.269 z m -1.088,-0.0635 -0.419,1.38934 -1.367,0.77174 -0.15,1.87898 -0.349,0.28009 -0.36,-0.40099 -0.797,0.72641 0.023,2.31623 -0.593,0.24886 -0.959,-1.14654 0.873,-1.00447 -0.448,-1.36919 0.454,-0.0312 0.889,-1.80946 1.204,-0.0635 0.529,-1.37624 0.756,0.28009 0.714,-0.69014 z m 56.039,-15.77438 3.99,1.68554 1.115,-1.05182 0.671,0.72741 2.203,-1.20396 2.686,0.0736 0.941,0.86342 2.877,-0.8604 0.268,1.12336 0.976,0.40703 0.379,-1.63819 0.913,0.18034 0.504,0.93697 2.267,-1.82457 0.686,0.2025 -0.007,1.02261 1.685,0.88257 0.947,0.0443 0.405,-0.46849 1.781,0.55413 0.811,-0.21359 -0.582,0.72136 -0.979,-0.30325 -0.592,0.4574 0.924,0.96216 1.315,-0.32441 0,0 0.594,1.19791 1.176,-0.0866 0,0 -0.122,1.0085 0.586,1.23015 0.901,-0.0635 -0.15,-0.93093 0.922,-1.3037 0.919,0.7919 2.276,0.35262 -0.079,0.87451 0.818,1.33594 2.838,-0.10478 1.168,0.90876 1.414,-0.86645 -0.588998,-0.45438 0.774998,-2.00189 0.261,-0.27203 0.801,0.39595 0.907,-0.68006 0.292,1.57673 -0.489,0.73447 1.78,1.0085 0.858,-0.56924 0.429,0.24684 -0.427,0.70122 -0.379,-0.21561 -0.258,0.96821 -0.747,-0.1471 -1.304,2.82704 0.659,1.06593 2.295,0.92791 -0.521,1.07399 0.982,0.93596 0.946,-0.38284 0.868,-1.06392 0.056,-0.95108 0.802,-0.30023 -0.081,0.92286 0.924,0.84832 -0.182,1.39034 0.411,1.36415 -1.31,1.58681 0.012,1.7067 0.277,0.47655 0.933,-0.29016 1.231,1.61199 0.612,0.12896 0.104,1.98175 1.335,-0.88257 1.748,0.74253 -0.495,1.71274 0.446,1.00448 -0.537,1.1828 0.428,0.27303 1.067,-0.3496 0.459,0.98634 0.808,-1.04981 0.384,0.54807 1.027,-0.27706 1.301,2.50363 0.934,-0.0987 0.176,-0.73346 0.497,-0.0826 0.414,0.90271 0.876,0.1209 0.248,0.82816 1.197,0.007 0.672,0.60147 -0.141,2.06739 1.172,0.60752 0.513,-0.90776 0.806,0.0867 0.882,1.5858 -0.118,0.54002 0.842,0.73648 0,0 1.005,1.88301 -0.61,0.3496 0.427,0.72036 0.803,0.76771 1.069,-0.56117 0.574,1.48908 -1.587,2.90965 -0.396,1.98174 -2.487,-0.0282 -2.346,2.89253 -1.812,-0.75965 -0.672,0.96518 0.173,0.39897 0.886,-0.40099 -0.15,0.97324 0.528,-0.0504 0.412,1.06694 0.445,-0.81406 0.353,0.55715 0.536,-0.27203 0.087,-0.76569 0.289,0.92387 1.034,0.0917 0.841,0.87552 -0.758,-0.12594 -0.648,0.94201 -0.424,-0.20654 -0.329,1.03571 -1.189,-0.23475 -0.467,-0.89163 -0.837,0.25893 -0.269,1.68856 0.679,0.95309 -0.331,0.49267 0.984,0.20351 0.157,2.60841 0.511,-0.17631 0.545,0.42819 -1.738,1.60897 1.175,0.65689 -0.164,0.73245 0,0 -7.023,2.95398 0.721,0.73749 -0.288,0.62767 1.364,1.41251 -0.225,1.24526 -2.052,0.45136 0.772,0.60349 0.76,2.3112 4.375,-1.43669 2.44,-0.002 0.459,0.63875 0.624,-0.42416 0.67,0.32643 0.745,-0.66696 0.479,0.54203 -0.019,1.02362 -1.634,0.74051 -0.432,-0.37681 -0.135,0.46345 -1.961,-0.10175 -0.417,0.3496 -0.875,-0.76368 -0.39,1.40646 -1.671,0.61659 -0.332,-0.23173 -0.091,2.36057 -1.183,0.78988 -1.253,-0.11284 -0.201,2.14899 -1.694,0.1078 -0.104,0.64883 -1.159,-0.31232 -0.94,0.43826 -0.486,-0.97627 -0.521,0.18437 1.5,1.33796 1.939,-0.12795 -0.218,1.31579 0.684,1.01253 0.688,-0.27303 0.182,0.59644 1.885,0.28915 -0.239,0.96619 1.048,2.2447 0.093,2.19433 -0.6,0.42114 -0.739,-0.13702 -0.46,0.79088 -0.857,0.0111 0.475,0.59946 -0.148,1.15057 -1.886,1.08406 -0.988,-0.24683 -0.634,0.35867 -0.71,-0.37882 -0.617,-1.27852 -1.442,-0.84126 -0.836,0.45741 -0.331,-1.42863 -0.605,0.15112 -0.288,1.0216 -0.779,0.49871 0.788,1.06392 0.847,0.25792 0.021,0.90272 0.396,0.0685 -1.486,2.81696 -0.804,0.54102 0.672,0.85235 0.136,3.26026 -1.164,0.30325 -0.141,-0.46244 -0.309,0.33248 -0.873,-0.19445 -0.462,1.28758 -1.523,0.61457 0,0 -0.426,-0.39997 0.677,-0.89768 -0.385,-0.38587 -1.343,-0.2146 0.091,0.76267 -0.526,0.36069 -0.659,-0.38487 -0.231,0.38688 -0.117,-1.63617 0.704,-0.0514 1,-1.30471 0.433,0.0897 -0.366,-0.6861 -1.016,0.27303 -0.115,-1.24627 -0.345,0.75763 -0.846,0.0866 -0.132,0.71129 -0.509,-0.58636 0.014,0.5914 -0.629,-0.0262 -0.133,0.4564 -0.797,-0.48561 -0.448,0.32945 0.959,1.48303 0,0 -2.008,-0.30124 -0.835,0.89466 0.015,0.91884 -0.697,-0.0856 -0.004,0.52491 -1.344,-0.25792 0,0 0.378,-3.47587 1.378,-1.76513 1.325,-2.89454 0.268,-1.94044 -2.21,-6.93762 0.035,-1.09112 -0.454,0.21862 -1.023,-2.55199 0.988,-0.39897 -1.366,-0.1622 0.326,-1.55457 -1.123,-0.27404 -0.168,1.51628 -0.663,0.27505 -0.186,-3.30358 -0.64,-1.54248 0.786,-2.03313 1.494,-1.87092 -1.082,0.69416 0.604,-1.95252 0.646,-0.26296 -0.454,-0.24382 -1.204,1.13948 -0.593,-1.35307 0.646,-1.45281 1.523,-0.78282 1.809,0.14407 1,-0.51281 -1.158,0.10578 -0.913,-0.59543 -4.158,0.56924 -0.634,-0.8332 0.692,-0.77678 0.616,-1.99485 -1.087,-0.7526 -0.325,-2.20944 0.948,-4.42492 0.715,-1.13243 1.373,-0.37076 2.233,0.99339 1.145,-1.64826 1.448,0.50274 0.512,-0.23878 0.256,-0.98735 -0.384,0.7123 -0.616,0.0867 -0.483,-0.8997 -1.919,1.16366 -1.343,-0.17026 -1.122,-1.04377 -1.948,0.93798 -0.082,-0.69215 -1.076,1.72987 0.14,-0.9007 -0.459,-0.0373 -0.745,-1.42057 -0.879,-0.41005 0.403,-0.8876 -0.692,-0.61055 -0.384,0.31535 0.698,0.48259 -0.443,0.85335 0.85,0.33953 0.058,1.59184 -0.354,0.62969 -0.908,-1.62308 0.122,1.49714 0.611,0.83723 -0.32,0.41408 -0.426,-0.75562 -0.254,1.32284 -0.413,-0.11989 -0.948,4.48034 -0.773,-2.65879 0.936,-0.5521 0.238,0.24482 0.035,-1.03067 -1.355,1.20698 -0.041,0.85436 -0.273,1.57068 0.68,1.09918 0.261,3.59475 0.867,2.5258 -1.732,4.27682 -2.035,2.42102 -0.355,1.08809 -0.686,-0.4443 0.442,0.60047 -0.32,0.68106 0.664,1.10624 -2,0.94906 -0.221,0.48763 0.064,-1.19893 -0.71,1.46088 -3.285,1.09817 -0.482,0.33751 0.209,0.43121 -1.919,0.39292 -3.129,1.58479 -1.063,0.0373 0.023,0.58032 -1.582,1.17776 -1.308,-0.0947 0.14,0.38083 -3.675,1.23419 -1.117,0.52994 -0.128,0.46647 -1.221,0 -0.285,0.46748 -2.442,-0.0937 -1.517,0.70021 0,0 -0.714,-0.98634 0,0 0,0 0,0 -0.2,-0.23273 0.47,-0.0121 0.002,-0.68207 0.554,0.008 0.049,-0.67603 -1.659,-0.59241 1.744,-0.77477 -0.278,-1.33493 -0.858,-0.56823 -1.569,0.2156 -0.615,-0.65386 -1.311,3.27739 -0.11,1.80845 0,0 -1.239,-0.14407 -3.675,-1.85782 -7.105,-5.65609 -8.095,-9.55309 1.07,-1.11429 -0.552,-1.62308 -0.273,0.40703 -1.023,-0.14407 0.872,0.82615 -0.459,0.20654 0.599,0.48863 -0.396,0.72741 -9.902,-9.1118 -5.751,-6.67567 -0.448,-1.68756 1.018,-2.31825 1.732,-1.49311 0.373,0.18941 -0.866,0.8876 0.523,0.8322 2.623,-0.6307 0.215,0.49771 -0.971,2.016 1.564,1.24627 1.826,-0.75562 0.291,-0.87451 1.791,0.32038 1.378,-0.45941 0.809,-1.16568 -0.535,-1.09515 1.094,0.6982 0.238,1.11429 1.942,-0.0756 0.198,-0.78686 0.732,-0.0443 -0.023,-1.07097 -0.546,-0.17631 1.18,-0.5239 0.343,0.97728 0.314,-0.24583 0.796,0.94503 0.808,-1.22814 0.71,0.17027 1.275,-1.40748 0.55,0.29822 -0.098,-0.77678 1.807,-0.75562 0.547,0.36572 2.047,-0.10679 1.675,-2.52378 0.209,-1.61099 1.052,-0.54909 1.059,-2.57214 1.454,-1.40445 1.472,-3.25321 -1.175,0.29117 -0.75,0.72238 -0.308,1.87797 -0.82,0.40501 -2.303,-1.12033 -0.366,0.51987 -1.221,0.3224 -0.808,-0.41106 0.186,0.82211 -6.984,1.68252 -0.959,0.70122 -0.977,1.80644 -1.314,-0.57427 -0.884,0.15113 -0.971,-0.75865 -1.722,0.4302 -2.453,-1.25736 -3.303,-0.22164 -8.013,-5.21279 -1.157,-0.29722 -3.512,-3.04667 -0.146,-0.4312 1.826,-0.84429 -0.651,0.0766 -0.082,-1.83364 -0.646,-0.7798 -0.983,-0.12695 0.029,-0.74857 -0.517,-0.0443 -0.698,-1.02865 -0.285,-3.79927 0.244,-0.56017 0.419,0.0574 0.087,-0.82614 2.262,-1.54651 0.703,-1.15761 1.483,-0.80902 -0.424,-0.31837 -2.343,0.44531 -1.646,1.85279 -0.233,-1.54651 0.657,-0.24885 0.547,-1.03168 1.8959997,-0.85436 -0.8879997,0.0887 -0.52,-0.63674 -0.157,0.44633 -0.623,-0.0383 -0.45,-0.53599 0.197,-0.3627 4.238,0.0262 0.49,-7.63179 1.125,-0.32845 0.447,2.30113 0.833,0.28814 1.25,-1.85883 1.116,1.16769 1.934,-0.99339 2.236,0.77879 2.313,-0.9541 3.996,0.49871 2.083,-0.5249 2.594,2.36359 5.779,0.19948 1.228,-0.60752 1.25,-2.25176 9.542,-2.9842 0.774,0.45539 -0.832,1.2906 0.321,0.79089 -0.275,1.32989 1.696,0.62666 3.15,0.0554 1.85,-0.79089 -0.188,-0.77476 1.562,-1.27751 0.81,-0.32945 1.021,0.30527 1.771,-1.25433 -0.269,-0.67402 -2.325,-0.25187 0.156,-1.86287 -0.357,-0.42717 0.465,-2.05731 1.813,-1.15661 z"},{"id":"hr","n":"Haryana","d":"m 179.683,155.73686 0.844,-0.58636 0.117,0.84025 0.768,0.61961 1.04,-0.64882 1.081,2.10264 0.531,0.30326 0.394,-0.37882 -0.196,0.90977 0.513,0.85133 0.431,-0.3234 0.903,0.26094 1.569,1.32385 0.119,2.21851 -0.962,0.78685 0.409,0.62868 1.137,0.37983 0.361,1.11026 1.029,-0.0997 1.234,0.74957 0.74,-0.20149 1.142,1.04981 1.045,-1.13041 0.059,0.60449 -0.773,0.77779 1.474,-0.10176 0.481,-0.88156 0.692,1.25535 0.67,0.3103 0,0 0.359,0.33147 -0.454,1.44979 -0.912,0.70323 -1.12,2.27594 -1.041,0.48863 -0.535,1.20699 0.344,0.28209 -3.015,1.42461 -0.152,1.12033 -1.736,2.32329 -0.582,2.73132 -0.74,0.54204 0.55,1.56867 -1.208,2.5399 0.504,1.15358 -0.519,0.46748 1.141,2.20541 -0.284,0.75865 0.439,0.50274 -0.626,0.31535 0.065,0.64681 0.71,0.34356 -0.512,1.50822 0.305,0.70928 -0.394,0.4443 0.309,1.02866 -0.376,1.83263 1.929,2.39583 -0.503,1.20698 0.65,1.23519 -0.825,0.34255 0.107,0.5511 0,0 -0.998,0.60249 -0.223,-0.56823 -1.104,-0.45841 -0.927,1.14451 -1.868,0.38487 0.257,2.76054 -0.776,1.15056 0.343,0.46849 -1.171,0.001 -0.484,1.08206 -0.415,0.0222 0.055,0.82212 0.874,1.14452 1.865,-0.44129 0.776,0.31333 0.011,-0.67703 0.894,0.65789 0.496,-0.1209 0.737,0.63069 0.222,1.22814 0.994,0.81003 1.567,-0.48662 -0.312,-0.83824 0.354,-0.49166 1.99,-0.58233 0,0 2.865,2.27896 0.412,1.3168 -0.638,0.4836 0.671,0.73849 -0.064,0.62868 -0.533,0.25993 1.547,0.5239 -0.536,0.42819 0.073,0.66595 -0.627,-0.2428 0.063,0.63976 1.051,0.0826 -0.962,0.51786 -0.085,1.47195 -0.295,-0.23676 -0.196,0.52188 0.214,0.99541 1.175,1.20698 -0.516,0.59744 0.56,0.24785 -0.38,0.61558 -1.056,-0.0252 -0.215,1.13041 -0.967,-0.25792 0.002,0.88056 -1.529,-0.0121 -1.33,1.25735 0,0 -0.278,-0.22568 -0.644,0.71835 -0.794,-0.85738 -0.526,0.87854 0.251,-0.56319 -0.629,-0.16423 0.017,0.56319 -0.522,0.36472 -1.847,-1.03369 -0.369,0.9944 0.977,0.34053 0.249,0.60047 -1.794,-0.0776 -0.482,2.00391 -0.76,-0.42516 -0.661,0.39191 -0.454,-0.96719 0.704,-0.0343 -0.638,-0.71331 0.412,-2.41295 0.479,-0.0373 0.255,-2.01298 -0.413,-0.13802 -0.01,-1.72887 0.903,-3.47989 -2.329,-1.96764 -1.029,0.35866 -0.206,1.29363 -2.936,1.43871 0.185,1.84775 -1.279,0.21862 -1.272,0.93395 0.006,-1.62912 -1.774,-0.25087 0.919,-0.35867 -1.027,-0.67603 0.258,-0.44531 0.772,0.12594 -0.562,-1.14553 -1.972,0.39696 -0.855,-0.93496 -1.19,-0.0332 1.602,1.19691 -1.218,0.65185 1.197,0.63875 -0.279,0.90675 -0.923,0.23978 -0.318,-0.78383 -0.646,-0.28512 -1.545,0.27706 0.765,0.65588 -1.233,0.77678 0.513,0.62163 -0.273,1.37221 0.674,0.38083 -0.116,0.8332 0.632,0.54506 -1.054,0.7939 -1.776,-1.44676 -0.804,0.48864 -1.813,-0.39998 0.3,-1.05787 -1.016,-0.17833 -0.11,-0.38688 0.312,-0.42818 0.516,0.3365 0.497,-1.13343 -0.638,-0.3889 0.714,-0.21762 -0.43,-0.49367 0.839,-0.13702 -0.099,-0.42315 0.634,-0.46244 -0.418,-0.35363 -0.651,0.90574 -0.052,-0.70021 -0.962,-0.31636 1.918,-1.88502 0.808,0.11787 -0.027,0.55413 0.583,-0.2549 -1.001,-1.13545 0.166,-0.50778 -0.876,-0.4171 0.158,-0.93395 -1.341,-0.89466 -0.676,-1.20093 -0.694,-0.5904 -2.489,-0.33348 0.166,-1.19288 -3.122,-2.10969 -0.231,-1.343 -1.305,-0.2962 -0.561,-3.24515 -0.636,-0.89466 0.31,-1.17172 -0.969,-2.14798 1.035,-1.17877 -0.113,-0.84932 -1.599,-0.13803 -0.093,-1.1566 -1.039,-0.134 0.326,-1.39538 -0.734,-0.34054 0.827,-1.11228 -0.104,-1.75606 -0.789,0.17631 -0.266,0.68409 -0.635,-0.23575 0.09,-1.38229 -2.005,1.40647 -0.911,-0.81003 -1.502,1.0075 -0.631,-0.13702 -0.799,-1.3158 -1.023,0.37076 -0.794,-0.24482 -0.543,-1.99081 -1.801,-0.94906 -1.769,1.15761 -2.228,-0.39393 -0.175,0.99037 -0.964,0.0695 0.02,-0.81506 -0.815,-1.36012 -0.555,-0.15314 -0.046,-0.5914 0.287,-0.41005 0.756,0.19142 0.743,-1.65129 -1.002,-0.87753 0.814,-4.57302 -0.393,-0.37782 -1.273,0.65689 -1.127,-0.0645 -0.141,-1.05283 1.848,-1.88906 -0.416,-0.89466 -0.599,-0.12392 0.293,-0.86242 0,0 2.678,0.93698 -0.149,-0.43121 1.066,-1.13344 0.695,0.17934 1.616,-0.74454 1.014,0.81103 0.667,-0.22366 0.079,0.70928 0.638,-0.24382 1.553,2.2437 1.582,-0.54707 0.404,-0.87249 0.407,1.01454 -0.481,0.57629 0.541,0.55312 -0.354,0.47957 1.337,0.62062 0.028,-0.93798 0.564,-0.4564 1.018,2.09459 -0.78,0.64882 0.033,0.90474 -0.784,0.60449 0.324,0.78887 1.003,0.56723 0.047,1.45684 1.52,-0.52894 0.176,-0.49166 -0.501,-0.52188 0.778,-1.46289 0.685,0.27606 -0.316,-0.83522 0.909,-0.42214 1.371,-2.33336 1.412,1.1556 0.935,-0.14005 0.259,0.56118 0.931,-0.0917 0.254,-0.64782 1.509,0.43524 0.177,-1.29161 1.375,-0.40502 0.512,0.44128 0.69,-0.12593 1.052,1.57774 1.792,0.37982 1.104,-0.59643 0.378,0.22668 0.879,-1.42863 0.811,0.22669 2.629,-1.75708 -1.201,-0.47352 -0.384,-0.96921 0.787,-0.37479 -0.271,-1.75103 0.513,-0.25993 -0.357,-0.26195 1.185,-1.61603 -1.348,-0.73749 0.447,-0.002 -0.169,-0.57931 0.99,0.9682 1.502,0.26195 0.545,-0.47151 -0.483,-0.52389 1.342,0.52692 0.244,-0.73245 -0.432,-0.61961 0.611,-0.46245 0.877,2.46535 0.811,0.0866 0.215,0.49771 1.126,-0.537 0.458,0.57327 0.508,-0.12393 0.537,-0.61658 0.256,-2.43412 -0.725,-0.22366 0.162,-0.38386 -0.587,-0.62061 -1.077,0.7133 0.316,-0.91783 1.302,-0.13802 1.356,-1.34501 0.849,-0.16926 0.489,-0.64984 -0.569,-0.13399 -0.234,-0.69215 1.208,-1.1012 1.059,0.65689 0.502,-0.53599 1.001,1.15963 0,0.64581 0.985,-0.70424 -0.806,-1.2765 0.002,-1.05888 0.658,-0.81507 -0.739,-0.54505 0.595,-1.44576 -1.148,-0.99742 0.076,-0.94302 -0.574,0.57326 -0.314,-0.73345 0,0 0.175,-1.90316 0,0 0.39,-0.70122 -0.399,-0.97828 -1.229,-1.075 z"},{"id":"hp","n":"Himachal Pradesh","d":"m 160.899,114.5252 1.069,-1.68252 -0.566,-1.18079 0.333,-1.64826 -0.81,-1.41251 -1.656,-1.4115 0.278,-1.49009 1.238,-0.0101 1.647,1.12638 2.856,-2.09156 0.24,-0.90171 3.007,-0.69517 0.789,-1.78831 2.442,-2.073428 1.62,0.170267 1.642,-0.743533 0.72,0.0665 0.944,1.113284 2.154,-0.424156 0.533,-1.758082 0.48,-0.156162 0.513,0.477553 0.535,-0.243814 -0.521,2.275941 0.858,1.08709 0.686,-0.0484 0.844,2.01802 1.694,1.10421 0.772,-0.25288 0.829,0.6579 1.287,-0.17732 0.205,1.66237 0.579,-0.42819 1.139,0.88861 0.222,0.76066 0.407,-0.28008 0.981,0.55815 0.475,0.85335 0.599,-0.135 0.649,-1.50621 1.418,0.59543 0.614,-0.61961 0.733,-0.0212 1.347,-1.41049 1.453,-0.39091 0.249,-0.66596 0.989,0.35565 1.627,1.66035 -0.602,1.01455 1.804,0.90977 0.697,1.32385 0.716,0.23374 -0.248,1.81954 1.66,2.65676 1.114,-0.135 -0.039,-1.0881 0.658,0.28311 0.587,-0.94403 0.588,0.49267 0.65,-0.91379 1.265,0.24482 1.733,-1.0881 -0.169,-0.62364 1.752,-0.59946 -0.172,2.24168 0.537,1.21504 -1.929,1.13948 0.053,1.20195 -0.433,0.53095 0.668,0.79693 1.508,-1.33796 0.593,0.44632 0,0 0.717,0.34457 -0.145,1.03268 1.689,0.94201 -1.145,1.64726 0.043,1.6936 -0.564,0.93294 2.098,-0.0877 1.12,0.77678 -0.39,1.48908 0.483,0.90675 1.057,0.36975 1.749,2.46333 0.829,0.19445 -1.668,5.10398 0.698,0.72741 -0.279,0.55815 0.482,1.21605 0.948,0.0534 1.077,1.83868 -2.605,2.38575 0.208,0.82414 0.676,-0.14105 0.975,0.93193 -0.398,1.26743 1.063,0.49065 0.037,1.25534 1.631,1.74398 0,0 0.183,0.83522 1.235,1.15459 0.459,1.53945 -2.621,0.19647 -1.102,-0.97728 -0.496,-1.41956 -3.085,0.2549 -0.277,-0.66797 -0.818,-0.35565 -1.22,0.72842 -1.402,0.0725 -0.544,-0.99339 -0.516,-0.38386 -0.459,0.29621 -0.863,-1.05789 -1.213,0.0655 -0.104,0.54405 -0.51,-0.12997 -0.763,0.89164 -1.775,0.0846 -1.257,1.00044 -1.21,0.13501 -0.329,0.74454 -1.245,-0.58435 -1.408,0.59039 -0.935,1.79939 -0.884,0.4705 0.517,1.32184 -0.605,0.93798 0.434,0.39695 -1.115,-0.57326 -0.613,0.42717 0.231,0.91179 1.047,-0.0373 -0.131,1.59588 -0.939,-0.55312 -0.002,1.25534 -1.175,1.49412 1.105,1.41654 -0.161,0.60551 0.956,0.53901 0.062,1.08306 -1.099,0.51181 0.677,0.86241 0.867,-0.0191 0.154,0.74555 -0.239,0.53095 -2.515,1.45281 -2.051,0.52188 -0.378,0.62767 0,0 0.248,0.48662 0,0 -0.67,-0.3103 -0.692,-1.25535 -0.481,0.88156 -1.474,0.10176 0.773,-0.77779 -0.059,-0.60449 -1.045,1.13041 -1.142,-1.04981 -0.74,0.20149 -1.234,-0.74957 -1.029,0.0997 -0.361,-1.11026 -1.137,-0.37983 -0.409,-0.62868 0.962,-0.78685 -0.119,-2.21851 -1.569,-1.32385 -0.903,-0.26094 -0.431,0.3234 -0.513,-0.85133 0.196,-0.90977 -0.394,0.37882 -0.531,-0.30326 -1.081,-2.10264 -1.04,0.64882 -0.768,-0.61961 -0.117,-0.84025 -0.844,0.58636 0,0 -1.199,-1.39538 -2.146,-0.99843 -0.232,-1.20799 0.56,-1.38934 -0.763,-0.42818 0.023,-1.35206 0.943,-0.73951 -0.198,-0.34658 -0.95,0.26397 0.44,-0.84831 -0.651,-0.71734 -0.744,0.60853 0.046,-0.70223 -0.399,0.53095 -0.08,-0.50979 -0.538,0.23777 -0.457,-0.90373 -0.746,0.672 0.359,-0.56923 -1.445,-2.09257 -0.337,-1.23419 -0.083,0.63271 -0.907,0.32542 0.436,1.21405 -0.852,0.26497 0.002,0.5652 -2.58,0.30627 -0.137,-0.85233 -0.654,-0.49972 0.387,-1.28456 -3.156,-5.72561 -1.694,-4.21033 1.039,0.0655 -1.611,-3.34389 -2.308,-1.1022 -1.977,-1.66237 -0.847,-0.38787 -1.064,0.27605 -0.414,-0.38789 1.739,-2.05731 -0.871,-0.50777 0.049,-1.22814 2.383,-0.97022 2.25,-2.62151 1.849,-0.93193 -1.7,-2.26586 z"},{"id":"jk","n":"Jammu and Kashmir","d":"m 139.801,1.2029514 1.195,1.4034432 2.388,-0.099742 1.692,-0.1007497 1.492,-1.2029513 1.592,-0.60147572 1.593,0.80196762 1.691,2.5066524 1.99,2.9076362 2.588,3.0073783 1.124,2.2457106 3.383,2.205411 3.284,1.603935 2.786,2.607402 3.284,1.102202 2.587,2.707144 1.593,1.403443 2.686,0.300234 2.289,2.506653 0.099,1.804427 -0.497,1.504193 0.697,1.905176 1.194,1.804427 2.686,0.801968 3.284,0 3.682,1.103209 2.189,2.004919 0.896,2.606395 0.995,1.804427 3.483,0.400984 4.002,-1.842712 3.461,-0.864433 2.786,0 2.02,-3.20787 2.289,-2.004919 2.687,-0.601476 2.189,-0.902717 1.99,-1.503185 3.483,-0.301242 2.886,0.902717 1.791,1.00246 1.194,-0.702226 0,-2.606394 1.094,-1.303701 1.792,-0.500726 2.487,2.004919 1.294,1.504193 1.592,0.400983 3.085,0.701218 2.388,0.702226 1.99,-0.902718 1.393,-0.500726 1.294,2.104662 1.194,2.005926 1.692,0.90171 2.089,1.504193 0.597,1.603935 -0.497,1.704685 0.298,1.804427 -0.099,1.302693 -0.895,1.704685 -0.1,1.202951 -0.995,1.403444 -0.199,1.504193 0.099,2.606394 -0.796,2.004919 -0.796,1.905177 -0.597,1.403443 -0.398,2.205411 -1.493,0.802975 -1.632,0.721368 -2.089,1.002459 0,2.004919 -0.796,1.303701 -1.891,-0.100749 -2.09,0.100749 -0.995,0.90171 0.199,1.103209 0.896,1.603935 0.51,2.101639 -0.871,3.758971 -2.052,2.255786 -1.244,0.500726 -1.99,-0.500726 -2.239,-0.751593 -1.369,0.626663 -1.99,0.375797 -1.181,0.375796 -0.498,1.190861 0.435,1.754053 0.747,1.566657 0.871,1.441728 1.368,2.254779 -0.373,1.379263 -1.058,0.939995 -1.492,0.625655 -0.249,1.379263 0.186,1.629123 -0.478,0.721368 3.089,2.860284 0.176,1.689572 2.313,0.93798 4.697,0.312324 0.118,0.779801 -1.268,2.93283 -0.051,1.29161 2.012,2.24571 0.474,2.15806 1.3,1.07298 0.648,2.22355 -0.396,1.57975 -2.038,0.52994 -2.843,2.46535 -1.127,-0.90373 -1.16,0.31233 -1.6,1.15761 -0.462,2.30213 -1.156,-0.28915 -1.508,1.00851 -1.308,-0.6045 -2.795,-2.69002 -0.366,-2.30314 0.348,-0.75965 -0.72,-2.43714 -1.916,1.16769 -0.601,1.05082 -1.691,-0.13097 -1.241,0.97425 -0.689,-0.15616 -0.847,0.58334 -0.031,1.10421 -0.593,-0.44632 -1.508,1.33796 -0.668,-0.79693 0.433,-0.53095 -0.053,-1.20195 1.929,-1.13948 -0.537,-1.21504 0.172,-2.24168 -1.752,0.59946 0.169,0.62364 -1.733,1.0881 -1.265,-0.24482 -0.65,0.9138 -0.588,-0.49267 -0.587,0.94403 -0.658,-0.28311 0.039,1.0881 -1.114,0.135 -1.66,-2.65677 0.248,-1.81954 -0.716,-0.23374 -0.697,-1.32385 -1.804,-0.90977 0.602,-1.01455 -1.627,-1.66035 -0.989,-0.35565 -0.249,0.66596 -1.453,0.39091 -1.347,1.41049 -0.733,0.0212 -0.614,0.61961 -1.418,-0.59543 -0.649,1.50621 -0.599,0.135 -0.475,-0.85335 -0.981,-0.55815 -0.407,0.28008 -0.222,-0.76066 -1.139,-0.88861 -0.579,0.42819 -0.205,-1.66237 -1.287,0.17732 -0.829,-0.6579 -0.772,0.25288 -1.694,-1.10421 -0.844,-2.01802 -0.686,0.0484 -0.858,-1.08709 0.521,-2.275936 -0.535,0.243814 -0.513,-0.477553 -0.48,0.156162 -0.533,1.758082 -2.154,0.424156 -0.944,-1.113284 -0.72,-0.0665 -1.642,0.743533 -1.62,-0.170267 -2.442,2.073433 -0.789,1.78831 -3.007,0.69517 -0.24,0.90171 -2.856,2.09156 -1.647,-1.12638 -1.238,0.0101 -0.278,1.49009 1.656,1.4115 0.81,1.41251 -0.333,1.64826 0.566,1.18079 -1.069,1.68252 -1.428,2.21952 -1.222,0.26598 -0.72,1.44676 -3.817,1.72181 -0.585,1.80947 -0.231,-0.84831 -0.471,-0.18236 0.094,-0.55916 -1.198,0.39191 -1.94,-0.32441 -2.655,-1.68856 -0.146,-0.47655 -1.027,0.24482 -1.19,-1.62711 -0.963,-0.29922 -1.199,1.10119 -3.014,-1.20497 -2.866,0.2811 -1.177,-3.14037 0.712,-1.16971 -0.546,-1.50721 0.982,-3.02854 -1.153,0.42013 -0.581,1.62711 -1.731,0.42415 -1.185,0.74051 -2.886,-0.30124 -1.393,-1.00246 -2.09,-1.00246 -1.592,-1.50419 -2.488,-0.90171 -2.089,-1.50419 -3.184,0 -0.697,-1.50319 -1.095,-1.00347 -1.393,-1.20295 0.597,-2.505646 -0.895,-1.805435 -0.299,-3.107121 1.095,-1.303701 -0.796,-3.20787 0.497,-1.203959 0.1,-1.503185 -1.493,-1.504193 0.1,-1.403443 0.995,-1.202952 -0.797,-3.108128 -1.492,-1.503185 0.099,-2.907637 -0.298,-2.34646 -0.995,-2.505645 0.398,-2.506652 0,-1.704685 1.293,-1.403443 2.19,-0.601476 1.691,-0.701218 0.1,-1.905177 1.293,-2.30616 1.393,-0.200492 3.384,-0.09974 1.194,-0.902717 0.796,-3.007379 0.896,-1.905177 0,-2.004919 -1.792,-1.804427 -2.487,-1.103209 -1.991,-0.601475 -1.194,-0.902718 -0.696,-1.503185 0.398,-1.603935 1.393,-0.902718 0.597,-1.202951 -0.995,-2.205411 -2.09,0.09974 -2.388,-0.300234 -1.99,-0.601475 -3.483,-0.301242 -1.891,-1.743977 -0.895,-1.804427 -0.697,-2.606395 -2.686,-1.303701 -3.085,-0.702225 -1.991,1.303701 -2.188,0.09974 -0.797,-1.202951 -0.099,-2.205411 0.498,-1.103209 -0.498,-1.603935 0.398,-1.603936 0.995,-2.30616 2.388,-1.703677 2.488,-2.105669 2.289,-2.506652 2.189,-2.806887 0.896,-2.8068862 1.989,-1.3026936 3.085,0.3002341 3.881,0.4009838 4.379,0.2004919 2.089,-0.5017335 -1.89,-2.1046611 -1.668,-0.9268972 0.829,-1.1989214 2.033,-0.2810916 1.791,1.6049426 2.587,0.6004682 1.293,-1.6029277 1.792,-0.4009837 1.691,-0.8029751 1.393,-0.7012179 2.19,-1.1032091 1.493,-1.20295141 L 135.523,0 l 1.691,0.30124159 z"},{"id":"jh","n":"Jharkhand","d":"m 320.53,307.04276 4.574,0.50878 3.168,-0.64379 1.266,-0.34658 1.334,-2.07846 1.141,0.59442 1.32,3.01745 0.632,-0.54002 0.126,-0.81808 0.696,0.68912 -0.134,-0.84629 0.323,-0.18841 0.612,0.46446 0.366,-0.41509 0.464,0.51685 0.48,-0.48763 -0.227,-0.28512 0.497,-0.0403 0.699,1.45885 -0.674,0.50677 -0.021,0.68913 0.78,0.45237 -0.322,0.17833 0.436,0.63673 0.97,0.14105 0.844,0.70324 -0.107,0.63976 0.776,-0.16725 0.818,1.18683 0.669,-1.20597 -0.083,-0.84731 0.925,-0.17731 0.14,-0.65387 1.796,0.42919 0.433,-1.44273 2.436,-1.68554 0.781,0.41408 0.038,1.35911 0.958,-0.23676 0.374,2.08955 1.475,-0.0887 0.458,-0.83522 1.317,-0.0665 0.478,-0.57125 -0.224,1.22411 0.502,0.17429 1.674,-1.15862 -0.391,-0.76872 2.748,-0.79189 0.011,-0.67905 4.27,-0.55413 0.666,0.6045 0.388,-0.93899 0.659,10e-4 0.173,-0.87249 1.844,0.48662 -0.317,-2.42605 0.986,-0.60954 0.84,-2.52176 0.848,0.54707 2.104,-0.0312 1.519,1.57573 2.099,-1.09616 -0.242,0.88358 0.994,-0.11486 0.793,0.94907 0.186,2.34545 1.291,0.42415 0.469,-0.61356 0.978,0.82816 1.23,-0.19042 -0.394,0.59543 0.176,1.14754 -0.697,1.07097 1.499,0.42214 1.357,1.48606 0.767,0.24281 0.285,-1.22612 0.477,-0.0715 0.358,-2.1369 0.858,-0.39897 1.177,-1.61501 1.37,1.02462 1.323,-0.3496 0.404,-0.97324 0.55,-0.0413 0.6,0.58334 -0.115,0.69014 0.768,-0.0846 0.369,0.41005 0.456,-0.3889 0.727,0.65991 -0.273,-1.10321 0.67,-1.29866 2.519,0.83219 0.967,-4.49545 -0.379,-0.48057 0.752,-0.76872 0.765,-0.0675 0.149,-0.62867 -0.237,-3.20787 1.351,-1.51125 0.821,-0.3768 0.848,0.38385 0.678,-3.10107 0.972,0.41811 0.459,-0.51987 1.681,0.76167 0.011,-1.07198 0.483,-0.50073 -0.297,-0.75864 1.218,0.31434 0.162,-1.14452 0.683,-0.404 0.562,0.85838 1.616,0.0282 0.495,1.24728 1.581,0.23677 0.09,0.59543 0,0 -0.232,2.99528 2.103,1.46289 1.874,2.27795 0.144,0.76671 -1.767,1.00548 0.198,0.65789 -0.644,0.0353 0.188,0.67703 -0.463,0.67805 -0.403,0.0252 0.048,-0.56823 -0.407,0.50475 0.453,0.64178 1.278,0.38386 -0.297,1.09615 0.561,0.35766 -0.604,0.73749 0.357,0.32442 -0.605,0.0423 0.779,0.3899 -0.473,0.71835 -0.82,0.26799 -1.649,-0.70827 0.773,0.84428 -0.234,1.24729 0.241,-0.45136 0.34,0.37378 -0.799,1.84069 0.53,0.18236 -1.125,2.37064 -0.962,0.26598 -0.607,1.04981 -0.955,0.0907 0.041,0.71129 1.149,0.58435 -0.063,0.83521 -2.515,-0.13399 0.799,0.61356 -0.803,0.5108 0.145,0.49368 -1.728,-0.68913 -0.05,1.45281 0.404,0.28008 -0.582,0.60148 -1.023,0.12191 0.504,0.61759 -2.121,-0.63774 -0.601,0.30325 -0.262,-0.19344 0.356,-0.61155 -1.977,-0.23374 0.493,1.72383 0.635,0.23979 0.057,1.31075 -0.505,0.58737 -0.465,-0.78182 -0.115,1.8548 -0.505,-0.10578 -0.628,-0.23072 0.148,-0.30729 -1.355,-0.29217 0.743,1.08709 -0.37,0.57729 -0.515,-0.0151 -3.292,-1.61099 -0.638,0.46849 -0.867,-0.80398 -0.414,0.40199 -0.084,0.41811 -1.056,0.75361 -0.584,-0.46043 0.563,1.61099 -0.58,1.68856 -1.129,0.22367 -0.135,-0.37076 -0.792,-0.0171 -2.139,0.53599 -1.319,0.96619 -1.859,-0.0151 -0.005,0.46949 -1.228,0.56621 -0.481,0.94504 -0.089,1.06593 0.382,0.31535 -1.504,0.89062 0.296,0.35162 -0.299,0.18941 -0.45,-0.48259 -0.739,0.49266 -0.388,-0.36773 0.295,-0.77779 -0.372,0.31333 -1.579,-0.3899 -0.016,-2.16713 -2.05,-0.36773 -0.755,0.73648 0.763,1.32788 -2.163,0.89264 -1.63,-0.35766 -0.066,1.37725 0.687,0.89969 -0.616,0.13098 0.245,0.93898 -1.081,1.3843 0.11,1.55155 0.543,0.0181 1.203,1.47799 2.552,-0.32139 0.232,0.79693 1.854,0.58334 0.283,0.96216 1.306,1.11631 1.796,-0.48662 1.985,0.8876 0.485,-0.46748 1.698,0.11083 0.312,0.53901 0.587,-0.47755 -0.459,0.97727 -0.708,0.2287 -0.296,-0.34557 -0.787,0.59341 0.632,0.60954 -0.632,0.82312 -0.349,1.90921 1.893,1.7067 0.684,-0.43524 1.646,1.07399 0.708,2.21751 2.266,0.0766 0.81,1.67043 -0.197,0.55211 -0.918,-0.0272 0.353,1.14452 1.71,0.66192 -0.309,1.62107 1.194,0.69013 -0.011,0.95309 -1.451,0.0635 -0.094,-0.33147 -0.042,0.58737 -0.204,0.5511 -0.505,-0.003 -0.187,0.0554 -0.927,-0.0887 0,0 -1.5,-0.40703 -0.116,-0.63674 -1.144,-0.30527 -0.261,-0.52188 -0.965,-0.008 -0.679,-0.96921 -1.288,0.39796 -0.106,0.49468 -1.687,-0.9944 -1.527,-2.26989 -3.611,-0.89365 -1.441,-1.78629 -0.345,0.97727 -1.104,0.4705 -0.33,0.99541 1.157,0.71733 0.261,1.11732 -0.593,0.83622 0.576,0.19848 -0.251,0.44128 0.729,0.0856 -1.538,1.42359 1.192,1.3168 -0.55,1.72584 -1.211,2.03313 -0.636,0.32341 -0.143,0.86443 -3.028,-0.52289 0.569,-1.97872 0.896,0.005 -0.601,-0.7667 -2.523,1.40546 -0.772,-0.94 -1.121,0.35968 -1.078,-0.27606 -3.039,-1.63013 -0.652,0.0917 -0.107,0.79189 -0.735,-0.12191 -0.48,0.40502 -1.448,2.41597 -0.422,-0.97022 -0.802,-0.56621 -0.034,0.45237 -0.32,-0.50274 -0.767,0.0907 -0.491,-0.74756 -1.079,-0.2549 -0.871,0.69719 -0.47,-0.1078 0.918,-0.6176 0.98,-3.628 0.92,-0.41508 -0.009,-0.53801 -0.546,0.003 0.105,-0.61155 -0.396,-0.17026 -0.242,-2.94492 -2.258,0.89768 -0.153,-0.27706 -1.12,0.74958 -0.362,-0.57226 -0.92,0.38285 -0.519,-0.46446 -1.152,0.10982 -0.186,0.6176 -4.547,-0.1199 -1.046,0.31938 0.02,0.50576 -0.623,0.10378 -0.456,0.68711 -2.865,0.26094 -0.893,-0.82615 -1.098,0.0433 -0.872,-0.66092 -0.366,-1.58681 -2.773,-1.13343 0,0 0.053,-1.10624 1.577,-1.52132 1.455,0.0484 1.481,-0.78383 0.1,-1.50621 0.603,-0.6327 0.65,-0.009 0.926,-2.18728 0.845,-0.11284 0.401,-1.69058 -0.387,-0.82715 -1.925,0.31434 -0.15,-0.62868 -1.137,0.28311 -0.569,-1.07702 -0.878,1.36314 -0.388,-2.67994 -2.004,-1.29765 0.765,-4.37153 -0.562,-1.00649 -0.772,0.4846 -0.852,-0.64882 0.077,-1.69562 1.113,-2.03212 -0.328,-2.015 -1.447,0.22669 -0.055,1.35911 -3.357,-0.8342 -1.259,-1.90115 0.307,-1.65431 -0.711,-1.51024 -2.81,-0.97022 0.313,-0.49166 -0.698,-0.31736 -0.755,-2.9832 -1.238,-0.32743 -0.466,-0.94806 -2.131,-0.404 0,0 1.64,-3.78517 -0.544,-1.11832 1.58,-1.15459 -0.45,-0.8997 -0.623,-0.11183 -0.391,-1.08205 0.243,-1.04981 z"},{"id":"ka","n":"Karnataka","d":"m 124.338,505.46021 -0.617,-0.44733 0.776,-0.16422 -0.063,-0.8604 1.544,-0.77275 0.48,-0.70223 0.476,0.96821 0.881,0.0413 1.521,-0.74857 0.512,-1.53442 -0.938,-0.17228 0.62,-0.86141 0.404,0.86745 0.379,-0.0181 -0.412,-1.05888 1.641,-3.03861 -0.711,-0.35364 -0.968,0.47151 -0.458,-0.38889 1.391,-1.25837 1.141,0.50879 -0.068,-1.30269 0.567,-0.8997 -0.205,-0.93495 -1.688,-0.57629 -0.027,-0.50476 -1.422,-0.24583 -0.407,0.51987 0.312,-0.51181 -0.538,-0.73446 0.051,-1.1828 0.369,-0.24886 0.389,0.56622 0.156,-0.64581 -0.554,-0.135 -0.079,-1.12941 -0.891,-0.14911 0.075,-0.95309 -0.652,0.58133 -0.327,-0.41207 0.683,-0.18639 -0.196,-0.9007 0.79,0.92891 0.32,-1.12336 0.758,-0.0786 -0.063,0.39998 0.572,0.23676 0.284,-1.11026 1.444,-0.57126 0.104,-1.2241 0.432,0.74655 1.118,-0.14407 0.474,1.77622 1.304,-0.51987 0.135,-0.67805 0.996,0.0504 -0.625,-0.72439 0.746,-0.8191 0.043,-0.88055 3.282,-1.21706 1.441,0.0192 -0.248,-1.88302 1.091,-0.48057 0.066,-0.60249 -0.842,-0.44329 0.238,-0.33752 1.924,-0.0121 0.034,0.3486 1.225,-0.50375 1.062,1.64625 1.016,0 -0.135,0.69014 0.684,0.0373 1.401,-0.74252 0.119,-1.76514 1.19,0.0494 1.035,-0.52289 0.759,0.28311 0.772,-0.47957 0.515,0.92992 1.629,-0.45438 0.114,-0.9672 0.706,0.10276 0.024,0.73447 0.719,0.40703 0.619,-0.20251 -0.049,-1.65431 -0.596,-0.0151 0.725,-0.57931 0.002,-0.68712 -1.057,-1.6664 0.714,-0.83722 -0.047,-1.16568 -1.129,-0.91884 0.15,-0.85738 -0.592,-0.16422 -0.131,-0.72741 0.78,-0.19646 0.414,-1.88201 0.878,0.4302 0.285,0.99642 0.96,-0.20352 1.367,1.13646 0.469,-1.15761 0.779,0.81405 0.529,-0.69215 0.134,1.39841 0.785,0.64883 2.583,-0.66294 0.506,0.53196 0.889,-0.79693 0.877,0.55916 0.264,0.96015 -0.072,-1.13243 1.508,-0.56823 0.659,0.96922 1.418,-0.42618 0.181,0.86343 0.616,-0.0262 0.552,-1.2634 -0.964,-0.12593 0.234,-1.3037 -0.827,0.0463 -0.06,-0.80197 0.926,-0.54304 -0.661,-0.0191 0.474,-0.61155 -0.546,-0.44733 -0.175,-1.14955 1.758,-0.20553 0.273,-0.88459 1.268,-0.35766 -0.062,-1.16265 0.781,-0.0373 0.001,-0.96115 1.038,-0.0242 -0.001,1.27348 0.863,-1.45483 1.02,1.77017 0.573,0.1743 0.159,-1.01455 0.617,-0.24079 -0.249,-0.98735 0.985,-0.11384 0.532,-0.86746 -1.061,-0.67301 0.067,-0.90271 1.3,0.65386 2.379,-1.03067 0.026,-2.60337 0.773,-0.14206 -0.16,-0.75159 0.445,-0.51584 -0.957,-0.41912 0.661,-1.51628 0.707,-0.0796 0.755,0.56923 0.186,-0.46546 0.52,0.69316 1.072,-0.008 -0.279,-0.93496 1.14,-0.47453 0.43,-1.41956 0.746,0.0645 -0.226,-0.76772 1.039,-1.27851 -0.101,-0.84126 1.616,-0.99742 0.517,0.51987 0.577,-0.38386 0.002,1.03772 0.845,0.269 -1.074,1.7198 1.624,0.0917 0.607,1.02866 0.938,-0.40804 -0.015,-0.62465 0.847,0.33953 0,0 1.11,0.2952 -0.81,1.70972 0.701,1.07298 0.059,1.15661 -1.148,1.00649 0.974,0.96115 1.129,0.37378 0.151,0.52592 -0.197,0.50576 -0.424,-0.25087 -0.15,1.209 -0.657,-0.11788 0.241,0.83219 -0.501,-0.0524 -0.482,1.20598 -0.497,-0.19243 -0.316,0.55916 -0.134,0.41509 1.287,0.40501 -0.083,0.37479 -2.338,1.22814 -0.218,2.41597 1.049,0.33349 0.243,0.55815 0.54,-0.71029 0.439,0.5229 0.867,-0.29319 0.04,0.66193 1.965,0.59442 -0.034,0.72036 -0.752,-0.18336 0.098,-0.48461 -0.258,0.59946 -0.617,0.134 -0.007,0.56521 -0.783,-0.21964 -0.013,0.54203 -1.307,0.0504 0.531,0.50879 -0.157,0.70222 -0.605,0.39595 -0.995,-0.35968 -0.368,1.80544 0.429,0.27202 -1.552,1.23318 0.386,0.24079 -0.812,1.03369 2.148,1.26239 0.77,2.12078 -0.963,2.15403 0.372,2.84517 -0.704,-0.0887 -0.296,1.50218 0.909,0.0564 -0.037,0.73648 -1.015,0.33852 0.343,0.5511 0.763,-0.2025 -0.109,1.3712 -1.522,0.41509 0.5,1.0357 -0.758,0.15516 -0.268,0.58132 -1.458,-0.16019 -0.097,0.3899 -1.189,0.12191 1.036,1.42158 1.22,0.50879 1.44,0.37176 1.732,-0.28613 2.033,0.83622 -0.027,1.10724 -0.53,-0.23676 -0.653,0.7657 -0.682,-0.11284 -0.286,0.39393 0.025,0.55614 0.46,0.0212 -0.568,1.41352 0.064,0.93395 0.476,0.26698 -0.391,1.59084 0.405,0.6186 -0.014,1.7742 0,0 -5.454,-0.80499 -2.208,0.37379 -1.622,0.9007 -0.915,1.47195 0.871,0.1884 -0.433,1.93137 1.711,1.64222 -0.184,0.7385 -0.728,-0.6045 -1.092,0.41408 -0.056,2.91167 -1.145,-0.13803 -0.032,0.3355 1.193,1.21202 0.715,2.46333 1.007,-0.11788 0.12,0.81406 0.68,0.0907 0.34,0.5773 -0.906,0.82212 0.78,0.59543 -0.01,0.97425 -0.536,0.13601 0.459,0.48158 -1.574,2.61647 -0.792,-0.11788 0.123,-0.51583 -0.967,-0.008 -0.395,0.4171 -2.2,-0.39796 -1.67,-1.34803 -0.475,0.42113 0.216,1.18784 -0.435,1.01455 1.342,0.40904 0.765,-0.2821 -0.329,3.46982 -1.432,0.53599 0.371,0.96821 -0.793,2.87338 0.828,1.60897 0.583,0.10075 0.893,1.1828 2.16,-0.21258 -0.62,0.71835 -0.046,0.98633 -0.596,-0.30325 -0.627,0.50375 -0.084,0.94805 1.486,1.13344 -0.528,0.47251 0.271,0.69316 2.34,0.0121 0.538,0.65286 0.623,-0.0846 0.143,-1.60595 0.842,-1.08709 1.67,0.57729 1.03,-0.43423 -0.033,1.19086 1.667,0.1471 -0.081,0.84932 0.594,0.82615 0.668,-0.43524 -0.852,-1.8004 0.223,-0.64278 1.187,0.32743 0.259,0.81305 0.87,0.009 0.087,2.61143 -2.317,-0.3093 -0.272,0.77174 -0.606,0.11284 -0.067,0.61155 0.946,-0.48662 0.12,0.32643 -1.45,1.73995 1.197,0.3365 -0.162,0.82514 1.151,0.008 -0.48,0.70525 0.413,0.58032 -0.744,0.63372 -0.03,-0.38487 -0.881,0.0242 0.114,-1.85279 -0.843,-0.91682 -3.478,0.71734 -0.549,-1.09213 -2.039,-0.23978 -0.322,-0.96921 0.241,-1.61301 -1.637,-0.35766 -0.098,0.50577 -0.954,0.14911 -0.162,0.60449 0.907,0.0826 1.005,1.33896 -0.919,0.91884 2.193,2.09761 0.114,0.60853 -0.502,0.0876 -1.023,1.70468 0.506,1.54953 0.395,0.21158 0.313,-0.83522 0.706,0.70324 0.737,-0.47554 1.493,0.134 -0.091,-1.42461 -0.803,-0.6186 0.809,-0.16422 -0.137,-0.92488 0.441,-0.37983 0.037,1.24325 0.547,-0.46042 0.138,0.42617 0.467,-0.72339 0.348,1.19691 1.182,-0.38386 0.274,0.68006 0.826,-0.4302 1.362,0.2277 -0.332,0.77476 1.021,0.0474 -0.161,2.61646 0.695,-0.0846 0.092,-0.58435 0.522,0.45539 0.154,-1.25535 0.762,0.59141 0.828,-0.58536 0.537,0.3496 0.324,-0.16926 -0.55,-0.43624 0.809,-0.44028 0.442,-0.0363 -0.136,0.54505 0.666,-0.19746 0.276,0.6186 0.086,-1.24527 1.374,-0.48259 -0.051,-0.49669 1.082,-0.53297 -0.447,-1.03671 0.25,-0.56723 1.438,0.0796 0.515,0.73345 1.148,-1.15156 0.243,1.23519 -0.745,0.2831 0.044,1.30169 0.444,-0.005 0.406,-0.89566 1.102,0.18941 0.07,-0.73145 1.516,0.98937 0.098,1.37926 -0.697,0.93798 0.512,0.50173 -0.084,0.55715 -0.865,-0.0816 -0.12,0.4574 0.469,0.68309 1.57,-0.28815 0.1,0.54506 0.7,0.15616 -0.224,1.28859 0.93,-0.66394 3.414,0.19545 -0.746,4.80576 0.884,0.48965 -0.636,0.26497 0.508,0.35262 0.695,-0.33146 0.241,0.44632 0.749,-0.20553 1.027,1.12638 0.729,-0.94402 0.457,0.80499 -0.184,1.24425 -0.581,0.36573 0.589,0.66091 -1.263,0.79391 0.402,0.47957 -0.545,0.33751 0.056,0.62163 -1.11,0.45639 0.133,1.46793 -0.738,-0.11486 0.275,1.46087 -1.203,0.11788 -0.689,-0.70726 -0.886,1.73994 -1.298,-0.005 -0.428,2.03715 0,0 -2.093,-0.37478 -1.548,-1.55457 -0.666,-0.0756 -0.281,1.08406 -0.42,-0.004 -0.75,-1.15459 -0.435,0.7657 -0.326,-0.17833 0.528,-0.73245 -0.35,-0.48057 -2.781,0.95812 0.306,1.00952 -1.425,2.63964 -0.578,-0.20956 -0.533,0.52994 -0.504,-0.54002 -1.339,0.35666 0.157,0.78484 -0.582,1.35407 0.177,1.09314 0.583,0.15515 -0.649,0.67402 1.043,-0.19042 -0.107,1.47699 -0.34,1.17273 -1.279,1.50318 -1.518,0.46849 -0.095,1.27851 5.457,0.74958 0.881,1.32285 -1.654,2.04924 -0.607,1.53744 -3.686,0.12292 -0.157,1.20799 -0.505,-0.269 0.073,1.05888 -0.775,1.89308 -1.251,-0.60147 -0.699,0.42415 -0.864,-0.84327 -0.902,-0.0877 -0.308,0.39997 -2.601,0.44129 0.136,1.076 -0.789,-0.26195 -0.316,-1.11429 -0.716,0.26598 0.195,-0.41106 -0.57,-0.40803 -0.663,0.0413 -0.276,0.76872 -1.254,-0.38788 -1.49,2.97816 0.469,0.90473 -0.285,0.58435 -0.435,-0.48562 -1.471,-0.28512 -3.897,0.009 -0.412,-1.29161 -0.758,-0.58939 -1.106,0.91783 -0.584,-0.0897 0,0 -0.566,-0.89365 0.471,-0.34255 -0.235,-0.77678 -1.521,0.48561 -1.318,-1.56061 -1.12,0.0746 -0.722,-1.36415 -1.59,0.27001 -0.003,-2.55803 -2.375,1.01354 -2.464,-0.37278 -1.096,-0.93294 -0.517,-1.86185 -1.73,0.19444 -0.323,-0.81909 -0.82,0.19545 -0.572,-1.09817 -1.219,-0.17933 -1.97,-2.90361 -1.331,-0.005 0.047,-1.72382 -1.168,-0.86343 0.021,-0.95712 1.17,-0.18034 -0.168,-0.78686 -1.542,0.8725 -0.125,-0.73447 -1.125,-0.59946 -0.09,-0.98634 1.068,-0.45136 -1.071,-0.56823 -1.126,1.05183 -0.449,-1.34098 -0.885,0.17329 -0.339,-0.3496 0.161,-0.92388 -1.351,-0.46042 -0.063,0.67401 -0.739,0.13602 0.039,-1.17374 -0.891,0.11788 0.106,-0.29318 -0.574,-0.15012 0.499,-0.65689 -0.342,-0.6448 -2.621,0.77376 0,0 -0.965,-2.10365 -2.634,-10.6573 -0.512,-6.16488 -1.337,-5.02237 -0.768,-1.72786 -0.809,-0.39594 -0.627,-1.24728 -0.64,-3.47486 -0.611,-0.87048 -1.843,-6.03994 0.826,-0.61357 -0.599,-0.48662 -0.181,0.68611 -0.971,0.0302 -0.313,-1.75002 -0.524,-0.54808 0.32,-0.28814 -0.384,-1.61905 -0.669,-0.71633 -0.622,0.65084 -2.291,-1.75103 0.587,-0.13299 0.157,-0.89768 -0.396,-0.0121 -0.308,-1.05989 0,0 0.879,-0.538 0.754,0.24986 -0.068,-0.91279 0.831,0.64278 1.22,-0.98231 -0.176,-0.52289 0.851,-1.06593 -0.502,-1.21605 0.235,-1.02664 0.676,-0.8876 -0.318,-0.85033 -1.029,-0.74857 1.761,-0.76671 -0.278,-1.61602 -0.957,-0.46446 -0.003,-1.18481 -0.548,-1.00952 0.647,-0.7939 -0.69,-0.86645 0.298,-0.95108 -0.278,-0.97123 -0.496,-0.26799 -0.384,0.38083 -0.483,-0.69517 -0.35,0.62969 -0.986,0.0383 z"},{"id":"kl","n":"Kerala","d":"m 139.851,568.07111 2.621,-0.77376 0.342,0.6448 -0.499,0.65689 0.574,0.15012 -0.106,0.29318 0.891,-0.11788 -0.039,1.17373 0.739,-0.13601 0.063,-0.67401 1.351,0.46042 -0.161,0.92388 0.339,0.3496 0.885,-0.17329 0.449,1.34098 1.126,-1.05183 1.071,0.56823 -1.068,0.45136 0.09,0.98634 1.125,0.59946 0.125,0.73446 1.542,-0.87249 0.168,0.78686 -1.17,0.18034 -0.021,0.95712 1.168,0.86342 -0.047,1.72383 1.331,0.005 1.97,2.90361 1.219,0.17933 0.572,1.09817 0.82,-0.19545 0.323,0.81909 1.73,-0.19444 0.517,1.86185 1.096,0.93294 2.464,0.37278 2.375,-1.01355 0.003,2.55804 1.59,-0.27001 0.722,1.36415 1.12,-0.0746 1.318,1.56061 1.521,-0.48562 0.235,0.77678 -0.471,0.34255 0.566,0.89365 0,0 0.028,0.77175 -0.937,0.0191 -0.626,0.84932 -1.093,0.39393 -0.564,-0.61054 -0.946,0.60853 0.3,2.24067 0.794,-0.31837 0.897,0.63875 0.268,-0.30023 1.606,0.53699 0.795,1.1153 1.279,0.74253 0.601,-0.10579 0.042,1.26642 -1.963,1.32285 0.133,1.07399 0.73,-0.48259 2.834,0.36572 1.547,-0.97626 0.599,0.48057 -0.72,1.37423 0.996,0.49569 -0.034,1.57572 1.159,0.10881 -1.799,0.23475 -1.201,2.28802 3.525,1.33091 0.479,1.15459 1.002,0.16624 0.193,0.62061 -0.879,2.03616 0.358,0.97727 -1.416,0.0655 0.518,0.88056 -0.469,3.62598 0.67,1.17675 -0.412,1.37222 0.395,0.37478 0.539,-0.26497 -0.042,0.48965 0.904,0.9007 1.367,0.34355 1.418,-0.84125 0.279,-0.79492 2.326,-1.29463 1.239,0.12795 -0.16,0.73446 0.755,1.10926 -0.084,0.70525 0.71,0.28411 -0.433,1.87596 -1.507,0.56621 1.262,1.53845 0.229,1.42259 -0.509,0.22467 -0.745,1.63416 0.514,0.36068 -0.309,0.73346 0.524,0.55312 -0.506,0.18336 -0.033,1.23821 -0.383,0.13098 -0.796,2.32832 0.922,0.0393 1.237,0.8332 1.032,-0.59644 0.429,0.63371 0.337,-0.67703 0.202,1.46087 0.957,0.6317 -0.37,0.97324 -0.928,0.41811 -0.48,2.19131 -0.569,0.0101 -0.362,0.77577 0,1.74197 -0.632,0.62968 0.317,0.76771 -1.17,1.15762 -0.288,1.1022 -1.045,0.5239 1.005,1.37523 0.005,0.66293 0.508,-0.0353 0.801,1.23318 -0.593,1.77118 -0.798,0.86342 -0.444,-0.0544 2.299,4.24055 -0.369,0.76469 -1.278,0.16926 0.481,1.17877 -1.563,1.25333 0.52,1.39941 -0.79,-0.22165 -0.533,0.52692 0,0 -2.545,-1.84472 -7.182,-9.55913 -1.791,-1.40244 -0.576,-2.46232 -3.785,-8.43779 -2.105,-11.67991 0.332,-0.0887 0.889,1.69562 1.359,1.45281 0.002,2.57617 0.617,0.4302 -0.692,3.28948 0.546,0.39997 0,-0.41509 2.483,-0.11183 -1.797,-0.73749 0.296,-0.96216 -0.186,-0.83219 -0.39,0.0645 0.233,-1.05082 -0.652,-0.14206 -0.11,-3.43153 -0.779,-1.16366 -0.343,0.11183 0.245,0.6448 -0.349,-0.10176 -1.448,-3.00133 0.314,-1.05283 -1.233,-1.44274 0.791,3.53531 -0.407,0.0826 -2.611,-8.59193 -3.96,-8.7753 -1.099,-4.8249 -2.552,-7.15122 -1.111,-2.0301 -1.367,-0.6176 -1.57,-4.37959 -2.872,-3.3469 -1.041,-0.45841 -1.873,-3.13433 -0.738,-0.3899 -0.611,0.40099 -0.413,-1.92231 -4.361,-8.65742 -2.225,-5.48985 z"},{"id":"ld","n":"Lakshadweep","d":"m 102.28,662.9068 -0.04,0.46949 -0.372,0.39998 -0.373,0.005 -0.268,-0.10477 -0.011,-0.12997 0.116,0.10579 0.36,-0.0292 0.308,-0.18236 0.28,-0.53397 z m 12.194,-38.13376 -0.076,0.91682 -0.128,0.0887 -0.134,-0.31938 0.116,0.0181 0.087,-0.13601 0.135,-0.56823 z m -27.707,-0.68409 0.081,0.24683 -0.122,-0.0413 0.041,-0.20553 z m 27.905,-0.41509 0.087,0.30225 -0.064,0.25288 -0.023,-0.55513 z m -21.329,-8.97579 0.151,0.11183 -0.006,0.21964 -0.704,0.44833 0.559,-0.7798 z m 21.695,-5.20775 -0.029,0.0836 0.534,0.0594 -0.622,0.21964 -0.227,-0.0826 -0.011,-0.19545 0.355,-0.0846 z m -31.522,0.0363 0.343,-0.62868 0.11,-0.4564 0.134,-0.1481 0.122,0.006 -0.709,1.22713 z m 2.483,-2.69103 -0.064,0.0474 0.058,0.1602 -0.14,0.0181 0.029,-0.2015 0.117,-0.0242 z m 0.738,-0.15414 -0.273,0.21258 0.029,-0.11183 0.244,-0.10075 z m 8.478,-3.90909 0.029,0.17832 -0.268,0.36774 -0.104,-0.13097 0.018,-0.17833 0.325,-0.23676 z m -13.159,-1.68454 0.029,0.0534 -0.087,-0.0353 0.058,-0.0181 z m 14.386,-0.9551 -0.25,0.90775 -0.354,0.79492 0.349,-1.29968 0.255,-0.40299 z m 4.39,-5.08887 0.192,0.22568 0.052,0.33852 -0.082,0.0836 -0.122,-0.5108 -0.105,-0.0836 0.065,-0.0534 z m -17.031,-2.20944 0.058,0.11284 -0.087,-0.0292 0.029,-0.0836 z m 11.048,-2.24672 0.053,0.30326 -0.245,0.24381 0.192,-0.54707 z"},{"id":"mp","n":"Madhya Pradesh","d":"m 209.826,253.29481 1.069,0.35564 0.444,-1.01354 1.45,-0.2428 0.804,1.16365 0.756,-0.17429 0.521,0.80499 2.409,0.94906 1.951,-0.27202 1.179,-0.72742 0.159,0.49065 0.379,-0.31031 0.53,0.6579 0.943,-0.0222 1.12,1.42863 0.817,-0.20453 0.925,0.38991 -0.214,0.79995 1.157,-0.51383 0.261,1.73894 -0.545,0.85436 0.245,-0.19344 0.139,0.73548 0.473,-0.0161 0.845,1.13343 -0.261,1.10724 1.639,0.26396 -0.199,0.64782 -0.637,-0.0161 -0.21,1.29061 1.193,0.41509 -0.379,0.23071 0.229,0.44632 -0.686,0.0957 -0.215,0.92488 -0.342,-0.35565 -0.632,0.48259 0.419,0.79794 -0.767,-0.0322 -0.115,0.8604 -0.786,0.0464 0.488,0.94704 -1.215,0.36976 1.267,1.33997 -1.232,1.04679 -0.309,2.04421 -1.113,0.78585 0.132,1.05787 -0.755,0.22769 0.32,1.42964 -1.06,-0.72137 -0.26,0.27807 0.49,0.0695 -0.037,0.36874 -1.543,1.17172 1.351,1.73693 -0.128,1.16164 -2.683,0.70827 -0.595,0.66193 -0.837,-0.54506 -0.575,0.57629 -1.987,-0.41711 -0.65,0.70424 -0.542,-0.27706 -0.432,0.72036 0.252,1.28456 -0.907,0.67905 -0.624,-0.15011 -0.362,1.2503 -0.728,0.60853 0.749,0.88458 -0.487,0.59644 0.777,0.30225 0.197,1.20396 0.905,0.65588 -0.26,0.5239 1.279,0.6055 -0.589,0.36069 0.515,0.57225 -0.996,-0.0403 -1.415,0.9672 -0.005,2.06537 -3.394,2.72427 -0.033,0.57025 0.946,1.01757 0.238,1.5183 1.007,1.85278 -0.2,2.5127 -0.82,0.81607 1.044,1.07399 -0.057,0.66394 1.969,1.41856 -0.732,1.29262 1.123,1.24426 1.154,-0.50879 1.478,-2.21548 1.53,0.84932 1.898,2.57717 0.623,0.24382 0.698,-0.44532 0.286,0.33449 0.301,-0.44229 0.658,1.8004 0.457,-0.69114 1.368,-0.29419 0.605,-1.79839 1.237,-1.20597 0.367,-2.02003 -1.587,-0.58636 0.11,-0.78484 0.354,0.37579 0.746,-0.28713 -1.772,-3.29049 -2.195,1.075 -0.574,-0.27404 -0.197,-1.26945 0.677,-1.01958 -0.164,-2.09761 0.335,-0.46244 -0.337,-1.07198 -2.011,-0.94805 -0.308,-0.96821 -0.662,-0.47755 0.416,-2.23564 -0.937,-0.84226 -0.598,-3.72573 -1.505,-0.81809 -0.893,0.54002 -0.559,-0.41912 0.277,-0.35967 0.554,0.25892 0.526,-0.71532 0.169,0.4574 0.52,-0.0564 0.343,-0.46445 -0.342,-0.84529 1.069,0.25691 -0.316,-1.01656 0.57,0.0836 0.317,-0.57931 0.526,0.24583 0.505,-0.87149 0.692,-0.0876 0.327,0.43927 -0.676,0.58032 -0.264,-0.37681 0.029,0.74555 1.07,0.2146 0.097,0.59845 1.062,-0.12594 -0.445,-1.26138 1.461,-0.41106 -1.211,-0.0796 -0.636,-0.68409 0.149,-0.86847 0.518,0.57025 1.535,0.2428 0.332,0.26296 -0.667,0.18739 0.428,0.3214 0.479,-0.806 -0.604,-0.99541 0.998,-0.33247 -0.035,-0.75966 0.754,-0.0544 0.136,0.41912 0.291,-0.42819 0.233,0.66394 -0.534,0.2418 0.404,0.94604 -0.679,0.76973 0.542,0.43121 0.649,-0.24482 0.385,1.45986 -1.044,0.56218 -0.758,-0.54606 0.81,-0.0423 0.381,-0.53498 -1.561,0.29117 -0.775,0.82413 0.12,0.45942 -1.079,0.40703 -0.182,0.39897 0.595,-0.0514 -0.126,0.66998 0.756,0.96921 0.727,-2.6749 1.07,0.2962 0.528,-0.42214 0.36,1.50117 -0.615,0.52189 -0.671,-0.27102 -0.354,0.67099 -0.331,-0.23978 -0.084,2.08149 1.601,-1.25635 0.994,0.56218 -0.024,-0.87652 -0.492,-0.25893 0.708,-0.74353 0.149,0.66696 0.928,0.52189 -0.667,0.90775 -0.059,1.00548 0.446,0.11587 0.863,-1.26038 0.756,0.65789 -0.263,0.47453 0.447,0.76268 1.049,-0.16019 -0.262,-0.57125 0.378,-0.20352 0.451,0.86544 0.67,-0.0605 0.107,-0.5652 -0.62,-0.17531 0.46,-0.29217 0.488,0.17832 0.019,0.72238 0.903,-0.25993 0.237,-0.43021 -0.748,-1.05485 -0.109,-1.17574 1.235,1.09615 0.301,-0.31131 -0.374,-0.3627 0.23,-0.9944 -0.629,0.25187 -0.467,-0.65789 -0.593,0.43725 0.015,-0.9007 0.724,-0.69518 1.072,0.16624 -0.317,0.90473 0.464,0.66495 0.303,-0.67099 1.002,0.81406 0.881,-0.57226 0.691,0.31434 -0.653,0.0202 -0.673,1.02966 0.328,0.29016 -0.693,0.0876 -0.539,0.89264 0.32,1.31579 0.335,-0.59341 0.333,0.73144 0.781,-0.62364 -0.164,0.88257 0.614,0.31434 1.584,-2.19635 0.506,0.70122 0.274,-0.17228 -0.103,0.54002 3.093,-0.28815 2.309,1.05082 -0.173,-0.80801 0.511,-0.39192 -0.522,-2.0835 1.157,-0.38789 0.231,0.54506 0.61,-0.89264 1.134,0.0756 0.502,-1.72887 1.31,-0.29418 0.837,0.404 1.352,-1.04981 0.126,-0.75562 1.074,0.26195 0.223,-0.55312 1.149,0.96216 -0.14,2.284 1.548,1.19186 0.44,-0.12694 0.517,1.59588 -1.516,0.67804 -1.766,2.65476 1.04,0.62666 0.884,-0.52994 0.488,0.37781 -0.343,-1.11127 1.568,-0.56319 0.618,0.86544 0.502,-0.0141 0.121,-1.02462 -0.499,-0.29419 0.698,0.0282 0.71,0.77275 0.399,-0.5501 0.928,0.44532 -0.255,-1.92432 0.791,0.74051 -0.65,0.43725 1.151,0.69417 0.481,-0.17027 -0.12,0.63976 1.123,-0.40904 1.02,0.23475 0.001,-0.5229 -1.062,-0.31635 0.002,-0.5773 -0.539,-0.33045 2.093,-0.21561 0.589,0.83723 0.179,-1.90921 0.874,-0.0675 0.563,0.81809 -0.836,0.84932 0.119,1.21806 -0.921,0.73749 0.45,0.95007 -1.218,0.61054 0.255,0.63271 0.685,0.2287 1.045,-0.33146 0,0 0.319,0.21459 -0.057,-0.39594 0,0 0.827,-0.36472 0.385,1.08206 1.289,-0.15617 -0.152,-0.50576 1.4,0.0474 1.173,1.39236 0.607,-1.53643 0.786,0.54909 -0.305,0.12795 0.59,-0.12292 -0.228,-1.41553 1.254,-1.68353 -0.333,-0.85939 0.49,-1.44072 0.78,0.0403 0.173,1.15157 -0.035,-1.09515 0.355,-0.20654 1.283,1.14351 0.816,-0.24281 0.17,0.537 -0.784,0.0615 1.734,0.76066 0.5,-0.7385 -0.727,-0.70222 0.472,-0.35263 0.612,0.2015 -0.316,-1.00548 1.19,-0.2015 0.322,0.63674 0.779,0.19948 -0.562,0.53901 0.19,0.83824 0.325,-0.51987 0.318,0.44935 -0.798,0.54304 0.221,0.44128 1.137,-0.43927 0.486,0.83219 1.057,-0.11384 1.189,0.89264 0.841,-0.21359 1.188,0.61457 0.259,-0.38889 0.284,1.82055 -0.327,0.8876 1.313,1.43165 0.957,-0.46445 2.247,1.35105 0.988,0 0.765,-0.74555 -0.355,0.45942 0.638,0.53498 -0.421,-0.0191 -0.345,0.98735 0.856,0.25187 -0.299,-0.54002 0.488,0.007 -0.039,-0.35364 0.364,0.29218 0.111,-0.49367 -0.287,2.44922 0.484,0.0816 0.216,-0.46748 0.692,0.37882 -0.052,1.29866 0.75,-0.23172 1.662,0.59845 -0.158,-1.98477 0.643,-0.51785 0.346,0.65386 1.457,-0.0101 0.226,0.60953 2.694,-1.11832 0.795,0.57025 -0.016,0.72539 1.415,-0.0322 -0.056,1.05788 0.759,10e-4 0.093,1.08608 -1.146,0.25792 -0.701,-0.33952 0.065,0.98835 0.438,0.31233 -0.616,2.64065 1.118,0.27907 0.075,1.8548 -0.298,1.29564 -0.48,0.29621 -0.138,1.93742 -1.037,-0.44733 -0.282,0.54405 1.068,1.24123 1.211,0.0665 -0.508,1.29765 1.158,0.37278 0.219,0.96619 0,0 -1.249,0.93596 -1.917,0.33046 -0.094,1.17776 -1.383,0.77175 -1.227,-0.0282 0.359,0.6861 -0.592,0.2277 -1.177,-0.62264 -2.758,0.17732 -1.527,-0.41811 -0.61,0.34356 -0.563,-0.57428 0.097,-0.48259 -0.869,0.75764 -2.449,-0.0141 -0.935,-0.97627 -1.047,0.23576 -0.717,-0.46144 -1.33,1.11631 -1.471,0.28512 -1.331,-0.65487 0.082,-0.42517 -1.285,-1.52837 -1.069,0.42718 -0.253,1.22209 0.672,0.52491 0.191,1.36818 0.72,0.39292 0.277,0.74656 -0.925,1.3984 -0.625,-0.0151 -0.221,1.39539 -0.69,0.26094 0.154,0.77073 0.599,0.10176 0.028,0.99742 0.443,0.37781 0.551,-0.94301 0.807,0.1884 0.899,-1.00851 1.436,0.49468 0.472,0.78887 1.867,-0.47453 1.251,2.72025 0.835,-0.23677 -0.031,0.81205 0.653,0.22971 1.105,-0.45237 0.259,0.95511 0.564,-0.13702 1.006,0.83219 0.075,0.93294 -0.984,1.29866 0.18,1.95959 -0.736,0.86644 -1.021,-0.29721 -0.901,0.83723 -1.8,0.0524 -0.411,0.83925 0.456,1.91021 -1.68,0.95914 -0.076,0.54908 -1.821,0.39595 -0.178,0.89164 0.49,1.53945 -0.789,0.91279 0.338,1.42964 -0.465,0.35363 -0.368,-0.63976 -0.333,0.60349 -1.057,0.40099 -0.164,1.43165 -0.526,0.10579 -0.163,0.57427 -2.025,-0.0222 -0.821,1.05988 -0.875,-0.0151 0.209,0.60349 -0.494,-0.27001 -0.583,0.86141 -0.373,-1.45281 -1.169,-0.43121 -0.397,0.96619 -0.596,-0.40199 -1.195,1.08507 -0.802,-0.8735 -1.467,1.11329 0.08,3.32575 -0.61,1.08003 -1.366,0.39696 -0.076,2.18526 -0.941,0.40904 0.688,0.40199 -0.096,0.80096 -0.747,0.0715 -0.27,-1.2372 -0.831,-0.13904 -1.362,3.57964 -0.572,0.0927 0.379,0.47856 -0.102,2.956 -0.429,1.29463 -1.428,-0.23676 -0.512,1.04175 -0.194,2.82099 0.439,2.58625 -1.542,3.18167 0,0 -1.327,0.13501 -2.254,-1.64122 -0.778,-0.10578 -0.166,0.68107 -0.775,-0.0987 -0.3,-0.69618 0.466,-0.69316 -0.852,-1.86487 -2.31,-2.23766 -1.508,-0.31635 -1.534,0.61256 -1.075,1.1828 -1.466,0.44834 -1.197,-0.49871 -0.43,0.72942 -1.23,-0.14608 -2.605,-1.61401 -1.783,1.02361 -2.32,0.29218 -1.006,-2.93081 -1.524,-0.3899 -0.441,0.38083 -0.956,-0.0977 -2.519,-1.01656 -0.184,1.64927 -1.509,-0.21963 -1.25,1.3843 -1.645,-0.0524 -0.316,-0.3889 -1.7,0.59443 0.306,0.72338 -0.49,0.12292 0.758,0.9279 -0.184,0.59342 -0.755,-0.29722 -0.334,0.35162 -1.993,-0.0937 -0.26,0.49468 -0.539,-0.60147 -0.559,0.65789 -2.824,-0.50072 -0.383,-0.64984 -1.214,-0.28713 -1.643,0.60248 -0.157,-2.25982 -0.901,-0.3768 -0.389,0.91078 -0.506,-0.27706 -0.684,0.4312 -0.795,-0.51583 0.065,0.53296 -1.848,0.27001 -0.243,1.3571 -4.827,2.5137 -1.191,0.20755 -1.727,-0.7788 -0.124,0.48461 -0.911,0.11385 -0.336,0.47251 -0.599,0.12695 -0.296,-0.85537 -0.5,0.57629 -0.34,-0.49267 -1.035,-0.004 0.068,0.59745 -0.426,0.0564 -2.039,-0.29822 -0.371,-1.78327 -0.649,-0.36068 -0.447,-1.35509 0.849,-0.52994 2.292,0.6045 0.84,-0.29318 -0.756,-0.44834 0.007,-1.45281 -0.611,-1.66841 -1.396,-1.58984 -3.961,0.19647 -0.065,0.86947 -1.226,0.14306 -0.36,0.53901 -0.752,-0.75058 -0.287,0.31232 -1.788,-0.21359 -3.584,2.7545 -1.025,-0.32039 -0.39,0.49469 -0.8,-0.10075 -0.157,1.29362 -0.521,0.39494 0.604,0.7385 -0.159,0.52692 -3.342,2.95902 0.765,1.18582 -0.79,2.01902 -2.846,-0.0766 -0.726,1.82559 -1.598,0.84327 -1.981,0.0453 -0.411,-0.43423 -1.873,0.22467 -1.228,-1.79838 1.107,-0.13702 0.123,-0.39393 -0.593,-1.12135 0.31,-0.47251 -1.267,-2.58423 -0.969,0.47856 -1.751,-0.92992 -1.688,-0.12695 -4.494,0.43424 -1.351,-0.33046 -1.272,0.50677 -1.669,-0.48864 -1.465,0.25288 -0.775,-0.45639 -1.245,0.31434 -0.048,-0.59342 -1.67,0.1068 -2.192,-1.09717 -1.202,-2.37366 -3.262,-1.47296 -2.32,0.4433 -4.86,-1.612 -0.137,-0.8201 -0.861,-0.1884 -0.158,-1.81652 0.498,-2.29508 -0.713,-1.03369 -0.937,-0.3768 -0.055,-1.25232 -1.208,0.14407 -0.705,0.9269 -1.1,0.26497 -0.259,0.71633 -1.865,0.22971 -1.143,-0.64279 0,0 0.164,-0.73245 -1.175,-0.65688 1.738,-1.60898 -0.546,-0.42717 -0.511,0.1753 -0.156,-2.6074 -0.984,-0.20452 0.331,-0.49267 -0.679,-0.95309 0.268,-1.68857 0.837,-0.25892 0.467,0.89163 1.189,0.23475 0.329,-1.03571 0.424,0.20654 0.648,-0.941 0.758,0.12593 -0.841,-0.87652 -1.034,-0.0907 -0.289,-0.92388 -0.086,0.76469 -0.537,0.27203 -0.352,-0.55715 -0.445,0.81406 -0.412,-1.06694 -0.528,0.0504 0.15,-0.97324 -0.886,0.40199 -0.173,-0.39897 0.672,-0.96518 1.812,0.75965 2.345,-2.89252 2.488,0.0282 0.395,-1.98175 1.588,-2.90864 -0.575,-1.48908 -1.069,0.56117 -0.803,-0.76771 -0.427,-0.72036 0.611,-0.34859 -1.006,-1.88402 0,0 1.432,-1.12336 2.535,0.52894 0.7,-0.98735 1.305,-0.29016 1.279,-1.29161 0.971,0.15415 0.631,-0.39696 0.002,-0.4705 -1.062,0.22064 0.567,-0.4443 -0.439,-0.67704 -1.149,0.28411 -1.557,-0.93999 -0.386,0.42012 -0.736,-1.05585 1.098,-1.11933 0.068,-1.02362 0.825,-0.8876 0.865,-0.0695 0.962,-0.89869 0.69,0.0736 1.075,-1.0881 0.375,0.32039 0.89,-0.46043 1.269,-1.57371 0.705,-0.17027 -0.672,-1.20093 0.689,-1.19187 -0.73,-3.18672 0.328,-1.41855 1.5,-2.15705 -2.341,-4.22343 0.517,-0.46446 -0.242,-0.64379 -0.515,-0.43725 -2.447,-0.0453 0.646,-0.78584 0.07,-1.26139 1.489,-2.20541 -0.834,0.12392 -0.03,-0.67301 -0.793,0.17934 -1.403,-0.63473 0.938,-1.00649 -0.184,-0.97324 0.882,-0.3224 -0.139,-0.59946 0.704,-0.80599 -0.875,-0.37076 0.503,-2.49154 1.958,3.2391 1.047,-0.11687 0.404,-0.93294 0.789,-0.17631 -0.135,-1.02161 0.562,-0.001 -0.276,-1.00045 -1.886,0.20553 -1.223,-0.59845 -0.203,0.47151 0.147,-1.39942 -0.676,-1.74095 0.476,-1.05888 0.437,0.86342 0.366,-0.29519 0.592,0.49367 0.149,0.84529 2.581,0.75361 0.271,-0.52491 1.309,-0.16422 -0.066,-1.76513 1.019,-0.60853 -0.11,-1.24527 3.903,0.0615 0.125,0.40904 -0.682,0.43121 0.388,1.00448 -0.495,1.44978 -0.795,-1.76513 -0.2,0.34255 0.56,0.89667 -0.662,0.77376 1.043,0.46748 0.308,-0.40602 2.056,-0.13199 -0.149,0.66697 -2.331,1.16869 -0.561,-0.9279 -1.079,-0.13098 0.472,-0.84428 -0.555,0.13098 -0.319,-0.46144 -0.144,0.59443 1.059,1.0891 -0.952,0.62969 -0.438,0.96618 0.658,1.05485 1.053,-0.23777 3.865,0.91078 2.722,-0.67905 0.658,0.79088 3.063,-1.76312 1.656,0.806 -0.243,1.34703 0.453,0.42516 -0.432,0.91682 0.214,0.40804 0.525,-0.39796 1.129,0.95611 -0.226,0.44531 0.386,0.43222 -0.711,0.54808 0.434,0.39595 -0.059,0.83622 -1.292,0.85738 -1.175,-1.29564 -0.888,1.07802 0.137,0.43927 -0.594,0.0937 0.231,1.31983 0.569,0.85738 0.965,0.16623 0.328,1.31277 -1.117,0.58737 -0.628,1.8679 0.686,0.0141 0.279,0.67099 0.967,-0.0363 -0.042,0.82514 -1.134,0.30729 -0.368,1.47296 -1.29,0.66293 -0.654,-1.48001 -0.721,0.77375 -1.065,0.18236 -0.354,-0.70726 -1.101,-0.59745 -1.038,1.56162 -0.173,1.37524 2.179,1.39538 0.326,0.42315 -0.421,0.35665 0.554,0.58636 1.45,-0.0363 0.684,0.94705 0.062,-1.344 0.637,0.005 0.236,-0.89768 -0.649,-0.43423 0.088,-0.6176 0.993,0.32139 0.571,0.82917 0.359,-0.46949 1.391,-0.48763 0.376,0.25288 2.035,-1.10925 -0.327,-2.12179 1.816,-1.15459 1.837,-0.45136 -0.28,-2.32329 0.694,-1.0891 -0.24,-0.95612 0.889,-1.06391 0.434,0.47352 -0.242,0.60148 0.438,1.56464 1.406,0.0252 0.924,-0.8725 1.833,1.06291 0.192,-0.44934 0.62,0.23374 0.35,-0.3355 1.287,1.56263 1.011,-0.39695 -0.292,-0.46245 0.661,-0.66998 -0.195,-0.45136 0.543,0.17027 0.049,-0.47554 1.604,-0.51181 0.2,0.83421 -0.593,1.27347 0.564,0.50577 1.128,-0.0151 0.965,1.18884 1.149,-0.42718 0.92,0.18035 0.339,-1.32386 0.593,-0.404 -1.471,-1.49009 -0.712,-1.55658 0.233,-3.00335 -0.769,-1.50419 1.081,-0.34558 0.28,0.55514 0.697,-0.42114 0.037,1.28758 1.061,0.61861 0.757,-0.39293 0.638,-1.17272 0.384,0.0524 0.301,-1.00045 -0.11,-1.67345 -0.686,-1.57976 -1.145,-0.48057 -0.424,-0.77981 -0.886,0.43121 -1.3,-0.0826 -0.957,-1.60494 0.63,-0.47151 1.986,-0.22165 0.468,-0.53297 -0.734,-0.34758 0.147,-0.66697 -0.621,-0.0675 -0.771,-2.0966 2.917,-1.612 1.749,0.50879 0.779,-0.25792 1.154,-1.03369 1.94,-0.12795 0.849,0.81909 2.003,-0.68107 -0.163,-1.73491 0.571,-0.11284 -0.243,-0.77073 -1.188,-1.05485 0.464,-1.12437 -0.741,-0.12392 0.522,-2.0291 -1.174,-0.54405 -0.467,0.29822 -1.313,1.16366 -0.316,1.43972 -2.714,-0.65589 -1.074,0.89567 -1.37,0.0907 -0.354,0.50577 -1.018,-1.09112 -1.051,-0.1884 -1.526,0.42516 -0.07,-0.55715 -1.794,-0.2156 -1.644,-1.00951 -0.284,-0.98634 -0.516,-0.25389 -0.921,-2.03313 -0.199,-3.32474 -0.692,-0.51685 0.097,-0.53699 1.01,-0.36875 -0.027,-1.49109 1.327,-1.77622 0.709,0.0776 0.409,-0.88559 1.826,0.14709 0.608,-0.45538 -0.136,-0.45842 1.055,-0.26295 0.71,-1.36012 -0.206,-0.42718 1.201,-1.48807 2.057,-0.9128 1.02,-1.15761 1.192,-0.20956 0.677,-1.10119 1.655,0.0131 1.818,-1.36113 0.936,-1.44273 2.047,-0.18135 -0.099,-0.98231 1.992,-0.18739 3.032,-2.18829 0.968,0.0957 0.636,-0.96115 1.437,-0.22366 0.155,-1.05687 1.235,-0.47956 0.318,-0.98433 1.116,-0.0665 0.928,-0.88257 1.958,0.46042 0.071,-1.29362 0.564,-0.38789 -0.34,-0.99641 1.597,0.12996 -0.318,-0.83521 z"},{"id":"mh","n":"Maharashtra","d":"m 124.757,365.77277 1.144,0.64279 1.865,-0.22971 0.258,-0.71633 1.101,-0.26598 0.705,-0.9269 1.208,-0.14407 0.055,1.25232 0.937,0.3768 0.713,1.03269 -0.499,2.29507 0.159,1.81652 0.861,0.18941 0.136,0.8191 4.861,1.613 2.319,-0.4433 3.263,1.47296 1.201,2.37366 2.193,1.09717 1.67,-0.1068 0.047,0.59443 1.245,-0.31535 0.775,0.4564 1.465,-0.25289 1.669,0.48864 1.272,-0.50677 1.35,0.32945 4.494,-0.43423 1.688,0.12694 1.751,0.92992 0.969,-0.47856 1.267,2.58322 -0.31,0.47353 0.592,1.12034 -0.123,0.39493 -1.107,0.13702 1.228,1.79839 1.874,-0.22568 0.411,0.43523 1.98,-0.0453 1.598,-0.84328 0.726,-1.82659 2.847,0.0766 0.79,-2.01902 -0.765,-1.18583 3.342,-2.96002 0.16,-0.52592 -0.604,-0.73849 0.521,-0.39494 0.157,-1.29363 0.8,0.10075 0.39,-0.49468 1.025,0.32039 3.584,-2.7545 1.789,0.2146 0.287,-0.31334 0.752,0.75059 0.36,-0.53901 1.226,-0.14307 0.064,-0.86947 3.961,-0.19646 1.396,1.58983 0.61,1.66842 -0.007,1.45281 0.756,0.44733 -0.84,0.29318 -2.292,-0.6045 -0.849,0.52894 0.447,1.35609 0.649,0.35967 0.371,1.78428 2.039,0.29822 0.426,-0.0564 -0.068,-0.59845 1.034,0.004 0.34,0.49266 0.5,-0.57629 0.296,0.85638 0.599,-0.12695 0.336,-0.47352 0.911,-0.11284 0.124,-0.48461 1.727,0.7788 1.191,-0.20755 4.827,-2.5137 0.243,-1.3571 1.849,-0.27102 -0.065,-0.53195 0.795,0.51583 0.684,-0.4312 0.506,0.27605 0.388,-0.91078 0.901,0.37681 0.157,2.25981 1.643,-0.60248 1.213,0.28713 0.384,0.64984 2.824,0.50073 0.559,-0.6579 0.539,0.60248 0.26,-0.49468 1.993,0.0937 0.333,-0.35162 0.755,0.29722 0.184,-0.59342 -0.758,-0.9279 0.49,-0.12292 -0.306,-0.72338 1.7,-0.59543 0.316,0.3899 1.644,0.0524 1.25,-1.3843 1.509,0.21963 0.184,-1.64927 2.519,1.01656 0.957,0.0977 0.441,-0.38083 1.523,0.39091 1.006,2.9298 2.32,-0.29218 1.782,-1.02361 2.605,1.61501 1.229,0.14609 0.431,-0.72943 1.196,0.49871 1.466,-0.44833 1.075,-1.1828 1.534,-0.61256 1.508,0.31635 2.311,2.23765 0.852,1.86488 -0.465,0.69316 0.299,0.69517 0.775,0.0997 0.166,-0.68107 0.779,0.10478 2.253,1.64122 1.327,-0.13501 0,0 0.344,0.73145 -0.788,1.08205 -3.726,1.73994 -0.502,1.70167 0.294,1.35911 -0.494,0.60853 0.666,1.73995 1.806,-0.0403 0.077,3.78113 0.724,1.83163 -1.518,0.65084 -0.544,0.84126 0.634,0.71633 1.16,-0.61155 1.151,0.19143 -0.76,4.66169 0.665,1.3853 -1.585,0.59947 -0.653,0.83219 -2.677,0.62364 0.649,1.15056 -0.585,0.61256 0.164,0.41912 2.181,0.11384 0.887,0.64984 0.121,0.98533 -0.013,1.75204 -0.527,1.25635 -0.835,0.0685 -0.77,-0.55513 -0.783,0.44934 0.029,0.59241 1.57,0.15616 0.311,0.672 -1.378,1.3037 -0.714,-0.13299 -0.06,0.48259 1.209,0.0373 0.537,0.4564 -0.187,-1.16467 1.534,0.11989 -0.058,0.99541 2.641,1.83465 -0.188,1.78025 1.342,0.0866 0.951,0.89164 1.281,0.12594 0.372,0.74454 0.705,0.22567 0.272,1.18684 -2.18,0.86644 1.194,1.46289 -2.005,1.64726 -1.27,0.0715 -0.349,-0.9541 -1.293,0.42919 -0.886,-2.08249 -1.931,1.46288 -0.808,1.64424 -1.124,0.48662 0.07,1.11227 -1.294,1.05385 -0.057,1.479 -1.139,1.94145 -0.001,1.29765 1.692,2.32329 -1.506,1.30874 -0.72,0.11284 0.531,0.92488 0,0 -1.374,0.45338 -0.271,0.4836 -0.646,-0.45036 -0.99,0.43827 -2.061,-2.00492 -1.682,-0.39091 -0.795,-1.02866 0.942,-0.62162 -0.094,-3.60785 -0.385,-0.56923 -1.183,0.28209 -0.032,-1.54147 1.783,-1.47497 -0.482,-1.23822 0.871,-1.57874 0.235,-2.29911 -0.687,-1.4115 -2.344,-1.612 -0.896,-1.25937 -0.944,-0.21258 -2.106,0.62565 -0.872,1.58379 -0.954,-0.36169 -0.206,-0.63271 -1.512,1.13545 -2.123,-1.64021 -1.146,0.12695 -0.198,-0.54808 -1.276,-0.49871 -0.151,1.90719 -0.624,0.78182 0.337,0.53095 -0.945,0.15717 -1.568,-1.49613 -1.769,-0.26598 -0.534,-0.49166 -0.802,0.22769 0.544,-0.7395 -0.243,-1.42762 -1.11,-0.41207 -1.196,0.25389 -0.276,-2.27191 -1.272,-0.45438 -1.432,0.26699 -2.361,-1.12941 -1.62,-0.0937 -0.677,0.63573 -0.371,-0.51786 -1.644,-0.44632 -0.283,-0.9541 -1.003,-0.0887 -0.35,-0.72036 -0.531,1.46994 0.939,0.23072 0.602,1.29564 -0.47,1.50218 -1.245,0.53196 -0.337,0.5914 0.864,1.31277 0.003,0.72136 -0.671,0.30225 0.624,2.26385 -2.653,0.99238 0.313,1.77823 -0.567,2.11978 -1.838,-0.40905 -0.651,0.28815 -0.113,-0.64581 -2.027,-1.56464 -1.843,0.86947 0.022,0.39998 0.917,0.37479 -0.803,0.26597 -0.436,1.29363 0.248,0.35968 -0.572,1.00044 0.357,1.01153 -0.952,-0.26397 -0.115,1.12336 -0.743,-0.23777 -0.09,0.74253 0.208,1.04578 1.042,-0.0212 -0.093,0.73044 0.859,-0.0635 -0.277,0.90775 0.86,0.0615 1.276,1.91021 -2.2,0.32845 -1.068,2.73031 -0.603,-0.50878 -0.519,0.68913 0.076,2.68094 -1.652,0.60954 -0.183,-0.56319 -1.079,0.11284 0.079,1.62106 -0.513,-0.21157 -0.635,0.45035 0.817,0.39695 -1.241,0.39897 0.613,0.21057 -0.748,1.51427 0.993,0.69215 -0.355,0.58737 0,0 -0.847,-0.33953 0.015,0.62465 -0.938,0.40804 -0.607,-1.02866 -1.624,-0.0917 1.074,-1.7198 -0.845,-0.269 -0.002,-1.03772 -0.577,0.38385 -0.517,-0.51986 -1.616,0.99742 0.101,0.84126 -1.039,1.27851 0.226,0.76771 -0.746,-0.0645 -0.43,1.41957 -1.14,0.47453 0.279,0.93496 -1.072,0.008 -0.52,-0.69316 -0.186,0.46546 -0.755,-0.56923 -0.707,0.0796 -0.661,1.51628 0.957,0.41912 -0.445,0.51584 0.16,0.75159 -0.773,0.14206 -0.026,2.60337 -2.379,1.03067 -1.3,-0.65387 -0.067,0.90272 1.061,0.67301 -0.532,0.86745 -0.985,0.11385 0.249,0.98735 -0.617,0.24079 -0.159,1.01455 -0.573,-0.1743 -1.02,-1.77017 -0.863,1.45483 0.001,-1.27348 -1.038,0.0242 -0.001,0.96115 -0.781,0.0373 0.062,1.16265 -1.268,0.35766 -0.273,0.88458 -1.758,0.20553 0.175,1.14956 0.546,0.44733 -0.474,0.61155 0.661,0.0191 -0.926,0.54304 0.06,0.80197 0.827,-0.0464 -0.234,1.3037 0.964,0.12594 -0.552,1.2634 -0.61,0.0333 -0.181,-0.86343 -1.418,0.42618 -0.659,-0.96922 -1.508,0.56823 0.072,1.13243 -0.264,-0.96015 -0.877,-0.55916 -0.889,0.79693 -0.506,-0.53196 -2.583,0.66294 -0.785,-0.64883 -0.134,-1.39841 -0.529,0.69215 -0.779,-0.81405 -0.469,1.15761 -1.367,-1.13646 -0.96,0.20352 -0.285,-0.99642 -0.878,-0.4302 -0.414,1.88201 -0.78,0.19646 0.131,0.72741 0.592,0.16422 -0.15,0.85738 1.129,0.91884 0.047,1.16568 -0.714,0.83722 1.057,1.6664 -0.002,0.68712 -0.725,0.57931 0.596,0.0151 0.049,1.65431 -0.619,0.20251 -0.719,-0.40703 -0.024,-0.73447 -0.706,-0.10276 -0.114,0.9672 -1.629,0.45438 -0.515,-0.92992 -0.772,0.47957 -0.759,-0.28311 -1.035,0.52289 -1.19,-0.0494 -0.119,1.76514 -1.401,0.74252 -0.684,-0.0373 0.135,-0.69014 -1.016,0 -1.062,-1.64625 -1.225,0.50375 -0.034,-0.3486 -1.924,0.0121 -0.238,0.33752 0.842,0.44329 -0.066,0.60249 -1.091,0.48057 0.248,1.88302 -1.441,-0.0192 -3.282,1.21706 -0.043,0.88055 -0.746,0.8191 0.625,0.72439 -0.996,-0.0504 -0.135,0.67805 -1.304,0.51987 -0.474,-1.77622 -1.118,0.14407 -0.432,-0.74655 -0.104,1.2241 -1.444,0.57126 -0.284,1.11026 -0.572,-0.23676 0.063,-0.39998 -0.758,0.0786 -0.32,1.12336 -0.79,-0.92891 0.196,0.9007 -0.683,0.18639 0.327,0.41207 0.652,-0.58133 -0.075,0.95309 0.891,0.14911 0.079,1.12941 0.554,0.135 -0.156,0.64581 -0.389,-0.56622 -0.369,0.24886 -0.051,1.1828 0.538,0.73446 -0.312,0.51181 0.407,-0.51987 1.422,0.24583 0.027,0.50476 1.688,0.57629 0.205,0.93495 -0.567,0.8997 0.068,1.30269 -1.141,-0.50879 -1.391,1.25837 0.458,0.38889 0.968,-0.47151 0.711,0.35364 -1.641,3.03861 0.412,1.05888 -0.379,0.0181 -0.404,-0.86745 -0.62,0.86141 0.938,0.17228 -0.512,1.53442 -1.521,0.74857 -0.881,-0.0413 -0.476,-0.96821 -0.48,0.70223 -1.544,0.77275 0.063,0.8604 -0.776,0.16422 0.617,0.44733 0,0 -2.054,0.9944 -0.611,-0.14306 -0.616,-0.72238 -0.5,-2.11675 -1.317,-0.17127 -0.355,-1.0478 -0.68,1.30068 -3.2,0.29116 0,0 -0.663,-0.46445 0.546,-0.18135 -1.762,-3.44967 -1.686,-0.54506 -0.558,-2.15 -0.582,-0.39896 0.256,-0.36976 -0.669,-2.78774 -0.983,-3.54941 -0.436,-0.0423 0.785,-0.90271 -0.831,0.16422 -0.018,-0.92287 -1.018,-1.61602 0.029,-0.93597 0.523,-0.21863 -0.541,-0.75864 0.483,-0.81507 -0.372,-0.0725 -0.227,-3.61792 -0.715,-1.8679 0.36,-2.0573 -0.488,-0.0121 0.267,-0.56118 -0.616,-0.33449 0.918,-1.12034 -0.674,-0.75562 -0.89,-3.37108 -0.715,-0.71331 0.687,-0.0856 0.116,0.46949 0.343,-0.56722 -0.773,-1.68957 -0.837,-0.4574 0.808,-0.74454 -0.413,-0.0615 -0.041,-1.40445 -0.977,-1.10019 0.652,-0.58535 -0.867,-1.20295 -0.273,-1.25938 0.442,-0.48259 -0.977,-2.02406 -0.262,-1.95152 -0.261,0.13501 -0.704,-1.17575 0.174,-0.8866 -1.012,-1.56263 0.273,-0.45337 -0.669,-1.24325 0.349,-1.39035 -1.186,-0.55815 0.093,-1.34904 0.61,0.0302 0.354,0.84026 1.832,0.43524 -0.279,0.77879 0.68,0.78283 -0.163,-1.75809 -0.54,-0.86443 -1.291,-0.0675 -0.877998,-1.38632 -0.774002,-0.41005 0.256,-0.6992 -0.646,-1.90316 0.692,-1.53039 -1.535,-3.42751 0.296,-2.38575 0.983,0.27102 0.512,-0.78686 0.623,0.84328 0.255,-0.43726 0.128,-1.24929 -1.302,0.33247 -0.39,-1.13343 1.042002,-0.14206 -0.384002,-0.84227 0.343002,-0.60953 0.493998,0.25288 1.11,-0.81003 -0.616,-0.0534 -0.209,-1.27549 -0.633998,0.0191 -0.151,0.67804 -0.965002,0.80701 -0.988,-0.25893 -0.366,1.74196 -0.773,0.7385 0.331,-1.12034 -0.663,-0.20251 0.477,-1.69461 0.25,0.19143 0.244,-0.46244 -0.465,-0.0736 0.227,-1.14049 -0.978,-1.60192 -0.041,-2.50463 0.436,-1.15963 -0.866,-0.99239 -0.273,-1.93338 0.744,-0.6307 0.128,-0.77275 -0.448,0.48259 -0.977,-0.76569 -0.116,-1.27348 0.529,-0.0433 -1.064,-4.37355 -0.761,-1.00951 0.023,-0.42113 0.616,-0.15213 -0.355,-1.50621 1.088,-0.88055 -0.18,-2.18829 0.628,-1.47598 0,0 1.344,0.25792 0.004,-0.52491 0.697,0.0856 -0.015,-0.91884 0.835,-0.89466 2.008,0.30125 0,0 0.34,0.91682 -0.282,0.90473 0.335,0.39192 0.591,-0.48461 -0.152,0.54808 0.892,0.95309 0.164,-0.70021 1.651,0.33046 0.97,0.70021 0.637,-1.54248 0,0 1.523,-0.61457 0.462,-1.28758 0.873,0.19445 0.309,-0.33248 0.141,0.46244 1.164,-0.30325 -0.136,-3.26026 -0.672,-0.85235 0.804,-0.54102 1.486,-2.81696 -0.396,-0.0685 -0.021,-0.90272 -0.847,-0.25792 -0.788,-1.06392 0.779,-0.49871 0.288,-1.0216 0.605,-0.15112 0.331,1.42863 0.836,-0.45741 1.442,0.84126 0.617,1.27852 0.71,0.37882 0.634,-0.35867 0.988,0.24683 1.886,-1.08406 0.148,-1.15057 -0.475,-0.59946 0.857,-0.0111 0.46,-0.79088 0.739,0.13702 0.6,-0.42114 -0.093,-2.19433 -1.048,-2.2447 0.239,-0.96619 -1.885,-0.28915 -0.182,-0.59644 -0.688,0.27303 -0.684,-1.01253 0.218,-1.31579 -1.939,0.12795 -1.5,-1.33796 0.521,-0.18437 0.486,0.97627 0.94,-0.43826 1.159,0.31232 0.104,-0.64883 1.694,-0.1078 0.201,-2.14899 1.253,0.11284 1.183,-0.78988 0.091,-2.36057 0.332,0.23173 1.671,-0.61659 0.39,-1.40646 0.875,0.76368 0.417,-0.3496 1.961,0.10175 0.135,-0.46345 0.432,0.37681 1.634,-0.74051 0.019,-1.02362 -0.479,-0.54203 -0.745,0.66696 -0.67,-0.32643 -0.624,0.42416 -0.459,-0.63875 -2.44,0.002 -4.375,1.43669 -0.76,-2.3112 -0.772,-0.60349 2.052,-0.45136 0.225,-1.24526 -1.364,-1.41251 0.288,-0.62767 -0.721,-0.73749 7.024,-2.94895 z"},{"id":"mn","n":"Manipur","d":"m 529.358,288.95113 0.058,0.70223 0.713,0.0796 -0.12,0.72943 1.038,-0.1481 1.116,1.12436 1.775,-3.70154 0.528,0 1.904,-2.41497 -0.103,-0.77678 -0.801,-0.0202 0.102,-0.93798 2.539,-0.65487 1.534,0.27504 0.947,-0.34255 0.088,-0.57628 1.493,0.84629 0.128,0.62767 0.976,0.20956 0.448,-0.73346 0.728,0.0655 0.418,1.21303 1.505,-0.26598 0.56,0.39998 2.236,-1.11933 0.204,-1.16467 0.92,-0.672 0.656,0.1078 1.416,-1.87697 0.474,0.14811 -0.41,1.08406 0.401,0.0202 -0.826,1.34904 0.035,1.69965 1.582,1.09313 1.034,0.13803 0,0 -0.18,1.01153 -0.891,0.67099 -0.96,3.97961 3.355,1.83566 -0.072,2.57819 -0.818,1.08709 0.333,0.82816 -1.7,2.31422 -0.564,2.77868 -1.254,0.12896 -0.408,1.94144 -1.382,1.31176 -0.751,1.89511 -0.548,0.12694 0.011,1.53643 -0.808,0.49468 0.377,0.46647 -1.193,0.93194 0.034,1.06895 -1.367,2.86936 -0.364,2.83711 -1.033,2.44418 -0.527,0.0615 -0.195,1.88805 -0.813,0.22971 -0.556,-1.16567 -2.978,-1.29967 -0.98,-0.15818 -1.906,0.62565 -1.235,-1.8276 -2.854,-0.10881 -0.358,1.02564 -0.836,-0.46043 -1.015,0.97324 -0.968,-0.61356 -1.119,-2.41699 -1.289,-0.42415 -0.415,0.17228 0.071,0.84428 0,0 -1.03,0.0423 -0.689,0.63775 0.237,-0.83723 -0.388,-0.57629 -0.507,0.0302 -0.149,0.78081 -0.981,-0.11385 -0.459,-0.76066 -0.984,0.98835 -0.449,-1.32989 -0.54,0.2821 -1.618,-0.55513 0.961,-2.18829 -0.295,-1.62005 0.736,-1.44778 -0.457,-0.0786 0.059,-1.00548 -0.499,-0.29419 0,0 0.809,-0.18236 -0.071,-1.97771 0.773,-1.47699 -0.243,-0.31737 0.961,-0.2015 -0.661,-0.29217 0.614,-1.82558 -0.604,-0.80802 0.656,-0.72842 0.054,-1.56766 0.27,-0.23273 0.633,0.69416 0.93,-0.49669 -0.004,-1.04478 0.668,-0.48058 0.506,-0.96014 -0.278,-0.46345 0.469,-0.28915 -0.284,-1.56061 0.405,-0.71432 0.763,0.0383 0.652,-1.10825 1.109,-3.47788 z"},{"id":"ml","n":"Meghalaya","d":"m 453.917,283.49453 3.081,-1.34702 -2.611,-3.09101 0.856,-0.22265 0.455,-0.69618 -0.223,-1.16568 1.334,-0.52087 0.285,-0.43625 -0.36,-0.30628 2.385,-1.92633 1.337,0.39191 2.968,-0.69718 0.851,-0.83925 0.66,-0.0897 0.673,0.58637 1.019,-0.61155 1.196,1.33493 -0.458,1.44173 1.463,-1.48304 0.974,0.52189 -0.47,0.58737 0.382,0.31131 1.283,-1.21101 1.284,-0.15112 -0.144,0.98231 0.785,0.1612 0.666,-1.02362 0.564,0.32542 0.968,-0.31534 0.756,0.89667 -0.068,-0.69719 0.562,-0.10277 0.517,1.40949 1.293,-0.0202 -0.595,1.53341 1.011,-0.61961 0.617,-0.0887 -0.6,0.55312 0.28,0.19848 2.788,-0.90071 -0.346,1.92735 0.253,1.08809 0.667,0.14307 1.083,-0.54707 1.213,-2.14094 1.787,-0.37075 0.534,0.31937 1.696,-0.74252 0.09,-0.39091 -0.459,0.51785 -0.692,-0.0887 1.185,-1.2231 -0.622,0.0685 1.553,-2.62151 1.178,0.24986 0.122,1.343 -0.561,0.58132 1.218,0.806 1.065,-1.13545 0.232,-2.45426 1.842,-1.39035 1.183,0.49065 -0.118,1.06392 1.088,1.22915 1.443,-0.96922 1.293,0.19244 1.681,-0.30528 0.945,-0.78484 1.316,0.39595 1.176,-0.38789 -2.951,3.13634 0.153,0.76973 1.294,0.11082 -0.955,0.8594 -0.559,1.33796 0.159,3.28141 1.429,-1.03268 2.189,-0.20956 1.078,-0.66092 1.007,0.51584 -0.022,0.941 0.698,0.19949 0.759,1.3853 1.17,0.25389 0.312,1.19893 0.629,0.0715 1.065,-0.80902 -0.183,1.27247 -1.618,1.6261 0.643,-0.0977 0.23,1.28053 0.945,-0.43625 0.122,0.58032 0.286,-0.15717 0.929,0.97828 0.396,-0.14609 0.492,1.06795 0.499,0.0635 0.164,1.09817 -0.577,0.83119 0.832,0.69618 -2.878,0.97929 -0.948,1.37624 -2.03,-0.51786 0.383,0.93698 -1.228,-0.19647 -0.44,1.64323 -0.782,0.12191 0,0 -1.648,-0.4705 0.014,-0.60349 -2.393,-0.43423 -3.482,-2.15403 -5.973,0.50274 -0.607,-0.268 -0.186,0.66294 -0.767,-0.17531 -1.315,0.83522 -0.815,-0.53398 0.247,-0.69819 -3,0.97425 -1.136,-0.83925 -1.622,-0.0504 -1.435,-0.74353 -4.004,0.15817 -4.512,0.95914 -1.707,-0.6448 -0.966,0.68409 -0.973,-0.39997 -3.686,-0.0786 -1.347,0.70827 -2.321,-1.13545 -4.738,-0.77476 -3.013,-1.76514 -2.867,0.17027 0.275,-0.33751 -0.539,-1.74297 0.7,-2.10668 0,0 0.521,-0.29217 z"},{"id":"mz","n":"Mizoram","d":"m 504.712,313.38193 2.631,-0.0312 0.298,2.31624 0.927,0.25389 0.104,-0.47957 0.957,-0.3496 0.4,-1.57472 1.275,-0.17127 0.266,-1.82559 1.391,-0.50979 1.56,-3.82446 1.334,3.29653 0.71,-0.50073 0.886,0.11587 0.133,-0.42517 0.505,0.40099 1.357,-0.17833 0,0 0.499,0.29419 -0.059,1.00548 0.457,0.0786 -0.736,1.44778 0.295,1.62005 -0.961,2.18829 1.618,0.55513 0.54,-0.2821 0.449,1.32989 0.984,-0.98835 0.459,0.76066 0.981,0.11385 0.149,-0.78081 0.507,-0.0302 0.388,0.57629 -0.237,0.83723 0.689,-0.63775 1.03,-0.0423 0,0 -0.062,1.52636 1.346,1.29967 0.139,3.86778 0.824,1.8145 -0.994,5.69941 0.355,1.0347 -1.013,0.7657 0.606,2.97312 -0.435,1.68756 0.412,0.26699 -2.008,3.02652 -0.932,-0.0141 -1.23,-1.22713 -1.288,0.29117 -0.078,1.06492 0.82,1.85984 -0.62,0.13501 -0.472,2.20541 -0.355,0.13399 0.282,1.5052 -0.439,0.7929 1.102,2.50968 -0.684,1.52434 0.46,0.268 0.176,1.28758 1.02,0.81506 0.371,3.76905 -1.286,0.32945 0.476,1.05283 -0.322,0.49469 -1.622,-0.72339 -0.635,0.28311 0.396,2.1641 -1.095,-0.003 -0.084,2.6749 -0.445,0.0232 -0.674,-1.06291 -0.505,0.28008 -0.435,1.613 -0.903,-2.69505 -0.484,0.0443 -2.653,-2.01902 -0.388,0.0967 -0.314,2.95095 -1.564,0.92892 -0.098,-1.8266 -0.723,-1.61804 0.36,-0.23877 0.468,0.41509 0.081,-1.1687 -1.724,-8.83071 0.005,-2.12985 -0.425,-1.82861 -0.561,-0.31031 -0.564,-1.613 -0.212,-1.64826 -0.307,0.15112 -0.24,-0.75562 -0.963,-0.3355 0.382,-2.8089 -0.583,-1.0891 -0.099,-3.00234 0.995,-0.19445 -0.749,-1.75405 0.157,-0.90474 -1.196,-2.54292 -0.482,-3.46478 -0.392,-0.10982 0.289,-1.43467 -0.56,-0.82313 0,0 -0.191,-1.97872 0.573,-0.0413 -0.251,-0.7395 0.36,-0.51383 0.591,0.12896 0.229,-1.05485 -0.412,-1.11832 0.368,-0.66696 -0.312,-1.03571 0.475,-2.57516 z"},{"id":"nl","n":"Nagaland","d":"m 565.395,248.42658 0.803,3.58065 -1.033,0.61155 0.505,0.33247 0.136,1.23016 0.623,0.25892 -0.601,1.2221 0.449,1.15156 0,0 -1.736,1.56767 -0.004,0.90775 -1.828,2.79581 0.816,0.7395 -0.029,0.67301 0.648,0.31434 -0.304,3.48997 0.446,0.57226 -0.513,1.05888 0.053,1.38329 1.364,0.68711 -1.659,2.61849 -1.46,0.77174 -0.319,0.60752 -0.126,0.86242 0.777,2.54896 -2.407,2.17922 -0.375,1.34702 -0.643,0.41912 0.335,0.6045 -1.163,0.15012 -0.772,1.51729 -2.724,0.82816 0,0 -1.034,-0.13803 -1.582,-1.09313 -0.035,-1.69965 0.826,-1.34904 -0.401,-0.0202 0.41,-1.08406 -0.474,-0.14811 -1.416,1.87697 -0.656,-0.1078 -0.92,0.672 -0.204,1.16467 -2.236,1.11933 -0.56,-0.39998 -1.505,0.26598 -0.418,-1.21303 -0.728,-0.0655 -0.448,0.73346 -0.976,-0.20956 -0.128,-0.62767 -1.493,-0.84629 -0.088,0.57628 -0.947,0.34255 -1.534,-0.27504 -2.539,0.65487 -0.102,0.93798 0.801,0.0202 0.103,0.77678 -1.904,2.41497 -0.528,0 -1.775,3.70154 -1.116,-1.12436 -1.038,0.1481 0.12,-0.72943 -0.713,-0.0796 -0.058,-0.70223 0,0 -0.463,-0.81003 0.551,-0.82816 -0.342,-1.27247 -1.381,-0.68409 -1.343,-1.92129 2.005,-1.96865 1.515,-0.58334 1.536,-2.42807 2.768,-2.04623 -0.373,-1.41755 1.343,-0.62867 0.444,-0.69115 0.53,1.31378 -0.388,1.478 0.334,0.74454 0.974,-1.12437 0.846,0.3889 0.694,-0.97325 1.33,-0.74655 -0.514,-2.04522 0.759,-1.52434 0.287,-2.35049 2.16,-3.58166 1.414,-0.41811 0.23,-2.72326 1.888,-2.30415 0.273,-0.12392 0.086,1.95455 0.474,0.4171 0.724,-1.07097 1.012,-0.55513 0.177,-1.92432 1.142,-0.49468 0.115,-0.80701 1.614,-0.96518 0.62,0.46748 0.617,-1.13343 0.506,0.48561 1.22,-0.32844 2.42,-1.72585 1.759,-2.97312 0.877,-0.46244 1.205,0.79693 0.747,-0.16825 1.856,-0.97728 z"},{"id":"or","n":"Odisha","d":"m 391.127,392.39185 2.54,0.0151 0.198,1.23923 -1.413,0.11485 0,0 -1.86,1.34199 -0.346,-0.48159 0,0 -0.693,0.1481 0.489,0.59947 -0.945,-0.14307 1.014,-2.53587 1.016,-0.29822 z m -60.04,-39.45962 2.773,1.13343 0.366,1.58681 0.872,0.66092 1.098,-0.0433 0.894,0.82514 2.864,-0.26094 0.456,-0.68711 0.623,-0.10478 -0.02,-0.50576 1.046,-0.31837 4.547,0.11989 0.186,-0.6176 1.152,-0.10981 0.519,0.46445 0.921,-0.38285 0.361,0.57226 1.12,-0.74958 0.153,0.27606 2.258,-0.89768 0.242,2.94491 0.396,0.17027 -0.104,0.61155 0.546,-0.003 0.009,0.538 -0.92,0.41509 -0.979,3.628 -0.919,0.61759 0.471,0.1068 0.871,-0.69618 1.079,0.25489 0.49,0.74656 0.768,-0.0907 0.319,0.50274 0.034,-0.45135 0.802,0.56621 0.423,0.97022 1.447,-2.41497 0.48,-0.40502 0.735,0.12191 0.106,-0.79189 0.652,-0.0917 3.039,1.63013 1.078,0.27504 1.12,-0.35867 0.772,0.94 2.523,-1.40546 0.601,0.76671 -0.896,-0.005 -0.568,1.97872 3.028,0.52289 0.143,-0.86342 0.636,-0.32341 1.211,-2.03313 0.55,-1.72685 -1.191,-1.3168 1.538,-1.42359 -0.729,-0.0856 0.251,-0.44128 -0.576,-0.19848 0.594,-0.83622 -0.262,-1.11731 -1.156,-0.71734 0.33,-0.9944 1.104,-0.47151 0.345,-0.97727 1.441,1.78629 3.611,0.89365 1.526,2.26989 1.688,0.9944 0.105,-0.49468 1.288,-0.39897 0.68,0.96921 0.965,0.009 0.261,0.52188 1.144,0.30528 0.116,0.63774 1.5,0.40602 0,0 -0.153,1.6251 1.567,-0.23677 0.872,1.33191 2.622,0.26598 1.264,0.95108 0.35,1.17877 -0.762,1.84775 0.676,0.95309 1.349,0.11184 -0.023,-1.075 1.356,-0.51181 0.191,-0.96921 1.41,0.4302 0.577,3.17462 1.878,0.63573 0.377,0.57931 1.539,-0.0191 -0.015,0.71935 0.584,0.49368 -0.255,1.40445 0.489,0.81808 0,0 -2.136,1.4236 -3.749,-0.0655 -1.821,0.90473 -2.779,2.19635 -1.861,2.12682 -1.46,2.75551 0.018,1.24929 3.071,7.10386 -0.263,0.83522 -1.593,-0.28613 -1.123,0.57931 -1.133,2.83308 0.981,0.12795 -0.502,-0.58233 0.67,-0.15012 0,0 0.346,0.48159 1.86,-1.34199 0,0 1.384,0.34557 0.945,-0.31736 -5.458,3.88995 -1.151,2.9298 1.053,0.2962 0.023,1.02563 -2.111,1.84372 -2.646,1.19187 -2.972,3.87685 -0.477,1.32083 -0.978,-0.20452 -1.083,-1.66439 -0.893,0.1743 -0.234,0.58535 1.221,0.0574 1.45,1.57673 -14.666,4.78259 -5.821,2.96104 -5.134,3.6028 -1.582,1.77219 -3.184,2.32933 -1.86,1.91223 -1.314,2.26586 -0.878,-0.54404 0,0 -0.527,-0.52491 0.173,-0.70122 -0.776,-0.12392 -0.08,0.77376 -1.452,-0.0443 0.586,1.05082 0.72,-0.10075 0.007,0.63774 -0.875,-0.0564 -0.524,0.92791 -0.451,-1.15459 -1.605,0.97828 -0.372,0.88055 -1.184,-0.72439 0.534,1.04074 -0.524,0.63976 0.289,0.54002 -0.661,0.61054 -0.681,-0.22467 0.468,0.41106 -0.758,-0.12191 0.421,0.35464 -0.191,0.35766 -0.552,-0.34758 -0.079,1.65532 -3.787,0.35967 -0.594,0.60853 -0.862,0.0786 -1.146,-1.27348 -1.827,0.12392 -1.457,-0.4836 -1.74,-4.20932 -0.994,0.66394 0.848,1.56666 -0.717,-0.23072 -0.838,-1.48606 0.365,-0.5914 -0.548,-0.10276 -1.544,-3.04264 -0.607,0.73849 0.212,0.71331 -0.537,0.85134 -0.677,-0.53297 -0.315,1.5183 -0.752,-0.12594 -0.039,-0.34859 0.421,0.0443 -0.173,-0.8866 -0.246,0.25893 -0.427,-0.54708 -0.29,0.17934 0.389,1.075 -0.07,0.46345 -0.546,0.0151 0.146,1.19691 -0.977,-1.12034 -1.309,-0.30426 -0.859,0.44732 0.496,1.61301 0.351,-0.88962 0.722,0.74857 -0.703,-0.0796 1.354,1.49614 -0.314,0.63472 -0.783,-0.0282 -0.055,0.70626 -1.606,0.23172 -0.281,0.72238 -0.978,-0.19445 -0.3,1.10522 -0.07,-0.58334 -1.439,-0.66898 -1.716,2.61849 -0.825,0.33449 -0.074,1.11933 0.962,0.0433 -0.567,0.41005 0.117,0.44229 1.19,0.22064 -1.548,2.06739 0.462,0.56319 0.436,-0.22367 -0.102,1.18784 -0.759,-0.2025 -1.769,0.73144 -0.854,-0.34255 -0.151,-1.01354 -0.831,0.0655 -0.958,-0.65387 -0.48,0.43524 0.357,0.54707 -0.549,1.40949 -2.266,0.98331 -0.668,1.27751 -0.966,-0.91279 -0.09,-0.81104 0.729,-0.87551 -0.226,-0.49065 -1.368,-0.46043 0.389,-1.06291 -0.494,0.0736 -0.147,-1.53845 -0.502,0.0484 -0.526,-0.77678 -2.36,2.80588 0.485,0.90171 -1.047,1.14754 1.227,0.23575 -0.443,0.71432 -0.732,0.1743 -0.085,1.11328 -0.559,0.4433 1.236,1.23519 -0.159,0.32139 -0.507,-0.38184 -0.075,2.24873 -0.508,0.0584 -0.16,-0.53297 -0.648,0.30225 0.006,1.36415 -0.535,0.1471 -1.346,-0.68006 -0.357,-0.72842 -2.84,-0.31535 -1.526,1.44979 -3.155,1.23418 -0.895,0.94201 0,0 -1.154,0.71029 -0.312,-0.52189 -0.528,0.17329 -1.086,1.35609 -0.888,-0.27504 -1.833,0.5511 -0.456,-0.48159 -1.559,0.39897 0,0 0.186,-1.72987 0.909,0.20251 0.839,-2.07242 -0.072,-1.2896 0.728,-1.40848 0.292,-1.43165 -0.373,-0.58435 0.485,-1.66136 1.37,-0.93194 1.366,-0.21661 -0.012,-0.62263 1.817,-0.134 0.36,-1.45583 2.006,-2.24874 0.814,-0.33952 0.247,-0.7919 0.802,0.11284 0.16,-0.60953 -1.385,-0.75865 -0.063,-0.64983 1.299,0.47654 0.424,-1.36717 1.382,-0.62364 0.939,0.1481 0.06,-0.9682 0.998,-0.0403 0.671,-0.73648 0.243,-2.31221 1.398,-0.3355 -0.303,-2.30817 -0.648,-1.01254 0.377,-0.673 -0.259,-0.59745 -0.837,-0.19948 0.398,-0.71835 -0.566,-2.36762 0.658,-1.20396 -0.886,-0.93798 0.535,-0.0897 0.349,-1.14855 -1.334,-0.14004 -0.57,-1.91122 -1.458,0.17933 0.497,-0.81909 -0.179,-3.67938 0.466,-1.76312 -1.668,-0.2821 -0.414,-1.31479 -2.318,-1.18884 -0.258,-0.93697 0.612,-1.91828 1.566,-1.478 1.739,2.05832 0.701,-0.88962 2.524,1.60293 1.092,-0.44632 2.278,3.74889 1.033,-1.15459 1.121,-0.47352 3.164,0.85839 -0.466,0.93999 0.289,1.14452 1.27,-1.21101 1.193,-0.12594 0.31,-0.8866 -0.355,-0.50173 0.146,-2.16209 -1.585,-0.21964 -0.699,0.3214 -4.344,-1.65028 -0.25,-1.89813 0.726,-1.28758 -0.178,-1.36919 0.506,-0.43423 -0.743,-1.17474 0.741,-2.01902 -0.4,-1.06392 -0.46,0.46546 -0.159,-1.28254 -1.182,-0.98634 0.925,-1.5727 -0.693,-3.01343 0.24,-2.81192 1.147,0.48158 0.295,0.80701 0.911,0.0594 0.557,-1.78629 1.408,-0.85335 1.452,-2.1359 -0.271,-0.77678 0.746,-0.68912 -0.19,-1.06997 2.435,-0.23172 0.766,0.46043 0.495,-0.43423 1.398,0.21358 1.607,-0.59442 1.77,1.27247 1.659,0.40098 1.471,-0.77476 0.592,-2.80286 1.177,-0.57326 -0.429,-0.60148 0.333,-1.41049 2.193,0.78987 0.583,-0.19041 -0.186,-1.14956 -0.911,-1.00346 -0.327,-1.16064 0.965,-2.64267 1.267,-0.82413 0.241,0.9944 0.666,-0.45942 -1.356,-1.11429 1.348,-1.50218 -0.354,-0.92992 0.497,-0.71834 0.954,0.46546 -0.111,-0.85839 1.115,-0.26497 -0.271,-0.63774 0.606,-0.88056 -0.987,-0.48259 -0.381,-0.70827 0.067,-2.07846 1.297,-0.22971 -0.861,-0.86746 1.813,-2.73434 0.989,-0.47353 1.252,0.0605 2.266,-2.28802 2.997,-0.54204 0.782,-2.18727 -1.371,-0.86444 0.084,-0.44934 0.461,0.0262 z"},{"id":"py","n":"Puducherry","d":"m 244.187,609.61625 -0.793,-0.007 -0.091,-1.13847 -1.719,-0.64077 -0.486,-1.16063 0.877,0.18134 -0.285,-0.93193 1.078,0.42113 0.377,-0.40299 1.112,0.21761 0,0 -0.07,3.46176 z m -1.064,-21.25415 -0.39,-0.68308 -0.62,0.33851 -0.049,-0.77275 -0.963,0.47655 -0.937,-0.58636 0.499,-0.83623 0.681,0.63674 0.199,-0.35464 -0.395,-0.79592 -0.583,-0.16825 0.437,-0.75965 -1.144,-0.30528 0.725,-0.70625 0.561,0.89768 0.604,-0.3627 0.375,0.31736 -0.772,0.25792 0.444,1.2896 1.277,-1.20698 0.832,0.49266 0,0 -0.781,2.83107 z m 51.438,-105.59475 -1.737,-0.7667 0.901,-0.58133 0.058,0.73144 1.262,-0.0977 0.272,-0.4433 0.122,0.62767 0,0 0,0 0,0 -0.002,0.007 0,0 -1.057,0.0977 0.181,0.42516 z"},{"id":"pb","n":"Punjab","d":"m 160.899,114.5252 -0.451,1.70066 1.7,2.26586 -1.849,0.93193 -2.25,2.62151 -2.383,0.97022 -0.049,1.22814 0.871,0.50777 -1.739,2.05731 0.414,0.38789 1.064,-0.27605 0.847,0.38788 1.977,1.66237 2.308,1.1022 1.611,3.34389 -1.039,-0.0655 1.694,4.21033 3.156,5.7256 -0.387,1.28456 0.654,0.49972 0.137,0.85234 2.58,-0.30628 -0.002,-0.5652 0.852,-0.26497 -0.436,-1.21404 0.907,-0.32542 0.083,-0.63271 0.337,1.23419 1.445,2.09257 -0.359,0.56923 0.746,-0.672 0.457,0.90373 0.538,-0.23777 0.08,0.50979 0.399,-0.53095 -0.046,0.70223 0.744,-0.60853 0.651,0.71734 -0.44,0.84831 0.95,-0.26397 0.198,0.34658 -0.943,0.73951 -0.023,1.35206 0.763,0.42818 -0.56,1.38934 0.232,1.20799 2.146,0.99843 1.199,1.39538 0,0 -0.017,0.73044 1.229,1.075 0.399,0.97828 -0.39,0.70122 0,0 -0.734,-0.0665 0.063,-0.46949 -0.562,0.21359 -0.208,-0.53801 -1.438,0.95209 0.746,1.56565 1.425,0.64883 0.533,-0.403 0,0 0.314,0.73345 0.574,-0.57326 -0.076,0.94302 1.148,0.99742 -0.595,1.44576 0.739,0.54505 -0.658,0.81507 -0.002,1.05888 0.806,1.2765 -0.985,0.70424 0,-0.64581 -1.001,-1.15963 -0.502,0.53599 -1.059,-0.65689 -1.208,1.1012 0.234,0.69215 0.569,0.13399 -0.489,0.64984 -0.849,0.16926 -1.356,1.34501 -1.302,0.13802 -0.316,0.91783 1.077,-0.7133 0.587,0.62061 -0.162,0.38386 0.725,0.22366 -0.256,2.43412 -0.537,0.61658 -0.508,0.12393 -0.458,-0.57327 -1.126,0.537 -0.215,-0.49771 -0.811,-0.0866 -0.877,-2.46535 -0.611,0.46245 0.432,0.61961 -0.244,0.73245 -1.342,-0.52692 0.483,0.52389 -0.545,0.47151 -1.502,-0.26195 -0.99,-0.9682 0.169,0.57931 -0.447,0.002 1.348,0.73749 -1.185,1.61603 0.357,0.26195 -0.513,0.25993 0.271,1.75103 -0.787,0.37479 0.384,0.96921 1.201,0.47352 -2.629,1.75708 -0.811,-0.22669 -0.879,1.42863 -0.378,-0.22668 -1.104,0.59643 -1.792,-0.37982 -1.052,-1.57774 -0.69,0.12593 -0.512,-0.44128 -1.375,0.40502 -0.177,1.29161 -1.509,-0.43524 -0.254,0.64782 -0.931,0.0917 -0.259,-0.56118 -0.935,0.14005 -1.412,-1.1556 -1.371,2.33336 -0.909,0.42214 0.316,0.83522 -0.685,-0.27606 -0.778,1.46289 0.501,0.52188 -0.176,0.49166 -1.52,0.52894 -0.047,-1.45684 -1.003,-0.56723 -0.324,-0.78887 0.784,-0.60449 -0.033,-0.90474 0.78,-0.64882 -1.018,-2.09459 -0.564,0.4564 -0.028,0.93798 -1.337,-0.62062 0.354,-0.47957 -0.541,-0.55312 0.481,-0.57629 -0.407,-1.01454 -0.404,0.87249 -1.582,0.54707 -1.553,-2.2437 -0.638,0.24382 -0.079,-0.70928 -0.667,0.22366 -1.014,-0.81103 -1.616,0.74454 -0.695,-0.17934 -1.066,1.13344 0.149,0.43121 -2.678,-0.93698 0,0 -13.144,-0.64681 0.077,-1.86084 1.504,-1.80242 -0.008,-1.79233 0,0 -0.177,-1.61905 -1.813,-2.59834 0.673,-1.17272 0.512,-0.10075 0.156,-1.02261 0.573,0.12997 0.44,-1.04579 1.053,-0.86947 0.913,0.16725 -0.203,-0.62163 0.518,-0.49871 -0.034,-0.91279 0.374,0.17329 0.198,-0.64581 0.682,-0.0111 1.7,-2.1228 1.04,-0.25892 -0.411,-0.92287 0.737,-0.35968 -0.244,-0.41105 0.636,-1.17273 0.981,0.0433 0.053,-0.96921 1.059,-0.50375 1.14,-1.46691 1.414,-0.67402 0.424,-1.81249 1.343,0.50174 1.04,-0.35565 0.465,-0.83018 -0.358,-0.86241 -0.966,0.2287 -0.203,-0.38587 -0.609,0.0897 -0.145,0.93496 -0.702,0.23575 -0.178,-0.88458 -0.813,-0.41206 0.137,-3.28344 0.853,-0.64177 1.888,-3.97055 -0.327,-0.65789 -1.269,-0.36975 0.796,-0.79693 -0.062,-0.83119 -1.751,-3.82244 0.017,-0.5501 0.706,-0.19847 0.096,-1.8669 0.92,-1.41251 0.467,0.11486 0.78,-0.91179 0.908,-0.16523 0.124,-0.81708 0.56,0.50879 0.247,-0.36774 1.286,-0.0715 0.193,-1.04679 0.978,-0.65487 0.153,-0.6589 1.121,-0.37479 1.653,0.9138 2.33,-1.33897 1.009,0.36774 0.647,-1.20597 0.917,0.73144 2.595,-3.65822 0.081,-0.8463 -0.935,-1.70267 0,0 1.94,0.32441 1.198,-0.39191 -0.094,0.55916 0.471,0.18236 0.231,0.84831 0.585,-1.80947 3.817,-1.72181 0.72,-1.44676 1.222,-0.26598 z"},{"id":"rj","n":"Rajasthan","d":"m 120.995,173.07186 0.008,1.79233 -1.504,1.80242 -0.077,1.86084 13.144,0.64681 0,0 -0.293,0.86242 0.599,0.12392 0.416,0.89466 -1.848,1.88906 0.141,1.05283 1.127,0.0645 1.273,-0.65689 0.393,0.37782 -0.814,4.57302 1.002,0.87753 -0.743,1.65129 -0.756,-0.19142 -0.287,0.41005 0.046,0.5914 0.555,0.15314 0.815,1.36012 -0.02,0.81506 0.964,-0.0695 0.175,-0.99037 2.228,0.39393 1.769,-1.15761 1.801,0.94906 0.543,1.99081 0.794,0.24482 1.023,-0.37076 0.799,1.3158 0.631,0.13702 1.502,-1.0075 0.911,0.81003 2.005,-1.40647 -0.09,1.38229 0.635,0.23575 0.266,-0.68409 0.789,-0.17631 0.104,1.75606 -0.827,1.11228 0.734,0.34054 -0.326,1.39538 1.039,0.134 0.093,1.1566 1.599,0.13803 0.113,0.84932 -1.035,1.17877 0.969,2.14798 -0.31,1.17172 0.636,0.89466 0.561,3.24515 1.305,0.2962 0.231,1.343 3.122,2.10969 -0.166,1.19288 2.489,0.33348 0.694,0.5904 0.676,1.20093 1.341,0.89466 -0.158,0.93395 0.876,0.4171 -0.166,0.50778 1.001,1.13545 -0.583,0.2549 0.027,-0.55413 -0.808,-0.11787 -1.918,1.88502 0.962,0.31636 0.052,0.70021 0.651,-0.90574 0.418,0.35363 -0.634,0.46244 0.099,0.42315 -0.839,0.13702 0.43,0.49367 -0.714,0.21762 0.638,0.3889 -0.497,1.13343 -0.516,-0.3365 -0.312,0.42818 0.11,0.38688 1.016,0.17833 -0.3,1.05787 1.813,0.39998 0.804,-0.48864 1.776,1.44676 1.054,-0.7939 -0.632,-0.54506 0.116,-0.8332 -0.674,-0.38083 0.273,-1.37221 -0.513,-0.62163 1.233,-0.77678 -0.765,-0.65588 1.545,-0.27706 0.646,0.28512 0.318,0.78383 0.923,-0.23978 0.279,-0.90675 -1.197,-0.63875 1.218,-0.65185 -1.602,-1.19691 1.19,0.0332 0.855,0.93496 1.972,-0.39696 0.562,1.14553 -0.772,-0.12594 -0.258,0.44531 1.027,0.67603 -0.919,0.35867 1.774,0.25087 -0.006,1.62912 1.272,-0.93395 1.279,-0.21862 -0.185,-1.84775 2.936,-1.43871 0.206,-1.29363 1.029,-0.35866 2.329,1.96764 -0.903,3.47989 0.01,1.72887 0.413,0.13802 -0.255,2.01298 -0.479,0.0373 -0.412,2.41295 0.638,0.71331 -0.704,0.0343 0.454,0.96719 0.661,-0.39191 0.76,0.42516 0.482,-2.00391 1.794,0.0776 -0.249,-0.60047 -0.977,-0.34053 0.369,-0.9944 1.847,1.03369 0.522,-0.36472 -0.017,-0.56319 0.629,0.16423 -0.251,0.56319 0.526,-0.87854 0.794,0.85738 0.644,-0.71835 0.278,0.22568 0,0 0.593,0.44028 -0.136,1.64323 0.815,0.53296 0.121,1.02362 -0.652,0.97828 0.815,0.43221 -0.413,0.52793 0.099,0.97224 0.99,0.31937 0.293,0.91582 0.694,0.37277 -0.301,0.86645 0.35,0.61961 1.368,0.42113 1.618,1.29061 0.828,-0.39393 -0.47,1.01152 1.1,1.45584 -0.098,0.50979 0.701,0.39897 -0.385,0.58435 -1.036,0.16724 -0.3,1.06996 -1.934,0.6579 0.481,0.6589 0.927,-0.25489 -0.173,0.96921 1.465,0.50375 0.962,-0.84932 0.633,1.20698 0.392,-0.001 0.087,-0.73447 0.598,0.20654 -0.391,0.81406 -1.83,0.33852 -4.741,2.5127 0.351,1.12537 -0.222,1.15258 0.747,0.0131 -0.335,0.53599 0.943,-0.47554 -0.259,-0.48964 0.356,-1.41352 0.475,0.60954 1.755,-0.25288 2.33,-1.1415 0.065,-0.82514 0.722,-0.50173 2.862,1.13545 0.205,-0.82514 0.88,0.58233 1.355,-0.2549 0.321,1.17071 0.54,-0.32844 -0.117,-0.95511 1.24,0.24583 0.207,-1.13545 1.966,0.33752 0.223,-0.35464 0.969,0.71633 -0.746,0.96115 -0.742,-0.14004 0.391,1.23519 0,0 -1.023,0.21258 0.318,0.83521 -1.597,-0.12996 0.34,0.99641 -0.564,0.38789 -0.071,1.29362 -1.958,-0.46042 -0.928,0.88257 -1.116,0.0665 -0.318,0.98433 -1.235,0.47956 -0.155,1.05687 -1.437,0.22366 -0.636,0.96115 -0.968,-0.0957 -3.032,2.18829 -1.992,0.18739 0.099,0.98231 -2.047,0.18135 -0.936,1.44273 -1.818,1.36113 -1.655,-0.0131 -0.677,1.10119 -1.192,0.20956 -1.02,1.15761 -2.057,0.9128 -1.201,1.48807 0.206,0.42718 -0.71,1.36012 -1.055,0.26295 0.136,0.45842 -0.608,0.45538 -1.826,-0.14709 -0.409,0.88559 -0.709,-0.0776 -1.327,1.77622 0.027,1.49109 -1.01,0.36875 -0.097,0.53699 0.692,0.51685 0.199,3.32474 0.921,2.03313 0.516,0.25389 0.284,0.98634 1.644,1.00951 1.794,0.2156 0.07,0.55715 1.526,-0.42516 1.051,0.1884 1.018,1.09112 0.354,-0.50577 1.37,-0.0907 1.074,-0.89567 2.714,0.65589 0.316,-1.43972 1.313,-1.16366 0.467,-0.29822 1.174,0.54405 -0.522,2.0291 0.741,0.12392 -0.464,1.12437 1.188,1.05485 0.243,0.77073 -0.571,0.11284 0.163,1.73491 -2.003,0.68107 -0.849,-0.81909 -1.94,0.12795 -1.154,1.03369 -0.779,0.25792 -1.749,-0.50879 -2.917,1.612 0.771,2.0966 0.621,0.0675 -0.147,0.66697 0.734,0.34758 -0.468,0.53297 -1.986,0.22165 -0.63,0.47151 0.957,1.60494 1.3,0.0826 0.886,-0.43121 0.424,0.77981 1.145,0.48057 0.686,1.57976 0.11,1.67345 -0.301,1.00045 -0.384,-0.0524 -0.638,1.17272 -0.757,0.39293 -1.061,-0.61861 -0.037,-1.28758 -0.697,0.42114 -0.28,-0.55514 -1.081,0.34558 0.769,1.50419 -0.233,3.00335 0.712,1.55658 1.471,1.49009 -0.593,0.404 -0.339,1.32386 -0.92,-0.18035 -1.149,0.42718 -0.965,-1.18884 -1.128,0.0151 -0.564,-0.50577 0.593,-1.27347 -0.2,-0.83421 -1.604,0.51181 -0.049,0.47554 -0.543,-0.17027 0.195,0.45136 -0.661,0.66998 0.292,0.46245 -1.011,0.39695 -1.287,-1.56263 -0.35,0.3355 -0.62,-0.23374 -0.192,0.44934 -1.833,-1.06291 -0.924,0.8725 -1.406,-0.0252 -0.438,-1.56464 0.242,-0.60148 -0.434,-0.47352 -0.889,1.06391 0.24,0.95612 -0.694,1.0891 0.28,2.32329 -1.837,0.45136 -1.816,1.15459 0.327,2.12179 -2.035,1.10925 -0.376,-0.25288 -1.391,0.48763 -0.359,0.46949 -0.571,-0.82917 -0.993,-0.32139 -0.088,0.6176 0.649,0.43423 -0.236,0.89768 -0.637,-0.005 -0.062,1.344 -0.684,-0.94705 -1.45,0.0363 -0.554,-0.58636 0.421,-0.35665 -0.326,-0.42315 -2.179,-1.39538 0.173,-1.37524 1.038,-1.56162 1.101,0.59745 0.354,0.70726 1.065,-0.18236 0.721,-0.77375 0.654,1.48001 1.29,-0.66293 0.368,-1.47296 1.134,-0.30729 0.042,-0.82514 -0.967,0.0363 -0.279,-0.67099 -0.686,-0.0141 0.628,-1.8679 1.117,-0.58737 -0.328,-1.31277 -0.965,-0.16623 -0.569,-0.85738 -0.231,-1.31983 0.594,-0.0937 -0.137,-0.43927 0.888,-1.07802 1.175,1.29564 1.292,-0.85738 0.059,-0.83622 -0.434,-0.39595 0.711,-0.54808 -0.386,-0.43222 0.226,-0.44531 -1.129,-0.95611 -0.525,0.39796 -0.214,-0.40804 0.432,-0.91682 -0.453,-0.42516 0.243,-1.34703 -1.656,-0.806 -3.063,1.76312 -0.658,-0.79088 -2.722,0.67905 -3.865,-0.91078 -1.053,0.23777 -0.658,-1.05485 0.438,-0.96618 0.952,-0.62969 -1.059,-1.0891 0.144,-0.59443 0.319,0.46144 0.555,-0.13098 -0.472,0.84428 1.079,0.13098 0.561,0.9279 2.331,-1.16869 0.149,-0.66697 -2.056,0.13199 -0.308,0.40602 -1.043,-0.46748 0.662,-0.77376 -0.56,-0.89667 0.2,-0.34255 0.795,1.76513 0.495,-1.44978 -0.388,-1.00448 0.682,-0.43121 -0.125,-0.40904 -3.903,-0.0615 0.11,1.24527 -1.019,0.60853 0.066,1.76513 -1.309,0.16422 -0.271,0.52491 -2.581,-0.75361 -0.149,-0.84529 -0.592,-0.49367 -0.366,0.29519 -0.437,-0.86342 -0.476,1.05888 0.676,1.74095 -0.147,1.39942 0.203,-0.47151 1.223,0.59845 1.886,-0.20553 0.276,1.00045 -0.562,10e-4 0.135,1.02161 -0.789,0.17631 -0.404,0.93294 -1.047,0.11687 -1.958,-3.2391 -0.503,2.49154 0.875,0.37076 -0.704,0.80599 0.139,0.59946 -0.882,0.3224 0.184,0.97324 -0.938,1.00649 1.403,0.63473 0.793,-0.17934 0.03,0.67301 0.834,-0.12392 -1.489,2.20541 -0.07,1.26139 -0.646,0.78584 2.447,0.0453 0.515,0.43725 0.242,0.64379 -0.517,0.46446 2.341,4.22343 -1.5,2.15705 -0.328,1.41855 0.73,3.18672 -0.689,1.19187 0.672,1.20093 -0.705,0.17027 -1.269,1.57371 -0.89,0.46043 -0.375,-0.32039 -1.075,1.0881 -0.69,-0.0736 -0.962,0.89869 -0.865,0.0695 -0.825,0.8876 -0.068,1.02362 -1.098,1.11933 0.736,1.05585 0.386,-0.42012 1.557,0.93999 1.149,-0.28411 0.439,0.67704 -0.567,0.4443 1.062,-0.22064 -0.002,0.4705 -0.631,0.39696 -0.971,-0.15415 -1.279,1.29161 -1.305,0.29016 -0.7,0.98735 -2.535,-0.52894 -1.432,1.12336 0,0 -0.842,-0.73648 0.118,-0.54002 -0.882,-1.5858 -0.806,-0.0866 -0.514,0.90775 -1.172,-0.60651 0.142,-2.06739 -0.672,-0.60147 -1.198,-0.007 -0.247,-0.82816 -0.877,-0.1209 -0.413,-0.90271 -0.497,0.0826 -0.176,0.73346 -0.934,0.0987 -1.301,-2.50463 -1.027,0.27806 -0.384,-0.54807 -0.808,1.04981 -0.459,-0.98634 -1.067,0.3496 -0.428,-0.27303 0.537,-1.1818 -0.446,-1.00548 0.495,-1.71274 -1.748,-0.74253 -1.335,0.88257 -0.104,-1.98175 -0.612,-0.12896 -1.231,-1.61098 -0.933,0.29015 -0.277,-0.47654 -0.012,-1.7067 1.31,-1.58782 -0.411,-1.36415 0.182,-1.39034 -0.923,-0.84832 0.08,-0.92286 -0.802,0.30023 -0.056,0.95108 -0.868,1.06392 -0.946,0.38284 -0.982,-0.93596 0.521,-1.07399 -2.295,-0.92791 -0.659,-1.06593 1.303,-2.82603 0.747,0.14609 0.258,-0.96821 0.379,0.21561 0.427,-0.70122 -0.428,-0.24684 -0.859,0.56924 -1.779,-1.0085 0.489,-0.73346 -0.292,-1.57774 -0.907,0.68006 -0.801,-0.39494 -0.261,0.27102 -0.774998,2.00189 0.588998,0.45539 -1.414,0.86645 -1.168,-0.90876 -2.838,0.10478 -0.818,-1.33594 0.079,-0.87451 -2.276,-0.35263 -0.919,-0.79189 -0.922,1.3037 0.15,0.93093 -0.901,0.0635 -0.586,-1.23015 0.121,-1.0075 0,0 -1.088,0.12493 -0.682,-1.23721 0,0 -1.315,0.32442 -0.923,-0.96216 0.591,-0.4574 0.979,0.30325 0.581,-0.72137 -0.81,0.21359 -1.781,-0.55412 -0.405,0.46849 -0.947,-0.0443 -1.685,-0.88257 0.007,-1.02261 -0.686,-0.20251 -2.267,1.82458 -0.504,-0.93697 -0.913,-0.18034 -0.379,1.63819 -0.976,-0.40703 -0.267,-1.12336 -2.877,0.85939 -0.941,-0.86342 -2.686,-0.0736 -2.203,1.20396 -0.671,-0.72741 -1.115,1.05182 -3.99,-1.68554 0,0 -3.384,-5.86565 -1.071,-4.85009 -2.677,-2.80285 -0.465,-1.29967 -1.466,-1.58681 0.286,-2.97313 -0.458,-4.18413 -1.025,-0.21963 -1.691,0.69618 -2.859,0.30124 -2.513,-0.87249 -3.842,-5.66415 -0.283,-3.02249 1.886,-4.00178 0.236,-5.66012 -0.339,-1.49815 -2.125,-1.13948 -3.912,0.42819 -1.339,-0.25993 -1.957,-1.44778 -4.485,-2.22153 -0.501,-1.3571 0.617,-4.95587 1.359,-3.50206 5.942,-5.60068 1.555,-2.34847 1.675,-1.2755 1.916,-4.99416 1.029,-1.59386 4.38,-4.13577 2.461,-0.61256 1.651,0.33751 2.292,2.50665 0.132,1.78629 1.659,2.8885 2.649,0.44531 8.138,-3.40232 2.863,-0.56621 5.203,-0.0756 5.005,-2.09962 0.752,-4.02898 1.31,-1.90518 3.947,-3.59878 2.46,-7.32551 1.732,-2.37165 6.837,-4.0985 4.824,-2.21145 1.221,-2.88447 1.867,-2.4462 3.812,-7.41417 2.513,-9.20651 4.601,-2.04824 3.685,-1.06593 z"},{"id":"sk","n":"Sikkim","d":"m 428.276,223.43058 0.449,0.59543 1.766,0.0181 1.713,1.46792 0.07,1.89007 0.523,0.2025 0.512,1.47498 -0.658,1.06291 -0.16,3.49904 -1.665,2.46131 0.885,3.77811 2.366,1.86287 -0.486,1.21302 -2.052,0.64581 -0.271,1.45684 -0.764,0.8866 0,0 -0.569,0.2287 -0.84,-0.98332 -0.585,0.42013 -0.783,-0.59946 -1.257,-0.0212 -0.8,0.24885 0.192,0.66092 -2.051,1.61502 -2.264,-0.54808 -0.405,-0.55916 -1.506,0.20855 -0.772,-0.38789 -1.235,0.45539 -1.064,-0.58032 -0.228,-1.39941 -1.213,-0.42416 0,0 1.092,-2.7555 -0.517,-0.83018 0.104,-0.81506 0.695,-0.50073 -0.759,-1.6402 3.215,-6.97994 -0.507,-0.70424 0.591,-0.40502 -0.106,-0.38486 -1.443,-0.66495 -0.127,-1.64726 0.317,-0.29922 1.038,0.4705 0.86,-0.57629 0.298,0.46143 2.12,-0.97324 0.933,0.27102 1.953,-1.60394 1.169,0.15919 0.325,-1.09213 1.298,-0.44834 -0.097,-0.61658 z"},{"id":"tn","n":"Tamil Nadu","d":"m 232.906,641.22647 0.477,0.35867 -0.431,0.6186 0.239,0.43726 2.384,2.20037 -2.954,-1.881 -1.762,-0.15314 -0.215,-0.49568 0.337,-0.31334 0.988,-0.0232 0.937,-0.74857 z m -22.853,-73.11506 0.137,0.80398 -0.782,0.72742 1.561,-0.22669 0.545,0.83622 1.63,0.88257 1.911,-0.11989 -0.041,-0.96317 0.647,-0.0222 0.102,-0.86241 0.358,0.0363 0.114,-0.0373 0.176,0.51281 0.487,-0.12694 -0.044,-1.25333 0.762,-0.57729 0.916,-3.18974 0.439,0.004 -0.691,-1.28657 0.784,-0.83925 0.893,0.29117 0.182,-1.11328 0.912,0.23071 2.722,-0.87753 0.123,1.42964 0.895,0.0232 -0.653,-0.35463 0.438,-0.70223 1.365,-0.1884 1.873,1.34098 1.751,0.14709 0.758,-1.66338 0.615,-0.41508 0.001,-0.68107 1.027,-0.12191 0.849,0.95309 0.976,-0.70625 -0.142,-0.71633 1.591,-0.52491 -0.045,-0.45337 0.5,-0.17732 -0.197,-0.28109 -0.529,0.38083 0.297,-1.49009 -1.056,-0.46748 1.136,-0.44229 2.238,0.27001 0.271,0.94604 0.66,0.46849 1.848,-0.78686 0.1,1.12941 0.476,-0.0957 -0.153,0.57025 0.714,-0.31132 0.451,0.57931 0.848,-0.61457 -1.332,-1.04981 0.687,-0.6579 0.538,0.44632 0.429,-0.47957 1.065,0.0191 1.556,-0.70021 0.587,-0.82111 -0.441,-0.65085 0.644,-0.29217 -0.029,-0.71935 0.702,-0.17632 0.22,-0.60953 0.631,0.0705 -0.069,-0.37378 -0.891,-0.17833 0.083,-0.42113 1.577,-0.17228 1.73,1.26642 1.638,0.0433 0.956,1.89007 0.756,0.42516 -0.001,-1.1425 0,0 0.687,3.21392 -0.959,2.88144 -0.924,7.65899 -2.047,6.72907 -5.699,8.68463 -0.988,2.66382 0,0 -0.832,-0.49267 -1.277,1.20698 -0.444,-1.28959 0.772,-0.25792 -0.375,-0.31736 -0.604,0.36269 -0.561,-0.89768 -0.725,0.70626 0,0 0,0 0,0 1.144,0.30527 -0.437,0.75965 0.583,0.16826 0.395,0.79592 -0.199,0.35464 -0.681,-0.63674 -0.499,0.83622 0.937,0.58637 0.963,-0.47655 0.049,0.77275 0.62,-0.33852 0.39,0.68308 0,0 -0.907,5.23496 1.698,4.46623 0.343,8.09121 0,0 -1.112,-0.21762 -0.377,0.403 -1.078,-0.42113 0.285,0.93193 -0.877,-0.18135 0.486,1.16064 1.719,0.64076 0.091,1.13848 0.793,0.007 0,0 0.587,11.02403 -0.913,0.44934 -1.942,0.006 -7.478,-0.88761 -1.901,1.1949 -1.378,2.47844 -0.012,1.11227 0.814,1.15258 -2.35,2.24571 -0.697,1.65431 -2.675,3.10712 -1.244,2.14295 -0.762,2.70815 0.861,1.57069 2.599,2.24672 2.657,0.39997 -2.023,0.46043 -2.902,-0.26598 -1.715,0.3365 -3.047,1.01455 -0.192,0.39494 -1.268,-0.0473 -0.326,0.39595 0.314,0.34254 -1.657,0.56017 -3.506,0.41207 -4.221,3.23608 -0.844,1.63718 -0.238,2.34445 0.622,-0.10579 0.901,0.58939 -1.273,0.0997 -1.349,1.96059 -0.175,1.49009 0.884,-0.15919 -0.174,1.94245 -1.367,1.63618 -0.325,0.83521 0.366,0.20553 -5.506,2.5933 -1.198,1.50016 -3.582,0.88156 -0.518,1.25132 -4.919,-0.94 -4.595,-3.7489 0,0 0.533,-0.52692 0.79,0.22165 -0.52,-1.39941 1.563,-1.25333 -0.481,-1.17877 1.278,-0.16926 0.369,-0.76469 -2.299,-4.24055 0.444,0.0544 0.798,-0.86342 0.593,-1.77118 -0.801,-1.23318 -0.508,0.0353 -0.005,-0.66293 -1.005,-1.37523 1.045,-0.5239 0.288,-1.1022 1.17,-1.15762 -0.317,-0.76771 0.632,-0.62968 0,-1.74197 0.362,-0.77577 0.569,-0.0101 0.48,-2.19131 0.928,-0.41811 0.37,-0.97324 -0.957,-0.6317 -0.202,-1.46087 -0.337,0.67703 -0.429,-0.63371 -1.032,0.59644 -1.237,-0.8332 -0.922,-0.0393 0.796,-2.32832 0.383,-0.13098 0.033,-1.23821 0.506,-0.18336 -0.524,-0.55312 0.309,-0.73346 -0.514,-0.36068 0.745,-1.63416 0.509,-0.22467 -0.229,-1.42259 -1.262,-1.53845 1.507,-0.56621 0.433,-1.87596 -0.71,-0.28411 0.084,-0.70525 -0.755,-1.10926 0.16,-0.73446 -1.239,-0.12795 -2.326,1.29463 -0.279,0.79492 -1.418,0.84125 -1.367,-0.34355 -0.904,-0.9007 0.042,-0.48965 -0.539,0.26497 -0.395,-0.37478 0.412,-1.37222 -0.67,-1.17675 0.469,-3.62598 -0.518,-0.88056 1.416,-0.0655 -0.358,-0.97727 0.879,-2.03616 -0.193,-0.62061 -1.002,-0.16624 -0.479,-1.15459 -3.525,-1.33091 1.201,-2.28802 1.799,-0.23475 -1.159,-0.10881 0.034,-1.57572 -0.996,-0.49569 0.72,-1.37423 -0.599,-0.48057 -1.547,0.97626 -2.834,-0.36572 -0.73,0.48259 -0.133,-1.07399 1.963,-1.32285 -0.042,-1.26642 -0.601,0.10579 -1.279,-0.74253 -0.795,-1.1153 -1.606,-0.53699 -0.268,0.30023 -0.897,-0.63875 -0.794,0.31837 -0.3,-2.24067 0.946,-0.60853 0.564,0.61054 1.093,-0.39393 0.626,-0.84932 0.937,-0.0191 -0.028,-0.77175 0,0 0.584,0.0897 1.106,-0.91783 0.758,0.58939 0.412,1.29161 3.897,-0.009 1.471,0.28512 0.435,0.48562 0.285,-0.58435 -0.469,-0.90473 1.49,-2.97817 1.254,0.38789 0.276,-0.76872 0.663,-0.0413 0.57,0.40804 -0.195,0.41106 0.716,-0.26598 0.316,1.11429 0.789,0.26195 -0.136,-1.07601 2.601,-0.44128 0.308,-0.39998 0.902,0.0877 0.864,0.84327 0.699,-0.42416 1.251,0.60148 0.775,-1.89309 -0.073,-1.05888 0.505,0.26901 0.157,-1.20799 3.686,-0.12292 0.607,-1.53744 1.654,-2.04925 -0.881,-1.32284 -5.457,-0.74958 0.095,-1.27851 1.518,-0.46849 1.279,-1.50318 0.34,-1.17273 0.107,-1.47699 -1.043,0.19042 0.649,-0.67402 -0.583,-0.15515 -0.177,-1.09314 0.582,-1.35407 -0.157,-0.78484 1.339,-0.35666 0.504,0.54002 0.533,-0.52994 0.578,0.20956 1.425,-2.63965 -0.306,-1.00951 2.781,-0.95813 0.35,0.48058 -0.528,0.73245 0.326,0.17833 0.435,-0.7657 0.75,1.15459 0.42,0.004 0.281,-1.08407 0.666,0.0756 1.548,1.55456 2.088,0.37177 z"},{"id":"tg","n":"Telangana","d":"m 196.013,447.57347 0.355,-0.58737 -0.992,-0.69115 0.747,-1.51426 -0.613,-0.21057 1.241,-0.39998 -0.817,-0.39594 0.635,-0.45035 0.514,0.21157 -0.079,-1.62207 1.079,-0.11284 0.183,0.56218 1.652,-0.60953 -0.076,-2.68095 0.518,-0.68913 0.603,0.50879 1.068,-2.73032 2.201,-0.32844 -1.277,-1.91022 -0.86,-0.0615 0.277,-0.90775 -0.859,0.0625 0.093,-0.72942 -1.042,0.0211 -0.208,-1.04578 0.089,-0.74252 0.744,0.23777 0.114,-1.12336 0.952,0.26295 -0.357,-1.01052 0.572,-1.00145 -0.248,-0.35967 0.436,-1.29363 0.803,-0.26598 -0.917,-0.37479 -0.022,-0.39998 1.843,-0.87047 2.027,1.56464 0.113,0.64581 0.651,-0.28916 1.838,0.41006 0.567,-2.11978 -0.313,-1.77722 2.652,-0.99339 -0.623,-2.26385 0.671,-0.30225 -0.004,-0.72036 -0.864,-1.31277 0.337,-0.5914 1.245,-0.53196 0.47,-1.50318 -0.602,-1.29564 -0.939,-0.23072 0.532,-1.46994 0.35,0.72036 1.003,0.0876 0.282,0.95511 1.644,0.44632 0.372,0.51786 0.677,-0.63574 1.62,0.0937 2.361,1.12941 1.432,-0.26699 1.272,0.45438 0.276,2.27191 1.196,-0.25389 1.109,0.41206 0.243,1.42763 -0.544,0.74051 0.802,-0.2277 0.534,0.49166 1.769,0.26598 1.568,1.49714 0.945,-0.15818 -0.337,-0.53095 0.624,-0.78181 0.152,-1.9072 1.276,0.49871 0.197,0.54808 1.146,-0.12694 2.123,1.6402 1.512,-1.13545 0.206,0.63271 0.954,0.36169 0.872,-1.58378 2.106,-0.62566 0.944,0.21258 0.896,1.25938 2.344,1.61199 0.687,1.4115 -0.235,2.29911 -0.871,1.57875 0.482,1.23922 -1.782,1.47498 0.032,1.54147 1.183,-0.2821 0.385,0.56923 0.094,3.60785 -0.942,0.62263 0.796,1.02765 1.682,0.39091 2.061,2.00492 0.989,-0.43826 0.646,0.45136 0.271,-0.48461 1.374,-0.45337 0,0 1.556,2.91065 2.964,-0.92186 3.124,2.41598 0.379,1.02966 1.007,0.80096 -0.165,0.36875 0.744,0.2287 -0.215,0.57629 0.593,1.78226 0.911,1.06291 -1.148,0.77779 0.027,1.03973 1.326,0.1199 0.663,-1.49714 0.794,0.5924 -0.404,0.21259 0.289,1.43266 2.338,-0.78182 -0.622,1.9213 1.852,6.41876 0.861,0.0756 1.8,-1.46087 1.977,0.89164 2.741,0.1219 0,0 1.559,-0.39897 0.455,0.48159 1.833,-0.5511 0.888,0.27504 1.086,-1.35508 0.529,-0.17329 0.311,0.52088 1.154,-0.71029 0,0 0.722,0.8997 -0.218,0.45337 -4.307,2.33034 -0.114,0.84025 -1.428,2.15605 0.434,0.44329 -0.466,0.66697 -0.167,1.9898 -1.629,1.91626 -0.917,0.0967 -0.987,-0.73346 -1.204,1.55054 -1.792,-0.0494 -0.393,1.96864 -2.433,0.41106 -1.158,0.74958 -1.798,-0.47352 0.167,1.21302 -0.9,-0.008 -0.241,2.09358 -0.552,0.55211 -2.234,-0.85335 -1.803,0.20754 0.357,-0.71532 -2.02,-1.1022 -1.341,0.66092 -0.291,1.2634 -0.753,0.72943 -0.538,-0.17128 -0.533,-1.1566 -0.587,0.46042 0.454,0.93194 -0.638,0.95107 2.712,1.16669 0.074,-0.67402 1.944,0.47453 0.054,1.15258 -0.456,0.10679 -0.218,0.96921 1.037,0.81104 -0.864,0.54506 -2.228,-0.59443 -0.08,-0.55412 -1.107,-0.75361 -0.56,0.8463 -0.3,-0.96015 -0.824,-0.35161 -0.375,-1.85984 -0.82,-1.19993 -1.275,-0.0544 -0.401,-0.69819 -1.01,1.30672 -1.842,0.43927 -0.76,1.27146 -0.374,0.96418 0.867,0.23676 0.766,0.85033 -0.456,1.49915 -1.879,2.25579 -1.174,0.0927 -0.842,-1.32184 -1.08,0.16926 -0.741,-0.85436 -2.655,1.47699 -3.158,0.69014 -1.478,1.04981 -3.359,0.45942 -0.854,1.16467 -0.139,5.86766 -0.881,0.49166 -3.049,-0.62465 -2.207,0.94705 -0.42,0.44531 0.106,1.67446 -0.792,-0.10881 -0.204,-0.93697 -0.525,-0.0796 -0.028,1.51326 -1.287,1.39135 -1.284,-0.0655 -2.023,-1.57673 -1.213,0.9279 -3.212,-0.53598 -1.872,1.13041 -1.247,-0.0474 -0.391,2.22859 -1.213,0.62364 -0.322,1.12134 -0.813,0.001 -0.34,0.47453 -0.961,-0.37882 -0.574,-1.25332 -0.72,0.93395 -2.39,-0.79996 -1.852,0.66697 -1.74,-0.46345 -1.196,0.21963 -1.101,-0.76771 -2.029,-0.19848 0,0 0.014,-1.7742 -0.405,-0.6186 0.39,-1.59084 -0.475,-0.26699 -0.064,-0.93395 0.567,-1.41352 -0.459,-0.0222 -0.026,-0.55513 0.286,-0.39393 0.681,0.11284 0.654,-0.76469 0.53,0.23676 0.027,-1.10724 -2.033,-0.83622 -1.732,0.28613 -1.44,-0.37177 -1.22,-0.50879 -1.037,-1.42157 1.19,-0.12191 0.097,-0.3899 1.459,0.1612 0.267,-0.58133 0.758,-0.15616 -0.499,-1.03571 1.522,-0.41509 0.11,-1.37221 -0.763,0.20352 -0.343,-0.5511 1.014,-0.33852 0.038,-0.73749 -0.909,-0.0554 0.296,-1.50218 0.703,0.0876 -0.371,-2.84517 0.963,-2.15403 -0.77,-2.12078 -2.148,-1.26239 0.812,-1.03369 -0.386,-0.2418 1.552,-1.23217 -0.429,-0.27203 0.368,-1.80543 0.995,0.36068 0.605,-0.39594 0.157,-0.70223 -0.531,-0.50879 1.306,-0.0504 0.014,-0.54203 0.783,0.21963 0.007,-0.56521 0.617,-0.13298 0.258,-0.59947 -0.098,0.48461 0.752,0.18337 0.034,-0.72037 -1.965,-0.59442 -0.04,-0.66192 -0.867,0.29318 -0.44,-0.52289 -0.54,0.71129 -0.243,-0.55815 -1.048,-0.33349 0.218,-2.41698 2.338,-1.22713 0.082,-0.3758 -1.287,-0.40501 0.134,-0.41509 0.316,-0.55916 0.497,0.19344 0.482,-1.20698 0.502,0.0524 -0.241,-0.8322 0.656,0.11788 0.151,-1.209 0.424,0.25087 0.196,-0.50576 -0.151,-0.52592 -1.128,-0.37378 -0.974,-0.96216 1.148,-1.00649 -0.059,-1.1566 -0.7,-1.07299 0.81,-1.71073 z"},{"id":"tr","n":"Tripura","d":"m 502.379,307.13847 0.959,0.43221 0,0 10e-4,1.0075 0.868,1.86689 -1.249,2.99328 1.754,-0.0564 0,0 0.841,2.41295 -0.475,2.57516 0.312,1.03571 -0.368,0.66696 0.412,1.11832 -0.229,1.05485 -0.591,-0.12896 -0.36,0.51383 0.251,0.7395 -0.573,0.0413 0.191,1.97872 0,0 -0.441,0.10277 -0.49,1.53038 -0.133,-0.86644 -0.652,-0.35162 -0.13,-0.73245 -0.36,0.0645 -1.936,2.17619 -0.995,-0.30527 -0.827,-1.64323 -0.449,0.0464 -0.415,1.05082 0.687,4.56295 -0.697,0.30427 -0.001,0.72036 -0.802,-0.0877 -1.176,0.94201 -1.517,2.78976 1.268,4.16701 -0.425,0.58334 -0.768,0.0736 -1.139,1.7742 -0.538,-0.31635 -0.967,0.2428 -0.99,0.8191 -0.776,-0.37177 -1.471,-4.11965 0.281,-0.66092 -0.767,-0.15516 0.245,-0.53296 -0.55,-0.96921 -0.754,-0.007 -0.729,1.72383 0.693,2.7414 -0.928,-0.10982 -0.99,-2.13488 0.041,-2.16914 -0.542,-0.86343 0.317,-0.26497 -0.508,-0.42919 0.593,-0.94504 -0.606,0.17934 -0.898,-3.08999 -0.982,-0.64178 0.233,-0.70021 -0.388,0.008 -0.704,-1.24023 -0.096,-1.56565 0.788,0.54103 0.233,-0.92892 -1.084,-0.0836 0.045,-1.10522 0.736,-0.31736 0.608,0.30225 0.692,-2.28098 -0.526,-0.99943 0.355,-0.69014 -0.298,-0.35162 0.859,0.0544 -0.093,-0.85738 0.248,-0.44632 0.334,0.23777 0.142,-0.59342 1.502,0.49871 0.384,-1.71073 -0.387,-1.33594 3.5,0.76671 1.86,-0.60853 0.547,-1.95253 -0.254,-0.61558 0.408,-0.36975 0.364,1.40445 0.98,0.61961 0.637,-0.0232 -0.392,-2.38576 1.509,0.87955 0.668,-0.44632 -0.12,0.70323 0.974,1.39438 0.453,-0.1199 0.67,-2.88043 -0.449,-1.56867 0.768,-0.47252 0.801,0.80499 -0.446,-1.55054 3.038,0.11083 0.417,-0.93496 0.704,-0.14911 -0.426,-1.5989 0.072,-0.5521 z"},{"id":"up","n":"Uttar Pradesh","d":"m 196.287,167.98097 1.49,-0.15515 1.603,1.75405 4.62,2.2306 -1.946,3.27033 -0.533,0.54909 -0.558,-0.25087 -0.604,1.25434 0.308,0.53196 -0.883,0.941 0.311,0.48057 -0.571,0.79089 0.321,0.51987 -0.649,1.00951 1.312,2.08753 -0.146,1.68051 0.779,0.37378 -0.05,0.44834 0.763,0.30426 0.94,-0.78887 1.635,-0.0826 0.52,2.20541 -0.523,-0.0484 -0.095,0.6186 0.763,0.0574 0.09,1.01858 1.022,-0.16322 0.148,-0.97626 0.798,-0.21158 1.194,-1.79233 1.139,-0.82111 0.793,0.14407 2.101,-2.22556 1.692,0.57427 1.57,0.75059 0.832,2.82602 1.631,1.51024 3.774,2.06839 2.877,0.47856 -1.105,1.53744 -0.866,0.58234 -0.415,-0.35464 -0.422,1.2906 -0.658,-0.49367 -0.911,0.78081 1.8,1.43064 1.104,-0.0826 0.974,1.4115 0.027,1.2493 0.92,0.0242 0.376,-0.41307 1.145,1.17574 0.208,-1.30773 2.174,1.03168 0.129,1.44173 0.595,0.43322 -0.149,0.68107 0.958,-0.14911 1.986,1.82357 1.109,0.0161 0.163,-0.43322 0.363,0.80196 0.511,0.11486 0.205,1.83062 2.01,-0.17833 0.611,-0.70121 0.303,1.11832 1.311,-0.54707 1.102,0.48863 0.963,-0.77476 1.304,-0.26699 0.715,0.69417 -0.529,1.37523 0.681,-0.16422 0.18,-0.7788 0.619,0.0121 0.451,0.62163 -0.734,0.23172 1.271,0.15616 -0.258,0.39192 0.7,1.27045 0.952,0.40804 0.958,-0.51987 0.562,-1.09515 -0.31,-0.40098 0.978,-0.71532 0,0 0.993,0.0242 2.05,1.75808 0.723,-0.0605 0.118,0.68207 1.268,0.6982 0.888,1.50923 1.924,0.19646 1.392,1.84171 0.265,-0.51786 -0.561,-2.19433 1.366,-0.54001 0.897,1.16265 1.174,-0.0625 0.473,1.30874 1.626,0.51382 0.442,0.98534 1.602,0.83118 0.217,-0.4836 0.684,0.29016 0.121,0.7123 1.357,0.79693 0.8,-0.41206 0.366,0.9138 0.941,0.67905 2.739,0.57931 0.463,1.70771 1.84,2.18425 0.012,0.67704 -0.401,0.0423 0.541,0.44632 -0.208,0.35162 1.117,-0.20956 0.08,-0.82514 1.44,0.35061 0.839,1.0478 -0.117,0.84629 3.05,1.92735 1.635,0.35464 3.827,3.07185 0.862,-0.0594 0.881,-1.64121 2.084,0.12896 1.163,1.38934 1.779,0.51886 5.035,3.89599 5.426,-1.0206 0.08,1.34501 0.924,1.8548 -0.437,1.97671 4.074,0.0524 0.514,0.78182 1.673,0.45035 3.226,-0.12392 2.441,2.90058 1.139,-0.27807 1.056,-1.64222 -0.52,-0.53397 0.359,-0.52894 -0.273,-0.51986 4.726,0.23777 5.062,2.79882 0,0 -0.619,0.66697 0.538,0.27202 1.299,-0.33348 0.188,0.49972 -0.58,1.05585 1.183,0.57629 0.508,0.81607 -0.824,2.53285 1.702,-0.0584 -0.627,0.63371 1.048,0.56319 0.122,1.94749 -0.455,0.45338 0.477,0.2559 0.091,0.94403 0.796,0.34154 0.221,-0.55614 0.842,0.31132 -0.192,0.74957 0.78,0.49771 0.844,-0.85738 0.667,0.2015 0.234,1.2634 -0.579,1.21302 0.196,0.41207 0.28,0.24079 1.061,-0.56319 0.578,1.62006 1.603,0.30628 0.255,1.03369 -2.977,0.65286 -3.986,-1.0206 0.015,1.01556 -0.727,1.31579 -1.541,0.27102 -0.243,0.54707 -1.263,-0.22266 0.002,1.58983 1.667,0.36673 0.607,-0.32441 1.279,1.49814 2.079,0.24583 0.216,1.33292 -0.468,1.66439 -0.97,-0.37479 -0.704,0.95208 -1.42,-0.45539 0.139,2.23362 0.647,1.06191 0.879,0.0735 1.595,1.65935 -0.022,0.7929 0.745,-0.21157 1.979,1.2503 1.152,-0.28814 1.192,0.65285 0.314,0.90776 2.205,0.34255 -0.035,1.01152 0.618,-0.0735 1.334,1.01152 -0.412,0.7788 0.629,0.7526 -1.569,-0.1884 -0.07,1.21907 -0.437,-0.20452 0.094,-0.78384 -0.237,0.98131 -0.758,0.15112 -0.829,-0.85234 -0.982,0.34859 -0.458,-1.14552 -1.019,0.0957 -0.266,1.69159 -0.733,-0.1209 0.042,0.3627 -1.731,-0.1884 -0.18,-0.78585 -0.965,-0.64178 -1.126,0.24684 -0.518,0.57629 0.143,1.35206 -3.338,1.83767 -1.379,1.97067 -0.857,0.18135 0.589,0.67401 -0.921,0.12292 0.105,0.47856 -0.785,0.53599 -0.616,-0.52693 -0.596,0.56723 -0.197,-0.23072 -0.405,0.41106 0.288,0.16523 -0.811,0.0766 -0.583,0.89264 -1.219,0.49569 -0.517,-0.21964 -1.657,1.52334 -1.068,0.0625 -0.441,0.97929 -0.808,0.18739 -0.299,0.40703 0.461,1.32486 -0.821,2.47542 0.538,0.15818 0.212,3.23507 0.762,0.86746 -0.075,1.1294 1.389,1.17575 0.559,-0.10377 0.019,0.7395 0.69,0.56823 -0.339,0.68006 0.918,0.58838 -0.904,2.28702 0,0 -2.201,0.59543 -0.243,1.04981 0.391,1.08205 0.623,0.11183 0.45,0.8997 -1.58,1.15459 0.544,1.11832 -1.64,3.78517 0,0 -0.722,0.65285 -0.272,1.14049 -1.256,0.77779 -0.555,1.56666 -2.154,0.98533 -3.095,0.0524 -2.743,-1.99988 0,0 -0.219,-0.96619 -1.158,-0.37278 0.508,-1.29765 -1.211,-0.0665 -1.068,-1.24123 0.282,-0.54405 1.037,0.44733 0.138,-1.93742 0.48,-0.29621 0.298,-1.29564 -0.075,-1.8548 -1.118,-0.27907 0.616,-2.64065 -0.438,-0.31233 -0.065,-0.98835 0.701,0.33952 1.146,-0.25792 -0.093,-1.08608 -0.759,-0.001 0.056,-1.05788 -1.415,0.0322 0.016,-0.72539 -0.795,-0.57025 -2.694,1.11832 -0.226,-0.60953 -1.457,0.0101 -0.346,-0.65386 -0.643,0.51785 0.158,1.98477 -1.662,-0.59845 -0.75,0.23172 0.052,-1.29866 -0.692,-0.37882 -0.216,0.46748 -0.484,-0.0816 0.287,-2.44922 -0.111,0.49367 -0.364,-0.29218 0.039,0.35364 -0.488,-0.007 0.299,0.54002 -0.856,-0.25187 0.345,-0.98735 0.421,0.0191 -0.638,-0.53498 0.355,-0.45942 -0.765,0.74555 -0.988,0 -2.247,-1.35105 -0.957,0.46445 -1.313,-1.43165 0.327,-0.8876 -0.284,-1.82055 -0.259,0.38889 -1.188,-0.61457 -0.841,0.21359 -1.189,-0.89264 -1.057,0.11384 -0.486,-0.83219 -1.137,0.43927 -0.221,-0.44128 0.798,-0.54304 -0.318,-0.44935 -0.325,0.51987 -0.19,-0.83824 0.562,-0.53901 -0.779,-0.19948 -0.322,-0.63674 -1.19,0.2015 0.316,1.00548 -0.612,-0.2015 -0.472,0.35263 0.727,0.70222 -0.5,0.7385 -1.734,-0.76066 0.784,-0.0615 -0.17,-0.537 -0.816,0.24281 -1.283,-1.14351 -0.355,0.20654 0.035,1.09515 -0.173,-1.15157 -0.78,-0.0403 -0.49,1.44072 0.333,0.85939 -1.254,1.68353 0.228,1.41553 -0.59,0.12292 0.305,-0.12795 -0.786,-0.54909 -0.607,1.53643 -1.173,-1.39236 -1.4,-0.0474 0.152,0.50576 -1.289,0.15617 -0.385,-1.08206 -0.827,0.36472 0,0 0.114,0.38285 -0.376,-0.2015 0,0 -1.045,0.33146 -0.685,-0.2287 -0.255,-0.63271 1.218,-0.61054 -0.45,-0.95007 0.921,-0.73749 -0.119,-1.21806 0.836,-0.84932 -0.563,-0.81809 -0.874,0.0675 -0.179,1.90921 -0.589,-0.83723 -2.093,0.21561 0.539,0.33045 -0.002,0.5773 1.062,0.31635 -0.001,0.5229 -1.02,-0.23475 -1.123,0.40904 0.12,-0.63976 -0.481,0.17027 -1.151,-0.69417 0.65,-0.43725 -0.791,-0.74051 0.255,1.92432 -0.928,-0.44532 -0.399,0.5501 -0.71,-0.77275 -0.698,-0.0282 0.499,0.29419 -0.121,1.02462 -0.502,0.0141 -0.618,-0.86544 -1.568,0.56319 0.343,1.11127 -0.488,-0.37781 -0.884,0.52994 -1.04,-0.62666 1.766,-2.65476 1.516,-0.67804 -0.517,-1.59588 -0.44,0.12694 -1.548,-1.19186 0.14,-2.284 -1.149,-0.96216 -0.223,0.55312 -1.074,-0.26195 -0.126,0.75562 -1.352,1.04981 -0.837,-0.404 -1.31,0.29418 -0.502,1.72887 -1.134,-0.0756 -0.61,0.89264 -0.231,-0.54506 -1.157,0.38789 0.522,2.0835 -0.511,0.39192 0.173,0.80801 -2.309,-1.05082 -3.093,0.28815 0.103,-0.54002 -0.274,0.17228 -0.506,-0.70122 -1.584,2.19635 -0.614,-0.31434 0.164,-0.88257 -0.781,0.62364 -0.333,-0.73144 -0.335,0.59341 -0.32,-1.31579 0.539,-0.89264 0.693,-0.0876 -0.328,-0.29016 0.673,-1.02966 0.653,-0.0202 -0.691,-0.31434 -0.881,0.57226 -1.002,-0.81406 -0.303,0.67099 -0.464,-0.66495 0.317,-0.90473 -1.072,-0.16624 -0.724,0.69518 -0.015,0.9007 0.593,-0.43725 0.467,0.65789 0.629,-0.25187 -0.23,0.9944 0.374,0.3627 -0.301,0.31131 -1.235,-1.09615 0.109,1.17574 0.748,1.05485 -0.237,0.43021 -0.903,0.25993 -0.019,-0.72238 -0.488,-0.17832 -0.46,0.29217 0.62,0.17531 -0.107,0.5652 -0.67,0.0605 -0.451,-0.86544 -0.378,0.20352 0.262,0.57125 -1.049,0.16019 -0.447,-0.76268 0.263,-0.47453 -0.756,-0.65789 -0.863,1.26038 -0.446,-0.11587 0.059,-1.00548 0.667,-0.90775 -0.928,-0.52189 -0.149,-0.66696 -0.708,0.74353 0.492,0.25893 0.024,0.87652 -0.994,-0.56218 -1.601,1.25635 0.084,-2.08149 0.331,0.23978 0.354,-0.67099 0.671,0.27102 0.615,-0.52189 -0.36,-1.50117 -0.528,0.42214 -1.07,-0.2962 -0.727,2.6749 -0.756,-0.96921 0.126,-0.66998 -0.595,0.0514 0.182,-0.39897 1.079,-0.40703 -0.12,-0.45942 0.775,-0.82413 1.561,-0.29117 -0.381,0.53498 -0.81,0.0423 0.758,0.54606 1.044,-0.56218 -0.385,-1.45986 -0.649,0.24482 -0.542,-0.43121 0.679,-0.76973 -0.404,-0.94604 0.534,-0.2418 -0.233,-0.66394 -0.291,0.42819 -0.136,-0.41912 -0.754,0.0544 0.035,0.75966 -0.998,0.33247 0.604,0.99541 -0.479,0.806 -0.428,-0.3214 0.667,-0.18739 -0.332,-0.26296 -1.535,-0.2428 -0.518,-0.57025 -0.149,0.86847 0.636,0.68409 1.211,0.0796 -1.461,0.41106 0.445,1.26138 -1.062,0.12594 -0.097,-0.59845 -1.07,-0.2146 -0.029,-0.74555 0.264,0.37681 0.676,-0.58032 -0.327,-0.43927 -0.692,0.0876 -0.505,0.87149 -0.526,-0.24583 -0.317,0.57931 -0.57,-0.0836 0.316,1.01656 -1.069,-0.25691 0.342,0.84529 -0.343,0.46445 -0.52,0.0564 -0.169,-0.4574 -0.526,0.71532 -0.554,-0.25892 -0.277,0.35967 0.559,0.41912 0.893,-0.54002 1.505,0.81809 0.598,3.72573 0.937,0.84226 -0.416,2.23564 0.662,0.47755 0.308,0.96821 2.011,0.94805 0.337,1.07198 -0.335,0.46244 0.164,2.09761 -0.677,1.01958 0.197,1.26945 0.574,0.27404 2.195,-1.075 1.772,3.29049 -0.746,0.28713 -0.354,-0.37579 -0.11,0.78484 1.587,0.58636 -0.367,2.02003 -1.237,1.20597 -0.605,1.79839 -1.368,0.29419 -0.457,0.69114 -0.658,-1.8004 -0.301,0.44229 -0.286,-0.33449 -0.698,0.44532 -0.623,-0.24382 -1.898,-2.57717 -1.53,-0.84932 -1.478,2.21548 -1.154,0.50879 -1.123,-1.24426 0.732,-1.29262 -1.969,-1.41856 0.057,-0.66394 -1.044,-1.07399 0.82,-0.81607 0.2,-2.5127 -1.007,-1.85278 -0.238,-1.5183 -0.946,-1.01757 0.033,-0.57025 3.394,-2.72427 0.005,-2.06537 1.415,-0.9672 0.996,0.0403 -0.515,-0.57225 0.589,-0.36069 -1.279,-0.6055 0.26,-0.5239 -0.905,-0.65588 -0.197,-1.20396 -0.777,-0.30225 0.487,-0.59644 -0.749,-0.88458 0.728,-0.60853 0.362,-1.2503 0.624,0.15011 0.907,-0.67905 -0.252,-1.28456 0.432,-0.72036 0.542,0.27706 0.65,-0.70424 1.987,0.41711 0.575,-0.57629 0.837,0.54506 0.595,-0.66193 2.683,-0.70827 0.128,-1.16164 -1.351,-1.73693 1.543,-1.17172 0.037,-0.36874 -0.49,-0.0695 0.26,-0.27807 1.06,0.72137 -0.32,-1.42964 0.755,-0.22769 -0.132,-1.05787 1.113,-0.78585 0.309,-2.04421 1.232,-1.04679 -1.267,-1.33997 1.215,-0.36976 -0.488,-0.94704 0.786,-0.0464 0.115,-0.8604 0.767,0.0322 -0.419,-0.79794 0.632,-0.48259 0.342,0.35565 0.215,-0.92488 0.686,-0.0957 -0.229,-0.44632 0.379,-0.23071 -1.193,-0.41509 0.21,-1.29061 0.637,0.0161 0.199,-0.64782 -1.639,-0.26396 0.261,-1.10724 -0.845,-1.13343 -0.473,0.0161 -0.139,-0.73548 -0.245,0.19344 0.545,-0.85436 -0.261,-1.73894 -1.157,0.51383 0.214,-0.79995 -0.925,-0.38991 -0.817,0.20453 -1.12,-1.42863 -0.943,0.0222 -0.53,-0.6579 -0.379,0.31031 -0.159,-0.49065 -1.179,0.72742 -1.951,0.27202 -2.409,-0.94906 -0.521,-0.80499 -0.756,0.17429 -0.804,-1.16365 -1.45,0.2428 -0.444,1.01354 -1.069,-0.35564 0,0 -0.391,-1.23519 0.742,0.14004 0.746,-0.96115 -0.969,-0.71633 -0.223,0.35464 -1.966,-0.33752 -0.207,1.13545 -1.24,-0.24583 0.117,0.95511 -0.54,0.32844 -0.321,-1.17071 -1.355,0.2549 -0.88,-0.58233 -0.205,0.82514 -2.862,-1.13545 -0.722,0.50173 -0.065,0.82514 -2.33,1.1415 -1.755,0.25288 -0.475,-0.60954 -0.356,1.41352 0.259,0.48964 -0.943,0.47554 0.335,-0.53599 -0.747,-0.0131 0.222,-1.15258 -0.351,-1.12537 4.741,-2.5127 1.83,-0.33852 0.391,-0.81406 -0.598,-0.20654 -0.087,0.73447 -0.392,10e-4 -0.633,-1.20698 -0.962,0.84932 -1.465,-0.50375 0.173,-0.96921 -0.927,0.25489 -0.481,-0.6589 1.934,-0.6579 0.3,-1.06996 1.036,-0.16724 0.385,-0.58435 -0.701,-0.39897 0.098,-0.50979 -1.1,-1.45584 0.47,-1.01152 -0.828,0.39393 -1.618,-1.29061 -1.368,-0.42113 -0.35,-0.61961 0.301,-0.86645 -0.694,-0.37277 -0.293,-0.91582 -0.99,-0.31937 -0.099,-0.97224 0.413,-0.52793 -0.815,-0.43221 0.652,-0.97828 -0.121,-1.02362 -0.815,-0.53296 0.136,-1.64323 -0.593,-0.44028 0,0 1.33,-1.25735 1.529,0.0121 -0.002,-0.88056 0.967,0.25792 0.215,-1.13041 1.056,0.0252 0.38,-0.61558 -0.56,-0.24785 0.516,-0.59744 -1.175,-1.20698 -0.214,-0.99541 0.196,-0.52188 0.295,0.23676 0.085,-1.47195 0.962,-0.51786 -1.051,-0.0826 -0.063,-0.63976 0.627,0.2428 -0.073,-0.66595 0.536,-0.42819 -1.547,-0.5239 0.533,-0.25993 0.064,-0.62868 -0.671,-0.73849 0.638,-0.4836 -0.412,-1.3168 -2.865,-2.27896 0,0 -0.919,-1.37926 0.887,-1.00649 -0.523,-0.85436 0.257,-1.70468 -0.807,0.0816 -1.261,-1.79838 -0.581,-0.18336 0.427,-0.95813 -0.637,-0.75563 0,0 -0.107,-0.5511 0.825,-0.34255 -0.65,-1.23519 0.503,-1.20698 -1.929,-2.39583 0.376,-1.83263 -0.309,-1.02866 0.394,-0.4443 -0.305,-0.70928 0.512,-1.50822 -0.71,-0.34356 -0.065,-0.64681 0.626,-0.31535 -0.439,-0.50274 0.284,-0.75865 -1.141,-2.20541 0.519,-0.46748 -0.504,-1.15358 1.208,-2.5399 -0.55,-1.56867 0.74,-0.54204 0.582,-2.73132 1.736,-2.32329 0.152,-1.12033 3.015,-1.42461 -0.344,-0.28209 0.535,-1.20699 1.041,-0.48863 1.12,-2.27594 0.912,-0.70323 0.454,-1.44979 -0.359,-0.33147 0,0 z"},{"id":"ut","n":"Uttarakhand","d":"m 230.445,144.77227 1.116,1.40042 -0.297,1.04579 0.814,0.57125 0.253,1.48807 0.842,0.98835 1.188,0.28009 0.654,1.98074 1.845,-0.0393 0.626,1.59285 1.174,0.75864 1.397,-1.04376 1.064,0.0574 0.782,-0.57326 1.316,0.71129 1.045,-0.0282 1.259,2.12179 2.702,1.17776 1.235,1.57271 1.133,-0.80802 0.695,1.1949 0.677,-0.0343 0.304,0.672 -0.368,0.98735 -0.822,0.66797 0.596,0.6045 0.142,1.61098 1.881,0.2811 1.313,0.99037 0.675,-0.10579 2.636,1.87294 1.208,-0.80197 3.209,2.16813 1.545,1.90115 4.361,1.62811 -0.015,0.39192 -0.595,-0.2418 -1.645,0.57327 -0.99,1.3178 0.306,0.9803 -2.434,1.91726 -0.284,1.03873 -1.496,1.17575 -1.519,-0.0151 -1.064,2.64972 -1.2,1.25231 -1.245,-0.19948 -1.423,1.33191 0.34,1.82659 0.752,0.86746 -0.26,1.06593 -0.607,0.81204 -0.757,0.20352 0.146,0.81808 -1.317,1.00549 0.331,0.58233 -1.243,0.20553 -0.031,0.79391 0.702,0.46647 0.088,1.07298 0.786,0.82413 -0.411,2.6064 -1.027,-0.37378 0.492,1.88805 -0.804,0.56722 -1.026,-0.45438 -0.837,0.82514 -0.183,2.29709 -0.372,0.61256 -0.369,-0.11284 -0.874,1.68151 0.256,2.07444 0,0 -0.978,0.71532 0.31,0.40098 -0.562,1.09515 -0.958,0.51987 -0.952,-0.40804 -0.7,-1.27045 0.258,-0.39192 -1.271,-0.15616 0.734,-0.23172 -0.451,-0.62163 -0.619,-0.0121 -0.18,0.7788 -0.681,0.16422 0.529,-1.37523 -0.715,-0.69417 -1.304,0.26699 -0.963,0.77476 -1.102,-0.48863 -1.311,0.54707 -0.303,-1.11832 -0.611,0.70121 -2.01,0.17833 -0.205,-1.83062 -0.511,-0.11486 -0.363,-0.80196 -0.163,0.43322 -1.109,-0.0161 -1.986,-1.82357 -0.958,0.14911 0.149,-0.68107 -0.595,-0.43322 -0.129,-1.44173 -2.174,-1.03168 -0.208,1.30773 -1.145,-1.17574 -0.376,0.41307 -0.92,-0.0242 -0.027,-1.2493 -0.974,-1.4115 -1.104,0.0826 -1.8,-1.43064 0.911,-0.78081 0.658,0.49367 0.422,-1.2906 0.415,0.35464 0.866,-0.58234 1.105,-1.53744 -2.877,-0.47856 -3.774,-2.06839 -1.631,-1.51024 -0.832,-2.82602 -1.57,-0.75059 -1.692,-0.57427 -2.101,2.22556 -0.793,-0.14407 -1.139,0.82111 -1.194,1.79233 -0.798,0.21158 -0.148,0.97626 -1.022,0.16322 -0.09,-1.01858 -0.763,-0.0574 0.095,-0.6186 0.523,0.0484 -0.52,-2.20541 -1.635,0.0826 -0.94,0.78887 -0.763,-0.30426 0.05,-0.44834 -0.779,-0.37378 0.146,-1.68051 -1.312,-2.08753 0.649,-1.00951 -0.321,-0.51987 0.571,-0.79089 -0.311,-0.48057 0.883,-0.941 -0.308,-0.53196 0.604,-1.25434 0.558,0.25087 0.533,-0.54909 1.946,-3.27033 -4.62,-2.2306 -1.603,-1.75405 -1.49,0.15515 0,0 0.378,-0.62767 2.051,-0.52188 2.515,-1.45281 0.239,-0.53095 -0.154,-0.74555 -0.867,0.0191 -0.677,-0.86241 1.099,-0.51181 -0.062,-1.08306 -0.956,-0.53901 0.161,-0.60551 -1.105,-1.41654 1.175,-1.49412 0.002,-1.25534 0.939,0.55312 0.131,-1.59588 -1.047,0.0373 -0.231,-0.91179 0.613,-0.42717 1.115,0.57326 -0.434,-0.39695 0.605,-0.93798 -0.517,-1.32184 0.884,-0.4705 0.935,-1.79939 1.408,-0.59039 1.245,0.58435 0.329,-0.74454 1.21,-0.13501 1.257,-1.00044 1.775,-0.0846 0.763,-0.89164 0.51,0.12997 0.104,-0.54405 1.213,-0.0655 0.863,1.05788 0.459,-0.29621 0.516,0.38386 0.544,0.99339 1.402,-0.0725 1.22,-0.72842 0.818,0.35565 0.277,0.66797 3.085,-0.2549 0.496,1.41956 1.102,0.97728 2.621,-0.19647 -0.459,-1.53945 -1.235,-1.15459 -0.183,-0.83522 0,0 0.387,-1.78226 1.386,-0.7929 1.177,-2.61546 1.696,0.77879 z"},{"id":"wb","n":"West Bengal","d":"m 425.187,373.7723 0.59,0.56319 0.104,0.73447 -1.028,-0.2821 0.334,-1.01556 z m 7.056,-0.16825 1.44,1.15862 -1.272,0.0433 -0.168,-1.20194 z m -2.328,-0.43625 0.59,0.55413 -0.333,0.68509 -0.6,-0.50878 0.343,-0.73044 z m -3.901,-0.27202 1.053,0.82715 -0.785,0.86343 -0.838,-0.87048 0.301,-1.15056 0.269,0.33046 z m 4.913,-0.32643 0.547,1.38531 -0.965,0.33852 0.313,-0.55614 -0.516,-0.59845 0.621,-0.56924 z m 4.058,0.26094 0.399,0.45438 -0.605,0.0856 -0.085,-1.1284 0.291,0.58838 z m -7.802,-0.82413 -0.012,1.35307 -0.813,-0.50577 0.825,-0.8473 z m 8.195,-0.62364 0.132,0.93798 0.453,0.37781 0.342,0.96014 -0.603,0.0705 -0.003,-0.59039 -0.564,-0.51987 -0.462,-1.12437 0.705,-0.11183 z m -3.761,0.19847 -0.165,0.94 -0.816,-0.48662 0.981,-0.45338 z m -10.337,-0.21258 0.733,0.39998 0.251,0.9269 -0.896,0.88962 -0.088,-2.2165 z m 2.993,-0.0685 0.348,0.82011 -0.482,1.06089 -0.298,-1.15862 0.432,-0.72238 z m -5.224,-0.26598 0.253,0.46547 -0.242,0.41307 0.328,0.36069 0.063,0.53498 -0.245,0.92085 -0.642,-1.93641 0.485,-0.75865 z m 17.893,-0.0151 0.749,1.75607 -0.909,0.59644 -1.101,-1.41151 0.226,-0.55815 1.035,-0.38285 z m -10.681,0.10579 0.558,-0.12392 0.314,0.7123 -0.966,0.96921 -0.539,-1.24728 0.633,-0.31031 z m 6.993,-0.63472 1.198,1.12839 -0.407,1.42158 -1.001,-1.40344 0.21,-1.14653 z m -9.854,0.31534 0.34,0.66092 -0.364,0.97727 0.436,0.70626 -0.698,0.71734 -0.396,-1.92332 0.499,-0.80902 -0.524,-0.34053 0.345,-0.52491 0.362,0.53599 z m -4.078,-0.42012 1.035,0.17329 0.702,1.57471 -0.296,1.54651 0.413,0.53196 -0.594,0.47655 -0.713,-0.2015 -0.547,-4.10152 z m 14.994,-0.18941 0.814,0.90674 -0.902,-0.18235 0.088,-0.72439 z m -11.772,0.0322 -0.129,0.78181 0.389,0.43222 -0.487,0.3768 -0.226,-1.41754 0.453,-0.17329 z m 13.441,-0.0464 0.786,0.61054 -0.516,0.27807 -0.27,-0.88861 z m -3.74,0.0302 0.638,-0.0232 -0.547,1.16568 0.431,1.58177 -0.325,0.22165 -0.739,-0.26598 0.128,-1.60696 -0.843,0.14911 0.445,-0.93999 0.812,-0.2821 z m -5.288,-0.4564 0.789,1.08608 -0.266,0.75562 -0.646,-1.32788 0.123,-0.51382 z m 8.302,-0.10982 0.765,1.28658 -0.232,0.21661 -1.126,-1.18885 0.593,-0.31434 z m -7.727,-0.17228 0.198,0.94604 -0.368,-0.31535 -0.211,-0.48359 0.381,-0.1471 z m -2.958,0.0302 -0.025,1.16769 -0.688,0.43624 0.09,-1.13142 0.623,-0.47251 z m 5.186,-0.41711 0.902,1.0881 -0.137,0.62364 0.288,0.13601 -0.078,0.74152 -0.706,0.14609 0.397,0.62968 -1.276,-0.4443 0.166,-1.48606 0.444,-1.43468 z m -3.592,-0.0655 0.579,0.50878 0.006,1.17978 -1.11,0.36975 -0.32,-1.16668 0.845,-0.89163 z m -2.57,-0.0181 0.438,0.25288 -0.435,1.33494 -0.511,-0.97728 0.508,-0.61054 z m 12.095,-0.0131 0.354,-0.007 0.135,1.05989 -0.685,-0.56521 0.196,-0.48763 z m -3.59,0.17228 0.046,0.84429 -0.826,0.37579 0.646,-1.64625 0.134,0.42617 z m 2.372,-0.97626 0.738,0.60349 -0.251,0.73044 -1.031,0.40904 -0.266,-0.91279 0.81,-0.83018 z m -7.309,-0.0625 0.309,0.44632 -0.081,0.70424 -0.566,-0.40602 0.338,-0.74454 z m -5.435,0.12089 0.469,1.14956 0.522,0.14709 -0.063,0.44632 -0.713,0.17833 -0.162,0.806 -0.772,-0.19243 -0.398,-1.5586 1.117,-0.97627 z m 10.959,-0.46445 0.441,0.30628 0.722,2.59833 -1.421,-1.18078 0.258,-1.72383 z m -15.055,-0.22064 0.744,1.42359 -0.038,1.5717 -0.571,1.41855 0.237,0.66596 -0.954,0.54505 -1.412,-0.52591 -0.104,-0.58233 0.756,-2.37367 1.342,-2.14294 z m 13.688,0.46546 0.719,-0.80297 0.375,0.40904 -1.055,1.51729 -0.164,-0.81003 0.125,-0.31333 z m 3.94,-0.88357 1.044,0.62565 -0.267,0.93395 -1.253,-0.44733 0.476,-1.11227 z m -7.481,-0.0957 0.666,0.67301 -0.305,1.87999 -0.804,-1.78428 0.443,-0.76872 z m -1.242,0.006 0.269,0.43322 -0.422,1.20799 -0.344,-0.51181 0.497,-1.1294 z m -2.425,-0.16725 0.745,0.38688 0.169,0.70928 -0.881,0.92891 -0.937,-0.0332 0.441,-1.747 0.463,-0.24483 z m 5.628,0.11687 0.69,0.0816 0.675,0.82816 -0.477,1.76917 -1.28,-1.28557 0.392,-1.39337 z m -1.577,-0.49568 0.575,0.22668 -0.42,0.54103 -0.155,-0.76771 z m 4.115,0.0846 1.645,-0.23273 1.082,0.61256 -0.279,0.48763 -1.031,0.81809 -1.417,-1.68555 z m -2.365,-0.31736 1.588,0.27606 0.181,0.79693 -0.384,0.44531 -0.399,-0.82111 -1.084,-0.18336 0.098,-0.51383 z m 0.456,-1.08104 0.111,0.56319 0.652,0.12997 0.206,0.29519 -1.034,-0.0745 -0.389,-0.77779 0.454,-0.13601 z m -1.787,-0.89264 1.167,0.42012 -0.787,1.30673 -1.036,-0.34356 0.656,-1.38329 z m -10.857,-0.16221 -1.128,2.11776 -0.844,0.47755 0.547,-1.89107 1.425,-0.70424 z m 14.055,0.15717 1.878,0.1753 -0.12,1.68252 -0.858,0.20453 -2.031,-0.9128 0.288,-0.98634 0.843,-0.16321 z m 4.782,-0.65689 0.77,1.39236 -0.308,1.18583 -0.641,0.18941 -1.111,-2.14094 0.116,-0.77678 1.174,0.15012 z m -3.572,-0.68913 0.345,1.03067 -1.89,-0.2831 1.545,-0.74757 z m -0.608,-0.55714 0.281,0.36169 -1.328,0.37781 -0.211,0.50879 -0.499,-0.1471 0.547,-1.17776 0.757,-0.28613 0.453,0.3627 z m 0.313,-1.98376 1.24,2.285 -0.91,0.0564 -0.87,-0.88861 0.884,-0.35061 -0.703,-1.21202 0.359,0.10982 z m 2.07,0.18739 0.613,0.77174 -0.419,1.29161 -0.839,0.61458 -0.015,0.91279 0.465,0.54808 -0.236,-1.24628 0.604,-0.0423 0.185,1.56464 1.023,1.49513 -0.184,0.4443 -1.598,-0.77174 -0.493,-1.3178 -0.236,-1.60394 0.613,-0.74253 -0.771,-1.62005 0.54,0.19344 0.748,-0.49166 z m 0.975,-0.36874 1.016,1.55255 -0.269,1.47699 -1.465,-0.15918 0.613,-1.48506 -0.508,-1.25534 0.613,-0.12996 z m -6.451,0.008 1.997,0.66494 -2.217,1.99384 1.104,1.13847 -0.194,0.4967 -1.367,-0.47957 -0.57,-1.71778 1.247,-2.0966 z m 3.309,1.10925 -1.554,0.8735 -0.806,1.22814 -0.341,-0.0312 -0.418,-0.46345 2.293,-2.15 0.438,-0.0947 0.388,0.63774 z m 2.002,-1.70771 0.295,0.63473 -0.631,0.4574 -0.148,-0.41509 0.043,-0.48561 0.441,-0.19143 z m -2.824,-1.3168 0.274,0.95007 -0.57,0.35061 0.496,0.88257 -0.672,0.14206 -0.865,-0.61155 0.088,-0.53599 1.249,-1.17777 z m 0.599,-1.41251 1.054,0.0594 0.409,0.84529 0.541,0.15112 0.159,1.36214 -0.859,0.35867 0.225,1.08608 -2.129,-1.09414 0.468,-0.25994 -0.313,-2.01398 0.445,-0.49469 z m 3.004,-0.8332 -0.023,1.29464 0.831,0.63069 -0.616,0.25893 1.529,1.9888 0.036,1.15459 0.577,-0.17329 -0.719,0.60349 -0.883,-1.74801 -0.988,-0.0947 -0.367,-1.09011 0.359,-3.2381 0.264,0.41307 z m -1.904,-3.47183 -0.03,1.59184 0.614,1.44979 -0.704,0.52289 -0.52,-2.88748 0.64,-0.67704 z m 0.847,-0.54405 0.539,0.24482 0.809,2.68498 -0.819,0.44632 -0.367,2.28501 -0.725,-0.58737 -0.002,-0.94201 0.547,-0.44129 -0.578,-1.60494 0.031,-1.87294 0.565,-0.21258 z m -19.201,-107.77598 1.213,0.42517 0.229,1.39941 1.063,0.58032 1.235,-0.4564 0.772,0.38789 1.506,-0.20855 0.405,0.55815 2.264,0.54808 2.051,-1.61502 -0.192,-0.66092 0.801,-0.24986 1.257,0.0212 0.783,0.60047 0.585,-0.42013 0.84,0.98332 0.568,-0.2287 0,0 2.476,0.93092 0.105,3.70155 0.922,-1.05082 0.726,0.6589 -0.289,0.60752 0.472,0.4302 1.309,-0.37982 0.451,0.86141 0.918,0.22769 0.245,1.35609 0.607,0.66394 2.607,-0.20653 2.545,-1.16265 0.29,0.59643 1.219,0.16725 0.21,0.64883 2.085,-0.21762 1.317,0.90775 0.48,-0.0947 0.204,0.40904 -0.859,0.83219 0.393,0.20855 0.554,0.0181 0.317,-0.51483 1.101,0.42415 0.633,-0.33247 0.372,0.86645 0.687,-0.3627 1.042,0.26396 0,0 0.406,1.27449 -0.404,0.61256 0.429,0.91883 -0.325,0.14911 -0.195,2.11272 0.376,0.65387 -0.907,1.48505 0.409,-0.1471 0.219,0.42819 -1.576,0.73044 -0.024,0.52389 -0.635,0.22065 0.17,0.7526 -0.854,-0.38285 0.411,0.81003 -0.257,0.2962 -0.427,-0.269 0.501,0.74051 -0.659,0.49065 0.728,0.11586 -0.778,0.54304 0.823,0.32945 -0.322,0.20956 0,0 -0.409,-0.0544 -0.478,-0.77074 -0.065,-0.40501 -0.747,-0.20956 0.482,1.21706 -0.86,-0.0564 -0.126,0.57628 -0.394,-0.0856 0.802,0.89062 -0.761,0.42013 0.342,0.29117 0.412,-0.43323 0.419,1.01355 -1.49,0.91883 -0.023,1.30773 -0.771,-0.0544 -0.025,-0.81406 -2.174,-0.0745 -0.188,-0.86444 -0.652,0.90373 -0.962,-0.0846 -1.452,-0.8997 0.043,-0.39493 -0.493,0.0474 0.223,-0.64782 -0.88,-0.72439 -1.419,-0.3758 -0.457,-0.96619 0.132,-1.29262 -0.805,-1.09817 0.754,-0.89969 -1.116,-0.0252 0.337,-0.39998 -0.427,-0.63573 0.141,-0.77577 -1.099,0.0302 -1.605,-1.52736 -0.271,0.79592 -0.37,-0.16724 -0.471,0.56823 0.181,0.98633 0.915,0.0967 0.1,0.27001 0.482,0.0484 0.34,0.5511 -0.33,0.55917 0.868,0.44934 0.666,-0.19646 0.096,0.90372 -2.079,0.32139 -0.745,-1.09313 -0.974,-0.0766 -0.421,0.33046 0.354,0.90272 -0.802,0.10679 -0.577,-0.59442 0.05,-0.96015 -0.475,-0.29217 -0.782,0.29419 -0.259,-1.23217 -0.938,0.44128 -0.473,-1.075 0.437,-0.19041 -1.635,-1.10019 -0.08,-0.83522 -0.534,-0.0171 0.038,0.5249 -0.835,-0.17429 0.082,-0.7516 -0.721,0.16826 -0.85,-1.3964 -1.06,-0.12896 -0.42,-2.04824 -0.792,0.95209 -0.89,2.71823 0.437,0.74554 0.245,-0.96619 2.421,0.60853 0.87,2.37165 -0.791,0.24885 -0.609,-0.57427 -0.414,0.85939 -0.652,0.15516 0.192,0.33852 -1.349,0.80499 0.017,1.44072 -2.15,0.71733 -1.452,1.01858 -0.407,1.58177 0.509,0.1743 -0.255,0.88156 0.293,0.20352 -0.902,0.28612 -1.198,2.31725 0.452,0.53397 0.184,2.16612 0.724,0.53297 0.724,-0.58234 0.467,0.31031 1.284,-0.52893 0.038,0.65688 2.236,1.56968 0.599,1.00649 1.038,0.20553 -0.216,1.478 1.122,0.36471 -0.072,0.54707 1.705,1.21505 0.657,-0.17833 0.846,0.84025 1.026,0.16322 0.256,-0.62969 1.214,0.10982 -0.13,-0.67402 0.995,0.0363 0.601,1.16568 -0.465,1.42661 0.588,0.3758 -0.027,0.68711 0.941,0.92589 0.373,-0.30225 0.4,0.74152 1.793,0.25893 -1.143,0.76872 0.046,0.91984 -0.503,0.0343 0.263,0.79088 -0.51,0.39192 -1.635,-1.0216 -0.861,0.90271 -0.645,-0.43423 -0.438,0.30628 -0.896,-0.73648 -1.929,0.0806 -1.073,0.6589 -1.384,-0.78786 -1.127,0.35665 0.352,1.25837 -0.416,0.36471 0.211,1.08911 -0.342,0.673 0.361,0.33752 -1.18,1.53844 0.085,0.54204 -1.252,0.15414 -0.322,0.65588 0.452,0.42718 -0.477,0.60853 -0.999,-0.69114 -0.285,0.46949 -0.005,-0.98835 -0.745,-0.95309 -1.849,0.53901 0.753,1.73793 -0.587,0.24885 -0.24,1.03772 -0.286,-0.3768 -0.346,0.97526 -0.74,0.23071 -0.122,1.11026 -1.134,1.2624 2.873,3.71464 1.093,1.03873 1.573,0.50375 1.21,1.27952 2.416,0.14205 1.681,0.75663 0.551,1.09717 0.274,-0.69417 0.38,0.0161 0.911,0.45741 1.522,-0.10478 0.674,0.81607 -0.057,1.79032 -0.68,0.72137 0.224,1.08205 -0.325,0.12695 0.11,0.42516 0.537,-0.0232 0.033,2.33034 0.66,-0.31535 0.257,0.537 -0.754,0.15213 -0.072,1.49412 -0.616,0.003 -0.909,1.02865 -1.73,0.19042 0.539,0.98433 -0.883,0.72136 0.402,0.45841 -0.358,2.82402 0.644,0.12594 -0.242,0.8201 1.342,-0.16725 0.299,1.26643 1.752,1.64524 1.164,-0.3224 -0.158,1.22411 -0.537,-0.0333 -0.165,0.54405 0.103,1.30773 -0.603,0.35363 0.263,0.8332 -1.02,0.30527 0.48,0.99944 1.599,0.84731 0.364,-0.0222 0.079,-0.78585 0.73,0.60249 1.271,-0.12292 0.119,0.49468 1.581,-0.0917 -0.267,0.70726 -0.427,-0.19545 -0.853,1.45483 -1.063,0.68509 0.07,2.08955 -0.558,0.0433 0.444,0.29319 -0.136,0.78383 0.71,0.10579 0.387,0.7264 -0.096,0.93899 0.769,-10e-4 0.45,0.79189 -0.19,1.1012 -0.821,0.7395 0.84,1.61502 -0.561,1.63416 0.526,0.18135 -0.421,0.9279 -1.438,0.54707 -0.546,0.86242 0.32,0.60551 -0.251,2.10667 0.631,0.74857 -1.201,-0.1884 -0.4,1.7198 -1.219,1.11731 -0.11,0.73044 -1.14,-0.0856 -1.31,2.28903 0.364,1.4377 -0.795,1.59688 0.167,1.39438 -0.6,0.52692 -0.116,-0.39595 -0.669,0.0756 -0.262,1.14754 -0.707,-0.58738 0.654,-1.15459 -2.214,0.53297 -0.466,0.48158 -0.143,1.94951 -0.559,0.0252 -0.219,-1.33997 -0.833,0.22265 -1.147,0.89768 0.289,1.17071 -1.162,-0.19545 -1.129,-2.59733 0.291,-1.05485 -0.493,-0.74756 1.133,-1.43266 0.338,-1.19388 -0.437,-2.07545 -0.785,-0.72338 -2.007,-0.2962 0.739,-2.10064 -1.169,1.91727 -1.346,-0.58032 -0.548,-0.88357 -0.258,-2.75349 -0.482,-0.65487 -0.829,-0.14811 1.225,1.70469 -0.047,2.4059 1.437,1.33292 2.657,0.37781 1.116,1.93742 -2.651,1.94749 -0.192,0.0635 -1.522,3.44766 -1.07,1.29261 -0.823,0.15818 -2.096,2.22455 -0.762,-0.10578 -1.332,0.95208 -4.348,1.1012 0,0 -0.489,-0.81809 0.255,-1.40445 -0.584,-0.49368 0.015,-0.71935 -1.539,0.0191 -0.377,-0.57931 -1.878,-0.63573 -0.577,-3.17462 -1.41,-0.4302 -0.191,0.96921 -1.356,0.51181 0.023,1.075 -1.349,-0.11183 -0.676,-0.9531 0.762,-1.84775 -0.35,-1.17877 -1.264,-0.95107 -2.622,-0.26598 -0.872,-1.33191 -1.567,0.23676 0.153,-1.62509 0,0 0.927,0.0886 0.188,-0.0554 0.505,0.003 0.204,-0.55111 0.042,-0.58737 0.094,0.33147 1.451,-0.0635 0.011,-0.95209 -1.193,-0.69114 0.309,-1.62005 -1.71,-0.66193 -0.353,-1.14452 0.918,0.0262 0.196,-0.55211 -0.81,-1.67043 -2.267,-0.0766 -0.708,-2.21649 -1.646,-1.074 -0.684,0.43524 -1.894,-1.70569 0.349,-1.91021 0.633,-0.82212 -0.633,-0.60954 0.787,-0.59341 0.296,0.34557 0.708,-0.2287 0.459,-0.97828 -0.587,0.47856 -0.312,-0.53901 -1.698,-0.11083 -0.485,0.46849 -1.984,-0.88861 -1.796,0.48662 -1.307,-1.11631 -0.282,-0.96216 -1.854,-0.58233 -0.231,-0.79693 -2.553,0.32038 -1.203,-1.47799 -0.543,-0.0181 -0.109,-1.55155 1.081,-1.3843 -0.245,-0.93999 0.616,-0.13098 -0.688,-0.89969 0.066,-1.37725 1.63,0.35666 2.163,-0.89265 -0.764,-1.32687 0.756,-0.73648 2.05,0.36774 0.016,2.16611 1.579,0.39091 0.372,-0.31434 -0.295,0.77779 0.388,0.36774 0.739,-0.49267 0.45,0.48259 0.299,-0.18941 -0.296,-0.35262 1.504,-0.89063 -0.382,-0.31534 0.089,-1.06694 0.48,-0.94504 1.229,-0.56722 0.005,-0.46949 1.859,0.0151 1.318,-0.96619 2.14,-0.53498 0.792,0.0171 0.135,0.37076 1.129,-0.22367 0.58,-1.68957 -0.563,-1.61099 0.584,0.46043 1.057,-0.75361 0.084,-0.41811 0.414,-0.40199 0.866,0.80499 0.639,-0.46949 3.292,1.61199 0.515,0.0151 0.37,-0.57729 -0.743,-1.08608 1.355,0.29116 -0.148,0.3083 0.628,0.23071 0.505,0.10579 0.115,-1.8548 0.465,0.78081 0.505,-0.58737 -0.057,-1.31075 -0.635,-0.23979 -0.493,-1.72383 1.977,0.23374 -0.355,0.61055 0.262,0.19344 0.602,-0.30326 2.121,0.63774 -0.505,-0.61759 1.023,-0.12191 0.582,-0.60147 -0.404,-0.28009 0.05,-1.4518 1.729,0.68913 -0.146,-0.49368 0.804,-0.5108 -0.8,-0.61256 2.516,0.134 0.063,-0.83521 -1.148,-0.58435 -0.041,-0.71129 0.955,-0.0907 0.606,-1.04981 0.962,-0.26598 1.125,-2.37165 -0.529,-0.18236 0.799,-1.84069 -0.34,-0.37378 -0.241,0.45136 0.234,-1.24729 -0.773,-0.84428 1.649,0.70827 0.819,-0.269 0.474,-0.71835 -0.779,-0.3899 0.604,-0.0423 -0.356,-0.32442 0.604,-0.73648 -0.561,-0.35766 0.297,-1.09615 -1.278,-0.38386 -0.453,-0.64178 0.407,-0.50475 -0.048,0.56722 0.403,-0.0242 0.463,-0.67905 -0.188,-0.67704 0.645,-0.0353 -0.198,-0.65689 1.767,-1.00548 -0.144,-0.76671 -1.874,-2.27795 -2.103,-1.46389 0.231,-2.99529 0,0 1.027,0.49266 -0.29,-0.81305 0.705,-1.00749 -1.518,-1.26844 0.102,-0.92388 -0.484,-0.13299 -0.139,-0.62867 0.466,-0.91985 0.572,0.24281 0.526,-0.70626 0.62,-0.0191 0.33,-1.17575 0.414,0.27203 0.566,-0.74152 1.256,0.26497 0.013,0.51584 0.368,0.19948 0.068,-0.37982 0.42,0.56319 0.896,0.13097 0.051,-0.54405 -0.776,-0.76267 -0.308,-1.16769 0.696,-1.06795 -0.392,-0.0927 0.272,-1.25131 -1.834,-0.79391 -0.599,-1.08708 -0.71,0.0363 0.252,-1.04981 -0.568,-0.32139 0.576,-0.54002 -1.843,-0.45942 -0.399,-0.94805 0.548,-0.54405 0.255,-2.54393 1.482,-1.08608 0.381,0.51483 0.142,-0.36169 0.633,0.0725 -0.085,-1.65028 1.026,0.25993 0.51,-0.8604 0.678,0.0463 1.563,-1.80242 1.461,-0.67502 1.625,-1.69058 -0.509,-0.63774 -0.627,0.13601 -0.15,-0.43524 0.784,-0.65084 -0.814,-0.59443 -0.058,-0.68207 -0.68,0.0997 -0.309,-0.43524 1.138,-0.97929 -0.045,-0.46042 -1.318,0.34255 -0.479,0.6186 -0.822,-0.5773 0,0 0.002,-0.009 0,0 -0.017,-0.0796 0,0 1.206,-2.27291 0.575,-3.17261 -0.302,-2.2044 -0.778,-0.7798 0.203,-0.51886 -0.536,-0.69921 0.303,-0.82715 -0.889,-0.44129 -0.325,-0.73144 -0.82,-0.0292 -0.347,-1.20295 -0.618,-0.42012 0.582,-1.54349 -0.11,-1.14351 z"}];
/* =====================================================================
   v30 patch A: leadership data from hccb.in, one format for every person
   (image, name, department and designation), contact card without copy
   ===================================================================== */
const HLI = 'https://www.hccb.in/images/';
const LEAD = [
  { id: 'ceo', n: 'Hemant Rupani', dept: 'Executive Leadership', desig: 'Chief Executive Officer', f: 'all', img: 'ceo', ini: 'HR', li: 'https://in.linkedin.com/in/hemant-rupani-16018b53', d: 'A business leader with more than two decades across consumer companies. Before HCC, he led the Southeast Asia business at Mondelez.' },
  { id: 'cfo', n: 'Harsh Bhutani', dept: 'Finance', desig: 'Chief Financial Officer', f: 'enabling', ini: 'HB', src: HLI + 'hccb_leaders_new/New_3/Harsh_new_2.jpeg', li: 'https://www.linkedin.com/in/harsh-bhutani-a0b2518/', d: 'Leads finance at HCC, with more than 25 years in finance roles across the Coca-Cola system.' },
  { id: 'csco', n: 'Avinash Kant Kumar', dept: 'Integrated Supply Chain', desig: 'Head of Integrated Supply Chain', f: 'isc', ini: 'AK', src: HLI + 'hccb_leaders_new/avinash-crop1.jpg', li: 'http://in.linkedin.com/in/avinash-kant-kumar-6768335', d: 'Oversees supply chain operations across the HCC network, from manufacturing to distribution, with three decades of experience.' },
  { id: 'cco', n: 'Vinay Nair', dept: 'Commercial', desig: 'Chief Commercial Officer', f: 'commercial', ini: 'VN', src: HLI + 'vinay_nair_2026.jpg', li: 'http://in.linkedin.com/in/vinay-nair-1b82874', d: 'Drives commercial strategy and growth across channels and markets, with 25 years in the Coca-Cola system.' },
  { id: 'chro', n: 'Ritesh Pratap Singh', dept: 'Human Resources', desig: 'Chief Human Resources Officer', f: 'enabling', ini: 'RS', src: HLI + 'hccb_leaders_new/Ritesh-Pratap-Singh.jpeg', li: 'http://in.linkedin.com/in/ritesh-pratap-singh-9532378', d: 'Leads the people and culture agenda, with a focus on leadership depth and a high performance culture.' },
  { id: 'cdo', n: 'Yoginder Singh Grewal', dept: 'Digital', desig: 'Chief Information Officer', f: 'enabling', ini: 'YG', src: HLI + '_RRR1314-min.jpg', li: 'https://www.linkedin.com/in/yoginder/', d: 'Drives digital transformation and technology strategy, with more than 30 years in information technology.' },
  { id: 'gc', n: 'Pooja Bedi', dept: 'Legal', desig: 'General Counsel & Company Secretary', f: 'enabling', ini: 'PB', src: HLI + 'hccb_leaders_new/Pooja-Bedi-General-Counsel--Company-Secretary-HCCB.png', li: 'https://www.linkedin.com/in/poojabedi/', d: 'Leads legal, governance and compliance, with 25 years of experience across FMCG, healthcare and technology.' },
  {"id": "pac", "n": "Bratin Roy", "dept": "Public Affairs, Communications and Sustainability", "desig": "Chief Public Affairs, Communications & Sustainability Officer", "f": "enabling", "ini": "BR", "src": "/eko/content/joiners/bratin-roy.webp", "li": "", "d": "Joins HCC to lead the PACS function, focusing on strengthening corporate reputation, shaping the public policy agenda and advancing sustainability priorities."},
  { id: 'strat', n: 'Sunaina Dhanuka', dept: 'Strategy', desig: 'Head of Strategy', f: 'enabling', ini: 'SD', src: HLI + 'hccb_leaders_new/sunaina_dhanuka.png', li: 'https://www.linkedin.com/in/sunaina-dhanuka-0502172/', d: 'Guides the long term growth strategy, with 25 years across FMCG, commodities and financial services.' },
  { id: 'cgs', n: 'Girish Sivaraman', dept: 'Commercial', desig: 'Vice President, Commercial Transformation', f: 'commercial', ini: 'GS', src: HLI + 'girish-sivaraman-2026.jpg', li: 'https://www.linkedin.com/in/girish-sivaraman-3ab9a7185/', d: 'Leads commercial transformation, including go to market excellence and sales capability.' },
];
const LEAD_BY = {}; LEAD.forEach((x) => { LEAD_BY[x.n] = x; });
ORG.ceo = { n: LEAD[0].n, r: LEAD[0].desig };
ORG.top = LEAD.slice(1).map((x) => ({ id: x.id, n: x.n, r: x.desig, f: x.f, dept: x.dept }));
function phFail(img) { const s = document.createElement('span'); s.className = 'ph-ini'; s.textContent = img.dataset.ini || ''; img.replaceWith(s); }
/* the person photo: the portrait when we have one, otherwise a clean initials avatar */
function phHtml(p) {
  const L = LEAD_BY[p.n];
  if (L && L.img) return im(L.img, 'Portrait of ' + p.n);
  if (L && L.src) return `<img src="${L.src}" alt="Portrait of ${esc(p.n)}" loading="lazy" referrerpolicy="no-referrer" data-ini="${L.ini}" onerror="phFail(this)">`;
  return `<span class="ph-ini">${ini(p.n)}</span>`;
}
/* one format for every person: image, name, department and designation */
function ptile(p, act, cls) {
  const L = LEAD_BY[p.n]; const dept = (L && L.dept) || (p.dept || '').split(' · ')[0]; const des = (L && L.desig) || (p.r || '').replace(/, HCC$/, '');
  return `<button class="pt ${cls || ''}" ${act}><span class="pt-ph">${phHtml(p)}</span><span class="pt-tx"><strong>${esc(p.n)}</strong><span class="pt-d">${esc(dept)}</span><span class="pt-r">${esc(des)}</span></span></button>`;
}
function leaderTile(L, i, cls) { return ptile({ n: L.n, dept: L.dept, r: L.desig }, i === 0 ? 'data-act="pcard" data-v="ceo"' : `data-act="pcard" data-v="top:${i - 1}"`, cls); }

/* the person behind a card gets the website details */
function decoratePerson(pp) {
  const L = LEAD_BY[pp.n];
  if (L) { pp.dept = L.dept; pp.r = L.desig; pp.li = L.li; pp.real = true; pp.loc = (L.id === 'cfo' || L.id === 'gc') ? 'Gurugram corporate office' : 'Bengaluru head office'; }
  return pp;
}
function personFor(v) { const pp = personForBase(v); return pp ? decoratePerson(pp) : pp; }
function peopleIdx() {
  if (PEOPLE_IDX && PEOPLE_IDX._d) return PEOPLE_IDX;
  const L = peopleIdxBase(); L.forEach(decoratePerson); L._d = 1; PEOPLE_IDX = L; return L;
}
/* contact card: image, name, department and designation. No copy button */
function pcardOpen(pp) {
  const old = document.getElementById('pcard'); if (old) old.remove();
  const L = LEAD_BY[pp.n]; const c = pp.real ? null : contactOf(pp); const dept = pp.dept || ''; const des = pp.r || '';
  const el = document.createElement('div'); el.id = 'pcard'; el.className = 'pc-wrap';
  el.innerHTML = `<div class="pc-scrim" data-pc="x"></div><div class="pc pcx" role="dialog" aria-modal="true" aria-label="Contact card, ${esc(pp.n)}">
    <button class="xbtn" data-pc="x" aria-label="Close">${ic('x', 18)}</button>
    <div class="pcx-top"><span class="pcx-ph">${phHtml(pp)}</span><div><h3>${esc(pp.n)}</h3><span class="pcx-d">${esc(dept)}</span><span class="pcx-r">${esc(des)}</span></div></div>
    ${L ? `<p class="pcx-bio">${esc(L.d)}</p>` : ''}
    <dl class="pc-dl"><div><dt>${ic('grid', 16)} Department</dt><dd>${esc(dept)}</dd></div><div><dt>${ic('briefcase', 16)} Designation</dt><dd>${esc(des)}</dd></div><div><dt>${ic('pin', 16)} Office location</dt><dd>${esc(pp.loc || '')}</dd></div>
    ${c ? `<div><dt>${ic('clock', 16)} Phone</dt><dd><a href="tel:${c.ph.replace(/\s/g, '')}">${c.ph}</a></dd></div><div><dt>${ic('mail', 16)} Email</dt><dd><a href="mailto:${c.mail}">${c.mail}</a></dd></div>` : ''}</dl>
    <div class="pc-act">${c ? `<a class="btn dark sm" href="mailto:${c.mail}">${ic('mail', 16)} Email</a>` : `<a class="btn dark sm" href="${L.li}" target="_blank" rel="noopener">${ic('linkedin', 16)} LinkedIn ${ic('ext', 14)}</a>`}${L ? '<a class="btn ghost sm" href="#/leadTeam" data-pc="x">Leadership team</a>' : ''}</div>
    <p class="pc-note">${c ? 'Sample contact details. Live data will come from the people directory.' : 'Profile details from hccb.in.'}</p></div>`;
  document.body.appendChild(el); const last = document.activeElement;
  const close = () => { el.remove(); if (last && last.focus) last.focus(); document.removeEventListener('keydown', esc2); };
  const esc2 = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc2);
  el.addEventListener('click', (e) => { const t2 = e.target.closest('[data-pc]'); if (t2) close(); });
  setTimeout(() => { const b = el.querySelector('.xbtn'); if (b) b.focus(); }, 30);
}
/* people search results: the same person format */
function psrchRender(q) {
  const box = document.getElementById('psrch-res'); if (!box) return;
  q = q.trim().toLowerCase(); if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  const idx = peopleIdx(); const out = [];
  for (let i = 0; i < idx.length && out.length < 6; i++) { const x = idx[i]; if ((x.n + ' ' + x.r + ' ' + x.dept + ' ' + x.loc).toLowerCase().includes(q)) out.push(i); }
  box.hidden = false;
  box.innerHTML = out.length ? out.map((i) => ptile(idx[i], `role="option" data-act="pcard" data-v="q:${i}"`, 'pt-s')).join('') : '<p class="muted">No one found. Try a first name, a department or a city.</p>';
}
ACT.fypTab = (el) => { S.fypT = +el.dataset.v; keep(renderMain); };
/* close the search result lists once a person is chosen */
const _pcardAct = ACT.pcard;
ACT.pcard = (el) => { _pcardAct(el); ['psrch-res', 'osrch-res'].forEach((id) => { const b = document.getElementById(id); if (b) b.hidden = true; }); };

/* =====================================================================
   v30 patch B: old homepage banner everywhere, Leader in Focus, Find
   your people, home order, Organisation structure with search
   ===================================================================== */

/* ---------- the banner, home version (old homepage layout) ---------- */
const HERO_VIDEOS = ['https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/home/Home%20page.mp4', 'https://ivista-digital-bucket.blr1.cdn.digitaloceanspaces.com/HCCB/C9752.mp4'];
/* the banner carousel: the two top highlights (the videos live in Top highlights below) */
function v4Hero() {
  const h = new Date().getHours(); const g = h < 12 ? t('greetM') : h < 17 ? t('greetA') : t('greetE');
  const n = HERO_IMGS.length; const k = (S.hzI || 0) % n; const auto = S.motion ? 'autoplay' : ''; S.hzS = Date.now();
  return `<section class="fold f-hero bnh rv" id="hero" aria-label="Welcome">
    <div class="hz-bg" aria-hidden="true"><i class="blob bl1" data-depth="-36"></i><i class="blob bl2" data-depth="44"></i><i class="blob bl3" data-depth="-20"></i><div class="hfizz" id="hfizz"></div></div>
    <div class="bnh-card">
      <div class="bnh-l">
        <span class="bn-k up"><i></i>${DOW[dowOf(TODAY)]}, ${TODAY.getDate()} ${MON[TODAY.getMonth()]} ${TODAY.getFullYear()}</span>
        <h1 class="up" style="--d:1">${g},<br>${EKO_ME.firstH}<b class="bn-dot"></b></h1>
        <p class="bnh-w up" style="--d:2">Welcome back.<b>How can we help you today?</b></p>
        <form class="bnh-s up" style="--d:3" id="hz-search" role="search" data-form="hsearch" autocomplete="off"><label class="sr" for="hs">Search eKO</label><span class="hs-i">${ic('search', 20)}</span><input id="hs" data-in2="hs" type="search" placeholder="Search news, people, policies, templates, locations" aria-describedby="hz-sugs"><button class="bt bt-k" type="submit">Search</button></form>
        <div class="hz-sugs" id="hz-sugs" aria-live="polite"></div>
        <div class="up" style="--d:3">${topChips('hz-top bnh-top')}</div>
      </div>
      <div class="bnh-r">
        <figure class="bnh-im" id="hzsl" aria-roledescription="carousel" aria-label="Life at HCC">${HERO_IMGS.map((x, i) => `<div class="hs-im ${i === k ? 'on' : ''}" aria-hidden="${i !== k}"><img src="${x.src}" alt="${esc(x.alt)}" style="object-position:${x.pos}"></div>`).join('')}<div class="hz-seg" aria-hidden="true">${HERO_IMGS.map((x, i) => `<i class="${i === k ? 'on' : ''}"></i>`).join('')}</div></figure>
        <div class="hz-card bnh-tile" aria-live="polite">${HERO_IMGS.map((x, i) => `<button class="hc-s ${i === k ? 'on' : ''}" aria-hidden="${i !== k}" data-act="modal" data-type="hvid" data-id="${i}" aria-label="Play video ${i + 1} of ${HERO_VIDEOS.length}" ${i !== k ? 'tabindex="-1"' : ''}><span class="bnh-th bnh-thv"><video src="${HERO_VIDEOS[i]}" muted loop playsinline preload="metadata" ${auto} aria-hidden="true"></video><span class="bnh-pl" aria-hidden="true">${ic('play', 16)}</span></span><span class="bnh-tt"><span class="hc-k">Video ${i + 1}/${HERO_VIDEOS.length}</span><h3>Watch the video</h3><span class="hc-r">Play with sound ${ic('arrow', 13)}</span></span></button>`).join('')}</div>
        <button class="bnh-pp" data-act="hzPP" aria-label="${S.hzPaused ? 'Play the carousel' : 'Pause the carousel'}" aria-pressed="${!!S.hzPaused}">${ic(S.hzPaused ? 'play' : 'pause', 18)}</button>
        <div class="hc-dots bnh-n" role="tablist" aria-label="Choose a slide">${HERO_IMGS.map((x, i) => `<button role="tab" aria-selected="${i === k}" aria-label="Slide ${i + 1} of ${n}" data-act="hzGo" data-v="${i}">${i + 1}</button>`).join('')}</div>
      </div>
    </div>
  </section>`;
}
function hzSet(i) {
  const n = HERO_IMGS.length; S.hzI = (i + n) % n; S.hzS = Date.now();
  $$('#hzsl .hs-im').forEach((e, j) => { e.classList.toggle('on', j === S.hzI); e.setAttribute('aria-hidden', j !== S.hzI); });
  $$('.hz-card .hc-s').forEach((e, j) => { e.classList.toggle('on', j === S.hzI); e.setAttribute('aria-hidden', j !== S.hzI); e.tabIndex = j === S.hzI ? 0 : -1; const v = e.querySelector('video'); if (v) { if (j === S.hzI && S.motion && !S.hzPaused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); } });
  $$('.bnh-n button').forEach((e, j) => e.setAttribute('aria-selected', j === S.hzI));
  $$('#hzsl .hz-seg i').forEach((e, j) => { e.classList.remove('on'); void e.offsetWidth; e.classList.toggle('on', j === S.hzI && !S.hzPaused); });
}
ACT.hzPP = (el) => { S.hzPaused = !S.hzPaused; el.setAttribute('aria-pressed', !!S.hzPaused); el.setAttribute('aria-label', S.hzPaused ? 'Play the carousel' : 'Pause the carousel'); el.innerHTML = ic(S.hzPaused ? 'play' : 'pause', 18); const s = $$('#hzsl .hz-seg i')[S.hzI || 0]; if (s) { s.classList.remove('on'); void s.offsetWidth; s.classList.toggle('on', !S.hzPaused); } S.hzS = Date.now(); };
setInterval(() => { if (!document.getElementById('hzsl') || document.hidden || !S.motion || S.hzPaused) return; const c = document.querySelector('.hz-card'); if (c && c.matches(':hover')) return; if (Date.now() - (S.hzS || 0) > 6500) hzSet((S.hzI || 0) + 1); }, 500);
/* ---------- the banner, inner pages (same layout) ---------- */
function pageHero(img, alt, kicker, title, text, extra) {
  return `<section class="bn rv"><div class="bn-card"><div class="bn-l"><span class="bn-k"><i></i>${kicker}</span><h1>${title}<b class="bn-dot"></b></h1><p>${text}</p>${extra || ''}</div><figure class="bn-r">${im(img, alt)}<span class="bn-seg" aria-hidden="true"><i class="on"></i><i></i></span></figure></div></section>`;
}
const BN_META = {
  leadOrg: ['team', 'Colleagues laughing together at a colorful tiled wall', 'Our Leadership', 'Our Network', 'From the CEO to every team on the ground. Search for any person, department, location or team.'],
  leadTeam: ['qupid', 'HCC team on stage at the QuPID Manufacturing Confluence', 'Our Leadership', 'Leadership team', 'The people steering HCC, with their department and designation.'],
  leadMsg: ['video', 'A leader speaking in an interview', 'Our Leadership', 'Message from the leaders', 'A new message every month from our leaders.'],
  calendar: ['team', 'Colleagues collaborating at a bar counter', 'Your Calendar', 'Your Calendar', 'Upcoming holidays and events.'],
  community: ['sustain', 'Colleagues planting saplings', 'Community', 'Community', 'Employee resource groups, volunteering and Viva Engage.'],
  hr: ['gptw', 'Colleagues celebrating together', 'HR services', 'HR services', 'Leave, benefits, jobs and referrals, in one place.'],
  locations: ['factory', 'Employees outside the HCC plant', 'Employee Tool Kit', 'Our location guide', 'Factory locations, factsheets and local site contacts.'],
  search: ['team', 'Colleagues laughing together', 'Search', 'Smart search', 'Find news, people, policies, templates and locations.'],
  kitMsg: ['ceo', 'Portrait of Hemant Rupani, Chief Executive Officer', 'Employee Tool Kit', 'Welcome message', 'A welcome from our leaders for every colleague who joins HCC.'],
  acronyms: ['gptw', 'Colleagues celebrating together', 'Employee Tool Kit', 'Know your acronyms', 'Short forms and what they stand for.'],
  say: ['team', 'Colleagues laughing together', 'Have your say', 'Quizzes & polls', 'A live poll and a quick quiz. Results update instantly.'],
  games: ['qupid', 'HCC team on stage', 'Quizzes and Games', 'Quizzes and Games', 'Short quizzes and quick games, just for fun.'],
  local: ['factory', 'Employees outside the HCC plant', 'Local news', 'Local news', 'Stories from your plant and your zone.'],
};
function bnInsert(r, html) {
  if (html.indexOf('class="bn rv"') >= 0 || !BN_META[r]) return html;
  const m = BN_META[r]; const i = html.indexOf('</nav>'); const b = pageHero(m[0], m[1], m[2], m[3], m[4]);
  return i < 0 ? b + html : html.slice(0, i + 6) + b + html.slice(i + 6);
}
Object.keys(BN_META).forEach((r) => { const f = ROUTES[r]; if (f) ROUTES[r] = () => bnInsert(r, f()); });

/* ---------- Leader in Focus: video becomes a small tile above the photo ---------- */
function v4Leader() {
  const L = LEAD[0];
  return `<section class="fold f-lead ldq ldq2 rv" aria-label="${t('leader')}"><div class="fw ldq-g">
    <div class="ldq-l">
      <span class="eyb up">${t('leader')} · Monthly</span>
      <h2 class="ldq-name up" style="--d:1">Hemant<br>Rupani</h2>
      <p class="ldq-role up" style="--d:2">${L.desig}</p>
      <p class="ldq-d up" style="--d:2">${esc(L.d)}</p>
      <div class="row up" style="--d:3;gap:12px"><button class="bt bt-k" data-act="pcard" data-v="ceo">View profile ${ic('arrow', 18)}</button><a class="bt bt-o" href="#/leadTeam">Meet the leadership team</a></div>
    </div>
    <div class="ldq-art up" style="--d:2">
      ${secOn('video') ? `<button class="ldq-vt2" data-act="modal" data-type="video" aria-label="Play Video of the Week: leadership conversation"><span class="ldq-vt2i">${im('video', 'A leader speaking in an interview')}<span class="ldq-pl2" aria-hidden="true">${ic('play', 18)}</span></span><span class="ldq-vt2t"><small>${t('video')} · Weekly</small><strong>In conversation with our leaders</strong></span></button>` : ''}
      <div class="ldq-stack"><span class="ldq-b b1" aria-hidden="true"></span><span class="ldq-b b2" aria-hidden="true"></span>
        <figure class="ldq-ph"><div class="ldq-im on">${im('ceo', 'Portrait of Hemant Rupani, Chief Executive Officer')}</div></figure>
        <span class="ldq-hatch" aria-hidden="true"></span>
        <div class="ldq-card"><span class="ldq-k"><span class="chip t-yellow">${L.desig}</span></span><h3>Hemant Rupani</h3><span class="pt-d" style="display:block">${L.dept}</span></div>
      </div>
    </div>
  </div></section>`;
}
function ldSet() { /* single leader: nothing to rotate */ }

/* ---------- Find your people: leadership with photos, department and designation ---------- */
function v4Life() {
  const fl = ORG.fns; const k = S.fypT == null ? -1 : S.fypT; const f = k >= 0 ? fl[k] : null;
  const list = LEAD.slice(1).map((x, i) => [x, i]).filter(([x]) => !f || x.f === f.id);
  const ceo = LEAD[0];
  const tabs = [['All', -1, 'grid', '#000000']].concat(fl.map((x, i) => [x.t, i, x.icon, x.col]));
  return `<section class="fold f-life rv" id="life-f" aria-label="Find your people"><div class="fw">
    ${fhead('Life at HCC', 'Find your <em>people.</em>', { sub: 'Search by name, department or designation. Tap anyone for their profile.' })}
    <div class="fy2 up">
      <div class="fy2-bar"><div class="psr"><label class="sr" for="psrch">Find a colleague by name, designation, department or location</label><span class="psr-i">${ic('search', 18)}</span><input id="psrch" type="search" autocomplete="off" placeholder="Search a name, department, designation or location" aria-controls="psrch-res"><div class="psr-res" id="psrch-res" role="listbox" hidden></div></div>
        <a class="bt bt-k sm" href="#/leadOrg">Open the full structure ${ic('arrow', 16)}</a></div>
      <div class="fy2-body">
        <article class="fy2-ceo"><button class="fy2-cph" data-act="pcard" data-v="ceo" aria-label="Open the profile of ${ceo.n}">${im('ceo', 'Portrait of ' + ceo.n)}</button>
          <div class="fy2-ctx"><span class="fy2-lb">Chief Executive Officer</span><h3>${ceo.n}</h3><span class="pt-d">${ceo.dept}</span><span class="pt-r">${ceo.desig}</span>
            <div class="row" style="gap:8px;margin-top:12px"><button class="bt bt-k sm" data-act="pcard" data-v="ceo">View profile</button><a class="bt bt-o sm" href="${ceo.li}" target="_blank" rel="noopener">${ic('linkedin', 15)} LinkedIn</a></div></div></article>
        <div class="fy2-main"><div class="fy2-tabs" role="tablist" aria-label="Leadership team by function">${tabs.map((x) => `<button role="tab" aria-selected="${k === x[1]}" data-act="fypTab" data-v="${x[1]}" data-fk="fyp${x[1]}">${x[1] >= 0 ? ic(x[2], 16) : ''}${x[0]}</button>`).join('')}</div>
          <div class="fy2-g" role="tabpanel" aria-label="Leadership team">${list.map(([x, i]) => leaderTile(x, i + 1, 'pt-c')).join('')}</div>
          ${f ? `<div class="fy2-dp"><span class="fy2-lb">Departments in ${esc(f.t)}</span><div>${f.depts.map((d, j) => `<button class="pill" data-act="fypDept" data-v="${k}:${j}">${d[0]}</button>`).join('')}</div></div>` : ''}
        </div>
      </div>
    </div></div></section>`;
}

/* ---------- home order: Find your people, then Employee resource groups, then Quizzes & polls ---------- */
function secOn(k) { return !(S.hide && S.hide[k]); }
/* the home sections after the banner. The order can be changed from the Arrange page bar. */
const HOME_KEYS = ['news', 'cal', 'lead', 'life', 'conv', 'say', 'kit', 'comm', 'brands', 'india'];
const HOME_FN = { news: () => v4News(), cal: () => v4Cal(), lead: () => v4Leader(), life: () => v4Life(), conv: () => v4Conveyor(), say: () => v4Say(), kit: () => v4Kit(), comm: () => v4Comm(), brands: () => v4Brands(), india: () => v4India() };
function homeOrder() { const o = (S.order || []).filter((k) => HOME_KEYS.includes(k)); HOME_KEYS.forEach((k) => { if (!o.includes(k)) o.push(k); }); return o; }
/* When Quizzes & polls is switched off, the Games section takes its place. */
function pageHome() { return v4Hero() + homeOrder().map((k) => (secOn(k) ? HOME_FN[k]() : (k === 'say' && secOn('games') ? v4Games() : ''))).join(''); }

/* ---------- Leadership team page ---------- */
function pageLeadTeam() {
  const L0 = LEAD[0];
  const feat = `<section class="lf48 rv" aria-label="${esc(L0.n)}, ${esc(L0.desig)}"><div class="lf48-stage">
    <p class="lf48-k">Hindustan Coca-Cola · Leadership</p>
    <h2 class="lf48-n"><span>${esc(L0.n.split(' ')[0])}</span><b>${esc(L0.n.split(' ').slice(1).join(' '))}</b></h2>
    <span class="lf48-l" aria-hidden="true"></span>
    <div class="lf48-por"><span class="lf48-disc" aria-hidden="true"></span><span class="lf48-c"><img src="${window.CEO_CUT || IMG.ceo}" alt="${esc(L0.n)}, ${esc(L0.desig)}"></span><span class="lf48-top" aria-hidden="true"><img src="${window.CEO_CUT || IMG.ceo}" alt=""></span></div>
    <div class="lf48-t"><b>Chief Executive<br>Officer</b><p>${esc(L0.d)}</p><button class="lf48-b" data-act="pcard" data-v="ceo">View profile ${ic('arrow', 16)}</button></div>
  </div></section>`;
  return `${crumbs('Our Leadership', 'Leadership team')}${feat}
  <section class="rv lt-h2"><span class="eyb">Leadership team</span><h2>The people steering HCC</h2><p class="muted">Photos, names, departments and designations as published on <a class="lnk" href="https://www.hccb.in/leadership-team" target="_blank" rel="noopener">hccb.in ${ic('ext', 13)}</a>.</p></section>
  <section class="rv"><div class="lt2-g">${LEAD.map((x, i) => i === 0 ? '' : `<article class="lt2 up" style="--d:${i}"><button class="lt2-ph" data-act="pcard" data-v="${i === 0 ? 'ceo' : 'top:' + (i - 1)}" aria-label="Open the profile of ${esc(x.n)}">${phHtml({ n: x.n })}</button><div class="lt2-tx"><h3>${esc(x.n)}</h3><span class="pt-d">${esc(x.dept)}</span><span class="pt-r">${esc(x.desig)}</span><div class="row" style="gap:8px;margin-top:12px"><button class="bt bt-k sm" data-act="pcard" data-v="${i === 0 ? 'ceo' : 'top:' + (i - 1)}">View profile</button><a class="lt2-li" href="${x.li}" target="_blank" rel="noopener" aria-label="${esc(x.n)} on LinkedIn">${ic('linkedin', 17)}</a></div></div></article>`).join('')}</div></section>`;
}

/* ---------- Organisation structure: search bar, and real leadership ---------- */
function orgIdx() {
  if (orgIdx._c) return orgIdx._c; const L = [];
  ORG.fns.forEach((f, i) => { L.push({ k: 's', n: f.t, sub: 'Function', icon: f.icon, path: [i] });
    f.depts.forEach((d, j) => { L.push({ k: 's', n: d[0], sub: f.t + ' · Department', icon: 'grid', path: [i, j] });
      d[1].forEach((l, m) => { L.push({ k: 's', n: l, sub: d[0] + ' · ' + f.t + ' · Location', icon: 'pin', path: [i, j, m] });
        d[3].forEach((tm, q) => L.push({ k: 's', n: tm, sub: l + ' · ' + d[0] + ' · Team', icon: 'users', path: [i, j, m, q] })); }); }); });
  orgIdx._c = L; return L;
}
function orgSearch(q) {
  q = q.trim().toLowerCase(); const box = document.getElementById('osrch-res'); if (!box) return;
  if (q.length < 2) { box.hidden = true; box.innerHTML = ''; return; }
  const hit = (s) => s.toLowerCase().includes(q); const mark = (s) => { const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
  const pe = []; const idx = peopleIdx();
  for (let i = 0; i < idx.length && pe.length < 8; i++) { const x = idx[i]; if (hit(x.n + ' ' + x.r + ' ' + x.dept + ' ' + x.loc)) pe.push(i); }
  const st = orgIdx().filter((x) => hit(x.n + ' ' + x.sub)).slice(0, 8);
  let h = '';
  if (pe.length) h += `<div class="os-g"><span class="os-h">People</span>${pe.map((i) => ptile(idx[i], `role="option" data-act="pcard" data-v="${i < 10 ? (i === 0 ? 'ceo' : 'top:' + (i - 1)) : 'q:' + i}"`, 'pt-s')).join('')}</div>`;
  if (st.length) h += `<div class="os-g"><span class="os-h">Functions, departments, locations and teams</span>${st.map((x) => `<button class="os-s" role="option" data-act="osGo" data-p="${x.path.join(',')}"><span class="os-i">${ic(x.icon, 17)}</span><span><strong>${mark(x.n)}</strong><small>${esc(x.sub)}</small></span>${ic('right', 15)}</button>`).join('')}</div>`;
  box.hidden = false; box.innerHTML = h || '<p class="muted os-no">No match. Try a name, a department, a city or a team.</p>';
}
ACT.osGo = (el) => { S.orgP = el.dataset.p.split(',').map(Number); const b = document.getElementById('osrch-res'); if (b) b.hidden = true; orgRerender(); setTimeout(() => { const e = document.querySelector('.oc-ex'); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80); };
ACT.osClear = () => { const i = document.getElementById('osrch'); if (i) { i.value = ''; i.focus(); } orgSearch(''); };
document.addEventListener('input', (e) => { if (e.target && e.target.id === 'osrch') orgSearch(e.target.value); });
document.addEventListener('keydown', (e) => { if (!e.target || e.target.id !== 'osrch') return; if (e.key === 'Escape') ACT.osClear(); if (e.key === 'Enter') { const f = document.querySelector('#osrch-res [data-act]'); if (f) { e.preventDefault(); f.click(); } } });
document.addEventListener('click', (e) => { const b = document.getElementById('osrch-res'); if (b && !b.hidden && !e.target.closest('.osr')) b.hidden = true; });
function pageLeadOrg() {
  let h = pageLeadOrgBase();
  const top = `<section class="rv oc-top oc-top2"><div class="osr"><label class="sr" for="osrch">Search the organisation structure</label><span class="osr-i">${ic('search', 20)}</span><input id="osrch" type="search" autocomplete="off" placeholder="Search a person, department, location or team" aria-controls="osrch-res"><button class="osr-x" data-act="osClear" aria-label="Clear the search">${ic('x', 16)}</button><div class="osr-res" id="osrch-res" role="listbox" hidden></div></div>
    <div class="oc-lead2"><span class="fy2-lb">Leadership team</span><div class="oc-ld">${LEAD.map((x, i) => leaderTile(x, i, i === 0 ? 'pt-ceo' : 'pt-c')).join('')}</div></div></section>`;
  h = h.replace(/<section class="rv oc-top">[\s\S]*?<\/section>/, top);
  return h;
}

/* =====================================================================
   v30 patch C: one clean, interactive map of India (states, no dots)
   Map shapes: svg-maps India by Victor Cazanave, CC BY 4.0
   ===================================================================== */
/* real coordinates of each site (latitude, longitude) */
const GEO = {
  'Corporate office': [28.4595, 77.0266], 'Head office': [12.9716, 77.5946], 'Ameenpur plant': [17.5110, 78.3260], 'Bandathimmapur plant': [17.5800, 78.4600],
  'Wada plant': [19.6500, 73.1300], 'Pirangut plant': [18.5280, 73.6450], 'Verna plant': [15.3550, 73.9300], 'Bidadi plant': [12.7980, 77.3880],
  'Nemam plant': [13.0750, 80.0300], 'Srikalahasti plant': [13.7500, 79.7000], 'Atmakuru plant': [16.4200, 80.5800], 'Goblej plant': [22.6200, 72.8000],
  'Pilukedi plant': [23.6500, 76.6800], 'Kanchenkanya plant': [26.7000, 88.4000], 'Raninagar plant': [26.5200, 88.7200],
};
const IM_K = 611.9 / ((97.40 - 68.17) * Math.PI / 180); const mercY = (la) => Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360));
function geoXY(la, lo) { return [(lo - 68.17) * Math.PI / 180 * IM_K, (mercY(37.09) - mercY(la)) * IM_K]; }
const IM_W = 612, IM_H = 696, IM_P = 22, IM_VW = IM_W + 2 * IM_P, IM_VH = IM_H + 2 * IM_P; /* a little sea around the map */
const REGIONS = ['North', 'West', 'Central', 'South', 'East'];
const stOf = (p) => p.split(',').pop().trim();
const regOf = (p) => { const s = stOf(p); return /Haryana/.test(s) ? 'North' : /West Bengal|Odisha|Orissa/.test(s) ? 'East' : /Madhya/.test(s) ? 'Central' : /Maharashtra|Goa|Gujarat/.test(s) ? 'West' : 'South'; };
const ST_ID = {}; IN_ST.forEach((s) => { ST_ID[s.n] = s.id; }); ST_ID.Orissa = ST_ID.Odisha;
const locPos = (l) => { const g = GEO[l[0]]; const xy = g ? geoXY(g[0], g[1]) : [l[2] / 100 * IM_W, l[3] / 100 * IM_H]; return [(xy[0] + IM_P) / IM_VW * 100, (xy[1] + IM_P) / IM_VH * 100]; };
S.im = { sel: -1, type: 'p', reg: 'all', st: '', q: '', z: 1, tx: 0, ty: 0, net: false };
const imVis = (i) => {
  const l = HCCB_LOCS[i], s = S.im;
  return (s.type === 'all' || l[4] === s.type) && (s.reg === 'all' || regOf(l[1]) === s.reg) && (!s.st || ST_ID[stOf(l[1])] === s.st) && (!s.q || (l[0] + ' ' + l[1]).toLowerCase().includes(s.q.toLowerCase()));
};
function imStates(plain) {
  const has = {}; HCCB_LOCS.forEach((l) => { const id = ST_ID[stOf(l[1])]; has[id] = (has[id] || 0) + 1; });
  const act = S.im.st || (S.im.sel >= 0 ? ST_ID[stOf(HCCB_LOCS[S.im.sel][1])] : '');
  return IN_ST.map((s) => `<path class="st ${has[s.id] ? 'has' : ''} ${act === s.id ? 'act' : ''}" data-id="${s.id}" data-n="${esc(s.n)}" data-c="${has[s.id] || 0}" d="${s.d}"${has[s.id] && !plain ? ` data-act="imState" data-v="${s.id}" tabindex="0" role="button" aria-label="${esc(s.n)}, ${has[s.id]} HCC sites"` : ''}/>`).join('');
}
function imNet() {
  const L = HCCB_LOCS; const hq = L.findIndex((l) => /Head office/.test(l[0])); if (hq < 0) return '';
  const P = L.map(locPos); const A = (a, b) => { const x1 = P[a][0], y1 = P[a][1] * IM_H / IM_W, x2 = P[b][0], y2 = P[b][1] * IM_H / IM_W; return [x1, y1, x2, y2]; };
  return L.map((l, i) => { if (i === hq) return ''; const x1 = P[hq][0], y1 = P[hq][1], x2 = P[i][0], y2 = P[i][1]; const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); const cx = (x1 + x2) / 2 - dy * 0.2, cy = (y1 + y2) / 2 + dx * 0.2 - d * 0.1; return `<path class="nl" data-i="${i}" style="--i:${i}" d="M${x1.toFixed(2)} ${y1.toFixed(2)} Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}"/>`; }).join('');
}
const IC52_FAC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/></svg>';
const IC52_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h10v4h4v13h-5v-4h-4v4zM8 7h2v2H8zm4 0h2v2h-2zM8 11h2v2H8zm4 0h2v2h-2zm4 1h2v2h-2z"/></svg>';
function imPins(plain) {
  return HCCB_LOCS.map((l, i) => { const p = locPos(l); return `<button class="impin ${l[4] === 'z' ? 'o z' : l[4]} ${imVis(i) ? '' : 'dim'} ${S.im.sel === i ? 'sel' : ''}" style="left:${p[0].toFixed(2)}%;top:${p[1].toFixed(2)}%;--i:${i}" ${plain ? 'tabindex="-1" aria-hidden="true"' : `data-act="imSel" data-v="${i}" data-hl="${i}" aria-pressed="${S.im.sel === i}" aria-label="${esc(l[0])}, ${esc(l[1])}"`}><u></u><i>${l[4] === 'p' ? IC52_FAC : IC52_OFF}</i>${plain ? '' : `<em>${esc(l[0])}<small>${esc(l[1])}</small></em>`}</button>`; }).join('');
}
/* a small, static version used inside the Tool Kit card */
function miniMap() { return `<div class="imw-mini" role="img" aria-label="Map of India with the HCC locations"><svg class="imw-svg" viewBox="${-IM_P} ${-IM_P} ${IM_VW} ${IM_VH}" aria-hidden="true">${imStates(true)}</svg>${imPins(true)}</div>`; }
function imSide() {
  const L = HCCB_LOCS, s = S.im, n = L.filter((_, i) => imVis(i)).length;
  let top;
  if (s.sel >= 0) {
    const l = L[s.sel];
    top = `<article class="imd"><div class="imd-h"><span class="chip ${l[4] === 'p' ? 't-yellow' : 't-red'}">${l[4] === 'p' ? 'Plant' : l[4] === 'z' ? 'Zonal office' : 'Office'}</span><span class="chip">${regOf(l[1])} region</span><button class="imd-x" data-act="imClose" aria-label="Close details">${ic('x', 16)}</button></div>
      ${(window.PLANT_IMG || {})[l[0]] ? `<figure class="imd57-ph"><img src="${PLANT_IMG[l[0]]}" alt="${esc(l[0])}, ${esc(l[1])}"></figure>` : ''}<h3>${esc(l[0])}</h3><p class="imd-p">${ic('pin', 15)} ${esc(l[1])}</p>${SITE_ADDR[l[0]] ? `<p class="imd68-ad"><b>Address</b>${esc(SITE_ADDR[l[0]])}</p>` : ''}
      <dl><dt>State</dt><dd>${esc(stOf(l[1]))}</dd>${l[5] ? `<dt>Since</dt><dd>${l[5]}</dd>` : ''}</dl>
      <div class="imd-a"><button data-act="imStep" data-v="-1" aria-label="Previous location">${ic('left', 16)}</button><button data-act="imStep" data-v="1" aria-label="Next location">${ic('right', 16)}</button>${S.route !== 'locations' ? `<button class="imd-o" data-act="imOpen">Open the factsheet ${ic('arrow', 14)}</button>` : '<span class="imd-n">Factsheet</span>'}</div></article>`;
  } else {
    const byS = {}; L.forEach((l) => { if (l[4] === 'p') { const st = stOf(l[1]); byS[st] = (byS[st] || 0) + 1; } });
    top = `<article class="imd imd52"><dl class="im52-st">${HCC_FOOT.map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>
      <h3>A network built to reach far and wide</h3><p>Our bottling and distribution network gives us the scale to serve markets across India while staying close to the communities we operate in.</p>
      <p class="im52-k">Plants by state</p><div class="im52-ss">${Object.keys(byS).map((st) => `<button data-act="imState" data-v="${ST_ID[st] || ''}">${esc(st)} <b>${byS[st]}</b></button>`).join('')}</div></article>`;
    return `<div class="imw-sidein">${top}</div>`;
  }
  const list = L.map((l, i) => (imVis(i) ? `<button class="imli ${s.sel === i ? 'on' : ''}" data-act="imSel" data-v="${i}" data-hl="${i}"><i class="${l[4]}"></i><span><strong>${esc(l[0])}</strong><small>${esc(l[1])}</small></span>${ic('right', 14)}</button>` : '')).join('');
  return `<div class="imw-sidein">${top}<div class="imw-cnt">${n === L.length ? 'All ' + n + ' locations' : n + ' of ' + L.length + ' locations'}</div><div class="imw-list" role="list">${list || '<p class="imw-none">No location matches. Clear the filters to see all.</p>'}</div></div>`;
}
function indiaMap(id) {
  const L = HCCB_LOCS, s = S.im; const nP = L.filter((l) => l[4] === 'p').length, nO = L.filter((l) => l[4] === 'o').length, nZ = L.filter((l) => l[4] === 'z').length;
  const seg = [['p', 'Plants', nP], ['o', 'Offices', nO], ['z', 'Zonal offices', nZ]];
  const stn = s.st ? (IN_ST.find((x) => x.id === s.st) || {}).n : '';
  return `<div class="imw ${s.net ? 'net-on' : ''}" id="imw" data-id="${id}">
    <div class="imw-bar"><div class="imw-seg" role="group" aria-label="Show">${seg.map((x) => `<button data-act="imType" data-v="${x[0]}" aria-pressed="${s.type === x[0]}"><i class="${x[0] === 'all' ? 'a' : x[0]}"></i>${x[1]}<b>${x[2]}</b></button>`).join('')}</div>
      <span class="imw-stc" id="imw-stc">${stn ? `<button data-act="imState" data-v="" aria-label="Clear the state filter">${esc(stn)} ${ic('x', 13)}</button>` : ''}</span>
</div>
    <div class="imw-body"><div class="imw-stage" id="imw-stage" style="--z:${s.z}"><div class="imw-pan" id="imw-pan" style="transform:translate(${s.tx * 100}%,${s.ty * 100}%) scale(${s.z})">
        <div class="imw-map" role="group" aria-label="Map of India with ${nP} HCC plants and ${nO} offices"><svg class="imw-svg" viewBox="${-IM_P} ${-IM_P} ${IM_VW} ${IM_VH}" preserveAspectRatio="xMidYMid meet">${imStates()}</svg>
          <span class="sea" style="left:8%;top:60%">Arabian Sea</span><span class="sea" style="left:84%;top:62%">Bay of Bengal</span>
          <svg class="imw-net" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${imNet()}</svg>${imPins()}${(() => { const p = locPos(KERALA_PT); return `<span class="kp64" style="left:${p[0].toFixed(2)}%;top:${p[1].toFixed(2)}%" aria-hidden="true"></span>`; })()}</div></div>
      <div class="imw-tip" id="imw-tip" hidden></div>
      <div class="imw-ctl" role="group" aria-label="Map controls"><div class="im71-s${s.q ? ' open' : ''}"><button type="button" class="im71-sb" data-im71-s aria-label="Find a plant or state" aria-expanded="${!!s.q}" data-tip="Find a plant or state">${ic('search', 18)}</button><label class="imw-q im71-q"><span>${ic('search', 16)}</span><input data-in2="imq" type="search" placeholder="Find a plant or state" aria-label="Find a plant or state" value="${esc(s.q)}"></label></div><button data-act="imZoom" data-v="1" aria-label="Zoom in">${ic('plus', 18)}</button><button data-act="imZoom" data-v="-1" aria-label="Zoom out"><svg class="ico" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg></button><button data-act="imReset" aria-label="Reset the map">${ic('target', 18)}</button><button data-act="imNet" aria-pressed="${s.net}" aria-label="Show the network from the head office" title="Network from the head office">${ic('share', 18)}</button></div>
      <div class="imw-leg"><span><i class="p"></i>Plant</span><span><i class="o"></i>Office</span><span><i class="z"></i>Zonal office</span><span><i class="z"></i>Zonal office</span><span><i class="g"></i>State with HCC</span><small>Tap a state. Drag to move. Ctrl and scroll to zoom.</small></div></div>
      <aside class="imw-side" id="imw-side" aria-live="polite">${imSide()}</aside></div>
</div>`;
}
function imApply(opt) {
  const w = document.getElementById('imw'); if (!w) return; const s = S.im;
  const pan = document.getElementById('imw-pan'), st = document.getElementById('imw-stage');
  if (st) st.style.setProperty('--z', s.z); if (pan) { pan.classList.toggle('drag', !!(opt && opt.drag)); pan.style.transform = `translate(${s.tx * 100}%,${s.ty * 100}%) scale(${s.z})`; }
  if (opt && opt.drag) return;
  w.classList.toggle('net-on', s.net); w.classList.toggle('zoomed', s.z > 1.05);
  const act = s.st || (s.sel >= 0 ? ST_ID[stOf(HCCB_LOCS[s.sel][1])] : '');
  $$('.impin', w).forEach((e, i) => { e.classList.toggle('dim', !imVis(i)); e.classList.toggle('sel', s.sel === i); e.setAttribute('aria-pressed', s.sel === i); });
  $$('.st', w).forEach((e) => e.classList.toggle('act', e.dataset.id === act));
  $$('.nl', w).forEach((e) => e.classList.toggle('dim', !imVis(+e.dataset.i)));
  $$('[data-act="imType"]', w).forEach((e) => e.setAttribute('aria-pressed', e.dataset.v === s.type));
  $$('[data-act="imReg"]', w).forEach((e) => e.setAttribute('aria-pressed', e.dataset.v === s.reg));
  const nb = w.querySelector('[data-act="imNet"]'); if (nb) nb.setAttribute('aria-pressed', s.net);
  const sc = document.getElementById('imw-stc'); if (sc) { const stn = s.st ? (IN_ST.find((x) => x.id === s.st) || {}).n : ''; sc.innerHTML = stn ? `<button data-act="imState" data-v="" aria-label="Clear the state filter">${esc(stn)} ${ic('x', 13)}</button>` : ''; }
  if (!(opt && opt.keepSide)) { const sd = document.getElementById('imw-side'); if (sd) { const y = (sd.querySelector('.imw-list') || {}).scrollTop || 0; sd.innerHTML = imSide(); const ls = sd.querySelector('.imw-list'); if (ls) { ls.scrollTop = y; const on = ls.querySelector('.on'); if (on) { const r = on.getBoundingClientRect(), q = ls.getBoundingClientRect(); if (r.top < q.top || r.bottom > q.bottom) ls.scrollTop += r.top - q.top - 40; } } } }
}
function imClamp() { const s = S.im; const m = 0.08; s.tx = Math.min(m, Math.max(1 - s.z - m, s.tx)); s.ty = Math.min(m, Math.max(1 - s.z - m, s.ty)); if (s.z <= 1.001) { s.tx = 0; s.ty = 0; } }
function imZoomTo(z, cx, cy) { const s = S.im; cx = cx == null ? 0.5 : cx; cy = cy == null ? 0.5 : cy; const mx = (cx - s.tx) / s.z, my = (cy - s.ty) / s.z; s.z = Math.min(4, Math.max(1, z)); s.tx = cx - mx * s.z; s.ty = cy - my * s.z; imClamp(); }
function imFlyTo(fx, fy, z) { const s = S.im; s.z = z; s.tx = 0.5 - fx * z; s.ty = 0.5 - fy * z; imClamp(); }
function imFly(i) { const p = locPos(HCCB_LOCS[i]); imFlyTo(p[0] / 100, p[1] / 100, Math.max(S.im.z, 2.4)); }
Object.assign(ACT, {
  imSel: (el) => { const i = +el.dataset.v; const s = S.im; if (s.sel === i) { s.sel = -1; } else { s.sel = i; imFly(i); } imApply(); },
  imClose: () => { S.im.sel = -1; imApply(); },
  imStep: (el) => { const s = S.im; const vis = HCCB_LOCS.map((_, i) => i).filter(imVis); if (!vis.length) return; const p = Math.max(0, vis.indexOf(s.sel)); s.sel = vis[(p + +el.dataset.v + vis.length) % vis.length]; imFly(s.sel); imApply(); },
  imType: (el) => { S.im.type = el.dataset.v; if (S.im.sel >= 0 && !imVis(S.im.sel)) S.im.sel = -1; imApply(); },
  imReg: (el) => { S.im.reg = el.dataset.v; if (S.im.sel >= 0 && !imVis(S.im.sel)) S.im.sel = -1; imApply(); },
  imState: (el) => { const id = el.dataset.v || ''; const s = S.im; if (!id || s.st === id) { s.st = ''; s.sel = -1; imClamp(); Object.assign(s, { z: 1, tx: 0, ty: 0 }); } else { s.st = id; s.sel = -1; const p = document.querySelector('#imw .st[data-id="' + id + '"]'); if (p) { const b = p.getBBox(); const z = Math.max(1.6, Math.min(3.4, 0.55 / Math.max(b.width / IM_VW, b.height / IM_VH))); imFlyTo((b.x + b.width / 2 + IM_P) / IM_VW, (b.y + b.height / 2 + IM_P) / IM_VH, z); } } imApply(); },
  imZoom: (el) => { imZoomTo(S.im.z * (+el.dataset.v > 0 ? 1.5 : 1 / 1.5)); imApply(); },
  imReset: () => { Object.assign(S.im, { z: 1, tx: 0, ty: 0, sel: -1, st: '' }); imApply(); },
  imNet: () => { S.im.net = !S.im.net; imApply(); },
  imOpen: () => { go('/locations'); },
});
document.addEventListener('input', (e) => { const el = e.target; if (el.dataset && el.dataset.in2 === 'imq') { S.im.q = el.value; if (S.im.sel >= 0 && !imVis(S.im.sel)) S.im.sel = -1; imApply(); } });
document.addEventListener('mouseover', (e) => {
  const w = document.getElementById('imw'); if (!w) return; const h = e.target.closest && e.target.closest('[data-hl]'); $$('.impin.hl', w).forEach((p) => p.classList.remove('hl'));
  if (h && h.classList.contains('imli')) { const p = $$('.impin', w)[+h.dataset.hl]; if (p) p.classList.add('hl'); }
  const st = e.target.closest && e.target.closest('#imw .st'); const tip = document.getElementById('imw-tip'); if (!tip) return;
  if (st && !e.target.closest('.impin')) { const c = +st.dataset.c; tip.hidden = false; tip.innerHTML = `<strong>${esc(st.dataset.n)}</strong><small>${c ? c + ' HCC site' + (c > 1 ? 's' : '') : 'No HCC site'}</small>`; } else tip.hidden = true;
});
document.addEventListener('mousemove', (e) => { const tip = document.getElementById('imw-tip'); const stg = document.getElementById('imw-stage'); if (!tip || tip.hidden || !stg) return; const r = stg.getBoundingClientRect(); tip.style.left = Math.min(r.width - 150, Math.max(8, e.clientX - r.left + 14)) + 'px'; tip.style.top = Math.max(8, e.clientY - r.top - 54) + 'px'; });
document.addEventListener('mouseout', (e) => { if (e.target.closest && e.target.closest('#imw-stage') && !e.relatedTarget) { const t2 = document.getElementById('imw-tip'); if (t2) t2.hidden = true; } });
(function imDrag() {
  let d = null;
  document.addEventListener('pointerdown', (e) => { const st = e.target.closest && e.target.closest('#imw-stage'); if (!st || e.target.closest('button') || e.target.closest('.st.has') || S.im.z <= 1.01) return; d = { x: e.clientX, y: e.clientY, tx: S.im.tx, ty: S.im.ty, w: st.clientWidth, h: st.clientHeight }; st.setPointerCapture && st.setPointerCapture(e.pointerId); st.classList.add('grab'); });
  document.addEventListener('pointermove', (e) => { if (!d) return; S.im.tx = d.tx + (e.clientX - d.x) / d.w; S.im.ty = d.ty + (e.clientY - d.y) / d.h; imClamp(); imApply({ drag: true }); });
  const end = () => { if (!d) return; d = null; const st = document.getElementById('imw-stage'); if (st) st.classList.remove('grab'); imApply({ keepSide: true }); };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
  document.addEventListener('wheel', (e) => { const st = e.target.closest && e.target.closest('#imw-stage'); if (!st || !(e.ctrlKey || e.metaKey)) return; e.preventDefault(); const r = st.getBoundingClientRect(); imZoomTo(S.im.z * (e.deltaY < 0 ? 1.18 : 1 / 1.18), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); imApply({ keepSide: true }); }, { passive: false });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && S.im.sel >= 0 && document.getElementById('imw') && !S.modal && !S.palette && !S.xo) { S.im.sel = -1; imApply(); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('#imw .st.has')) { e.preventDefault(); ACT.imState(e.target); } });
})();
function locGuide() { return indiaMap('guide'); }
function v4India() {
  const L = HCCB_LOCS; const nP = L.filter((l) => l[4] === 'p').length, nO = L.filter((l) => l[4] !== 'p').length; const nS = new Set(L.map((l) => stOf(l[1]))).size;
  return `<section class="fold f-india rv" aria-label="${t('india')}"><div class="fw">
    <div class="in-head"><div class="in-tx">${fhead('', 'Presence in India', { sub: 'Across the Map' })}</div>
      <div class="in-side"><div class="in-stats up" style="--d:3"><div><b>${nP}</b><span><i class="lg-p"></i>Plants</span></div><div><b>${nO}</b><span><i class="lg-o"></i>Offices</span></div><div><b>${nS}</b><span><i class="lg-s"></i>States</span></div></div>
      </div></div>
    ${indiaMap('home')}<div class="in71-ops"><a class="bt bt-gl" href="#/locations">Our operations in India ${ic('arrow', 18)}</a></div></div></section>`;
}

/* =====================================================================
   v31 patch D: settings drawer (gear tab on the right edge) to show or
   hide home sections and a few layout items, and see how the screen looks
   ===================================================================== */
if (!S.hide) S.hide = {};
const SD_SECTIONS = [
  ['news', 'Top highlights and Recent news'], ['cal', 'Your Calendar'], ['lead', 'Leader in Focus'], ['video', 'Video of the week tile', 'lead'],
  ['life', 'Find your people'], ['conv', 'Shoutouts & Milestones'], ['say', 'Quizzes & polls', null, 'When off, Games takes its place'], ['games', 'Games', 'say', 'Shown when Quizzes & polls is off'],
  ['kit', 'Employee Tool Kit'], ['comm', 'Employee resource groups'], ['brands', 'Our brands in the market'], ['india', 'Presence in India'],
];
const SD_LAYOUT = [['fab', 'Floating shortcuts button'], ['fbtab', 'Give feedback tab'], ['footer', 'Footer']];
function applyHide() {
  const b = document.body; if (!b) return;
  SD_LAYOUT.forEach((x) => b.classList.toggle('hide-' + x[0], !!S.hide[x[0]]));
  if (typeof measureHdr === 'function') measureHdr();
}
function sdTabHtml() { return `<button class="sdtab" id="sdtab" data-act="sdOpen" aria-haspopup="dialog" aria-label="Settings: show or hide sections" title="Settings"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>`; }
function fabHtml() { return fabHtmlBase() + sdTabHtml(); }
const sdRow = (k, label, parent, hint) => {
  const on = secOn(k); const dis = parent === 'say' ? secOn('say') : (parent && !secOn(parent));
  return `<div class="sd-r ${parent ? 'sd-sub' : ''}"><div><span id="sdl-${k}">${label}</span>${hint ? `<small>${hint}</small>` : ''}</div><button class="tg2" role="switch" aria-checked="${on}" aria-labelledby="sdl-${k}" data-act="sdToggle" data-k="${k}" ${dis ? 'disabled' : ''}><i>${on ? ic('check', 14) : ''}</i></button></div>`;
};
function sdBody() {
  const vis = SD_SECTIONS.filter((x) => !x[2]).filter((x) => secOn(x[0])).length, tot = SD_SECTIONS.filter((x) => !x[2]).length;
  return `<h3 class="sd-h">Home sections</h3>
    <p class="sd-p">Switch a section off to see how the home page looks without it. ${S.route === 'home' ? '' : '<a class="lnk" href="#/home" data-act="sdClose">Open the home page</a>'}</p>
    ${SD_SECTIONS.map((x) => sdRow(x[0], x[1], x[2], x[3])).join('')}
    <p class="sd-cnt" aria-live="polite">${vis} of ${tot} sections visible</p>
    <h3 class="sd-h">Layout</h3>
    ${SD_LAYOUT.map((x) => { const on = !S.hide[x[0]]; return `<div class="sd-r"><div><span id="sdl-${x[0]}">${x[1]}</span></div><button class="tg2" role="switch" aria-checked="${on}" aria-labelledby="sdl-${x[0]}" data-act="sdToggle" data-k="${x[0]}"><i>${on ? ic('check', 14) : ''}</i></button></div>`; }).join('')}
    <div class="sd-a"><button class="bt bt-k sm" data-act="sdAll" data-v="show">Show everything</button><button class="bt bt-o sm" data-act="sdAll" data-v="min">Hide all sections</button></div>`;
}
let sdLast = null;
function sdOpen() {
  if (document.getElementById('sd')) return; sdLast = document.activeElement;
  const el = document.createElement('div'); el.id = 'sd'; el.className = 'sd-wrap';
  el.innerHTML = `<div class="sd-scrim" data-act="sdClose"></div><aside class="sd" role="dialog" aria-modal="true" aria-label="Settings"><div class="sd-top"><h2>Settings</h2><button class="sd-x" data-act="sdClose" aria-label="Close settings">${ic('x', 18)}</button></div><div class="sd-body" id="sd-body">${sdBody()}</div></aside>`;
  document.body.appendChild(el); requestAnimationFrame(() => { el.classList.add('on'); const x = el.querySelector('.sd-x'); if (x) x.focus(); });
}
function sdClose() {
  const el = document.getElementById('sd'); if (!el) return; el.classList.remove('on'); setTimeout(() => el.remove(), 380);
  if (sdLast && sdLast.focus) sdLast.focus();
}
function sdRefresh(focusK) {
  const b = document.getElementById('sd-body'); if (!b) return; const y = b.scrollTop; b.innerHTML = sdBody(); b.scrollTop = y;
  if (focusK) { const e = b.querySelector('[data-k="' + focusK + '"]'); if (e) e.focus(); }
}
Object.assign(ACT, {
  sdOpen: () => sdOpen(), sdClose: () => sdClose(),
  sdToggle: (el) => { const k = el.dataset.k; S.hide[k] = !S.hide[k]; save(); applyHide(); sdRefresh(k); if (S.route === 'home') keep(renderMain); },
  sdAll: (el) => { const v = el.dataset.v; SD_SECTIONS.forEach((x) => { S.hide[x[0]] = v === 'min'; }); if (v === 'show') SD_LAYOUT.forEach((x) => { S.hide[x[0]] = false; }); save(); applyHide(); sdRefresh(); if (S.route === 'home') keep(renderMain); },
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.getElementById('sd')) sdClose(); });
setTimeout(applyHide, 60);

/* =====================================================================
   v32 patch E: Our brands in the market, two videos on repeat
   ===================================================================== */
function v4Brands() {
  const words = ['Coca-Cola', 'Sprite', 'Fanta', 'Thums Up', 'Schweppes', 'Limca', 'Maaza', 'Kinley'];
  return `<section class="fold f-brands rv" aria-label="Our brands in the market">
    <div class="mq" aria-hidden="true"><div class="mq-tr">${words.concat(words).map((w, i) => `<span class="${i % 2 ? 'o' : ''}">${w}</span><i>✦</i>`).join('')}</div></div>
    <div class="fw">${fhead('Our brands in the market', 'On shelves, screens and the street.', { light: 1, right: `<button class="lnk l" data-act="bvPP" id="bv-pp" aria-pressed="${!!S.bvPaused}">${ic(S.bvPaused ? 'play' : 'pause', 16)} <span>${S.bvPaused ? 'Play the videos' : 'Pause the videos'}</span></button><a class="lnk l" href="#/assets">Open Brand Assets ${ic('arrow', 16)}</a>` })}
      <div class="bv2">${HERO_VIDEOS.map((u, i) => `<figure class="bv up" style="--d:${i}"><video class="bv-v" src="${u}" muted loop playsinline preload="metadata" ${S.motion && !S.bvPaused ? 'autoplay' : ''} aria-label="HCC brand video ${i + 1} of ${HERO_VIDEOS.length}, repeating"></video>
        <figcaption><span class="bv-k">${ic('play', 14)} Video ${i + 1} · on repeat</span><span class="bv-b"><button data-act="bvSound" aria-pressed="false" aria-label="Turn the sound on for video ${i + 1}">${ic('globe', 16)}<span>Sound off</span></button><a href="${u}" target="_blank" rel="noopener" aria-label="Open video ${i + 1} in a new tab">${ic('ext', 15)}</a></span></figcaption></figure>`).join('')}</div>
    </div>
  </section>`;
}
ACT.bvPP = () => {
  S.bvPaused = !S.bvPaused; $$('.bv-v').forEach((v) => { if (S.bvPaused) v.pause(); else { const p = v.play(); if (p && p.catch) p.catch(() => {}); } });
  const b = document.getElementById('bv-pp'); if (b) { b.setAttribute('aria-pressed', !!S.bvPaused); b.innerHTML = ic(S.bvPaused ? 'play' : 'pause', 16) + ' <span>' + (S.bvPaused ? 'Play the videos' : 'Pause the videos') + '</span>'; }
};
ACT.bvSound = (el) => { const v = el.closest('.bv').querySelector('video'); v.muted = !v.muted; el.setAttribute('aria-pressed', !v.muted); el.querySelector('span').textContent = v.muted ? 'Sound off' : 'Sound on'; el.setAttribute('aria-label', (v.muted ? 'Turn the sound on' : 'Turn the sound off')); if (!v.muted) { $$('.bv-v').forEach((o) => { if (o !== v) { o.muted = true; const bb = o.closest('.bv').querySelector('[data-act="bvSound"]'); if (bb) { bb.setAttribute('aria-pressed', 'false'); bb.querySelector('span').textContent = 'Sound off'; } } }); } };

/* =====================================================================
   v33 patch F: videos inside Top highlights, Arrange page bar
   (drag and drop or by order) and export of the full page as PNG
   ===================================================================== */

/* ---------- Top highlights: two videos join the stories ---------- */
function v4News() {
  const vids = [];
  const items = NEWS.map((n) => ({ n }));
  const auto = S.motion ? 'autoplay' : '';
  return `<section class="fold f-news rv" id="news-f" aria-label="Top highlights and Recent news">
    <div class="fw">${fhead('Top highlights · ' + NEWS.length + ' stories', 'News that moved <em>HCC.</em>', { right: slNav('ns') + `<a class="lnk" href="#/news">Recent news ${ic('arrow', 16)}</a>` })}
      <div class="cats up" role="group" aria-label="Recent news by category"><span class="cats-k">Recent news by category</span>${NEWS_CATS.map((c) => `<a class="pill" href="#/news?c=${encodeURIComponent(c)}">${c}</a>`).join('')}</div></div>
    <div class="sl" data-slider id="ns" tabindex="0" aria-label="Top highlights. Drag, or use the arrow keys"><div class="sl-track">${items.map((x, i) => {
    const num = `<span class="nc-n" aria-hidden="true">${i < 9 ? '0' : ''}${i + 1}</span>`;
    if (x.v) return `<article class="nc4 nc4v"><button class="nc-media" data-act="modal" data-type="hvid" data-id="${x.i}" aria-label="Play video ${x.i + 1} of ${vids.length} with sound"><video src="${x.u}" muted loop playsinline preload="metadata" ${auto} aria-hidden="true"></video><span class="nc-play" aria-hidden="true">${ic('play', 28)}</span></button>${num}<div class="nc-b"><span class="chip t-yellow">Video</span><h3>HCC video ${x.i + 1} of ${vids.length}</h3><div class="nc-m"><span>Plays on repeat. Tap for sound.</span></div></div></article>`;
    const n = x.n; return `<article class="nc4" data-tilt><button class="nc-media" data-act="story" data-id="${n.id}" aria-label="Open story: ${esc(n.t)}">${im(n.img, n.alt)}</button>${num}<div class="nc-b"><span class="chip t-${n.col}">${n.tag}</span><h3>${esc(n.t)}</h3><div class="nc-m"><span>${n.read}</span>${reactBtn(n.id)}</div></div></article>`;
  }).join('')}</div></div>
    <div class="fw"><div class="sl-prog" data-for="ns"><i></i></div></div>
  </section>`;
}
function modalHtml() {
  const m = S.modal;
  if (m && m.type === 'kvid') {
    const x = KIT_VIDEOS[+m.id || 0] || KIT_VIDEOS[0];
    return `<div class="scrim" data-act="modal:close"></div><div class="modal kv47" role="dialog" aria-modal="true" aria-label="${esc(x.t)}" style="width:min(980px,94vw)"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div class="kv47-v"><img src="${IMG[x.img]}" alt="${esc(x.alt)}" style="object-position:${x.pos || 'center 25%'}"><span class="kv47-pl" aria-hidden="true">${ic('play', 30)}</span></div><div class="info"><h2 style="font-size:1.4rem">${esc(x.t)}</h2><p class="muted">${x.d} · From your induction call</p></div></div>`;
  }
  if (m && m.type === 'hvid') {
    const k = +m.id || 0; const u = HERO_VIDEOS[k] || HERO_VIDEOS[0];
    return `<div class="scrim" data-act="modal:close"></div><div class="modal" role="dialog" aria-modal="true" aria-label="HCC video ${k + 1}" style="width:min(980px,94vw)"><button class="xbtn" data-act="modal:close" aria-label="Close">${ic('x', 18)}</button><div class="hvid"><video src="${u}" controls autoplay playsinline></video></div></div>`;
  }
  return modalHtmlBase();
}

/* ---------- Arrange page bar ---------- */
const ARR_NAMES = { news: 'Top highlights and Recent news', cal: 'Your Calendar', lead: 'Leader in Focus', life: 'Find your people', conv: 'Shoutouts & Milestones', say: 'Quizzes & polls', kit: 'Employee Tool Kit', comm: 'Employee resource groups', brands: 'Our brands in the market', india: 'Presence in India' };
const ARR_FOLD = { news: 'f-news', cal: 'f-cal', lead: 'f-lead', life: 'f-life', conv: 'f-conv', say: 'f-say', kit: 'f-kit', comm: 'f-comm', brands: 'f-brands', india: 'f-india' };
function arrTabHtml() { return `<button class="arrtab" id="arrtab" data-act="arrOpen" aria-haspopup="dialog" aria-label="Arrange the page and export it as a PNG" title="Arrange page and export"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></button>`; }
function fabHtml() { return fabHtmlBase() + sdTabHtml(); }
function arrRows() {
  const o = homeOrder();
  return o.map((k, i) => `<li class="arr-r ${secOn(k) || (k === 'say' && secOn('games')) ? '' : 'off'}" data-k="${k}"><button class="arr-h" aria-label="Drag ${ARR_NAMES[k]} to a new place" title="Drag to move"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg></button><span class="arr-n">${i + 1}</span><span class="arr-t">${ARR_NAMES[k]}${secOn(k) ? '' : '<small>Hidden in Settings</small>'}</span><span class="arr-b"><button data-act="arrMove" data-k="${k}" data-d="-1" aria-label="Move ${ARR_NAMES[k]} up" ${i === 0 ? 'disabled' : ''}>${ic('up', 16)}</button><button data-act="arrMove" data-k="${k}" data-d="1" aria-label="Move ${ARR_NAMES[k]} down" ${i === o.length - 1 ? 'disabled' : ''}>${ic('down', 16)}</button></span></li>`).join('');
}
function arrBody() {
  return `<h3 class="sd-h">Section order</h3>
    <p class="sd-p">Drag a section by its handle, or use the arrows to change its order. The home page changes as you move things, so you can see the result straight away.</p>
    <ol class="arr-l" id="arr-l"><li class="arr-fix"><span>${ic('lock', 15)}</span><b>Banner</b><small>Always first</small></li>${arrRows()}</ol>
    <div class="sd-a"><button class="bt bt-o sm" data-act="arrReset">Reset the order</button></div>
    <h3 class="sd-h">Export</h3>
    <p class="sd-p">Save the whole page, top to bottom, as one PNG image. Sections hidden in Settings are left out, and videos appear as a labelled frame.</p>
    <button class="bt bt-k" data-act="arrExport" id="arr-exp">${ic('download', 18)} Export the full page as PNG</button>
    <p class="sd-p" id="arr-st" aria-live="polite"></p>`;
}
let arrLast = null;
function arrOpen() {
  if (S.route !== 'home') go('/home');
  if (document.getElementById('arr')) return; arrLast = document.activeElement;
  const el = document.createElement('div'); el.id = 'arr'; el.className = 'sd-wrap arr-wrap';
  el.innerHTML = `<div class="sd-scrim" data-act="arrClose"></div><aside class="sd" role="dialog" aria-modal="true" aria-label="Arrange page"><div class="sd-top"><h2>Arrange page</h2><button class="sd-x" data-act="arrClose" aria-label="Close">${ic('x', 18)}</button></div><div class="sd-body" id="arr-body">${arrBody()}</div></aside>`;
  document.body.appendChild(el); requestAnimationFrame(() => { el.classList.add('on'); const x = el.querySelector('.sd-x'); if (x) x.focus(); });
}
function arrClose() { const el = document.getElementById('arr'); if (!el) return; el.classList.remove('on'); setTimeout(() => el.remove(), 380); if (arrLast && arrLast.focus) arrLast.focus(); }
function arrRefresh() { const l = document.getElementById('arr-l'); if (!l) return; const fix = l.querySelector('.arr-fix'); l.innerHTML = fix.outerHTML + arrRows(); }
function arrCommit(order, key) {
  S.order = order; save(); arrRefresh();
  if (S.route === 'home') {
    keep(renderMain);
    setTimeout(() => { const f = document.querySelector('#main .' + ARR_FOLD[key]) || (key === 'say' && document.querySelector('#main .f-games')); if (f) { f.classList.add('arr-flash'); f.scrollIntoView({ behavior: S.motion ? 'smooth' : 'auto', block: 'start' }); setTimeout(() => f.classList.remove('arr-flash'), 1600); } }, 120);
  }
}
Object.assign(ACT, {
  arrOpen: () => arrOpen(), arrClose: () => arrClose(),
  arrMove: (el) => { const o = homeOrder(); const k = el.dataset.k; const i = o.indexOf(k); const j = i + +el.dataset.d; if (j < 0 || j >= o.length) return; o.splice(i, 1); o.splice(j, 0, k); arrCommit(o, k); const b = document.querySelector('#arr-l [data-k="' + k + '"] [data-d="' + el.dataset.d + '"]'); if (b && !b.disabled) b.focus(); },
  arrReset: () => { S.order = HOME_KEYS.slice(); save(); arrRefresh(); if (S.route === 'home') keep(renderMain); toast('Order reset to the original'); },
  arrExport: () => arrExport(),
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.getElementById('arr')) arrClose(); });
/* drag and drop with the mouse, a pen or a finger */
(function arrDrag() {
  let d = null;
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest && e.target.closest('.arr-h'); if (!h) return; const row = h.closest('.arr-r'); if (!row) return; e.preventDefault();
    d = { row, list: row.parentNode, y0: e.clientY, key: row.dataset.k }; row.classList.add('drag'); document.body.classList.add('arr-dragging'); try { h.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ }
  });
  document.addEventListener('pointermove', (e) => {
    if (!d) return; const { row, list } = d; row.style.transform = `translateY(${e.clientY - d.y0}px)`;
    const rows = Array.from(list.querySelectorAll('.arr-r')).filter((r) => r !== row); const cy = row.getBoundingClientRect().top + row.offsetHeight / 2;
    let ref = null; for (const r of rows) { const b = r.getBoundingClientRect(); if (cy < b.top + b.height / 2) { ref = r; break; } }
    const cur = row.nextElementSibling; if ((ref || null) !== (cur || null) && ref !== row) { const t0 = row.offsetTop; list.insertBefore(row, ref); d.y0 += row.offsetTop - t0; row.style.transform = `translateY(${e.clientY - d.y0}px)`; $$('.arr-r .arr-n', list).forEach((n, i) => { n.textContent = i + 1; }); }
  });
  const end = () => { if (!d) return; const { row, list, key } = d; d = null; row.classList.remove('drag'); row.style.transform = ''; document.body.classList.remove('arr-dragging'); const order = Array.from(list.querySelectorAll('.arr-r')).map((r) => r.dataset.k); if (order.join() !== homeOrder().join()) arrCommit(order, key); };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end);
})();

/* ---------- Export the full page as a PNG ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* Draws the real page, with its real styles, into an image. No extra library is needed. */
function pageSvg(W, H) {
  let css = ''; for (const sh of Array.from(document.styleSheets)) { try { for (const r of Array.from(sh.cssRules)) css += r.cssText + '\n'; } catch (x) { /* a stylesheet from another website: skipped */ } }
  css = css.replace(/:root/g, '.exp-root').replace(/(^|[\s,{}>+~])html(?=[\s,.:\[{>+~])/g, '$1.exp-root').replace(/(^|[\s,{}>+~])body(?=[\s,.:\[{>+~])/g, '$1.exp-body');
  css = css.replace(/(-?\d*\.?\d+)(svh|dvh|lvh|vh)\b/g, (m, n) => (parseFloat(n) * window.innerHeight / 100) + 'px');
  css += '\n*,*::before,*::after{animation:none!important;transition:none!important}.exp-body{position:relative}[data-exp-gt]{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;-webkit-text-fill-color:#F50002!important;color:#F50002!important}';
  const clone = document.body.cloneNode(true);
  clone.querySelectorAll('script,noscript,video,#overlay,#tour,#pcard,#sd,#arr,#rail,.exp-ov,.exp-skip,.fab,.fbtab,.sdtab,.arrtab,.btlw,.side-scrim,.toast,.cue').forEach((n) => n.remove());
  clone.querySelectorAll('img[loading]').forEach((n) => n.removeAttribute('loading'));
  const ser = new XMLSerializer(); const inner = Array.from(clone.childNodes).map((n) => ser.serializeToString(n)).join('');
  const rootStyle = (document.documentElement.getAttribute('style') || '').replace(/"/g, '&quot;');
  const attrs = Array.from(document.documentElement.attributes).filter((a) => a.name !== 'style' && a.name !== 'class' && a.name !== 'id').map((a) => `${a.name}="${a.value.replace(/"/g, '&quot;')}"`).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><foreignObject x="0" y="0" width="${W}" height="${H}"><div xmlns="http://www.w3.org/1999/xhtml" class="exp-root" ${attrs} style="${rootStyle};width:${W}px;height:${H}px;overflow:hidden;background:#F5F5F7"><style><![CDATA[${css.replace(/]]>/g, ']] >')}]]></style><div class="exp-body ${document.body.className}" style="width:${W}px;margin:0">${inner}</div></div></foreignObject></svg>`;
  return svg;
}
async function pagePng(W, H, ratio) {
  const svg = pageSvg(W, H);
  const img = new Image(); img.decoding = 'sync';
  await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(new Error('The page could not be drawn as an image')); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
  const cv = document.createElement('canvas'); cv.width = Math.round(W * ratio); cv.height = Math.round(H * ratio); const cx = cv.getContext('2d'); cx.fillStyle = '#F5F5F7'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
  return await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('The image is too large for this browser'))), 'image/png'));
}
async function arrExport() {
  const btn = document.getElementById('arr-exp'); const st = document.getElementById('arr-st'); if (btn) btn.disabled = true;
  const ov = document.createElement('div'); ov.className = 'exp-ov'; ov.setAttribute('role', 'status'); ov.innerHTML = '<div class="exp-b"><span class="exp-sp"></span><strong>Preparing your PNG</strong><small>A long page takes a few seconds.</small></div>'; document.body.appendChild(ov);
  const swaps = [];
  try {
    window.scrollTo(0, 0); $$('.rv,.up').forEach((e) => e.classList.add('in')); await sleep(900);
    /* videos cannot be drawn from another website, so they become a labelled frame */
    $$('video').forEach((v) => { if (v.closest('.exp-ov')) return; const r = v.getBoundingClientRect(); const ph = document.createElement('div'); ph.className = 'exp-vph'; ph.style.cssText = `width:${r.width}px;height:${r.height}px`; ph.innerHTML = `<span>${ic('play', 30)}<b>Video</b></span>`; v.parentNode.insertBefore(ph, v); v.style.display = 'none'; v.classList.add('exp-skip'); swaps.push(() => { ph.remove(); v.style.display = ''; v.classList.remove('exp-skip'); }); });
    /* photos from other websites that cannot be copied into the image show initials instead */
    const ext = $$('img[src^="http"]'); await Promise.all(ext.map(async (img) => { try { const r = await fetch(img.src, { mode: 'cors' }); if (!r.ok) throw new Error('x'); } catch (x) { const s = document.createElement('span'); s.className = 'ph-ini'; s.textContent = img.dataset.ini || ''; img.parentNode.insertBefore(s, img); img.style.display = 'none'; img.classList.add('exp-skip'); swaps.push(() => { s.remove(); img.style.display = ''; img.classList.remove('exp-skip'); }); } }));
    /* words painted with a gradient cannot be drawn in the image, so they take a solid brand red */
    $$('#main *, #hdr *').forEach((e) => { const c = getComputedStyle(e); if ((c.webkitBackgroundClip === 'text' || c.backgroundClip === 'text') && e.textContent.trim()) { e.setAttribute('data-exp-gt', '1'); swaps.push(() => e.removeAttribute('data-exp-gt')); } });
    const W = document.documentElement.clientWidth; const H = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const ratio = Math.max(1, Math.min(2, 15000 / H));
    const blob = await pagePng(W, H, ratio);
    const a = document.createElement('a'); const d = new Date(); a.download = 'EKO_Homepage_' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.png'; a.href = URL.createObjectURL(blob); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    if (st) st.textContent = 'Saved as ' + a.download + ' (' + Math.round(W * ratio) + ' by ' + Math.round(H * ratio) + ' pixels).'; toast('PNG saved');
  } catch (err) { if (st) st.textContent = 'The export did not finish. Please try again, or use another browser.'; toast('Export failed'); console.error('Export failed', err); }
  swaps.forEach((fn) => fn()); ov.remove(); if (btn) btn.disabled = false;
}

/* ---------- init ---------- */
(function init() {
  load(); applyPrefs();
  const b = document.body;
  b.insertAdjacentHTML('afterbegin', '<div id="login" class="login"></div><div id="pv"></div><div class="brandbar" id="brandbar"><a href="#/home" class="bb-in" aria-label="Hindustan Coca-Cola, eKO home"><span class="bb-txt">Hindustan Coca-Cola</span><img class="bb-logo" src="' + LOGO_BLACK + '" alt="Hindustan Coca-Cola"></a></div><div class="ticker" id="ticker"></div><header class="hdr" id="hdr"></header><div class="side-scrim" data-act="side" aria-hidden="true"></div><div class="shell"><aside class="side" id="rail" aria-label="Departments and tools"></aside><main id="main" tabindex="-1"></main></div><footer class="ftr" id="ftr"></footer><div id="overlay"></div><div class="btlw" id="btlw"><button class="btl-tip" data-act="refill">Time for a Refill?</button><button class="btl btl55" id="btl" data-act="refill" aria-label="Page progress: bottle full and closed. Click to go back to the top" title="Back to top"><img class="btl-e" src="' + window.BTL52_EMPTY + '" alt=""><img class="btl-f" id="btlLiq" src="' + window.BTL52_FULL + '" alt=""><span class="btl55-fz" id="btlFz" aria-hidden="true"><i style="--x:54%;--s:5px;--t:2.21s;--d:-2.74s"></i><i style="--x:38%;--s:3px;--t:2.85s;--d:-1.52s"></i><i style="--x:65%;--s:3px;--t:1.57s;--d:-0.97s"></i><i style="--x:31%;--s:2px;--t:2.47s;--d:-1.27s"></i><i style="--x:54%;--s:3px;--t:2.52s;--d:-2.66s"></i><i style="--x:30%;--s:2px;--t:1.46s;--d:-2.81s"></i><i style="--x:64%;--s:2px;--t:2.80s;--d:-1.04s"></i><i style="--x:63%;--s:3px;--t:2.33s;--d:-2.05s"></i><i style="--x:57%;--s:2px;--t:2.59s;--d:-1.46s"></i><i style="--x:43%;--s:4px;--t:3.20s;--d:-3.19s"></i><i style="--x:31%;--s:3px;--t:1.97s;--d:-0.73s"></i><i style="--x:44%;--s:2px;--t:1.53s;--d:-2.45s"></i><i style="--x:51%;--s:2px;--t:2.92s;--d:-1.24s"></i><i style="--x:27%;--s:2px;--t:1.78s;--d:-2.97s"></i><i style="--x:29%;--s:5px;--t:2.08s;--d:-2.27s"></i><i style="--x:52%;--s:2px;--t:2.42s;--d:-0.64s"></i><i style="--x:69%;--s:3px;--t:2.01s;--d:-1.00s"></i><i style="--x:26%;--s:4px;--t:2.76s;--d:-0.38s"></i><i style="--x:41%;--s:2px;--t:1.42s;--d:-1.49s"></i><i style="--x:57%;--s:3px;--t:2.63s;--d:-0.60s"></i><i style="--x:58%;--s:3px;--t:3.17s;--d:-2.46s"></i><i style="--x:52%;--s:4px;--t:1.61s;--d:-1.35s"></i><i style="--x:39%;--s:2px;--t:1.89s;--d:-3.11s"></i><i style="--x:63%;--s:3px;--t:3.20s;--d:-0.06s"></i><i style="--x:37%;--s:4px;--t:3.19s;--d:-1.93s"></i><i style="--x:62%;--s:2px;--t:1.48s;--d:-0.47s"></i><i style="--x:54%;--s:3px;--t:1.42s;--d:-1.95s"></i><i style="--x:44%;--s:4px;--t:1.53s;--d:-0.29s"></i><i style="--x:63%;--s:3px;--t:1.43s;--d:-1.18s"></i><i style="--x:65%;--s:5px;--t:1.63s;--d:-1.88s"></i></span><img class="btl60-cc" src="' + window.CC_CAP + '" alt=""><img class="btl55-cap" id="btlCap" src="' + window.BTL52_CAP + '" alt=""></button></div><div class="dragc" id="dragc" aria-hidden="true">Drag</div><div id="tour"></div>' + fabHtml() + '<div class="toasts" id="toasts" aria-live="polite"></div>');
  renderLogin(); renderTicker(); renderPv(); renderFooter();
  { const bl = $('.bb-logo'); const ok = () => { bl.parentNode.classList.add('has-logo'); }; if (bl) { if (bl.complete && bl.naturalWidth) ok(); else bl.addEventListener('load', ok); } }
  if (location.hash.indexOf('#/') === 0) history.replaceState(null, '', /^#\/?login/.test(location.hash) ? '/home' : ekoUrl(location.hash.slice(1))); else if (location.pathname === '/') history.replaceState(null, '', '/home');
  route();
  measureHdr(); window.addEventListener('resize', measureHdr);
  if (S.route !== 'login') preMaybe(() => onbMaybe(true));
})();




;const QUIZ2 = (() => { const n = QUIZ_BANK.length, sets = Math.floor(n / 3), k = ((QUIZ_WEEK + 1) % sets) * 3; return QUIZ_BANK.slice(k, k + 3).map((x, j) => { const r = (QUIZ_WEEK + j + k + 1) % x.opts.length; const opts = x.opts.slice(r).concat(x.opts.slice(0, r)); return { q: x.q, opts, ans: (x.ans - r + opts.length) % opts.length, why: x.why }; }); })();
function ekoQz2() {
  if (!S.qz2) S.qz2 = { i: 0, score: 0, pick: null, done: false };
  const z = S.qz2, Q2 = QUIZ2, q = Q2[z.i];
  if (z.done) return `<div class="qz-end"><span class="qz-sc">${z.score}<small>/${Q2.length}</small></span><p>${z.score === Q2.length ? 'Perfect score. Well done.' : 'Nice try. Play again to improve your score.'}</p><button class="bt bt-k sm" data-act="qz2Reset">Play again</button></div>`;
  return `<div class="qz-p" aria-label="Question ${z.i + 1} of ${Q2.length}">${Q2.map((x, i) => `<i class="${i < z.i ? 'dn' : i === z.i ? 'on' : ''}"></i>`).join('')}</div><h3>${q.q}</h3><div class="o4" role="group" aria-label="Quiz options">${q.opts.map((o, i) => { const c = z.pick == null ? '' : i === q.ans ? 'ok' : i === z.pick ? 'no' : ''; return `<button class="op ${c}" data-act="qz2Pick" data-v="${i}" data-fk="qy${i}" ${z.pick != null ? 'aria-disabled="true"' : ''}>${c === 'ok' ? ic('check', 18) : c === 'no' ? ic('x', 18) : ''}${o}</button>`; }).join('')}</div><p class="note" aria-live="polite">${z.pick == null ? 'Pick an answer to check it' : (z.pick === q.ans ? 'Correct! ' : 'Not quite. ') + q.why}</p>${z.pick != null ? `<button class="bt bt-k sm" data-act="qz2Next">${z.i >= Q2.length - 1 ? 'See my score' : 'Next question'} ${ic('arrow', 16)}</button>` : ''}`;
}
ACT.qz2Pick = (el) => { if (!S.qz2 || S.qz2.pick != null) return; S.qz2.pick = +el.dataset.v; if (S.qz2.pick === QUIZ2[S.qz2.i].ans) S.qz2.score++; keep(renderMain); };
ACT.qz2Next = () => { if (S.qz2.i >= QUIZ2.length - 1) S.qz2.done = true; else { S.qz2.i++; S.qz2.pick = null; } keep(renderMain); };
ACT.qz2Reset = () => { S.qz2 = { i: 0, score: 0, pick: null, done: false }; keep(renderMain); };


function onbHtml() {
  const o = S.onb, st = Math.min(o.step, 2), N = 3;
  const dots = `<div class="onb-dots" aria-hidden="true">${Array.from({ length: N }, (_, i) => `<i class="${i === st ? 'on' : i < st ? 'dn' : ''}"></i>`).join('')}</div>`;
  const heads = [`Welcome to eKO,<span class="onb2-nm">${EKO_ME.firstH}</span>`, `Add a<span class="onb2-nm">photo</span>`, `Choose your<span class="onb2-nm">language</span>`];
  const bub = [[6, 14, 0, 6], [18, 8, 1.2, 5], [30, 22, 2.6, 7], [44, 10, .4, 5.5], [58, 16, 1.8, 6.5], [70, 7, 3.1, 4.8], [82, 20, .9, 7.2], [92, 11, 2.2, 5.6], [12, 9, 3.6, 6], [50, 6, 4.2, 5], [64, 12, 5, 6.4], [38, 18, 4.6, 7.5]]
    .map((b) => `<i style="--x:${b[0]}%;--s:${b[1]}px;--d:${b[2]}s;--t:${b[3]}s"></i>`).join('');
  let body = '';
  if (st === 0) body = `<div class="onb-f onb-f2"><label>Full name<input class="fld" data-in-txt="name" value="${esc(o.name)}" aria-label="Full name"></label>
    <label>Designation<input class="fld" data-in-txt="desig" value="${esc(o.desig)}" aria-label="Designation"></label>
    <label>Function<select class="fld" data-in-sel="fn" aria-label="Function">${[['isc', 'Integrated Supply Chain'], ['commercial', 'Commercial'], ['enabling', 'Enabling Functions']].map((x) => `<option value="${x[0]}" ${o.fn === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>
    <label>Location<select class="fld" data-in-sel="loc" aria-label="Location">${o.loc ? '' : '<option value="" selected disabled>Choose your location</option>'}${ONB_LOCS.map((x) => `<option ${o.loc === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>`;
  if (st === 1) body = `<p class="muted">A clear face photo helps colleagues find and recognise you. You can add it later.</p>
    <div class="onb-ph"><span class="onb-av ${o.photo ? 'has' : ''}" ${o.photo ? `style="background-image:url(${o.photo})"` : ''}>${o.photo ? '' : EKO_ME.initialsH}</span><label class="btn ghost sm"><input type="file" accept="image/*" data-in-file="photo" class="sr">${ic('plus', 16)} Choose a photo</label></div>`;
  if (st === 2) body = `<p class="muted">${LANGS.length} languages are planned. English and Hindi have sample text here.</p>
    <div class="onb-lg" role="radiogroup" aria-label="Preferred language">${LANGS.map((x) => `<button role="radio" aria-checked="${o.lang === x.id}" data-act="onbLang" data-v="${x.id}"><span class="b ${o.lang === x.id ? 'b-yellow' : 'b-soft'}">${o.lang === x.id ? ic('check', 18) : ic('globe', 18)}</span>${x.name}</button>`).join('')}</div>`;
  const last = st === N - 1;
  return `<div class="scrim"></div><div class="modal onb onb2" role="dialog" aria-modal="true" aria-labelledby="onb2-h"><div class="xo-b onb2-g">
    <aside class="onb2-hero"><span class="onb2-fz" aria-hidden="true">${bub}</span><img class="onb2-cap" src="${CAP_IMG}" alt=""><span class="onb2-k">Step ${st + 1} of ${N}</span><h2 id="onb2-h">${heads[st]}</h2>${dots}</aside>
    <div class="onb2-main">${body}
    <div class="onb-act"><div class="row"><button class="lnk" data-act="onbSkip">Skip</button><button class="lnk" data-act="onbLater">Remind me later</button></div><div class="row">${st > 0 ? `<button class="btn ghost sm" data-act="onbBack">Back</button>` : ''}<button class="btn dark" data-act="${last ? 'onbDone' : 'onbNext'}" id="onb-next">${last ? 'Finish' : 'Continue'} ${ic('arrow', 16)}</button></div></div></div></div></div>`;
}
