import {
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  Leaf,
  Play,
  Sprout,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { IMAGES } from '../../data/mockData';

export interface ExperienceReel {
  id: string;
  label: string;
  title: string;
  poster: string;
  videoUrl?: string;
  icon: 'visits' | 'stays' | 'workshops' | 'groups' | 'impact' | 'partner';
}

const EXPERIENCE_REELS: ExperienceReel[] = [
  {
    id: 'reel-visits',
    label: 'Farm Visits',
    title: 'Morning Walk Through Terraced Orchards',
    poster: IMAGES.farmOrchard ?? '/images/farm-dairy-orchard.jpg',
    icon: 'visits',
  },
  {
    id: 'reel-stays',
    label: 'Farm Stays',
    title: 'Sunrise Tea at the Timber Cottage',
    poster: IMAGES.farmStayCottage ?? '/images/farm-dairy-orchard.jpg',
    icon: 'stays',
  },
  {
    id: 'reel-workshops',
    label: 'Workshops',
    title: 'Hands-On Living Soil & Seed Saving',
    poster: IMAGES.soilHands ?? '/images/partner-farmer.jpg',
    icon: 'workshops',
  },
  {
    id: 'reel-groups',
    label: 'Schools & Groups',
    title: 'Outdoor Field Learning Together',
    poster: IMAGES.heroLandscape ?? '/images/farm-dairy-orchard.jpg',
    icon: 'groups',
  },
  {
    id: 'reel-impact',
    label: 'CSR Projects',
    title: 'Water Harvesting & Agroforestry',
    poster: IMAGES.farmOrchard ?? '/images/farm-dairy-orchard.jpg',
    icon: 'impact',
  },
  {
    id: 'reel-partner',
    label: 'Host Stories',
    title: 'Welcoming Guests to the Farm',
    poster: IMAGES.farmStayCottage ?? '/images/partner-farmer.jpg',
    icon: 'partner',
  },
];

function CategoryIcon({ type }: { type: ExperienceReel['icon'] }) {
  const cls = 'h-3.5 w-3.5 text-[#9dc49e]';
  switch (type) {
    case 'visits':
      return <Leaf className={cls} aria-hidden="true" />;
    case 'stays':
      return <BedDouble className={cls} aria-hidden="true" />;
    case 'workshops':
      return <Sprout className={cls} aria-hidden="true" />;
    case 'groups':
      return <Users className={cls} aria-hidden="true" />;
    case 'impact':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    default:
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function VideoSection() {
  const [page, setPage] = useState(0);
  const [activeReel, setActiveReel] = useState<ExperienceReel | null>(null);

  const totalPages = Math.ceil(EXPERIENCE_REELS.length / 3);
  const visibleReels = EXPERIENCE_REELS.slice(page * 3, page * 3 + 3);

  const handlePrev = () => {
    setPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  return (
    <section
      aria-labelledby="video-section-heading"
      className="relative overflow-hidden bg-[#f7f5ef] py-12 text-[#1b241d] sm:py-16"
    >
      {/* Top-left rich green botanical branch */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute -top-4 -left-4 h-40 w-40 drop-shadow-md sm:h-48 sm:w-48"
        aria-hidden="true"
      >
        <path d="M-8 10C48 26 92 64 128 118" stroke="#3b5e2b" strokeWidth="3" strokeLinecap="round" />
        <path d="M46 28C86 4 134 10 162 42C122 62 76 58 46 28Z" fill="#557d36" />
        <path d="M46 28C94 26 128 32 162 42" stroke="#7da656" strokeWidth="1.5" />
        <path d="M78 60C114 48 150 60 174 92C136 102 98 90 78 60Z" fill="#466b2c" />
        <path d="M36 46C10 78 14 122 44 152C68 118 66 76 36 46Z" fill="#648d41" />
        <path d="M68 82C46 112 52 152 80 178C100 144 96 108 68 82Z" fill="#3b5e2b" />
      </svg>

      {/* Top-right soft blurred sage shadow branch */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="pointer-events-none absolute -top-6 -right-6 h-44 w-44 opacity-20 blur-[2px] sm:h-56 sm:w-56"
        aria-hidden="true"
      >
        <path d="M220 10C160 35 120 75 90 130" stroke="#2c4a34" strokeWidth="4" />
        <path d="M165 40C125 18 82 26 56 58C96 76 138 68 165 40Z" fill="#2c4a34" />
        <path d="M140 76C104 66 70 80 48 112C86 122 120 108 140 76Z" fill="#2c4a34" />
        <path d="M180 68C204 98 198 140 168 168C144 134 148 94 180 68Z" fill="#2c4a34" />
      </svg>

      {/* Bottom rolling sage hill wave */}
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full sm:h-36"
        aria-hidden="true"
      >
        <path
          d="M0 90C240 40 480 135 740 95C1000 55 1220 115 1440 70V180H0V90Z"
          fill="#e6ece1"
          fillOpacity="0.85"
        />
        <path
          d="M0 120C320 155 620 85 940 120C1180 145 1340 115 1440 105V180H0V120Z"
          fill="#dce5d5"
          fillOpacity="0.65"
        />
      </svg>

      {/* Bottom-left soft blurred foreground leaf */}
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="pointer-events-none absolute -bottom-6 -left-6 h-36 w-36 opacity-55 blur-[3px] sm:h-48 sm:w-48"
        aria-hidden="true"
      >
        <path d="M-10 180C20 110 70 60 140 30C120 100 70 150 -10 180Z" fill="#527834" />
      </svg>

      {/* Bottom-right illustrated sage sprig */}
      <svg
        viewBox="0 0 160 160"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 text-[#466b2c]/55 sm:h-40 sm:w-40"
        aria-hidden="true"
      >
        <path d="M148 156C124 114 96 76 58 34" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M116 106C84 112 58 100 42 74C74 68 100 80 116 106Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
        <path d="M92 78C64 78 44 62 34 38C62 38 82 54 92 78Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
        <path d="M126 116C146 92 152 64 142 36C120 60 114 88 126 116Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-[#2c4a34] uppercase">
            <span className="h-px w-8 bg-[#2c4a34]/35" aria-hidden="true" />
            <span>In Action</span>
            <span className="h-px w-8 bg-[#2c4a34]/35" aria-hidden="true" />
          </div>

          <h2
            id="video-section-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-[#16241a] sm:text-5xl lg:text-[3.25rem]"
          >
            A <em className="italic text-[#2c4a34]">Glimpse</em> of
            <br />
            Our Experiences
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525e54] sm:text-base">
            Real moments from our farms, stays, workshops and community experiences.
          </p>
        </div>

        {/* 3-Card Portrait Reel Carousel — Full Container Width */}
        <div className="relative mt-9 sm:mt-11">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous experience videos"
            className="absolute top-1/2 -left-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#1b241d]/10 bg-white text-[#16241a] shadow-md transition hover:scale-105 hover:bg-[#16241a] hover:text-[#f7f5ef] sm:-left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {visibleReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative h-[380px] w-full overflow-hidden rounded-3xl bg-[#16241a] text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2c4a34] sm:h-[430px] lg:h-[460px]"
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Vignette */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1610]/70 via-[#0d1610]/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Centered Play Button */}
                <span className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/75 bg-[#111c14]/45 text-white shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#16241a]/80">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>

                {/* Bottom-Left Category Pill */}
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#16241a]/75 px-3.5 py-1.5 text-xs font-medium text-[#f7f5ef] backdrop-blur-md">
                  <CategoryIcon type={reel.icon} />
                  <span>{reel.label}</span>
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next experience videos"
            className="absolute top-1/2 -right-2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#1b241d]/10 bg-white text-[#16241a] shadow-md transition hover:scale-105 hover:bg-[#16241a] hover:text-[#f7f5ef] sm:-right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Reel pages">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={page === idx}
              aria-label={`Show reel page ${idx + 1}`}
              onClick={() => setPage(idx)}
              className={`h-2 rounded-full transition-all ${
                page === idx ? 'w-5 bg-[#2c4a34]' : 'w-2 bg-[#1b241d]/20 hover:bg-[#1b241d]/40'
              }`}
            />
          ))}
        </div>

        {/* Bottom Instagram Callout */}
        <div className="mt-8 flex flex-col items-center text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 !text-[#16241a] no-underline transition hover:!text-[#2c4a34]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#2c4a34]/25 bg-white text-[#2c4a34] shadow-sm transition group-hover:bg-[#2c4a34] group-hover:text-[#f7f5ef]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </span>
            <span className="font-serif text-xl font-normal sm:text-2xl">
              Follow Us on Instagram
            </span>
          </a>
          <p className="mt-1.5 text-xs text-[#525e54] sm:text-sm">
            For more real stories, behind-the-scenes and upcoming experiences.
          </p>
        </div>
      </div>

      {/* Video Lightbox Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b130e]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-[#142118] text-[#f7f5ef] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close video preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/75"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-[9/13] w-full bg-black">
              {activeReel.videoUrl ? (
                <video
                  src={activeReel.videoUrl}
                  poster={activeReel.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative h-full w-full">
                  <img
                    src={activeReel.poster}
                    alt={activeReel.title}
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#0b130e] via-transparent to-transparent p-6 text-center">
                    <span className="rounded-full border border-[#9dc49e]/30 bg-[#16241a]/80 px-3 py-1 text-[11px] font-medium text-[#9dc49e] uppercase">
                      {activeReel.label}
                    </span>
                    <p className="mt-2 font-serif text-xl text-[#f7f5ef]">{activeReel.title}</p>
                    <p className="mt-1 text-xs text-[#e5ece6]/75">
                      Add a <code className="text-[#f0cb75]">videoUrl</code> in{' '}
                      <code className="text-[#f0cb75]">EXPERIENCE_REELS</code> to play your clip.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}