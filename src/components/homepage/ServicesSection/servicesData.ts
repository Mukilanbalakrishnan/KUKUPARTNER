export interface ServiceItem {
  id: string;
  titleLines: [string, string?];
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: 'sprout' | 'home' | 'book' | 'users' | 'globe' | 'handshake' | 'sliders' | 'drone' | 'package';
  href: string;
  featured?: boolean;
  imagePosition?: string;
  shapeVariant?: number;
}

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'farm-visits',
    titleLines: ['Farm', 'Visits'],
    title: 'Farm Visits',
    description: 'Step into living orchards, paddy fields, and regenerative homesteads alongside local growers.',
    image: '/photos/image1.webp',
    imageAlt: 'Visitors walking through lush green orchard and farmland',
    icon: 'sprout',
    href: '/farm-visits',
    featured: false,
    imagePosition: 'center center',
    shapeVariant: 0,
  },
  {
    id: 'farm-stays',
    titleLines: ['Farm', 'Stays'],
    title: 'Farm Stays',
    description: 'Wake up in earth-built countryside cottages with seasonal farm-to-table meals.',
    image: '/images/tamil-nadu-farm-stay.webp',
    imageAlt: 'Traditional countryside farm stay cottage surrounded by coconut palms and greenery',
    icon: 'home',
    href: '/farm-stays',
    featured: false,
    imagePosition: 'center center',
    shapeVariant: 1,
  },
  {
    id: 'workshops',
    titleLines: ['Workshops &', 'Learning'],
    title: 'Workshops & Learning',
    description: 'Hands-on field sessions on composting, seed saving, kitchen gardening, and agroforestry.',
    image: '/photos/image3.webp',
    imageAlt: 'Hands-on outdoor farming and soil workshop session',
    icon: 'book',
    href: '/workshops',
    featured: false,
    imagePosition: 'center center',
    shapeVariant: 2,
  },
  {
    id: 'schools-groups',
    titleLines: ['Schools &', 'Groups'],
    title: 'Schools & Groups',
    description: 'Curated outdoor learning programs and nature immersions for students and teams.',
    image: '/photos/image4.webp',
    imageAlt: 'Students and group participants learning together in open farmland',
    icon: 'users',
    href: '/schools-colleges',
    featured: false,
    imagePosition: 'center center',
    shapeVariant: 3,
  },
  {
    id: 'csr-projects',
    titleLines: ['CSR', 'Projects'],
    title: 'CSR Projects',
    description: 'Agriculture-focused sustainability initiatives restoring soil, water resilience, and rural livelihoods.',
    image: '/photos/image5.webp',
    imageAlt: 'Rural agricultural watershed and community sustainability project',
    icon: 'globe',
    href: '/csr-projects',
    featured: false,
    imagePosition: 'center center',
    shapeVariant: 4,
  },
  {
    id: 'become-a-partner',
    titleLines: ['Become a', 'Partner'],
    title: 'Become a Partner',
    description: 'Open your working farm or orchard to thoughtful visitors with field-verified support.',
    image: '/images/partner-farmer.webp',
    imageAlt: 'Local farm partner standing amidst green coffee and plantation crops',
    icon: 'handshake',
    href: '/become-a-partner',
    featured: false,
    imagePosition: 'center 25%',
    shapeVariant: 0,
  },
];
