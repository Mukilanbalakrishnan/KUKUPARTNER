export interface ServiceCta {
  label: string;
  to: string;
}

export interface ServiceScene {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  cta: ServiceCta;
  secondaryCta?: ServiceCta;
  layout: 'left' | 'right' | 'center' | 'bottom';
  bgImage: string;
  midImage: string;
  midX: number;
  midY: number;
  fgImage?: string;
  fgX: number;
  fgY: number;
}

export const SCENE_COUNT = 6;

export const SERVICE_SCENES: readonly ServiceScene[] = [
  {
    id: 'farm-visits',
    eyebrow: '01 / EXPLORE',
    heading: 'Step Into\nReal Farm Life.',
    description:
      'Step beyond paved roads into living, working orchards, paddy fields, and regenerative homesteads tended by seasoned rural stewards. Walk the soil alongside growers, harvest seasonal produce straight from the branch, and see firsthand how traditional water-harvesting and soil-building practices keep these landscapes thriving across every season.',
    cta: { label: 'Explore Farm Visits', to: '/farm-visits' },
    layout: 'left',
    bgImage: '/photos/image1.png',
    midImage: '/photos/image1.png',
    midX: -1.5,
    midY: -0.5,
    fgX: -5,
    fgY: 2,
  },
  {
    id: 'farm-stays',
    eyebrow: '02 / UNWIND',
    heading: 'Wake Up\nCloser to Nature.',
    description:
      'Trade city noise for misty valley mornings, earth-built cottages, and nourishing farm meals prepared with ingredients harvested hours before sunrise. Whether you book a field-verified retreat or a newly listed homestead, every stay invites you to slow down, breathe deeply, and live at the quiet rhythm of the countryside.',
    cta: { label: 'Discover Farm Stays', to: '/farm-stays' },
    layout: 'right',
    bgImage: '/photos/image2.png',
    midImage: '/photos/image2.png',
midX: 0,
midY: 0,
    fgX: 5.5,
    fgY: -1,
  },
  {
    id: 'workshops',
    eyebrow: '03 / LEARN',
    heading: 'Learn.\nPlant.\nGrow.',
    description:
      'Roll up your sleeves in small-group field workshops led by natural farmers, seed keepers, and soil ecologists. From natural composting and heirloom seed saving to kitchen gardening and agroforestry design, each session pairs hands-on outdoor craft with practical knowledge you can carry back to your own home or community.',
    cta: { label: 'Explore Workshops', to: '/workshops' },
    layout: 'left',
    bgImage:
      '/photos/image3.png',
    midImage: '/photos/image3.png',
midX: 0,
midY: 0,
    fgX: 0,
    fgY: 3,
  },
  {
    id: 'schools-groups',
    eyebrow: '04 / CONNECT',
    heading: 'Beyond\nFour Walls.',
    description:
      'Bring students, educators, and workplace teams out into open landscapes where curiosity and collaboration grow naturally. Our curated day immersions and multi-day field programs combine structured ecological learning with shared harvests, outdoor teamwork, and unhurried conversations around the farm table.',
    cta: { label: 'Explore School Experiences', to: '/schools-colleges' },
    secondaryCta: { label: 'Explore Group Experiences', to: '/corporate-groups' },
    layout: 'right',
    bgImage:
      '/photos/image4.png',
    midImage: '/photos/image4.png',
midX: 0,
midY: 0,
    fgX: 4.5,
    fgY: 1,
  },
  {
    id: 'csr-projects',
    eyebrow: '05 / IMPACT',
    heading: 'Growing\nReal Impact.',
    description:
      'Partner with rural farming communities through agriculture-focused CSR initiatives that restore living soil, expand water resilience, and strengthen local livelihoods. Every project connects organizations directly with measurable on-ground stewardship—turning long-term ecological commitment into visible, lasting change across the countryside.',
    cta: { label: 'Explore CSR Projects', to: '/csr-projects' },
    layout: 'right',
    bgImage:
      '/photos/image5.png',
    midImage: '/photos/image5.png',
midX: 0,
midY: 0,
    fgX: -5,
    fgY: -2,
  },
  {
    id: 'become-a-partner',
    eyebrow: '06 / GROW TOGETHER',
    heading: 'Your Land.\nYour Story.',
    description:
      'Open your farm, orchard, or rural homestead to thoughtful travelers, learners, and families who care deeply about where their food comes from. Join a growing community of rural stewards—with transparent field verification, curated guest matching, and dedicated support to share your land and livelihood sustainably.',
    cta: { label: 'Become a Partner', to: '/become-a-partner' },
    layout: 'center',
    bgImage: '/photos/image6.png',
    midImage: '/photos/image6.png',
midX: 0,
midY: 0,
    fgX: -3.5,
    fgY: 2,
  },
];