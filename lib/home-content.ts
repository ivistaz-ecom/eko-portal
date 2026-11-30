/**
 * Home page content, taken from the approved design (Home_v107.html).
 * The backend has no content APIs yet, so these lists are static. Swap them
 * for API data when news, events and people endpoints exist.
 */
export type EventKind = 'holiday' | 'training' | 'campaign' | 'event' | 'erg';
export type HomeEvent = { d: string; t: string; k: EventKind; time: string; place?: string };

export const EVENTS: HomeEvent[] = [
  {
    "d": "2026-10-02",
    "t": "Gandhi Jayanti",
    "k": "holiday",
    "time": "All day"
  },
  {
    "d": "2026-10-14",
    "t": "Safety refresher session",
    "k": "training",
    "time": "10:00 AM",
    "place": "Online"
  },
  {
    "d": "2026-10-14",
    "t": "Bengaluru plant safety walk",
    "k": "training",
    "time": "9:00 AM",
    "place": "Bengaluru plant"
  },
  {
    "d": "2026-10-15",
    "t": "Book Club meetup",
    "k": "erg",
    "time": "5:30 PM",
    "place": "Cafeteria"
  },
  {
    "d": "2026-10-16",
    "t": "Campaign launch briefing",
    "k": "campaign",
    "time": "11:00 AM",
    "place": "Online"
  },
  {
    "d": "2026-10-20",
    "t": "Dussehra",
    "k": "holiday",
    "time": "All day"
  },
  {
    "d": "2026-10-22",
    "t": "Q3 Town-hall — live & on eKO",
    "k": "event",
    "time": "4:00 PM",
    "place": "All plants, and live on eKO"
  },
  {
    "d": "2026-10-26",
    "t": "Festival of Sharing — donation drive",
    "k": "erg",
    "time": "All week",
    "place": "Corporate and plants"
  },
  {
    "d": "2026-10-27",
    "t": "Digital skills workshop",
    "k": "training",
    "time": "2:00 PM",
    "place": "Online"
  },
  {
    "d": "2026-10-30",
    "t": "Inclusion campaign, Disabilities are diverse",
    "k": "campaign",
    "time": "All day",
    "place": "Everywhere"
  },
  {
    "d": "2026-11-05",
    "t": "Green Team plantation drive",
    "k": "erg",
    "time": "8:00 AM",
    "place": "Plant site"
  },
  {
    "d": "2026-11-08",
    "t": "Diwali",
    "k": "holiday",
    "time": "All day"
  },
  {
    "d": "2026-11-12",
    "t": "Compliance training, new joiners",
    "k": "training",
    "time": "11:00 AM",
    "place": "Online"
  },
  {
    "d": "2026-11-24",
    "t": "Guru Nanak Jayanti",
    "k": "holiday",
    "time": "All day"
  },
  {
    "d": "2026-12-25",
    "t": "Christmas",
    "k": "holiday",
    "time": "All day"
  }
];

export const EV_KIND: Record<EventKind, [label: string, badge: string, color: string]> = {
  holiday: ['Holiday', 'b-red', 'var(--red)'],
  training: ['Training', 'b-yellow', 'var(--yellow)'],
  campaign: ['Campaign', 'b-orange', 'var(--orange)'],
  event: ['Event', 'b-blue', 'var(--blue)'],
  erg: ['Community', 'b-green', 'var(--green)'],
};

