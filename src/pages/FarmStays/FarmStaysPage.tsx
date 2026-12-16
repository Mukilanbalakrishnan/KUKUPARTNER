import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Clock,
  Footprints,
  Home,
  LayoutGrid,
  Leaf,
  Map as MapIcon,
  MapPin,
  Mountain,
  Play,
  Salad,
  ShieldCheck,
  Sofa,
  Sprout,
  Star,
  Trees,
  Users,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { BotanicalFoliage } from '../../components/common/BotanicalFoliage';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getFarmStays } from '../../services/api';
import type { FarmStay } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero3DScene = lazy(() =>
  import('../../components/3d/Hero3DScene').then((m) => ({ default: m.Hero3DScene }))
);

const HERO_STATS = [
  { icon: Sprout, label: '30+ Verified Farms' },
  { icon: Mountain, label: '4 Ecological Regions' },
  { icon: ShieldCheck, label: '100% Direct Host Reservation' },
  { icon: Leaf, label: 'Sustainable & Farm-First' },
] as const;

const EXPERIENCE_CATEGORIES = [
  { id: 'farm-stays', label: 'Farm Stays', icon: Home },
  { id: 'farm-walks', label: 'Farm Walks', icon: Footprints },
  { id: 'organic-food', label: 'Organic Food', icon: Salad },
  { id: 'plantation-tours', label: 'Plantation Tours', icon: Trees },
  { id: 'hands-on-farming', label: 'Hands-on Farming', icon: Sprout },
  { id: 'nature-trails', label: 'Nature Trails', icon: Mountain },
  { id: 'village-culture', label: 'Village Culture', icon: Home },
  { id: 'for-families', label: 'For Families', icon: Users },
] as const;

const WHY_CHOOSE_BENEFITS = [
  {
    icon: Leaf,
    title: 'Farm-Fresh Food',
    desc: 'Seasonal, local & organic',
  },
  {
    icon: Sprout,
    title: 'Sustainable Stays',
    desc: 'Low-impact, eco-friendly',
  },
  {
    icon: Users,
    title: 'Support Local',
    desc: 'Directly empower farm families',
  },
  {
    icon: Mountain,
    title: 'Closer to Nature',
    desc: 'Peaks, plantations & fresh air',
  },
] as const;

const BOOKING_STEPS = [
  {
    num: '01',
    title: 'Share Preferred Dates',
    desc: 'Send your check-in window and group size — no account needed.',
  },
  {
    num: '02',
    title: 'Direct Host Confirmation',
    desc: 'Our desk checks real cottage availability with the farm family.',
  },
  {
    num: '03',
    title: 'Inclusions & Gate Pin',
    desc: 'Receive clear meal details, tariff confirmation, and directions.',
  },
] as const;

const GUEST_STORIES = [
  {
    quote: '“A truly peaceful stay. The food, the people and the farm experience were amazing!”',
    name: 'Priya R.',
    city: 'Coimbatore',
    initials: 'PR',
    accent: 'bg-[#DCE8C9] text-[#103D28]',
  },
  {
    quote: '“Loved the morning farm walk and the organic breakfast. Highly recommended!”',
    name: 'Aravind K.',
    city: 'Chennai',
    initials: 'AK',
    accent: 'bg-[#E8E2D2] text-[#103D28]',
  },
  {
    quote: '“A perfect weekend escape to reconnect with nature. Will definitely visit again.”',
    name: 'Meera S.',
    city: 'Bengaluru',
    initials: 'MS',
    accent: 'bg-[#D5E3C2] text-[#0B2D1D]',
  },
] as const;

type VerificationFilter = 'all' | 'verified' | 'unverified';
type ViewMode = 'grid' | 'map';

function isFarmVerified(level?: string) {
  if (!level) return false;
  return /verified/i.test(level) && !/unverified|non-verified|pending/i.test(level);
}

function CottageGableRoof({ variant = 0 }: { variant?: number }) {
  const roofType = variant % 3;

  return (
    <div
      className="relative z-[3] -ml-[4%] -mb-[14px] w-[108%] overflow-visible select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 460 88"
        className="block h-[76px] w-full overflow-visible sm:h-[84px]"
        preserveAspectRatio="none"
      >
        {/* Roof 1: Rustic terracotta tiled triangular roof with exposed wooden beams + small stone chimney */}
        {roofType === 0 && (
          <g>
            <rect x="336" y="10" width="32" height="44" rx="2" fill="#8C8982" stroke="#5E5B55" strokeWidth="1.6" />
            <rect x="330" y="6" width="44" height="7" rx="1.5" fill="#76736D" stroke="#5E5B55" strokeWidth="1.2" />
            <line x1="336" y1="24" x2="368" y2="24" stroke="#6E6B64" strokeWidth="1" />
            <line x1="336" y1="36" x2="368" y2="36" stroke="#6E6B64" strokeWidth="1" />
            <polygon points="230,12 436,76 24,76" fill="#EFEADD" />
            <line x1="230" y1="12" x2="444" y2="78" stroke="#9B5836" strokeWidth="10" strokeLinecap="round" />
            <line x1="230" y1="12" x2="16" y2="78" stroke="#9B5836" strokeWidth="10" strokeLinecap="round" />
            <line x1="230" y1="8" x2="448" y2="75" stroke="#6E3B21" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="230" y1="8" x2="12" y2="75" stroke="#6E3B21" strokeWidth="2.6" strokeLinecap="round" />
            {/* Exposed wooden truss beams */}
            <line x1="100" y1="54" x2="360" y2="54" stroke="#855131" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="230" y1="18" x2="230" y2="54" stroke="#7A492B" strokeWidth="4" />
            <line x1="175" y1="34" x2="230" y2="54" stroke="#855131" strokeWidth="3" />
            <line x1="285" y1="34" x2="230" y2="54" stroke="#855131" strokeWidth="3" />
            <circle cx="230" cy="54" r="3.5" fill="#2C4A34" />
          </g>
        )}

        {/* Roof 2: Traditional terracotta roof with simple triangular timber gable */}
        {roofType === 1 && (
          <g>
            <polygon points="230,14 436,76 24,76" fill="#EFEADD" />
            <line x1="230" y1="14" x2="446" y2="78" stroke="#A6623B" strokeWidth="9.5" strokeLinecap="round" />
            <line x1="230" y1="14" x2="14" y2="78" stroke="#A6623B" strokeWidth="9.5" strokeLinecap="round" />
            <line x1="230" y1="10" x2="450" y2="75" stroke="#734022" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="230" y1="10" x2="10" y2="75" stroke="#734022" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="92" y1="56" x2="368" y2="56" stroke="#8F5D3B" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="230" y1="18" x2="230" y2="56" stroke="#8F5D3B" strokeWidth="2.6" />
          </g>
        )}

        {/* Roof 3: Plantation bungalow roof with exposed triangular wooden framework & weathered clay tiles */}
        {roofType === 2 && (
          <g>
            <polygon points="230,12 438,76 22,76" fill="#EDE9DC" />
            <line x1="230" y1="12" x2="446" y2="78" stroke="#8D5638" strokeWidth="9.5" strokeLinecap="round" />
            <line x1="230" y1="12" x2="14" y2="78" stroke="#8D5638" strokeWidth="9.5" strokeLinecap="round" />
            <line x1="230" y1="8" x2="450" y2="75" stroke="#5E3720" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="230" y1="8" x2="10" y2="75" stroke="#5E3720" strokeWidth="2.5" strokeLinecap="round" />
            {/* Exposed wooden framework */}
            <line x1="76" y1="58" x2="384" y2="58" stroke="#7C4B2C" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="150" y1="38" x2="310" y2="38" stroke="#8F5D3B" strokeWidth="3" />
            <line x1="230" y1="16" x2="230" y2="58" stroke="#7C4B2C" strokeWidth="3.2" />
            <line x1="175" y1="58" x2="175" y2="38" stroke="#8F5D3B" strokeWidth="2.5" />
            <line x1="285" y1="58" x2="285" y2="38" stroke="#8F5D3B" strokeWidth="2.5" />
            <line x1="124" y1="58" x2="175" y2="38" stroke="#8F5D3B" strokeWidth="2.2" />
            <line x1="336" y1="58" x2="285" y2="38" stroke="#8F5D3B" strokeWidth="2.2" />
          </g>
        )}
      </svg>
    </div>
  );
}

