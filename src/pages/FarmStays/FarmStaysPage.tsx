import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { TextReveal } from '../../components/animations/TextReveal';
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

const BOOKING_STEPS = [
  {
    num: '01',
    title: 'Share Preferred Dates',
    desc: 'Send your check-in window and group size—no account needed.',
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

type VerificationFilter = 'all' | 'verified' | 'unverified';

function isFarmVerified(level?: string) {
  if (!level) return false;
  return /verified/i.test(level) && !/unverified|non-verified|pending/i.test(level);
}

function StayPortraitCard({ stay }: { stay: FarmStay }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const photos = stay.gallery?.length ? stay.gallery.slice(0, 3) : [stay.coverImage];
  const currentPhoto = photos[slideIdx] ?? stay.coverImage;
  const verified = isFarmVerified(stay.verificationLevel);

  // Extract concise price before parentheses, e.g. "₹5,400 / night"
  const shortPrice = stay.indicativeTariff.split('(')[0].trim();

  return (
    <article className="group relative flex min-h-[470px] w-full flex-col justify-between overflow-hidden rounded-[26px] bg-[#16241a] shadow-xl shadow-[#1b241d]/15 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
      {/* Full-Bleed Background Photo Wrapper */}
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={currentPhoto}
          alt={stay.title}
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
      </div>

      {/* Smooth Gradient Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/20 to-[#101c13]/95"
        aria-hidden="true"
      />

      {/* Top Row: Verification Badge + Short Price Pill */}
      <div className="relative z-[2] flex items-center justify-between gap-2 p-4">
        {verified ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9dc49e]/40 bg-[#16241a]/80 px-3 py-1 text-[11px] font-semibold text-[#9dc49e] backdrop-blur-md">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>Verified · Inspected</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0cb75]/40 bg-[#16241a]/80 px-3 py-1 text-[11px] font-semibold text-[#f0cb75] backdrop-blur-md">
            <Clock size={13} aria-hidden="true" />
            <span>Non-Verified · Pending</span>
          </span>
        )}

        <span className="shrink-0 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
          {shortPrice}
        </span>
      </div>

      {/* Bottom Overlay Content */}
      <div className="relative z-[2] mt-auto flex flex-col gap-3 p-5 pt-12">
        {/* Mini Gallery Dots */}
        {photos.length > 1 && (
          <div className="flex items-center justify-center gap-1.5 pb-0.5">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Show photo ${i + 1} of ${stay.title}`}
                className={`h-1.5 rounded-full border-0 p-0 transition-all ${
                  i === slideIdx
                    ? '!w-4 !bg-white'
                    : '!w-1.5 !bg-white/45 hover:!bg-white/80'
                }`}
              />
            ))}
          </div>
        )}

        {/* Full-Width Title (no collision) */}
        <h3 className="font-serif text-xl font-medium leading-snug text-white">
          <Link to={`/stays/${stay.slug}`} className="hover:underline">
            {stay.title}
          </Link>
        </h3>

        {/* Short Description */}
        <p className="line-clamp-2 text-xs leading-relaxed text-white/80">
          {stay.summary}
        </p>

        {/* Compact Info Pills */}
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
            <MapPin size={11} aria-hidden="true" />
            <span>{stay.district}</span>
          </span>
          <span className="max-w-full truncate rounded-full border border-white/15 bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
            {stay.unitType}
          </span>
          <span className="rounded-full border border-white/15 bg-white/12 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
            {stay.occupancy}
          </span>
        </div>

        {/* Full-Width White Reserve Button */}
        <Link
          to={`/stays/${stay.slug}`}
          className="mt-1 block w-full rounded-full bg-white py-2.5 text-center text-xs font-semibold tracking-wide text-[#111c14] shadow-md transition hover:bg-[#f7f5ef]"
        >
          Reserve
        </Link>
      </div>
    </article>
  );
}

export function FarmStaysPage() {
  const [stays, setStays] = useState<FarmStay[]>([]);
  const [verificationFilter, setVerificationFilter] =
    useState<VerificationFilter>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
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
        scale: 1.12,
        yPercent: 6,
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

  const regions = useMemo(() => {
    const unique = Array.from(new Set(stays.map((s) => s.region).filter(Boolean)));
    return ['All', ...unique];
  }, [stays]);

  const filteredStays = useMemo(() => {
    return stays.filter((stay) => {
      const regionMatch =
        selectedRegion === 'All' || stay.region === selectedRegion;
      const verified = isFarmVerified(stay.verificationLevel);
      const statusMatch =
        verificationFilter === 'all' ||
        (verificationFilter === 'verified' && verified) ||
        (verificationFilter === 'unverified' && !verified);
      return regionMatch && statusMatch;
    });
  }, [stays, selectedRegion, verificationFilter]);

  return (
    <div className="bg-[#f7f5ef] text-[#1b241d]">
      {/* 1. 3D Parallax Countryside Hospitality Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[72svh] items-end overflow-hidden bg-[#142118] px-5 pt-32 pb-16 text-[#f7f5ef] sm:px-8 lg:pb-20"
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
          className="absolute inset-0 z-[2] bg-gradient-to-b from-[#102b20]/30 via-[#102b20]/55 to-[#102b20]/92"
          aria-hidden="true"
        />

        <div className="relative z-[3] mx-auto w-full max-w-[1140px]">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Farm Stays' }]} />

          <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#9dc49e] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            <span>Countryside Hospitality</span>
          </div>

          <div className="mt-3 max-w-3xl">
            <TextReveal
              text="Wake to mist over coconut palms and wood-fired hearths"
              as="h1"
              className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-[#f7f5ef] sm:text-5xl"
            />
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#f7f5ef]/85">
            Intimate stone, terracotta, and earth-plaster cottages on working
            Tamil Nadu and Western Ghats farms. Verified farms are inspected in
            person by our team; non-verified listings are open for booking while
            awaiting field inspection.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button href="#stays-list" variant="light">
              Explore Farm Stays
            </Button>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f7f5ef]/20 bg-[#142118]/60 px-4 py-2 text-xs font-medium text-[#f7f5ef]/90 backdrop-blur-md">
              <ShieldCheck size={14} className="text-[#9dc49e]" aria-hidden="true" />
              <span>Team-inspected &amp; pending-inspection tiers</span>
            </span>
          </div>
        </div>
      </section>

      {/* 2. Stays Showcase (3-Column Portrait Cards) */}
      <section id="stays-list" className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-[1140px]">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#1b241d]/12 pb-8 lg:flex-row lg:items-end">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#2c4a34] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                  <span>Handpicked Cottages</span>
                </div>
                <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1b241d] sm:text-4xl">
                  Quiet retreats rooted in{' '}
                  <em className="font-normal italic text-[#2c4a34]">working landscapes</em>
                </h2>
              </div>

              {/* Modern Toolbar: Segmented Verification Filter + Region Select */}
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="inline-flex items-center gap-1 rounded-xl border border-[#1b241d]/12 bg-white p-1 shadow-sm"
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
                        className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? '!bg-[#16241a] !text-[#f7f5ef] shadow-sm'
                            : '!bg-transparent !text-[#525e54] hover:!bg-[#f7f5ef] hover:!text-[#1b241d]'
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
                      className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#2c4a34]"
                      aria-hidden="true"
                    />
                    <select
                      aria-label="Filter farm stays by region"
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="h-10 cursor-pointer appearance-none rounded-xl border border-[#1b241d]/12 bg-white pr-9 pl-9 text-xs font-semibold text-[#1b241d] shadow-sm transition hover:border-[#2c4a34] focus:border-[#2c4a34] focus:outline-none"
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
                      &#9662;
                    </span>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* 3-Column Card Grid */}
          {filteredStays.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredStays.map((stay) => (
                <StayPortraitCard key={stay.slug} stay={stay} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-3xl border border-[#1b241d]/12 bg-white/70 p-12 text-center">
              <p className="font-serif text-xl text-[#1b241d]">
                No farm stays match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setVerificationFilter('all');
                  setSelectedRegion('All');
                }}
                className="mt-4 rounded-full bg-[#2c4a34] px-5 py-2 text-xs font-semibold text-white"
              >
                Show All Farm Stays
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Date Enquiry Section */}
      <section className="bg-[#efeadd] px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#2c4a34] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
              <span>Enquiry-Led Booking</span>
            </div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1b241d]">
              Calm coordination,{' '}
              <em className="font-normal italic text-[#2c4a34]">straight to the farm</em>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#525e54]">
              Because our partner cottages sit inside active agricultural
              homesteads, every request is confirmed manually with the host
              family.
            </p>

            <div className="mt-7 space-y-4">
              {BOOKING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#1b241d]/10 bg-white/70 p-4"
                >
                  <span className="rounded-full bg-[#2c4a34]/10 px-2.5 py-1 text-xs font-bold text-[#2c4a34]">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1b241d]">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#525e54]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#1b241d]/12 bg-white p-6 shadow-xl shadow-[#1b241d]/5 sm:p-8">
            <EnquiryForm
              enquiryType="farm-stay"
              heading="Check Farm Stay Availability"
              subtitle="Share your preferred check-in and check-out dates. Our coordination desk confirms directly with the host family."
            />
          </div>
        </div>
      </section>
    </div>
  );
}