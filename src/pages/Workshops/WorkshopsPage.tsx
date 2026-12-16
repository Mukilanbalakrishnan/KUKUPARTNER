import { ArrowRight, Calendar, ChevronLeft, ChevronRight, GraduationCap, Infinity as InfinityIcon, Leaf, MapPin, Play, Sprout, Users } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getWorkshops } from '../../services/api';
import type { Workshop } from '../../types';

interface FeaturedCardItem {
  slug: string;
  title: string;
  duration: string;
  capacity: string;
  price: string;
  unit: string;
  image: string;
  badge?: string;
}

const FEATURED_FALLBACKS: FeaturedCardItem[] = [
  {
    slug: 'regenerative-composting-kitchen-garden-craft',
    title: 'Regenerative Composting & Kitchen Garden Craft',
    duration: '6 Hours (1 Day)',
    capacity: 'Up to 16 Participants',
    price: '₹2,400',
    unit: '/ participant',
    image:
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80',
    badge: 'Most Popular',
  },
  {
    slug: 'agroforestry-pollinator-design-intensive',
    title: 'Shade Agroforestry & Native Pollinator Design',
    duration: '2 Days (Weekend)',
    capacity: 'Up to 12 Participants',
    price: '₹4,200',
    unit: '/ participant',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'regenerative-composting-kitchen-garden-craft',
    title: 'Natural Building with Local Materials',
    duration: '3 Days (Hands-on)',
    capacity: 'Up to 10 Participants',
    price: '₹5,800',
    unit: '/ participant',
    image: '/images/tamil-nadu-farm-stay.webp',
  },
];

const WHY_LEARN_BENEFITS = [
  {
    icon: Sprout,
    title: 'Learn by Doing',
    desc: 'Field-based, hands-on sessions.',
  },
  {
    icon: Users,
    title: 'Expert Guidance',
    desc: 'Practitioners with real experience.',
  },
  {
    icon: InfinityIcon,
    title: 'Long-term Impact',
    desc: 'Skills for your home, farm or community.',
  },
  {
    icon: Leaf,
    title: 'Supportive Community',
    desc: 'A growing network of nature-minded learners.',
  },
] as const;

const JOIN_PROCESS_STEPS = [
  {
    num: '01',
    title: 'Choose a Programme',
    desc: 'Browse upcoming workshops and pick your interest.',
  },
  {
    num: '02',
    title: 'Share Your Details',
    desc: 'Tell us your preferred dates, group size, and needs.',
  },
  {
    num: '03',
    title: 'Get Confirmation',
    desc: 'Our team will confirm availability and share all details.',
  },
] as const;

const WORKSHOP_STATS = [
  { icon: Sprout, value: '15+', label: 'Hands-on Programmes' },
  { icon: Users, value: '50+', label: 'Expert Facilitators' },
  { icon: GraduationCap, value: '1,200+', label: 'Learners Trained' },
  { icon: MapPin, value: '4', label: 'Ecological Regions' },
] as const;

const LEARNING_PATHS = [
  {
    id: 'regenerative-farming',
    label: 'Regenerative Farming',
    image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=400&q=80',
    alt: 'Hands holding soil with a young seedling',
    objectPosition: 'center',
  },
  {
    id: 'composting-soil-health',
    label: 'Composting & Soil Health',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=400&q=80',
    alt: 'Rich organic compost and fertile soil',
    objectPosition: 'center',
  },
  {
    id: 'agroforestry-tree-systems',
    label: 'Agroforestry & Tree Systems',
    image: '/images/hero-sunrise-forest.webp',
    alt: 'Lush green agricultural trees',
    objectPosition: 'center',
  },
  {
    id: 'native-seeds-biodiversity',
    label: 'Native Seeds & Biodiversity',
    image: '/images/farm-dairy-orchard.webp',
    alt: 'Diverse native farm crops and trees',
    objectPosition: 'center',
  },
  {
    id: 'home-food-systems',
    label: 'Home Food Systems',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80',
    alt: 'Fresh colorful organic vegetables',
    objectPosition: 'center',
  },
  {
    id: 'water-soil-conservation',
    label: 'Water & Soil Conservation',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&q=80',
    alt: 'Fresh green leaves and garden hydration',
    objectPosition: 'center',
  },
  {
    id: 'eco-building-natural-living',
    label: 'Eco-building & Natural Living',
    image: '/images/tamil-nadu-farm-stay.webp',
    alt: 'Traditional natural stone and terracotta farm cottage',
    objectPosition: 'center',
  },
  {
    id: 'for-schools-groups',
    label: 'For Schools & Groups',
    image: '/photos/image3.webp',
    alt: 'Students learning together on a farm',
    objectPosition: '82% 35%',
  },
] as const;