const CARD_LAYOUT_SPECS = [
  {
    heading: 'COTTAGE LAYOUT: 1 BR + Loft · 420 sq.ft.',
    cells: [
      { icon: BedDouble, top: '1', bottom: 'Bedroom' },
      { icon: Sofa, top: '', bottom: 'Living Loft' },
      { icon: Bath, top: '1', bottom: 'Bath' },
      { icon: Users, top: '2–4', bottom: 'Guests' },
    ],
    rating: '4.7',
    cta: 'Reserve Cottage',
    amenitiesLine: 'Private Veranda · Wood-Fired Hearth',
  },
  {
    heading: 'HOME LAYOUT: Earthy Courtyard Suite · 780 sq.ft.',
    cells: [
      { icon: BedDouble, top: '2', bottom: 'Bedrooms' },
      { icon: Home, top: 'Open', bottom: 'Courtyard' },
      { icon: Bath, top: '2', bottom: 'Baths' },
      { icon: Users, top: '4–6', bottom: 'Guests' },
    ],
    rating: '4.8',
    cta: 'Reserve House',
    amenitiesLine: 'Central Courtyard · Private Hearth',
  },
  {
    heading: 'COTTAGE LAYOUT: Plantation Bungalow · 650 sq.ft.',
    cells: [
      { icon: BedDouble, top: '2', bottom: 'Rooms' },
      { icon: Sofa, top: '', bottom: 'Sitting Lounge' },
      { icon: Bath, top: '1', bottom: 'Bath' },
      { icon: Users, top: '4', bottom: 'Guests' },
    ],
    rating: '4.9',
    cta: 'Reserve Cottage',
    amenitiesLine: 'Cardamom Plantation View · Wood Hearth',
  },
] as const;

const SHOWCASE_FALLBACK_STAY: FarmStay = {
  slug: 'anamalai-canopy-cardamom-farmstay',
  title: 'Anamalai Canopy & Cardamom Farmstay',
  farmSlug: 'nilgiri-mist-orchard-sanctuary',
  farmName: 'Anamalai Canopy Estate',
  district: 'Valparai, Western Ghats',
  region: 'Western Ghats',
  unitType: 'Plantation Bungalow (650 sq.ft.)',
  occupancy: '4 Guests',
  indicativeTariff: '₹5,200 / night',
  summary:
    'Heritage plantation bungalow surrounded by towering trees, cardamom groves, and forest bird calls.',
  coverImage: IMAGES.farmStayCottage,
  gallery: [IMAGES.farmStayCottage, IMAGES.woodenVeranda, IMAGES.farmOrchard],
  amenities: ['Cardamom Plantation View', 'Wood Hearth'],
  meals: 'Fresh plantation breakfast and regional dinner included.',
  checkIn: '1:00 PM',
  checkOut: '11:00 AM',
  rules: ['No loud music.', 'Plastic-free estate.'],
  cancellationSummary: 'Full refund 7+ days before check-in.',
  verificationLevel: 'Field-Verified Partner',
};