export type Leader = { id: string; n: string; dept: string; desig: string; f: string; ini: string; src?: string; li: string };
export const LEADERS: Leader[] = [
  {
    "id": "ceo",
    "n": "Hemant Rupani",
    "dept": "Executive Leadership",
    "desig": "Chief Executive Officer",
    "f": "all",
    "ini": "HR",
    "li": "https://in.linkedin.com/in/hemant-rupani-16018b53"
  },
  {
    "id": "cfo",
    "n": "Harsh Bhutani",
    "dept": "Finance",
    "desig": "Chief Financial Officer",
    "f": "enabling",
    "ini": "HB",
    "src": "https://www.hccb.in/images/hccb_leaders_new/New_3/Harsh_new_2.jpeg",
    "li": "https://www.linkedin.com/in/harsh-bhutani-a0b2518/"
  },
  {
    "id": "csco",
    "n": "Avinash Kant Kumar",
    "dept": "Integrated Supply Chain",
    "desig": "Head of Integrated Supply Chain",
    "f": "isc",
    "ini": "AK",
    "src": "https://www.hccb.in/images/hccb_leaders_new/avinash-crop1.jpg",
    "li": "http://in.linkedin.com/in/avinash-kant-kumar-6768335"
  },
  {
    "id": "cco",
    "n": "Vinay Nair",
    "dept": "Commercial",
    "desig": "Chief Commercial Officer",
    "f": "commercial",
    "ini": "VN",
    "src": "https://www.hccb.in/images/vinay_nair_2026.jpg",
    "li": "http://in.linkedin.com/in/vinay-nair-1b82874"
  },
  {
    "id": "chro",
    "n": "Ritesh Pratap Singh",
    "dept": "Human Resources",
    "desig": "Chief Human Resources Officer",
    "f": "enabling",
    "ini": "RS",
    "src": "https://www.hccb.in/images/hccb_leaders_new/Ritesh-Pratap-Singh.jpeg",
    "li": "http://in.linkedin.com/in/ritesh-pratap-singh-9532378"
  },
  {
    "id": "cdo",
    "n": "Yoginder Singh Grewal",
    "dept": "Digital",
    "desig": "Chief Information Officer",
    "f": "enabling",
    "ini": "YG",
    "src": "https://www.hccb.in/images/_RRR1314-min.jpg",
    "li": "https://www.linkedin.com/in/yoginder/"
  },
  {
    "id": "gc",
    "n": "Pooja Bedi",
    "dept": "Legal",
    "desig": "General Counsel & Company Secretary",
    "f": "enabling",
    "ini": "PB",
    "src": "https://www.hccb.in/images/hccb_leaders_new/Pooja-Bedi-General-Counsel--Company-Secretary-HCCB.png",
    "li": "https://www.linkedin.com/in/poojabedi/"
  },
  {
    "id": "pac",
    "n": "Himanshu Priyadarshi",
    "dept": "Public Affairs, Communications and Sustainability",
    "desig": "Chief Public Affairs, Communications and Sustainability Officer",
    "f": "enabling",
    "ini": "HP",
    "src": "https://www.hccb.in/images/hccb_leaders_new/New_3/Himanshu_new_2.jpeg",
    "li": "https://www.linkedin.com/in/himanshupriyadarshi/"
  },
  {
    "id": "strat",
    "n": "Sunaina Dhanuka",
    "dept": "Strategy",
    "desig": "Head of Strategy",
    "f": "enabling",
    "ini": "SD",
    "src": "https://www.hccb.in/images/hccb_leaders_new/sunaina_dhanuka.png",
    "li": "https://www.linkedin.com/in/sunaina-dhanuka-0502172/"
  },
  {
    "id": "cgs",
    "n": "Girish Sivaraman",
    "dept": "Commercial",
    "desig": "Vice President, Commercial Transformation",
    "f": "commercial",
    "ini": "GS",
    "src": "https://www.hccb.in/images/girish-sivaraman-2026.jpg",
    "li": "https://www.linkedin.com/in/girish-sivaraman-3ab9a7185/"
  }
];

export const FUNCTIONS = [
  { f: 'isc', t: 'Integrated Supply Chain', d: 'Factories, procurement and operations', c: '#F50002' },
  { f: 'commercial', t: 'Commercial', d: 'Commercial and Modern Trade', c: '#FD6310' },
  { f: 'enabling', t: 'Enabling Functions', d: 'Legal, PACs, Finance, HR and Digital', c: '#6BCE7F' },
];

export const POLL = { q: "How useful was last week's town-hall?", opts: ['Very useful', 'Somewhat useful', 'Not useful'], base: [118, 64, 18] };

export const QUIZ = [
  { q: 'What does HCC stand for?', opts: ['Hindustan Coca-Cola', 'Hindustan Cola Company', 'Hindustan Cooling Centre'], ans: 0, why: 'HCC is Hindustan Coca-Cola.' },
  { q: 'In which year was HCC established?', opts: ['1985', '1997', '2005'], ans: 1, why: 'HCC was established on 14 February 1997, in Bengaluru.' },
  { q: 'Which of these is one of the four Thrive pillars?', opts: ['Growth', 'Discounts', 'Inventory'], ans: 0, why: 'The four Thrive pillars are Growth, Belongingness, Wellbeing and Impact.' },
];

export const MEM_BRANDS: Record<string, [bg: string, fg: string]> = {
  'Coca-Cola': ['#F50002', '#FFFFFF'], 'Thums Up': ['#343434', '#FFFFFF'], Sprite: ['#6BCE7F', '#FFFFFF'], Fanta: ['#E48040', '#FFFFFF'],
  Limca: ['#6BCE7F', '#343434'], Maaza: ['#F49900', '#343434'], Kinley: ['#343434', '#FFFFFF'], Schweppes: ['#D7B959', '#1A1A1A'],
  'Minute Maid': ['#E48040', '#FFFFFF'], Charged: ['#141414', '#D7B959'], Rimzim: ['#F50002', '#FFFFFF'], smartwater: ['#343434', '#FFFFFF'],
};
