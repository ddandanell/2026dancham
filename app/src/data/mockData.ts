// ============================================
// DanCham Mock Data — Shared across all pages
// ============================================

export interface Event {
  id: string;
  title: string;
  date: string;
  day: string;
  month: string;
  time: string;
  location: string;
  type: string;
  image: string;
  description: string;
  isPast?: boolean;
}

export interface Member {
  id: string;
  name: string;
  industry: string;
  logo: string;
  description: string;
  website: string;
  since: number;
  employees: string;
  contact: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
  initials: string;
  avatarColor: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  company: string;
  bio: string;
  initials: string;
}

export interface Resource {
  id: string;
  title: string;
  type: string;
  description: string;
  downloadUrl: string;
  date: string;
}

export interface AdvocacyItem {
  id: string;
  title: string;
  status: string;
  description: string;
  date: string;
}

// --- Stats ---
export const stats = [
  { value: 40, suffix: '+', label: 'Years of Connection' },
  { value: 100, suffix: '+', label: 'Member Companies' },
  { value: 30, suffix: '+', label: 'Events Per Year' },
  { value: 12, suffix: '', label: 'Regional Partners' },
];

// --- Events ---
export const upcomingEvents: Event[] = [
  {
    id: 'evt-1',
    title: 'DanCham Business Networking Night',
    date: '2026-02-20',
    day: '20',
    month: 'FEB',
    time: '18:00 - 21:00 WIB',
    location: 'The Ritz-Carlton Jakarta, Pacific Place',
    type: 'Networking',
    image: '/event-networking.jpg',
    description: 'An exclusive evening of networking with Danish and Indonesian business leaders. Expand your connections in a relaxed, elegant setting.',
  },
  {
    id: 'evt-2',
    title: 'Sustainability in Indonesian Business Forum',
    date: '2026-03-12',
    day: '12',
    month: 'MAR',
    time: '09:00 - 15:00 WIB',
    location: 'Menara Mandiri, Jakarta',
    type: 'Professional',
    image: '/event-professional.jpg',
    description: 'Join industry experts as they discuss ESG frameworks, green energy transitions, and sustainable supply chain strategies.',
  },
  {
    id: 'evt-3',
    title: 'Industrial Field Trip to Cikarang Manufacturing Hub',
    date: '2026-03-28',
    day: '28',
    month: 'MAR',
    time: '08:00 - 16:00 WIB',
    location: 'Cikarang, West Java',
    type: 'Field Trip',
    image: '/event-fieldtrip.jpg',
    description: 'A guided tour of leading manufacturing facilities in the Cikarang industrial zone. See how Danish companies operate at scale in Indonesia.',
  },
];

export const pastEvents: Event[] = [
  {
    id: 'evt-p1',
    title: 'DanCham Annual Gala Dinner 2025',
    date: '2025-11-15',
    day: '15',
    month: 'NOV',
    time: '19:00 - 23:00 WIB',
    location: 'Hotel Indonesia Kempinski',
    type: 'Gala',
    image: '/event-networking.jpg',
    description: 'Our flagship annual celebration bringing together 200+ members and partners.',
    isPast: true,
  },
  {
    id: 'evt-p2',
    title: 'Tax & Regulatory Update Seminar',
    date: '2025-10-08',
    day: '08',
    month: 'OCT',
    time: '14:00 - 17:00 WIB',
    location: 'DanCham Office, Jakarta',
    type: 'Seminar',
    image: '/event-professional.jpg',
    description: 'Latest updates on Indonesian tax regulations and compliance requirements.',
    isPast: true,
  },
];