function LayoutSpecStrip({ index }: { index: number }) {
  const spec = CARD_LAYOUT_SPECS[index % CARD_LAYOUT_SPECS.length];

  return (
    <div className="mt-2.5 rounded-[12px] bg-[#F1EFE2] p-2.5">
      <p className="mb-2 truncate text-[10.5px] font-bold tracking-[0.03em] text-[#2A332C]">
        {spec.heading}
      </p>

      <div className="grid grid-cols-4 gap-1.5">
        {spec.cells.map((cell) => {
          const Icon = cell.icon;
  return (
            <div
              key={cell.bottom}
              className="flex flex-col items-center justify-center rounded-[8px] border border-[#1B241D]/6 bg-[#FAF9F4] px-1 py-2 text-center"
            >
              <Icon size={14} className="mb-1 text-[#103D28]" aria-hidden="true" />
              {cell.top ? (
                <span className="text-[11px] leading-tight font-bold text-[#1B241D]">
                  {cell.top}
                </span>
              ) : null}
              <span className="text-[10px] leading-tight font-medium text-[#4B574E]">
                {cell.bottom}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StayCottageCard({ stay, index }: { stay: FarmStay; index: number }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const photos = stay.gallery?.length ? stay.gallery.slice(0, 3) : [stay.coverImage];
  const currentPhoto = photos[slideIdx] ?? stay.coverImage;
  const verified = isFarmVerified(stay.verificationLevel);
  const shortPrice = stay.indicativeTariff.split('(')[0].trim();
  const spec = CARD_LAYOUT_SPECS[index % CARD_LAYOUT_SPECS.length];
  const shortOccupancy = stay.occupancy.replace(/\s+per\s+.*/i, '');
  const highlightList = `${shortOccupancy} · ${spec.amenitiesLine}`;

  return (
    <article className="group relative flex h-full w-full flex-col overflow-visible transition duration-300 hover:-translate-y-1">
      <CottageGableRoof variant={index} />

      <div className="relative z-[1] flex flex-1 flex-col rounded-b-[16px] rounded-t-[8px] border border-[#8F5D3B]/28 bg-[#FCFBF5] p-3 shadow-[0_10px_28px_-12px_rgba(16,61,40,0.14)] transition group-hover:border-[#103D28]/40 group-hover:shadow-[0_18px_36px_-14px_rgba(16,61,40,0.2)]">
        {/* Property Photograph */}
        <div className="relative h-[168px] w-full overflow-hidden rounded-[10px] bg-[#103D28]">
          <SafeImage
            src={currentPhoto}
            alt={stay.title}
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/20"
            aria-hidden="true"
          />

          {/* Top Pills: Verification + Tariff */}
          <div className="absolute top-2.5 right-2.5 left-2.5 z-[2] flex items-center justify-between gap-2">
            {verified ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#9dc49e]/45 bg-[#103D28]/88 px-2.5 py-1 text-[10.5px] font-semibold text-[#DCF2CE] shadow-sm backdrop-blur-md">
                <ShieldCheck size={11} aria-hidden="true" />
                <span>Verified · Inspected</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#e6d5a3] bg-[#FCFBF5]/95 px-2.5 py-1 text-[10.5px] font-semibold text-[#5A503F] shadow-sm backdrop-blur-md">
                <Clock size={11} aria-hidden="true" />
                <span>Non-Verified · Pending</span>
              </span>
            )}

            <span className="shrink-0 rounded-full border border-white/25 bg-[#0B2D1D]/90 px-2.5 py-1 text-[10.5px] font-bold tabular-nums text-white shadow-sm backdrop-blur-md">
              {shortPrice}
            </span>
          </div>

          {photos.length > 1 && (
            <div className="absolute right-0 bottom-2 left-0 z-[2] flex items-center justify-center gap-1.5">
              {photos.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlideIdx(i)}
                  aria-label={`Show photo ${i + 1} of ${stay.title}`}
                  className={`h-1.5 cursor-pointer rounded-full border-0 p-0 transition-all ${
                    i === slideIdx
                      ? '!w-4 !bg-white'
                      : '!w-1.5 !bg-white/55 hover:!bg-white/85'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pale Beige Accommodation Layout Panel */}
        <LayoutSpecStrip index={index} />

        {/* Lower Details & CTA */}
        <div className="flex flex-1 flex-col justify-between pt-3">
          <div>
            <div className="mb-1 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#1B241D]">
              <Star size={12} className="fill-[#d49635] text-[#d49635]" aria-hidden="true" />
              <span>{spec.rating}</span>
            </div>

            <h3 className="font-serif text-[1.18rem] leading-snug font-semibold text-[#1B241D]">
              <Link
                to={`/stays/${stay.slug}`}
                className="transition hover:text-[#103D28] hover:underline"
              >
                {stay.title}
              </Link>
            </h3>

            <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#525e54]">
              <MapPin size={12} className="text-[#103D28]" aria-hidden="true" />
              <span>{stay.district}</span>
            </p>

            <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-[#525e54]">
              {stay.summary}
            </p>

            <p className="mt-2 line-clamp-1 text-[10.5px] font-medium text-[#3b473e]">
              • {highlightList}
            </p>
          </div>

          <Link
            to={`/stays/${stay.slug}`}
            className="mt-3.5 inline-flex w-full items-center justify-center rounded-full border border-[#103D28]/25 bg-[#F1EFE2] py-2 text-center text-xs font-semibold tracking-wide text-[#103D28] transition hover:border-[#103D28] hover:bg-[#103D28] hover:text-[#F8F7F0]"
          >
            {spec.cta}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function FarmStaysPage() {
  const [stays, setStays] = useState<FarmStay[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('farm-stays');
  const [verificationFilter, setVerificationFilter] =
    useState<VerificationFilter>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [storyOffset, setStoryOffset] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void getFarmStays().then(setStays);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current || !heroBgRef.current) return;

      gsap.to(heroBgRef.current, {
        scale: 1.1,
        yPercent: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const allStays = useMemo(() => {
    if (stays.length >= 3) return stays;
    const hasAnamalai = stays.some((s) => s.slug === SHOWCASE_FALLBACK_STAY.slug);
    return hasAnamalai ? stays : [...stays, SHOWCASE_FALLBACK_STAY];
  }, [stays]);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(allStays.map((s) => s.region).filter(Boolean)));
    return ['All', ...unique];
  }, [allStays]);

  const filteredStays = useMemo(() => {
    return allStays.filter((stay) => {
      const regionMatch =
        selectedRegion === 'All' || stay.region === selectedRegion;
      const verified = isFarmVerified(stay.verificationLevel);
      const statusMatch =
        verificationFilter === 'all' ||
        (verificationFilter === 'verified' && verified) ||
        (verificationFilter === 'unverified' && !verified);
      return regionMatch && statusMatch;
    });
  }, [allStays, selectedRegion, verificationFilter]);

  const orderedStories = useMemo(() => {
    return GUEST_STORIES.map((_, i) => GUEST_STORIES[(i + storyOffset) % GUEST_STORIES.length]);
  }, [storyOffset]);

  return (
    <div className="bg-[#F8F7F0] text-[#1B241D]">
      {/* 1. 3D Parallax Countryside Hospitality Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[70svh] flex-col justify-end overflow-hidden bg-[#0B2D1D] px-5 pt-32 text-[#F8F7F0] sm:px-8"
      >
        <div
          ref={heroBgRef}
          className="absolute -inset-[4%] z-0 will-change-transform"
        >
          <SafeImage
            src={IMAGES.farmStayCottage}
            alt="Traditional Tamil Nadu stone and terracotta countryside farm stay cottage"
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <Suspense fallback={null}>
          <Hero3DScene scrollProgressRef={scrollProgressRef} />
        </Suspense>

        <div
          className="absolute inset-0 z-[2] bg-gradient-to-b from-[#0B2D1D]/25 via-[#103D28]/52 to-[#0B2D1D]/90"
          aria-hidden="true"
        />

        {/* Botanical framing foliage */}
        <div
          className="pointer-events-none absolute -top-6 -left-10 z-[3] w-44 opacity-80"
          aria-hidden="true"
        >
          <BotanicalFoliage variant="foreground-blur" />
        </div>
        <div
          className="pointer-events-none absolute right-2 bottom-16 z-[3] w-36 rotate-12 opacity-80"
          aria-hidden="true"
        >
          <BotanicalFoliage variant="corner-sprig" />
        </div>

        <div className="relative z-[4] mx-auto grid w-full max-w-[1140px] grid-cols-1 items-end gap-8 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:pb-12">
          <div>
            <Breadcrumbs
              items={[{ label: 'Home', to: '/' }, { label: 'Farm Stays' }]}
            />

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#DCE8C9] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              <span>Countryside Hospitality</span>
            </div>

            <div className="mt-3 max-w-2xl">
              <TextReveal
                text="Wake to mist over coconut palms and wood-fired hearths"
                as="h1"
                className="font-serif text-3xl font-medium leading-[1.08] tracking-tight text-[#F8F7F0] sm:text-5xl"
              />
            </div>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F8F7F0]/88 sm:text-base">
              Intimate stone, terracotta, and earth-plaster cottages on working
              Tamil Nadu and Western Ghats farms. Verified farms are inspected in
              person by our team, so your farm-stay experience is open, safe,
              and rooted in nature.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Button href="#stays-list" variant="light">
                Explore Farm Stays
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
              <a
                href="#why-farm-stay"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F8F7F0]/30 bg-[#0B2D1D]/60 px-4 py-2.5 text-xs font-semibold text-[#F8F7F0] backdrop-blur-md transition hover:bg-[#103D28]"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F8F7F0] text-[#103D28]">
                  <Play size={10} fill="currentColor" aria-hidden="true" />
                </span>
                <span>Watch Farm Life (2 min)</span>
              </a>
            </div>
          </div>

          {/* Tilted Polaroid Snapshots */}
          <div className="hidden items-end justify-end pb-2 lg:flex" aria-hidden="true">
            <div className="relative h-[220px] w-[300px]">
              <div className="absolute top-0 left-0 w-[168px] -rotate-6 rounded-sm bg-white p-2 pb-6 shadow-2xl">
                <SafeImage
                  src={IMAGES.farmOrchard}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="absolute right-0 bottom-0 w-[172px] rotate-6 rounded-sm bg-white p-2 pb-6 shadow-2xl">
                <SafeImage
                  src={IMAGES.dairyPasture}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Forest-Green Metric Bar */}
        <div className="relative z-[4] -mx-5 border-t border-white/10 bg-[#0B2D1D]/90 px-5 py-3.5 backdrop-blur-md sm:-mx-8 sm:px-8">
          <div className="mx-auto grid max-w-[1140px] grid-cols-2 gap-3 text-xs font-medium text-[#F8F7F0]/92 sm:grid-cols-4">
            {HERO_STATS.map((item) => {
              const Icon = item.icon;
  return (
                <div key={item.label} className="inline-flex items-center gap-2">
                  <Icon size={15} className="shrink-0 text-[#DCE8C9]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Explore By Experience Strip */}
      <section className="relative overflow-x-clip border-b border-[#1B241D]/8 bg-[#F8F7F0] px-5 pt-[28px] pb-[32px] sm:px-8">
        <div
          className="pointer-events-none absolute top-1/2 -left-10 z-0 w-40 -translate-y-1/2 rotate-[28deg] opacity-65"
          aria-hidden="true"
        >
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 -right-10 z-0 w-40 -translate-y-1/2 -scale-x-100 rotate-[24deg] opacity-65"
          aria-hidden="true"
        >
          <BotanicalFoliage variant="corner-sprig" />
        </div>

        <div className="relative z-[1] mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-1 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                <span>EXPLORE BY EXPERIENCE</span>
              </div>
              <h2 className="font-serif text-[26px] leading-[1.15] font-medium tracking-tight text-[#103D28] sm:text-[34px]">
                More than a stay — a real farm experience
              </h2>
            </div>

            <Link
              to="/experiences"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#103D28]/25 bg-[#FAF9F4] px-4 py-2 text-xs font-semibold text-[#103D28] transition hover:border-[#103D28] hover:bg-[#DCF2CE]"
            >
              <span>View All Experiences</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-8">
            {EXPERIENCE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = activeCategory === cat.id;
              const iconColor =
                cat.id === 'village-culture' ? 'text-[#8F5D3B]' : 'text-[#2C5E2E]';
  return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex h-[104px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[10px] border px-2 text-center shadow-[0_2px_8px_rgba(16,61,40,0.05)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#EAF5E1] hover:shadow-[0_6px_14px_rgba(16,61,40,0.09)] ${
                    active
                      ? 'border-[#103D28]/25 bg-[#DCF2CE] text-[#103D28]'
                      : 'border-[#1B241D]/10 bg-[#FAF9F4] text-[#1B241D]'
                  }`}
                >
                  <Icon
                    size={32}
                    strokeWidth={1.6}
                    className={iconColor}
                    aria-hidden="true"
                  />
                  <span className="text-[13px] leading-tight font-medium">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Handpicked Cottages */}
      <section
        id="stays-list"
        className="relative overflow-x-clip bg-[#F8F7F0] px-5 py-9 sm:px-8 lg:py-10"
      >
        {/* 6. Faint pale sage-green watercolor silhouettes along outer section edges */}
        <img
          src="/images/botanical/watercolor-foliage.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-0 z-0 h-auto w-full select-none object-contain object-top opacity-75 mix-blend-multiply"
        />

        <div className="relative z-[1] mx-auto max-w-[1200px]">
          <ScrollReveal>
            <div className="flex flex-col gap-4 pb-6">
              <div className="border-b border-[#1B241D]/10 pb-4">
                <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#2C4A34] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                  <span>HANDPICKED COTTAGES</span>
                </div>
                <h2 className="font-serif text-[28px] leading-[1.12] font-medium tracking-tight text-[#1B241D] sm:text-[36px]">
                  Quiet retreats rooted in{' '}
                  <em className="font-normal italic text-[#103D28]">
                    working landscapes
                  </em>
                </h2>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="inline-flex items-center gap-1 rounded-full border border-[#1B241D]/12 bg-white p-1 shadow-sm"
                    role="group"
                    aria-label="Filter by farm verification status"
                  >
                    {(
                      [
                        { id: 'all', label: 'All Farms' },
                        { id: 'verified', label: 'Verified' },
                        { id: 'unverified', label: 'Pending Inspection' },
                      ] as const
                    ).map((tab) => {
                      const active = verificationFilter === tab.id;
  return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setVerificationFilter(tab.id)}
                          className={`cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? '!bg-[#103D28] !text-[#F8F7F0] shadow-sm'
                              : '!bg-transparent !text-[#525e54] hover:!bg-[#F8F7F0] hover:!text-[#1B241D]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {regions.length > 2 && (
                    <div className="relative">
                      <MapPin
                        size={14}
                        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#103D28]"
                        aria-hidden="true"
                      />
                      <select
                        aria-label="Filter farm stays by region"
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                        className="h-9 cursor-pointer appearance-none rounded-full border border-[#1B241D]/12 bg-white pr-9 pl-9 text-xs font-semibold text-[#1B241D] shadow-sm transition hover:border-[#103D28] focus:border-[#103D28] focus:outline-none"
                      >
                        {regions.map((region) => (
                          <option key={region} value={region}>
                            {region === 'All' ? 'All Bioregions' : region}
                          </option>
                        ))}
                      </select>
                      <span
                        className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[10px] text-[#525e54]"
                        aria-hidden="true"
                      >
                        â–¾
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className="inline-flex items-center gap-1 rounded-full border border-[#1B241D]/12 bg-white p-1 shadow-sm"
                  role="group"
                  aria-label="View mode"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'grid'
                        ? '!bg-[#DCE8C9] !text-[#103D28]'
                        : '!bg-transparent !text-[#525e54] hover:!text-[#1B241D]'
                    }`}
                  >
                    <LayoutGrid size={13} aria-hidden="true" />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('map')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      viewMode === 'map'
                        ? '!bg-[#DCE8C9] !text-[#103D28]'
                        : '!bg-transparent !text-[#525e54] hover:!text-[#1B241D]'
                    }`}
                  >
                    <MapIcon size={13} aria-hidden="true" />
                    <span>Map</span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {viewMode === 'map' && (
            <div className="mb-8 rounded-2xl border border-[#1B241D]/10 bg-white/85 p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#103D28]">
                Select a Bioregion
              </p>
              <p className="mt-1 text-xs text-[#525e54]">
                Exact farm gate pins are shared after manual booking confirmation.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      selectedRegion === region
                        ? 'border-[#103D28] bg-[#103D28] text-[#F8F7F0]'
                        : 'border-[#1B241D]/15 bg-[#F8F7F0] text-[#1B241D] hover:border-[#103D28]'
                    }`}
                  >
                    <MapPin size={12} aria-hidden="true" />
                    {region === 'All' ? 'All Bioregions' : region}
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredStays.length > 0 ? (
            <div className="relative mt-4">
              {/* Botanical decorative layer — positioned outside CSS grid for reliable placement */}
              <div
                className="pointer-events-none hidden select-none lg:block"
                aria-hidden="true"
              >
                {/* 1. Hanging climbing vine — upper-left behind first cottage card */}
                <img
                  src="/images/botanical/climbing-vine.webp"
                  alt=""
                  className="mix-blend-multiply"
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '-68px',
                    width: '130px',
                    height: '220px',
                    objectFit: 'contain',
                    zIndex: 0,
                  }}
                />
                {/* 2. Monstera + palm frond — lower-left behind first cottage card */}
                <img
                  src="/images/botanical/monstera-palm-left.webp"
                  alt=""
                  className="mix-blend-multiply"
                  style={{
                    position: 'absolute',
                    bottom: '-18px',
                    left: '-78px',
                    width: '140px',
                    height: '205px',
                    objectFit: 'contain',
                    zIndex: 0,
                  }}
                />
                {/* 3. Small hanging branch — between first and second cards */}
                <img
                  src="/images/botanical/small-leaf-branch.webp"
                  alt=""
                  className="mix-blend-multiply"
                  style={{
                    position: 'absolute',
                    bottom: '-34px',
                    left: 'calc(33.333% - 46px)',
                    width: '92px',
                    height: '104px',
                    objectFit: 'contain',
                    zIndex: 0,
                  }}
                />
                {/* 4. Vertical leafy branch — upper-right behind third cottage card */}
                <img
                  src="/images/botanical/vertical-leaf-branch.webp"
                  alt=""
                  className="mix-blend-multiply"
                  style={{
                    position: 'absolute',
                    top: '60px',
                    right: '-62px',
                    width: '115px',
                    height: '220px',
                    objectFit: 'contain',
                    zIndex: 0,
                  }}
                />
                {/* 5. Layered monstera + palm arrangement — lower-right behind third cottage card */}
                <img
                  src="/images/botanical/monstera-palm-right.webp"
                  alt=""
                  style={{
                    position: 'absolute',
                    bottom: '-28px',
                    right: '-78px',
                    width: '175px',
                    height: '215px',
                    objectFit: 'contain',
                    zIndex: 0,
                  }}
                />
              </div>

              <div className="relative z-[1] grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredStays.map((stay, idx) => (
                  <div key={stay.slug} className="relative z-[1] flex h-full w-full overflow-visible">
                    <StayCottageCard stay={stay} index={idx} />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-[#1B241D]/12 bg-white/70 p-12 text-center">
              <p className="font-serif text-xl text-[#1B241D]">
                No farm stays match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setVerificationFilter('all');
                  setSelectedRegion('All');
                }}
                className="mt-4 cursor-pointer rounded-full bg-[#103D28] px-5 py-2 text-xs font-semibold text-white"
              >
                Show All Farm Stays
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Why Choose a Farm Stay? */}
      <section
        id="why-farm-stay"
        className="relative overflow-x-clip border-y border-[#1B241D]/8 bg-[#FAF9F1] px-4 pt-10 pb-16 md:bg-white/60 md:px-8 md:py-14 lg:py-20"
      >
        {/* Mobile-only redesigned botanical layout (< 768px) */}
        <div className="relative z-10 mx-auto max-w-[460px] md:hidden">
          {/* 1. Heading & Introduction */}
          <div className="text-center">
            <div className="mb-1.5 flex justify-center" aria-hidden="true">
              <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                <path d="M12 14C12 14 7 9 3 6C7 5 11 7 12 14Z" fill="#77A344" />
                <path d="M12 14C12 14 16 7 21 4C19 9 15 12 12 14Z" fill="#52802B" />
              </svg>
            </div>
            <div className="flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-[#2C4A34] uppercase">
              <span className="h-[1px] w-8 bg-[#2C4A34]/35" aria-hidden="true" />
              <span>Why Choose a Farm Stay?</span>
              <span className="h-[1px] w-8 bg-[#2C4A34]/35" aria-hidden="true" />
            </div>

            <h2 className="mt-2.5 font-serif text-[30px] leading-[1.15] font-medium tracking-tight text-[#103D28]">
              A slower,{' '}
              <span className="relative inline-block px-1 italic text-[#103D28]">
                <svg
                  className="pointer-events-none absolute -inset-x-1 bottom-0.5 -z-10 h-6 w-[calc(100%+8px)]"
                  viewBox="0 0 180 28"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 18C38 10 120 7 176 14C172 22 105 26 8 24C2 23 1 20 4 18Z"
                    fill="#DCE8C1"
                    opacity="0.92"
                  />
                  <path
                    d="M14 23C58 19 124 17 166 21"
                    stroke="#A5C76F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.7"
                  />
                </svg>
                greener way
              </span>{' '}
              to travel
            </h2>

            <p className="mx-auto mt-3 max-w-[360px] text-[13px] leading-relaxed text-[#4E5A50]">
              Stay with farm families, enjoy freshly grown food, and experience
              life closer to nature — simple, sustainable, and meaningful.
            </p>
          </div>

          {/* 2. Organic Farm Image with waves & side leaves */}
          <div className="relative mt-6 mb-9 flex justify-center">
            {/* Subtle light-green background waves */}
            <svg
              className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-36 w-[118%] -translate-x-1/2 -translate-y-1/2"
              viewBox="0 0 420 140"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 52C58 20 112 24 172 44C238 66 305 18 420 56V118C325 138 232 98 158 112C84 126 36 106 0 88V52Z"
                fill="#E3EDD1"
                opacity="0.7"
              />
            </svg>

            {/* Left botanical leaves */}
            <svg
              className="pointer-events-none absolute top-4 -left-1 z-20 h-20 w-16"
              viewBox="0 0 64 80"
              fill="none"
              aria-hidden="true"
            >
              <path d="M26 58C12 46 6 28 14 10C26 20 32 38 26 58Z" fill="#6E993C" />
              <path d="M24 62C10 60 2 50 1 36C12 38 21 48 24 62Z" fill="#92BE5C" />
              <path d="M30 40C28 24 34 12 45 4C44 18 39 30 30 40Z" fill="#82AE4D" />
            </svg>

            {/* Right botanical leaves */}
            <svg
              className="pointer-events-none absolute top-5 -right-1 z-20 h-20 w-16"
              viewBox="0 0 64 80"
              fill="none"
              aria-hidden="true"
            >
              <path d="M36 58C50 46 56 28 48 10C36 20 30 38 36 58Z" fill="#7CA747" />
              <path d="M38 62C52 60 60 50 61 36C50 38 41 48 38 62Z" fill="#A0CB6B" />
              <path d="M32 38C34 22 28 10 18 4C19 18 24 29 32 38Z" fill="#689337" />
            </svg>

            <div className="relative z-10 h-[176px] w-[86%] overflow-hidden rounded-[48%_52%_44%_56%/58%_42%_58%_42%] border-[3px] border-[#FCFBF5] bg-[#EAF0D8] shadow-[0_14px_30px_-12px_rgba(16,61,43,0.28)]">
              <SafeImage
                src={IMAGES.woodenVeranda}
                alt="Morning view from a wooden farm veranda overlooking lush green hills"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* 3. Feature Cards in 2x2 grid */}
          <div className="grid grid-cols-1 gap-x-3.5 gap-y-8 min-[340px]:grid-cols-2">
            {WHY_CHOOSE_BENEFITS.map((b, idx) => {
              const Icon = b.icon;
              const organicShapes = [
                'rounded-[44px_38px_46px_36px/34px_42px_36px_44px]',
                'rounded-[38px_46px_36px_44px/42px_34px_44px_36px]',
                'rounded-[42px_36px_44px_38px/36px_44px_34px_42px]',
                'rounded-[36px_44px_38px_46px/44px_36px_42px_34px]',
              ];
              return (
                <div key={b.title} className="relative pt-4">
                  {/* Overlapping top-center circular green icon badge */}
                  <div className="absolute -top-0.5 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#F2F8E3] to-[#D9EBBF] text-[#22521D] shadow-[0_6px_14px_rgba(34,82,29,0.18)] ring-1 ring-[#9FC26C]/45">
                    <Icon size={19} aria-hidden="true" />
                  </div>

                  {/* Corner botanical leaves on selected cards */}
                  {idx === 0 && (
                    <svg className="pointer-events-none absolute top-4 -left-1 z-20 h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M18 22C10 18 6 10 8 3C15 7 19 14 18 22Z" fill="#7AA546" />
                      <path d="M16 24C8 24 3 19 2 12C8 13 13 17 16 24Z" fill="#9BC564" />
                    </svg>
                  )}
                  {idx === 2 && (
                    <svg className="pointer-events-none absolute top-3 -left-1.5 z-20 h-9 w-9" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M18 22C10 18 6 10 8 3C15 7 19 14 18 22Z" fill="#6F9A3D" />
                      <path d="M16 24C8 24 3 19 2 12C8 13 13 17 16 24Z" fill="#93BE5B" />
                    </svg>
                  )}
                  {idx === 3 && (
                    <svg className="pointer-events-none absolute top-4 -right-1 z-20 h-9 w-9 -scale-x-100" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <path d="M18 22C10 18 6 10 8 3C15 7 19 14 18 22Z" fill="#7AA546" />
                      <path d="M16 24C8 24 3 19 2 12C8 13 13 17 16 24Z" fill="#9BC564" />
                    </svg>
                  )}

                  {/* Organic Cream Card */}
                  <div
                    className={`relative flex h-full flex-col justify-between overflow-hidden border border-[#DCE6C9]/90 bg-gradient-to-b from-[#FCFDF8] via-[#F7FAED] to-[#EDF4DB] px-3 pt-8 pb-0 text-center shadow-[0_12px_24px_-12px_rgba(16,61,43,0.18),inset_0_-2px_6px_rgba(130,170,85,0.12)] ${organicShapes[idx]}`}
                  >
                    <div className="relative z-10 pb-2">
                      <h3 className="font-serif text-[15px] leading-tight font-semibold text-[#103D28]">
                        {b.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-snug text-[#4E5C52]">
                        {b.desc}
                      </p>
                    </div>

                    {/* Card-specific bottom decorative illustration */}
                    <div className="relative z-10 mt-1 h-12 w-full" aria-hidden="true">
                      {idx === 0 && (
                        /* Vegetable basket */
                        <svg className="mx-auto h-full w-32" viewBox="0 0 130 48" fill="none">
                          <path d="M36 28C32 16 42 8 52 14C56 6 70 6 74 14C84 8 96 14 92 28H36Z" fill="#6FA33D" />
                          <circle cx="52" cy="25" r="6" fill="#D95338" />
                          <circle cx="65" cy="24" r="6.5" fill="#E36446" />
                          <path d="M75 26L87 18L90 22L78 29Z" fill="#E99A2E" />
                          <rect x="33" y="27" width="64" height="17" rx="3" fill="#B98A4E" />
                          <path d="M33 33H97M33 39H97" stroke="#9A6D35" strokeWidth="1.2" />
                        </svg>
                      )}
                      {idx === 1 && (
                        /* Traditional farm cottage */
                        <svg className="mx-auto h-full w-36" viewBox="0 0 144 48" fill="none">
                          <path d="M0 40C35 30 95 32 144 40V48H0V40Z" fill="#B9D18C" opacity="0.75" />
                          <circle cx="34" cy="30" r="8" fill="#6F9A3D" />
                          <circle cx="110" cy="28" r="9" fill="#5D8731" />
                          <rect x="52" y="24" width="40" height="18" rx="1.5" fill="#EDE1C4" />
                          <path d="M46 25L72 10L98 25H46Z" fill="#A97C47" />
                          <rect x="68" y="30" width="8" height="12" rx="1" fill="#6C4E2B" />
                        </svg>
                      )}
                      {idx === 2 && (
                        /* Farmland, wooden fence & farmer's hat */
                        <svg className="mx-auto h-full w-36" viewBox="0 0 144 48" fill="none">
                          <path d="M0 36C45 26 100 30 144 38V48H0V36Z" fill="#C2D89B" opacity="0.8" />
                          <path d="M46 28V44M66 26V44M86 26V44M106 28V44" stroke="#8C6239" strokeWidth="3" strokeLinecap="round" />
                          <path d="M40 33L112 31M40 39L112 37" stroke="#A17448" strokeWidth="2.4" strokeLinecap="round" />
                          <ellipse cx="76" cy="29" rx="16" ry="5" fill="#E3BC67" />
                          <path d="M66 29C67 21 85 21 86 29H66Z" fill="#D4A64A" />
                        </svg>
                      )}
                      {idx === 3 && (
                        /* Green hills & trees */
                        <svg className="h-full w-full" viewBox="0 0 160 48" fill="none" preserveAspectRatio="none">
                          <path d="M0 30C34 16 74 22 108 28C130 32 145 20 160 26V48H0V30Z" fill="#C4DBA0" opacity="0.75" />
                          <path d="M0 36C42 26 88 38 160 32V48H0V36Z" fill="#8BB554" opacity="0.85" />
                          <circle cx="24" cy="28" r="6" fill="#5E8B32" />
                          <circle cx="132" cy="26" r="7" fill="#527D28" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile-only bottom watercolor farmland landscape blending into next section */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden md:hidden"
          aria-hidden="true"
        >
          <svg className="h-20 w-full" viewBox="0 0 430 80" fill="none" preserveAspectRatio="none">
            <path d="M0 38C85 18 165 26 245 42C320 56 380 22 430 34V80H0V38Z" fill="#DCE8C8" opacity="0.55" />
            <path d="M0 54C95 38 190 60 285 46C345 36 395 46 430 52V80H0V54Z" fill="#C5D9A4" opacity="0.65" />
            <path d="M0 68C140 58 280 74 430 64V80H0V68Z" fill="#F1F0E5" opacity="0.85" />
          </svg>
        </div>

        {/* Existing Desktop & Tablet Layout (100% preserved) */}
        <div className="mx-auto hidden max-w-[1140px] items-center gap-10 md:grid md:grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <div className="relative overflow-hidden rounded-3xl shadow-xl shadow-[#1B241D]/10">
            <SafeImage
              src={IMAGES.woodenVeranda}
              alt="Morning view from a wooden farm veranda overlooking lush green hills"
              className="aspect-[16/10] w-full object-cover"
            />
            <span
              className="absolute right-4 bottom-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#103D28] shadow-lg"
              aria-hidden="true"
            >
              <Play size={18} fill="currentColor" />
            </span>
          </div>

          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#2C4A34] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              <span>Why Choose a Farm Stay?</span>
            </div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1B241D] sm:text-4xl">
              A slower, greener way to travel
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#525e54]">
              Stay with farm families, enjoy freshly grown food, and experience
              life closer to nature — simple, sustainable, and meaningful.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {WHY_CHOOSE_BENEFITS.map((b) => {
                const Icon = b.icon;
  return (
                  <div key={b.title} className="flex flex-col items-start gap-2">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCE8C9] text-[#103D28]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="text-xs font-bold text-[#1B241D]">{b.title}</h3>
                    <p className="text-[11px] leading-snug text-[#5A665D]">
                      {b.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Enquiry-Led Booking */}
      <section className="relative overflow-x-clip bg-[#F1F0E5] px-5 py-9 sm:px-8 lg:py-10">
        {/* Subtle oversized watercolor foliage silhouette behind the vine */}
        <img
          src="/images/botanical/watercolor-foliage.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-0 hidden h-full w-[420px] select-none object-contain object-left opacity-[0.08] mix-blend-multiply sm:block"
        />
        {/* Hanging climbing vine along the extreme left edge */}
        <img
          src="/images/botanical/climbing-vine.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-4 z-0 hidden h-[490px] w-[150px] select-none object-contain object-top mix-blend-multiply sm:block"
        />
        {/* Bottom-left botanical leafy branch */}
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-4 z-0 hidden h-[220px] w-[160px] select-none object-contain mix-blend-multiply sm:block"
        />
        {/* Upper-right hanging botanical branch behind the form */}
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-3 z-0 hidden h-[155px] w-[165px] -rotate-12 select-none object-contain mix-blend-multiply sm:block"
        />

        <div className="relative z-[1] mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.46fr_0.54fr] lg:gap-12">
          <div className="flex flex-col">
            <div className="mb-2 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
              <span>ENQUIRY-LED BOOKING</span>
            </div>
            <h2 className="font-serif text-[28px] leading-[1.15] font-medium tracking-tight text-[#1B241D] sm:text-[32px]">
              Calm coordination,{' '}
              <em className="font-normal italic text-[#103D28]">
                straight to the farm
              </em>
            </h2>
            <p className="mt-2.5 max-w-[440px] text-[13px] leading-relaxed text-[#525e54]">
              Because our partner cottages sit inside active agricultural
              homesteads, every request is confirmed manually with the host
              family.
            </p>

            <div className="mt-5 space-y-[10px]">
              {BOOKING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex min-h-[66px] items-center gap-3.5 rounded-[12px] border border-[#1B241D]/8 bg-[#FAF9F4] px-4 py-2.5 shadow-[0_2px_10px_rgba(16,61,40,0.04)]"
                >
                  <span className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#DCE8C9] text-xs font-bold text-[#103D28]">
                    {step.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14px] leading-snug font-bold text-[#1B241D]">
                      {step.title}
                    </h3>
                    <p className="text-[12px] leading-snug text-[#525e54]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Landscape Image Card filling left-column space below steps */}
            <div className="relative mt-5 min-h-[260px] flex-1 overflow-hidden rounded-[16px] shadow-[0_10px_28px_-12px_rgba(16,61,40,0.2)]">
              <SafeImage
                src="/images/explore-hero-farm.webp"
                alt="Traditional South Indian farm cottage with terracotta roof overlooking misty Western Ghats"
                className="absolute inset-0 !h-full !w-full object-cover object-center"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2D1D]/92 via-[#0B2D1D]/45 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B2D1D]/60 px-3 py-1 text-[11px] font-semibold text-[#F8F7F0] backdrop-blur-md">
                <Leaf size={12} className="text-[#DCE8C9]" aria-hidden="true" />
                <span>Rooted in Nature</span>
              </span>
              <div className="absolute right-5 bottom-5 left-5 text-[#F8F7F0]">
                <p className="text-[10px] font-bold tracking-[0.14em] text-[#DCE8C9] uppercase">
                  YOUR COUNTRYSIDE ESCAPE
                </p>
                <h3 className="mt-1 font-serif text-[24px] leading-tight font-medium">
                  Slow down. Breathe deeper.
                </h3>
                <p className="mt-1 text-[12px] text-[#F8F7F0]/88">
                  Discover authentic farm stays, rooted in nature.
                </p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[20px] border border-[#1B241D]/10 bg-[#FCFBF7] p-6 shadow-[0_12px_34px_-12px_rgba(16,61,40,0.12)]">
            <div className="relative z-[1]">
              <EnquiryForm
                enquiryType="farm-stay"
                heading="Check Farm Stay Availability"
                subtitle="Manual confirmation · No online payment required"
                submitLabel="SUBMIT ENQUIRY →"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Guest Stories */}
      <section className="bg-[#F8F7F0] px-5 pt-7 pb-12 sm:px-8 lg:pt-8 lg:pb-14 page-footer-blend">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="mb-1 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                <span>GUEST STORIES</span>
              </div>
              <h2 className="font-serif text-[28px] leading-[1.15] font-medium tracking-tight text-[#103D28] sm:text-[32px]">
                What our guests say
              </h2>
            </div>

            <div className="flex items-center gap-2" role="group" aria-label="Guest stories navigation">
              <button
                type="button"
                aria-label="Previous guest story"
                onClick={() =>
                  setStoryOffset((prev) => (prev - 1 + GUEST_STORIES.length) % GUEST_STORIES.length)
                }
                className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border border-[#1B241D]/18 bg-[#FAF9F4] text-[#103D28] transition hover:border-[#103D28] hover:bg-[#DCE8C9]"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next guest story"
                onClick={() =>
                  setStoryOffset((prev) => (prev + 1) % GUEST_STORIES.length)
                }
                className="inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full bg-[#103D28] text-[#F8F7F0] transition hover:bg-[#0B2D1D]"
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {orderedStories.map((story) => (
              <article
                key={story.name}
                className="flex min-h-[138px] flex-col justify-between rounded-[12px] border border-[#1B241D]/8 bg-[#FCFBF6] p-[18px] shadow-[0_4px_16px_-6px_rgba(16,61,40,0.08)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(16,61,40,0.12)]"
              >
                <p className="font-serif text-[15px] leading-snug text-[#1B241D]">
                  {story.quote}
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full text-xs font-bold ${story.accent}`}
                    >
                      {story.initials}
                    </span>
                    <div>
                      <p className="text-[13px] font-bold text-[#1B241D]">
                        {story.name}
                      </p>
                      <p className="inline-flex items-center gap-1 text-[11px] text-[#5A665D]">
                        <MapPin size={10} className="text-[#103D28]" aria-hidden="true" />
                        <span>{story.city}</span>
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-0.5 text-[#F5B52E]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