export function WorkshopsPage() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [activePath, setActivePath] = useState<string>('regenerative-farming');
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [loadError, setLoadError] = useState(false);

  const featuredCards = useMemo<FeaturedCardItem[]>(() => {
    const mapped = workshops.map((ws, i) => {
      const rawFee = ws.indicativeFee.trim();
      const feeParts = rawFee.split('/');
      const cleanPrice = feeParts[0].replace(/\s*per\s+participant\s*$/i, '').trim();
      return {
        slug: ws.slug,
        title: ws.title,
        duration: ws.duration,
        capacity: ws.capacity,
        price: cleanPrice,
        unit: feeParts[1] ? `/ ${feeParts[1].trim()}` : '/ participant',
        image: ws.coverImage,
        badge: i === 0 ? 'Most Popular' : undefined,
      };
    });
    if (mapped.length >= 3) return mapped;
    const needed = FEATURED_FALLBACKS.slice(mapped.length);
    return [...mapped, ...needed];
  }, [workshops]);

  const orderedCarouselCards = useMemo(() => {
    if (featuredCards.length === 0) return [];
    return featuredCards.map(
      (_, i) => featuredCards[(i + carouselIdx) % featuredCards.length]
    );
  }, [featuredCards, carouselIdx]);

  useEffect(() => {
    let active = true;
    void getWorkshops()
      .then((data) => {
        if (active) setWorkshops(data);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Workshops & Learning Hero */}
      <section className="relative mt-[60px] flex min-h-[520px] flex-col justify-between overflow-hidden bg-[#062D23] text-white">
        {/* Bright lush tropical forest background (scale-105 crops baked-in dark JPEG edge) */}
        <img
          src="/images/hero-sunrise-forest.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full scale-105 object-cover object-center opacity-75"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#062D23]/95 via-[#062D23]/60 to-[#062D23]/20"
          aria-hidden="true"
        />

        {/* Botanical decorations */}
        <img
          src="/images/botanical/climbing-vine.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-0 z-[2] hidden h-[195px] w-[135px] select-none object-contain object-top opacity-85 sm:block"
        />
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[46%] -left-4 z-[2] hidden h-[110px] w-[100px] rotate-45 select-none object-contain opacity-90 lg:block"
        />
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[40%] left-[42%] z-[4] hidden h-[110px] w-[96px] -rotate-12 select-none object-contain opacity-95 lg:block"
        />
        <img
          src="/images/botanical/monstera-palm-right.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-1 bottom-20 z-[4] hidden h-[165px] w-[165px] select-none object-contain opacity-95 lg:block"
        />
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-3 z-[6] hidden h-[165px] w-[130px] rotate-12 select-none object-contain sm:block"
        />

        {/* Main 2-column content */}
        <div className="relative z-[3] mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-6 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[0.42fr_0.58fr] lg:pt-8 lg:pb-24">
          {/* Left Content */}
          <div className="max-w-[490px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-medium text-[#F8F7F0] backdrop-blur-md">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E4F5B9] text-[#103D28]">
                <Play size={8} fill="currentColor" aria-hidden="true" />
              </span>
              <span>Workshops &amp; Learning</span>
            </span>

            <h1 className="mt-4 font-serif text-[42px] leading-[1.04] font-medium tracking-tight text-white sm:text-[54px] lg:text-[58px]">
              Learn by <em className="font-normal italic text-[#F4F8E6]">Doing</em>
              <br />
              Grow with <em className="font-normal italic text-[#F4F8E6]">Nature</em>
            </h1>

            <p className="mt-3 max-w-[410px] text-[15px] leading-relaxed text-[#F2F7F2]/92">
              Immersive, field-based workshops that build practical skills in
              regenerative farming, soil health, and sustainable living.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3.5">
              <a
                href="#programmes"
                style={{ backgroundColor: '#E4F5B9', color: '#103D28' }}
                className="inline-flex h-[46px] items-center gap-2 rounded-full px-6 text-sm font-bold shadow-lg transition hover:brightness-95"
              >
                <span>Explore Programmes</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                href="#programmes"
                style={{ color: '#FFFFFF' }}
                className="inline-flex h-[46px] items-center gap-2.5 rounded-full border border-white/60 bg-black/15 px-5 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/15"
              >
                <span>How It Works</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/75">
                  <Play size={9} fill="currentColor" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Organic Blob Image — shifted left to crop baked dark fade completely */}
          <div className="relative flex items-center justify-end">
            <svg
              viewBox="0 0 740 430"
              className="block h-auto w-full max-w-[730px] overflow-visible"
              role="img"
              aria-label="Experienced Indian agricultural mentor teaching young adults about soil and composting"
            >
              <defs>
                <clipPath id="workshopOrganicBlob">
                  <path d="M98,84 C156,24 252,32 332,16 C428,-2 536,-4 624,38 C698,74 732,158 708,242 C686,318 618,376 524,394 C432,412 356,372 252,390 C156,406 68,386 28,318 C-6,260 12,188 42,138 C62,106 74,108 98,84 Z" />
                </clipPath>
              </defs>

              <image
                href="/photos/image3.webp"
                x="-510"
                y="-15"
                width="1270"
                height="460"
                preserveAspectRatio="xMaxYMid slice"
                clipPath="url(#workshopOrganicBlob)"
              />

              {/* Thin 3.5px ivory outline following exact organic silhouette */}
              <path
                d="M98,84 C156,24 252,32 332,16 C428,-2 536,-4 624,38 C698,74 732,158 708,242 C686,318 618,376 524,394 C432,412 356,372 252,390 C156,406 68,386 28,318 C-6,260 12,188 42,138 C62,106 74,108 98,84 Z"
                fill="none"
                stroke="#F8F7F0"
                strokeWidth="3.5"
              />
            </svg>
          </div>
        </div>

        {/* Floating Ivory Pill Statistics Bar overlapping lower edge of organic photo */}
        <div className="relative z-[5] mx-auto -mt-[86px] mb-2 w-full max-w-[1240px] px-5 sm:px-8 lg:flex lg:justify-end">
          <div className="grid grid-cols-2 gap-4 rounded-[28px] border border-[#1B241D]/8 bg-[#F8F7F0] px-5 py-3.5 shadow-[0_14px_34px_-12px_rgba(6,45,35,0.25)] sm:flex sm:flex-wrap sm:items-center sm:gap-0 sm:rounded-full sm:px-6">
            {WORKSHOP_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-3 sm:px-5 ${
                    idx > 0 ? 'sm:border-l sm:border-[#1B241D]/12' : 'sm:pl-1'
                  } ${idx === WORKSHOP_STATS.length - 1 ? 'sm:pr-1' : ''}`}
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCF2CE] text-[#103D28]">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[16px] font-bold text-[#062D23] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="whitespace-nowrap text-[11px] font-medium text-[#525e54]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Prominent layered asymmetric organic bottom waves */}
        <div className="pointer-events-none relative z-[2] -mt-6 w-full overflow-hidden leading-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 130"
            preserveAspectRatio="none"
            className="block h-[90px] w-full sm:h-[115px]"
          >
            <path
              d="M0,48 C220,0 440,104 760,72 C1040,42 1240,0 1440,38 L1440,130 L0,130 Z"
              fill="#1E4A36"
              fillOpacity="0.9"
            />
            <path
              d="M0,70 C250,18 520,118 820,86 C1080,58 1280,18 1440,60 L1440,130 L0,130 Z"
              fill="#DCE8C9"
              fillOpacity="0.28"
            />
            <path
              d="M0,38 C200,8 380,116 740,106 C1060,96 1250,24 1440,74 L1440,130 L0,130 Z"
              fill="#F8F7F0"
            />
          </svg>
        </div>
      </section>

      {/* Explore Learning Paths */}
      <section className="relative overflow-x-clip bg-[#F8F7EF] px-5 pt-7 pb-9 sm:px-8">
        {/* Botanical decorations */}
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-4 z-0 hidden h-[140px] w-[140px] rotate-45 select-none object-contain opacity-90 mix-blend-multiply sm:block"
        />
        <img
          src="/images/botanical/watercolor-foliage.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 z-0 hidden h-[180px] w-[340px] select-none object-contain object-right-top opacity-[0.14] mix-blend-multiply sm:block"
        />
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-2 z-0 hidden h-[125px] w-[90px] -rotate-12 select-none object-contain opacity-85 mix-blend-multiply lg:block"
        />

        <div className="relative z-[1] mx-auto max-w-[1320px]">
          <div className="mb-6">
            <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
              <span>EXPLORE LEARNING PATHS</span>
            </div>
            <h2 className="font-serif text-[30px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
              Choose What You Want to Learn
            </h2>
          </div>

          <div className="relative lg:overflow-visible">
            {/* Gently curved sage-green connecting path behind all 8 circles */}
            <svg
              viewBox="0 0 1320 120"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-[18px] right-0 left-0 z-0 hidden h-[100px] w-full lg:block"
              aria-hidden="true"
            >
              <path
                d="M70,58 C170,22 250,92 340,58 C430,24 520,94 610,60 C700,26 790,92 880,58 C970,24 1060,92 1150,58 C1200,40 1235,50 1255,58"
                fill="none"
                stroke="#B9C99A"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Tiny botanical leaf accents along the connecting curve */}
              <ellipse cx="222" cy="57" rx="7" ry="3.2" fill="#89AD60" transform="rotate(-28 222 57)" />
              <ellipse cx="556" cy="58" rx="7" ry="3.2" fill="#89AD60" transform="rotate(24 556 58)" />
              <ellipse cx="920" cy="57" rx="7" ry="3.2" fill="#89AD60" transform="rotate(-22 920 57)" />
              <ellipse cx="1115" cy="60" rx="7" ry="3.2" fill="#89AD60" transform="rotate(26 1115 60)" />
            </svg>

            <div className="relative z-[1] grid grid-cols-2 items-start gap-x-2.5 gap-y-3 min-[360px]:grid-cols-3 lg:flex lg:items-center lg:justify-between lg:gap-2">
              {LEARNING_PATHS.map((path) => {
                const isActive = activePath === path.id;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => setActivePath(path.id)}
                    aria-pressed={isActive}
                    className={`group mx-auto flex w-full max-w-[126px] cursor-pointer flex-col items-center justify-center border-0 text-center transition-all duration-300 lg:mx-0 lg:shrink-0 ${
                      isActive
                        ? 'min-h-[150px] rounded-[28px] bg-[#DDF2B5] px-2 py-3 shadow-[0_12px_28px_-10px_rgba(16,61,40,0.22)] lg:min-h-[180px] lg:w-[140px] lg:max-w-none lg:rounded-[70px] lg:px-3 lg:py-4'
                        : 'min-h-[144px] bg-transparent px-1 py-2 hover:-translate-y-0.5 lg:min-h-[164px] lg:w-[124px] lg:max-w-none'
                    }`}
                  >
                    <div
                      className={`aspect-square shrink-0 overflow-hidden rounded-full border-2 border-[#F8F7EF] shadow-[0_6px_16px_-4px_rgba(16,61,40,0.2)] transition-transform duration-300 group-hover:scale-105 ${
                        isActive
                          ? 'h-[80px] w-[80px] min-[375px]:h-[86px] min-[375px]:w-[86px] lg:h-[100px] lg:w-[100px]'
                          : 'h-[74px] w-[74px] min-[375px]:h-[80px] min-[375px]:w-[80px] lg:h-[90px] lg:w-[90px]'
                      }`}
                    >
                      <img
                        src={path.image}
                        alt={path.alt}
                        className="h-full w-full object-cover"
                        style={{ objectPosition: path.objectPosition }}
                      />
                    </div>
                    <span
                      className={`mt-2 max-w-[116px] text-[12px] leading-snug font-semibold sm:text-[12.5px] lg:mt-2.5 lg:text-[13px] ${
                        isActive ? 'text-[#062D23]' : 'text-[#1B241D]'
                      }`}
                    >
                      {path.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programmes Carousel Section */}
      <section
        id="programmes"
        className="relative overflow-x-clip bg-[#F8F6ED] px-5 py-10 sm:px-8 lg:py-12"
      >
        {/* Subtle bottom-left olive/sage rolling hills panoramic illustration */}
        <svg
          viewBox="0 0 460 110"
          className="pointer-events-none absolute bottom-0 left-0 z-0 hidden h-auto w-[410px] select-none opacity-85 lg:block"
          aria-hidden="true"
        >
          <path d="M0,110 L0,68 C65,42 130,38 205,62 C265,80 345,48 420,92 L460,110 Z" fill="#C9D3B2" fillOpacity="0.45" />
          <path d="M0,110 L0,82 C70,58 145,86 225,52 C290,26 355,66 435,110 Z" fill="#A4B485" fillOpacity="0.4" />
          <path d="M0,110 L0,92 C95,70 190,94 290,74 C355,62 405,88 450,110 Z" fill="#829663" fillOpacity="0.35" />
          <circle cx="52" cy="74" r="14" fill="#6E854E" fillOpacity="0.55" />
          <rect x="50" y="84" width="4" height="14" fill="#5D6F42" fillOpacity="0.5" />
          <circle cx="148" cy="80" r="10" fill="#7D945C" fillOpacity="0.5" />
          <circle cx="236" cy="76" r="12" fill="#6E854E" fillOpacity="0.45" />
        </svg>
        {/* Small bottom-right botanical branch */}
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-4 z-0 hidden h-[120px] w-[120px] -rotate-12 select-none object-contain opacity-85 mix-blend-multiply lg:block"
        />

        <div className="relative z-[1] mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.25fr_0.75fr] lg:gap-10">
          {/* Left Intro Column (25%) + Mobile Botanical Illustration */}
          <div className="relative flex items-center justify-between gap-2 lg:block">
            <div className="relative z-[1]">
              <div className="mb-2 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                <span>FEATURED PROGRAMMES</span>
              </div>
              <h2 className="font-serif text-[34px] leading-[1.06] font-medium tracking-tight text-[#103D28] sm:text-[42px] lg:text-[44px]">
                Hands-on
                <br />
                Workshops
                <br />
                in Real Farms
              </h2>
              <p className="mt-3 max-w-[235px] text-[13.5px] leading-relaxed text-[#525e54] sm:max-w-[260px]">
                Practical, immersive and designed for real-world application.
              </p>
              <Link
                to="/experiences"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8D9F78] bg-[#FAF9F3] px-5 py-2.5 text-xs font-semibold text-[#103D28] transition hover:border-[#103D28] hover:bg-[#DCF2CE]"
              >
                <span>View All Programmes</span>
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile-only watercolor botanical pot, seedlings & gardening tools illustration */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex shrink-0 items-center justify-center self-center lg:hidden"
            >
              <img
                src="/images/botanical/watercolor-pot-seedlings.webp"
                alt=""
                className="h-auto w-[112px] select-none object-contain mix-blend-multiply min-[375px]:w-[126px] sm:w-[140px]"
              />
            </div>
          </div>

          {/* Right Carousel Column (75%) */}
          <div className="relative">
            {/* Overlapping Left Chevron */}
            <button
              type="button"
              aria-label="Previous programme"
              onClick={() =>
                setCarouselIdx((prev) => (prev - 1 + featuredCards.length) % featuredCards.length)
              }
              className="absolute top-1/2 -left-4 z-10 hidden h-[40px] w-[40px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#1B241D]/12 bg-[#FAF9F4] text-[#103D28] shadow-[0_6px_18px_rgba(16,61,40,0.14)] transition hover:bg-[#DCF2CE] sm:inline-flex"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            {/* Elevated Ivory Outer Container */}
            <div className="rounded-[24px] border border-[#1B241D]/8 bg-[#FBF9F1] p-3.5 shadow-[0_14px_34px_-14px_rgba(16,61,40,0.14)]">
              {loadError && orderedCarouselCards.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#525e54]">
                  Unable to load workshops right now. Please refresh to try again.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                  {orderedCarouselCards.slice(0, 3).map((card, i) => (
                    <article
                      key={`${card.slug}-${i}`}
                      className="flex h-full flex-col rounded-[16px] border border-[#1B241D]/8 bg-[#FCFBF6] p-3 shadow-[0_4px_14px_-6px_rgba(16,61,40,0.08)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(16,61,40,0.14)]"
                    >
                    <Link
                      to={`/workshops/${card.slug}`}
                      className="relative block aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#103D28]"
                    >
                      <SafeImage
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      />
                      {card.badge && (
                        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#E4F5B9]/95 px-2.5 py-0.5 text-[10.5px] font-bold text-[#103D28] shadow-sm backdrop-blur-sm">
                          {card.badge}
                        </span>
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col pt-3">
                      <h3 className="font-serif text-[1.12rem] leading-snug font-bold text-[#1B241D]">
                        <Link
                          to={`/workshops/${card.slug}`}
                          className="transition hover:text-[#103D28] hover:underline"
                        >
                          {card.title}
                        </Link>
                      </h3>

                      <div className="mt-2 space-y-1 text-[11.5px] font-medium text-[#4F5C52]">
                        <p className="flex items-center gap-1.5">
                          <Calendar size={12} className="shrink-0 text-[#2C5E2E]" aria-hidden="true" />
                          <span>{card.duration}</span>
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Users size={12} className="shrink-0 text-[#2C5E2E]" aria-hidden="true" />
                          <span>{card.capacity}</span>
                        </p>
                      </div>

                      <p className="mt-2.5 text-[12px] text-[#525e54]">
                        <span className="text-[15px] font-bold text-[#A65B20] tabular-nums">
                          {card.price}
                        </span>{' '}
                        <span>{card.unit}</span>
                      </p>

                      <Link
                        to={`/workshops/${card.slug}`}
                        className="mt-auto inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#1B241D]/20 bg-[#FAF9F4] py-2 text-xs font-semibold text-[#103D28] transition hover:border-[#103D28] hover:bg-[#103D28] hover:!text-[#F8F7F0] focus-visible:!text-[#103D28] active:!text-[#F8F7F0]"
                        style={{ marginTop: '0.75rem' }}
                      >
                        <span>View Details</span>
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
                </div>
              )}
            </div>

            {/* Overlapping Right Chevron */}
            <button
              type="button"
              aria-label="Next programme"
              onClick={() =>
                setCarouselIdx((prev) => (prev + 1) % featuredCards.length)
              }
              className="absolute top-1/2 -right-4 z-10 hidden h-[40px] w-[40px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#1B241D]/12 bg-[#FAF9F4] text-[#103D28] shadow-[0_6px_18px_rgba(16,61,40,0.14)] transition hover:bg-[#DCF2CE] sm:inline-flex"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>

            {/* Centered Pagination Dots */}
            <div className="mt-4 flex items-center justify-center gap-2" aria-label="Carousel pagination">
              {featuredCards.map((c, idx) => (
                <button
                  key={`${c.title}-dot-${idx}`}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setCarouselIdx(idx)}
                  className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all ${
                    idx === carouselIdx
                      ? 'w-5 bg-[#103D28]'
                      : 'w-2 bg-[#B9C99A] hover:bg-[#8FA671]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Learn With Us */}
      <section className="relative overflow-x-clip bg-[#F8F7EF] px-5 py-7 sm:px-8 lg:py-8">
        {/* Upper-right hanging leafy branch */}
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -right-3 z-0 hidden h-[135px] w-[140px] -rotate-12 select-none object-contain opacity-90 mix-blend-multiply sm:block"
        />

        <div className="relative z-[1] mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:gap-10">
          {/* Left Photograph */}
          <div className="relative h-[240px] overflow-hidden rounded-[18px] shadow-[0_14px_32px_-12px_rgba(16,61,40,0.2)]">
            <SafeImage
              src="/photos/image4.webp"
              alt="Outdoor agricultural learning session beneath a wooden pavilion"
              className="h-full w-full object-cover object-left"
            />
            <span
              className="absolute right-4 bottom-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F7EF] text-[#103D28] shadow-lg"
              aria-hidden="true"
            >
              <Play size={16} fill="currentColor" />
            </span>
          </div>

          {/* Right Content */}
          <div>
            <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
              <span>WHY LEARN WITH US?</span>
            </div>
            <h2 className="font-serif text-[32px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
              Practical Learning, Lasting Impact
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:gap-y-0">
              {WHY_LEARN_BENEFITS.map((b, idx) => {
                const Icon = b.icon;
                return (
                  <div
                    key={b.title}
                    className={`flex flex-col items-center px-3 text-center ${
                      idx > 0 ? 'lg:border-l lg:border-[#1B241D]/12' : ''
                    }`}
                  >
                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      className="mb-2.5 text-[#3A7D3B]"
                      aria-hidden="true"
                    />
                    <h3 className="text-[13px] font-bold text-[#1B241D]">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-snug text-[#525e54]">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Join a Workshop */}
      <section className="relative overflow-x-clip bg-[#F3F2E6] px-5 pt-10 pb-12 sm:px-8 lg:pt-12 lg:pb-14 page-footer-blend">
        {/* Extreme left botanical branch extending inward */}
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-4 -left-5 z-0 hidden h-[210px] w-[140px] rotate-12 select-none object-contain opacity-90 mix-blend-multiply sm:block"
        />

        <div className="relative z-[1] mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column: Photo -> Heading -> 3-Step Process -> Watercolor Landscape */}
          <div className="flex flex-col justify-between gap-5">
            {/* 1. Upper Workshop Photography Card */}
            <div className="relative h-[220px] w-full overflow-hidden rounded-[20px] shadow-[0_12px_28px_-12px_rgba(16,61,40,0.2)] sm:h-[235px]">
              <img
                src="/photos/image3.webp"
                alt="Indian agricultural mentor guiding learners in hands-on soil and seedling planting"
                className="h-full w-full object-cover"
                style={{ objectPosition: '82% 35%' }}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062D23]/88 via-[#062D23]/25 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-3.5 right-3.5 rounded-full bg-[#E4F5B9]/95 px-3 py-1 text-[11px] font-bold text-[#103D28] shadow-sm backdrop-blur-sm">
                Hands-on Learning
              </span>
              <div className="absolute right-5 bottom-4 left-5 text-[#F8F7F0]">
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#E4F5B9] uppercase">
                  LEARN BEYOND THE CLASSROOM
                </p>
                <p className="mt-0.5 font-serif text-[22px] leading-tight italic">
                  Real farms. Real skills. Real impact.
                </p>
              </div>
            </div>

            <div>
              <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                <span>JOIN A WORKSHOP</span>
              </div>
              <h2 className="font-serif text-[32px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
                A Simple &amp; Guided Process
              </h2>

              <div className="mt-8 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:gap-2">
                {JOIN_PROCESS_STEPS.map((step, idx) => (
                  <div key={step.num} className="contents">
                    <div className="relative flex flex-1 flex-col items-center rounded-[16px] border border-[#1B241D]/10 bg-[#FAF9F4] px-4 pt-8 pb-5 text-center shadow-[0_8px_22px_-12px_rgba(16,61,40,0.12)]">
                      <span className="absolute -top-5 left-1/2 inline-flex h-[40px] w-[40px] -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#FAF9F4] bg-[#DDF2B5] text-xs font-bold text-[#103D28] shadow-sm">
                        {step.num}
                      </span>
                      <h3 className="text-[13.5px] font-bold text-[#1B241D]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[11.5px] leading-snug text-[#525e54]">
                        {step.desc}
                      </p>
                    </div>

                    {idx < JOIN_PROCESS_STEPS.length - 1 && (
                      <ArrowRight
                        size={18}
                        className="mx-auto shrink-0 rotate-90 text-[#4F7C3E] sm:mx-0 sm:rotate-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Lower Illustrated Farm Landscape blending into cream */}
            <div className="pointer-events-none relative w-full overflow-hidden select-none" aria-hidden="true">
              <svg
                viewBox="0 0 620 155"
                className="block h-[130px] w-full sm:h-[150px]"
                preserveAspectRatio="xMidYMax slice"
              >
                {/* Distant misty Western Ghats mountains */}
                <path
                  d="M0,155 L0,78 C70,32 145,26 225,68 C295,104 375,38 465,62 C535,80 580,58 620,76 L620,155 Z"
                  fill="#DCE5C7"
                  fillOpacity="0.65"
                />
                {/* Rolling mid agricultural hills */}
                <path
                  d="M0,155 L0,96 C85,62 175,112 275,78 C365,48 455,96 545,84 C585,78 605,90 620,98 L620,155 Z"
                  fill="#B4C592"
                  fillOpacity="0.65"
                />
                {/* Traditional terracotta-roof farmhouse silhouette */}
                <g transform="translate(362, 74)">
                  <rect x="8" y="18" width="44" height="24" rx="1.5" fill="#E8E3D2" stroke="#8C836E" strokeWidth="1" />
                  <polygon points="2,20 30,2 58,20" fill="#A65E38" />
                  <rect x="24" y="28" width="11" height="14" fill="#6E5239" />
                  <rect x="13" y="26" width="7" height="7" fill="#6E5239" fillOpacity="0.6" />
                  <rect x="39" y="26" width="7" height="7" fill="#6E5239" fillOpacity="0.6" />
                </g>
                {/* Coconut palms & grove */}
                <g fill="#5B8049" fillOpacity="0.72">
                  <path d="M98,118 Q104,88 112,68" stroke="#5E6E46" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  <ellipse cx="96" cy="68" rx="18" ry="5" transform="rotate(-24 96 68)" />
                  <ellipse cx="128" cy="68" rx="18" ry="5" transform="rotate(22 128 68)" />
                  <ellipse cx="112" cy="60" rx="15" ry="4.5" transform="rotate(-65 112 60)" />
                  <circle cx="152" cy="96" r="14" />
                  <circle cx="174" cy="92" r="17" />
                  <circle cx="445" cy="98" r="15" />
                  <circle cx="468" cy="102" r="12" />
                </g>
                {/* Foreground green field slopes */}
                <path
                  d="M0,155 L0,116 C120,88 230,132 365,112 C480,96 555,118 620,126 L620,155 Z"
                  fill="#6E955C"
                  fillOpacity="0.58"
                />
                <path
                  d="M0,155 L0,132 C150,112 310,144 480,128 C550,122 590,132 620,138 L620,155 Z"
                  fill="#103D28"
                  fillOpacity="0.22"
                />
              </svg>
            </div>
          </div>

          {/* Right Column: Elevated Registration Form Card */}
          <div className="relative rounded-[24px] border border-[#1B241D]/10 bg-[#FCFBF7] p-7 shadow-[0_16px_40px_-14px_rgba(16,61,40,0.16)]">
            <img
              src="/images/botanical/small-leaf-branch.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-5 -right-5 z-[2] hidden h-[120px] w-[125px] -rotate-12 select-none object-contain opacity-90 mix-blend-multiply sm:block"
            />
            <div className="relative z-[1]">
              <EnquiryForm
                enquiryType="workshop"
                heading="Register Workshop Interest"
                subtitle="✓ Manual confirmation – No online payment required"
                submitLabel="SUBMIT ENQUIRY ↗"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