// --- Members ---
export const members: Member[] = [
  {
    id: 'mem-1',
    name: 'Novo Nordisk',
    industry: 'Pharmaceuticals',
    logo: 'Novo Nordisk',
    description: 'Global healthcare company focused on diabetes care, obesity treatment, and rare diseases.',
    website: 'https://www.novonordisk.com',
    since: 1998,
    employees: '50,000+',
    contact: 'jakartainfo@novonordisk.com',
  },
  {
    id: 'mem-2',
    name: 'MAN Energy Solutions',
    industry: 'Energy & Engineering',
    logo: 'MAN Energy',
    description: 'Leading provider of turbomachinery and power solutions for marine and energy industries.',
    website: 'https://www.man-es.com',
    since: 2005,
    employees: '15,000+',
    contact: 'indonesia@man-es.com',
  },
  {
    id: 'mem-3',
    name: 'Ultrabulk',
    industry: 'Shipping & Logistics',
    logo: 'Ultrabulk',
    description: 'Global dry bulk shipping company connecting producers and consumers worldwide.',
    website: 'https://www.ultrabulk.com',
    since: 2001,
    employees: '500+',
    contact: 'jakarta@ultrabulk.com',
  },
  {
    id: 'mem-4',
    name: 'Grundfos Indonesia',
    industry: 'Water Solutions',
    logo: 'Grundfos',
    description: 'World leader in advanced pump solutions and water technologies for a sustainable future.',
    website: 'https://www.grundfos.com',
    since: 1994,
    employees: '20,000+',
    contact: 'indonesia@grundfos.com',
  },
  {
    id: 'mem-5',
    name: 'ISS Indonesia',
    industry: 'Facility Services',
    logo: 'ISS',
    description: 'Leading workplace experience and facility management company worldwide.',
    website: 'https://www.issworld.com',
    since: 1997,
    employees: '350,000+',
    contact: 'indonesia@issworld.com',
  },
  {
    id: 'mem-6',
    name: 'Maersk Indonesia',
    industry: 'Shipping & Logistics',
    logo: 'Maersk',
    description: 'Integrated logistics company connecting global supply chains.',
    website: 'https://www.maersk.com',
    since: 1990,
    employees: '100,000+',
    contact: 'indonesia@maersk.com',
  },
  {
    id: 'mem-7',
    name: 'Danfoss',
    industry: 'Engineering',
    logo: 'Danfoss',
    description: 'Engineering solutions for energy efficiency and sustainable infrastructure.',
    website: 'https://www.danfoss.com',
    since: 2003,
    employees: '28,000+',
    contact: 'indonesia@danfoss.com',
  },
  {
    id: 'mem-8',
    name: 'FLSmidth',
    industry: 'Mining & Cement',
    logo: 'FLSmidth',
    description: 'Leading supplier of equipment and services to the global mining and cement industries.',
    website: 'https://www.flsmidth.com',
    since: 1995,
    employees: '11,000+',
    contact: 'indonesia@flsmidth.com',
  },
  {
    id: 'mem-9',
    name: 'LEGO Indonesia',
    industry: 'Consumer Goods',
    logo: 'LEGO',
    description: 'World-famous Danish toy manufacturer inspiring children through creative play.',
    website: 'https://www.lego.com',
    since: 2010,
    employees: '20,000+',
    contact: 'indonesia@lego.com',
  },
  {
    id: 'mem-10',
    name: 'Carlsberg Indonesia',
    industry: 'Beverages',
    logo: 'Carlsberg',
    description: 'International brewery group with strong local presence in Indonesia.',
    website: 'https://www.carlsberg.com',
    since: 2007,
    employees: '40,000+',
    contact: 'indonesia@carlsberg.com',
  },
  {
    id: 'mem-11',
    name: 'Vestas Asia Pacific',
    industry: 'Renewable Energy',
    logo: 'Vestas',
    description: 'Global leader in sustainable energy solutions, designing and manufacturing wind turbines.',
    website: 'https://www.vestas.com',
    since: 2008,
    employees: '29,000+',
    contact: 'asiapacific@vestas.com',
  },
  {
    id: 'mem-12',
    name: 'Haldor Topsoe',
    industry: 'Chemicals & Energy',
    logo: 'Topsoe',
    description: 'Leading provider of catalysts and technology for the energy and chemical industries.',
    website: 'https://www.topsoe.com',
    since: 2012,
    employees: '2,000+',
    contact: 'indonesia@topsoe.com',
  },
];

// --- Testimonials ---
export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'The networking events alone have generated more qualified leads than any other channel. DanCham is where real business happens.',
    author: 'Anna Christiansen',
    title: 'VP Asia-Pacific',
    company: 'Novo Nordisk',
    initials: 'AC',
    avatarColor: '#C41E3A',
  },
  {
    id: 'test-2',
    quote: "DanCham's advocacy on regulatory matters has saved us months of bureaucratic navigation. Their connections are invaluable.",
    author: 'Budi Santoso',
    title: 'Director',
    company: 'MAN Energy Solutions',
    initials: 'BS',
    avatarColor: '#3A4F6A',
  },
  {
    id: 'test-3',
    quote: "Being part of this community gives us credibility and access we couldn't buy elsewhere. DanCham opens doors.",
    author: 'Maria Hansen',
    title: 'CEO',
    company: 'Ultrabulk Indonesia',
    initials: 'MH',
    avatarColor: '#C9A96E',
  },
  {
    id: 'test-4',
    quote: 'The knowledge sharing sessions are world-class. We learn something new every month that directly impacts our strategy.',
    author: 'Adi Wijaya',
    title: 'Country Manager',
    company: 'ISS Indonesia',
    initials: 'AW',
    avatarColor: '#0F1F3C',
  },
];

// --- News Articles ---
export const newsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Danish Investment in Indonesia Reaches Record High in 2025',
    excerpt: 'Danish companies invested over $2.3 billion in Indonesia last year, marking a 45% increase from the previous year.',
    date: '2026-01-15',
    category: 'Market Analysis',
    image: '/hero-bg.jpg',
    readTime: '5 min read',
  },
  {
    id: 'news-2',
    title: 'DanCham Welcomes 12 New Members in Q4 2025',
    excerpt: 'The chamber continues its growth trajectory with new members spanning technology, renewable energy, and consumer goods.',
    date: '2026-01-08',
    category: 'Chamber News',
    image: '/member-spotlight.jpg',
    readTime: '3 min read',
  },
  {
    id: 'news-3',
    title: 'New Double Taxation Agreement Benefits Danish Companies',
    excerpt: 'The updated Indonesia-Denmark tax treaty brings significant advantages for cross-border business operations.',
    date: '2025-12-20',
    category: 'Policy Update',
    image: '/event-professional.jpg',
    readTime: '7 min read',
  },
  {
    id: 'news-4',
    title: 'Sustainability Report: Green Business Practices Across the Chamber',
    excerpt: 'A comprehensive look at how DanCham members are leading the way in sustainable business practices.',
    date: '2025-12-10',
    category: 'Sustainability',
    image: '/event-fieldtrip.jpg',
    readTime: '6 min read',
  },
];

// --- Board Members ---
export const boardMembers: BoardMember[] = [
  {
    id: 'board-1',
    name: 'Henrik Larsen',
    role: 'Chairman',
    company: 'Grundfos Indonesia',
    bio: '25 years of experience in the Asia-Pacific water solutions industry.',
    initials: 'HL',
  },
  {
    id: 'board-2',
    name: 'Ahmad Rizaldi',
    role: 'Vice Chairman',
    company: 'MAN Energy Solutions',
    bio: 'Leading energy infrastructure development across Southeast Asia.',
    initials: 'AR',
  },
  {
    id: 'board-3',
    name: 'Katrine Mikkelsen',
    role: 'Secretary',
    company: 'Novo Nordisk',
    bio: 'Healthcare industry veteran with deep roots in the Indonesian market.',
    initials: 'KM',
  },
  {
    id: 'board-4',
    name: 'Erik Bjornsson',
    role: 'Treasurer',
    company: 'Ultrabulk',
    bio: 'Shipping and logistics expert with extensive financial management experience.',
    initials: 'EB',
  },
];

// --- Resources ---
export const resources: Resource[] = [
  {
    id: 'res-1',
    title: 'Doing Business in Indonesia 2026',
    type: 'Guide',
    description: 'Comprehensive guide covering legal frameworks, taxation, labor laws, and market entry strategies.',
    downloadUrl: '#',
    date: '2026-01-01',
  },
  {
    id: 'res-2',
    title: 'DanCham Quarterly Newsletter Q4 2025',
    type: 'Newsletter',
    description: 'Member highlights, upcoming events, policy updates, and market insights.',
    downloadUrl: '#',
    date: '2025-12-15',
  },
  {
    id: 'res-3',
    title: 'Indonesia-Denmark Trade Report 2025',
    type: 'Report',
    description: 'In-depth analysis of bilateral trade flows, investment trends, and sectoral opportunities.',
    downloadUrl: '#',
    date: '2025-11-20',
  },
  {
    id: 'res-4',
    title: 'Regulatory Update: New Omnibus Law Provisions',
    type: 'Policy Brief',
    description: 'Key changes affecting foreign investment and business operations in Indonesia.',
    downloadUrl: '#',
    date: '2025-10-05',
  },
];

// --- Advocacy Items ---
export const advocacyItems: AdvocacyItem[] = [
  {
    id: 'adv-1',
    title: 'Double Taxation Treaty Modernization',
    status: 'Active',
    description: 'Working with both governments to update tax treaty provisions for modern business practices.',
    date: '2026-01-10',
  },
  {
    id: 'adv-2',
    title: 'Green Energy Transition Framework',
    status: 'In Progress',
    description: 'Advocating for policies that support renewable energy investment by Danish companies.',
    date: '2025-12-01',
  },
  {
    id: 'adv-3',
    title: 'Ease of Business Licensing Reform',
    status: 'Under Review',
    description: 'Proposing streamlined licensing procedures for manufacturing sector investments.',
    date: '2025-11-15',
  },
];

// --- Partner Logos for Logo Wall ---
export const partnerLogos = [
  'Novo Nordisk',
  'MAN Energy',
  'Ultrabulk',
  'Grundfos',
  'ISS Indonesia',
  'Maersk',
  'Danfoss',
  'FLSmidth',
  'LEGO',
  'Carlsberg',
  'Vestas',
  'Haldor Topsoe',
];
