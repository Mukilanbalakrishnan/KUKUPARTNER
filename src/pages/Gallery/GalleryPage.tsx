import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calendar,
  Camera,
  Images,
  LayoutGrid,
  Leaf,
  Mountain,
  Play,
  Sprout,
  Users,
  Video,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../components/common/SafeImage';
import { DEFAULT_GALLERY_ITEMS } from '../../components/homepage/FarmGallery/gallery.data';
import { GalleryLightbox } from '../../components/homepage/FarmGallery/GalleryLightbox';
import type { GalleryItem } from '../../components/homepage/FarmGallery/gallery.types';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './GalleryPage.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PageFilterId = 'all' | 'farm-life' | 'experiences' | 'people' | 'nature' | 'events';

interface GalleryPageEntry extends GalleryItem {
  pageFilter: Exclude<PageFilterId, 'all'>;
  durationLabel?: string;
}

const THREE_ITEM_PATTERNS: readonly (readonly [number, number, number])[] = [
  [6, 3, 3],
  [3, 6, 3],
  [3, 3, 6],
  [4, 4, 4],
];

function getAdaptiveColSpans(total: number): number[] {
  if (total <= 0) return [];
  if (total === 1) return [12];
  if (total === 2) return [6, 6];
  if (total === 3) return [4, 4, 4];
  if (total === 4) return [3, 3, 3, 3];

  const spans: number[] = [];
  let remaining = total;
  let patternIdx = 0;

  while (remaining > 0) {
    if (remaining === 4) {
      spans.push(3, 3, 3, 3);
      remaining = 0;
    } else if (remaining === 2) {
      spans.push(6, 6);
      remaining = 0;
    } else {
      const pattern = THREE_ITEM_PATTERNS[patternIdx % THREE_ITEM_PATTERNS.length];
      spans.push(pattern[0], pattern[1], pattern[2]);
      remaining -= 3;
      patternIdx += 1;
    }
  }

  return spans;
}

const PAGE_FILTERS: readonly {
  id: PageFilterId;
  label: string;
  icon: typeof LayoutGrid;
}[] = [
  { id: 'all', label: 'All', icon: LayoutGrid },
  { id: 'farm-life', label: 'Farm Life', icon: Sprout },
  { id: 'experiences', label: 'Experiences', icon: Mountain },
  { id: 'people', label: 'People', icon: Users },
  { id: 'nature', label: 'Nature', icon: Leaf },
  { id: 'events', label: 'Events', icon: Calendar },
];

const GALLERY_PAGE_ENTRIES: GalleryPageEntry[] = DEFAULT_GALLERY_ITEMS.map((item, idx) => {
  const filterMap: Record<string, Exclude<PageFilterId, 'all'>> = {
    cultivation: 'nature',
    'farm-life': 'farm-life',
    harvest: 'people',
    visitors: 'experiences',
    videos: 'events',
  };
  return {
    ...item,
    pageFilter: filterMap[item.category] ?? 'farm-life',
    durationLabel: item.type === 'video' ? (idx % 2 === 0 ? '02:36' : '01:24') : undefined,
  };
});

function getMobileColSpans(total: number): number[] {
  if (total <= 0) return [];
  if (total === 1) return [2];
  if (total === 2) return [1, 1];

  const spans: number[] = [];
  let remaining = total;

  while (remaining > 0) {
    if (remaining === 1) {
      spans.push(2);
      remaining = 0;
    } else if (remaining === 2) {
      spans.push(1, 1);
      remaining = 0;
    } else {
      spans.push(2, 1, 1);
      remaining -= 3;
    }
  }

  return spans;
}

export function GalleryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);
  const [activeFilter, setActiveFilter] = useState<PageFilterId>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_PAGE_ENTRIES;
    return GALLERY_PAGE_ENTRIES.filter((entry) => entry.pageFilter === activeFilter);
  }, [activeFilter]);

  const adaptiveSpans = useMemo(
    () => getAdaptiveColSpans(filteredItems.length),
    [filteredItems.length]
  );

  const mobileSpans = useMemo(
    () => getMobileColSpans(filteredItems.length),
    [filteredItems.length]
  );

  const photoCount = useMemo(
    () => GALLERY_PAGE_ENTRIES.filter((i) => i.type === 'image').length,
    []
  );
  const videoCount = useMemo(
    () => GALLERY_PAGE_ENTRIES.filter((i) => i.type === 'video').length,
    []
  );

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;
      gsap.from('.js-gallery-page-card', {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gallery-page-bento',
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: pageRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={pageRef} className="gallery-page">
      {/* 1. Full-Width Gallery Hero Banner */}
      <section className="gallery-page-hero" aria-label="Our Gallery">
        {/* Desktop & Tablet Banner */}
        <img
          src="/assets/gallery/gallery-hero-banner.jpg"
          alt="Our Gallery — A visual journey through our farms, experiences, people and community."
          className="gallery-page-hero-img hidden md:block"
          loading="eager"
          decoding="async"
        />

        {/* Mobile-Only Hero Composition (<= 767px) */}
        <div className="gallery-page-hero-mobile md:hidden">
          <div className="gallery-page-hero-mobile-bg" aria-hidden="true" />

          <div className="gallery-page-hero-mobile-content">
            <div className="gallery-page-hero-mobile-text">
              <span className="gallery-page-hero-mobile-icon" aria-hidden="true">
                <Camera size={20} strokeWidth={1.8} />
              </span>
              <h1 className="gallery-page-hero-mobile-title">
                Our <span>Gallery</span>
              </h1>
              <p className="gallery-page-hero-mobile-sub">
                A visual journey through our farms, experiences, people and community.
              </p>
              <span className="gallery-page-hero-mobile-bar" aria-hidden="true" />
            </div>

            {/* Camera & Curved Filmstrip with Real Gallery Imagery */}
            <div className="gallery-page-hero-mobile-art" aria-hidden="true">
              <svg viewBox="0 0 210 110" fill="none" className="w-full h-auto">
                <defs>
                  <clipPath id="filmFrame1">
                    <rect x="88" y="47" width="30" height="24" rx="3" transform="rotate(-11 88 47)" />
                  </clipPath>
                  <clipPath id="filmFrame2">
                    <rect x="125" y="40" width="30" height="24" rx="3" transform="rotate(-5 125 40)" />
                  </clipPath>
                  <clipPath id="filmFrame3">
                    <rect x="162" y="38" width="30" height="24" rx="3" transform="rotate(4 162 38)" />
                  </clipPath>
                </defs>
                {/* Curved filmstrip */}
                <path
                  d="M72 48 C 110 34, 152 24, 198 32 L 204 72 C 158 64, 118 76, 80 88 Z"
                  fill="#ffffff"
                  fillOpacity="0.94"
                  stroke="#d8e6c3"
                  strokeWidth="2"
                />
                <image
                  href={DEFAULT_GALLERY_ITEMS[0]?.image}
                  x="84"
                  y="41"
                  width="38"
                  height="32"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#filmFrame1)"
                />
                <image
                  href={DEFAULT_GALLERY_ITEMS[1]?.image}
                  x="122"
                  y="36"
                  width="36"
                  height="32"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#filmFrame2)"
                />
                <image
                  href={DEFAULT_GALLERY_ITEMS[2]?.image}
                  x="159"
                  y="35"
                  width="36"
                  height="32"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#filmFrame3)"
                />
                {/* Vintage camera */}
                <rect x="18" y="54" width="58" height="38" rx="7" fill="#232b24" stroke="#d9e3cf" strokeWidth="1.5" />
                <rect x="34" y="47" width="24" height="8" rx="3" fill="#323d33" />
                <circle cx="47" cy="73" r="14" fill="#121813" stroke="#b8c9a8" strokeWidth="2.5" />
                <circle cx="47" cy="73" r="8" fill="#2a3d2e" stroke="#dff28f" strokeWidth="1.2" />
                <circle cx="44" cy="70" r="2.5" fill="#ffffff" fillOpacity="0.7" />
              </svg>
            </div>
          </div>

          {/* Bottom Green & Cream Waves */}
          <svg
            className="gallery-page-hero-mobile-wave"
            viewBox="0 0 390 42"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 18 C 95 4, 185 34, 285 20 C 335 13, 368 15, 390 22 L 390 42 L 0 42 Z"
              fill="#7fa843"
              fillOpacity="0.85"
            />
            <path
              d="M0 28 C 110 14, 210 38, 320 26 C 355 22, 375 24, 390 28 L 390 42 L 0 42 Z"
              fill="#faf8ef"
            />
          </svg>
        </div>
      </section>

      {/* 2. Content Section with Botanical & Farmland Background */}
      <div className="gallery-page-content-wrap">
        <div className="gallery-page-bg" aria-hidden="true">
          {/* Flowing contour lines */}
          <svg
            className="gallery-page-bg-contours"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M-60 180 C 180 120, 320 260, 540 210 C 760 160, 960 60, 1220 130 C 1340 162, 1420 130, 1500 110"
              stroke="rgba(131, 155, 69, 0.16)"
              strokeWidth="1.5"
            />
            <path
              d="M-60 220 C 200 160, 340 300, 560 248 C 790 194, 980 96, 1240 166 C 1360 198, 1430 168, 1500 148"
              stroke="rgba(131, 155, 69, 0.11)"
              strokeWidth="1.2"
            />
            <path
              d="M-80 540 C 140 480, 260 610, 480 570 C 740 520, 980 420, 1260 500 C 1380 534, 1440 510, 1520 490"
              stroke="rgba(104, 138, 56, 0.12)"
              strokeWidth="1.4"
            />
            <path
              d="M-80 575 C 160 518, 280 644, 500 604 C 760 554, 1000 456, 1280 534 C 1390 564, 1450 542, 1520 522"
              stroke="rgba(104, 138, 56, 0.08)"
              strokeWidth="1.1"
            />
          </svg>

          {/* Top-left botanical corner leaves */}
          <svg
            className="gallery-page-bg-leaf gallery-page-bg-leaf--tl"
            viewBox="0 0 220 180"
            fill="none"
          >
            <path
              d="M-10 18 C 35 28, 72 52, 105 92"
              stroke="#6a9435"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M18 32 C 42 10, 74 14, 86 38 C 60 48, 34 46, 18 32 Z"
              fill="#7fa843"
              opacity="0.82"
            />
            <path
              d="M46 50 C 76 34, 108 42, 118 68 C 90 76, 60 70, 46 50 Z"
              fill="#648d31"
              opacity="0.78"
            />
            <path
              d="M10 46 C 4 76, 20 104, 46 112 C 52 86, 36 58, 10 46 Z"
              fill="#8bb34e"
              opacity="0.75"
            />
            <path
              d="M68 72 C 98 66, 126 80, 132 104 C 106 106, 78 92, 68 72 Z"
              fill="#769f3c"
              opacity="0.7"
            />
          </svg>

          {/* Top-right botanical corner leaves */}
          <svg
            className="gallery-page-bg-leaf gallery-page-bg-leaf--tr"
            viewBox="0 0 220 180"
            fill="none"
          >
            <path
              d="M230 16 C 185 28, 148 54, 114 96"
              stroke="#6a9435"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M202 30 C 178 8, 146 12, 134 36 C 160 46, 186 44, 202 30 Z"
              fill="#7fa843"
              opacity="0.82"
            />
            <path
              d="M174 48 C 144 32, 112 40, 102 66 C 130 74, 160 68, 174 48 Z"
              fill="#648d31"
              opacity="0.78"
            />
            <path
              d="M210 44 C 216 74, 200 102, 174 110 C 168 84, 184 56, 210 44 Z"
              fill="#8bb34e"
              opacity="0.75"
            />
            <path
              d="M152 70 C 122 64, 94 78, 88 102 C 114 104, 142 90, 152 70 Z"
              fill="#769f3c"
              opacity="0.7"
            />
          </svg>

          {/* Layered farmland hills along bottom and side edges */}
          <svg
            className="gallery-page-bg-hills"
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id="galleryHillBack" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#cfe0b0" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#9ab96f" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="galleryHillMid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a7c479" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#6c9442" stopOpacity="0.68" />
              </linearGradient>
              <linearGradient id="galleryHillFront" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7da54c" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#467128" stopOpacity="0.82" />
              </linearGradient>
            </defs>
            <path
              d="M0 160 C 160 95, 310 175, 520 195 C 740 216, 940 155, 1160 130 C 1300 114, 1385 125, 1440 140 L 1440 360 L 0 360 Z"
              fill="url(#galleryHillBack)"
            />
            <path
              d="M0 215 C 180 165, 360 225, 580 245 C 820 266, 1060 195, 1280 180 C 1360 174, 1410 182, 1440 192 L 1440 360 L 0 360 Z"
              fill="url(#galleryHillMid)"
            />
            <path
              d="M0 268 C 220 232, 420 278, 690 292 C 940 305, 1180 248, 1440 235 L 1440 360 L 0 360 Z"
              fill="url(#galleryHillFront)"
            />
          </svg>
        </div>

      {/* Floating Stats Panel & Category Filters */}
      <section className="gallery-page-controls mx-auto w-[88%] max-w-[1320px]">
        <div className="flex justify-center">
          <div className="gallery-page-stats-bar">
            <div className="gallery-page-stat">
              <span className="gallery-page-stat-icon" aria-hidden="true">
                <Images size={18} />
              </span>
              <div>
                <div className="gallery-page-stat-val tabular-nums">{photoCount}</div>
                <div className="gallery-page-stat-lbl">Photos</div>
              </div>
            </div>
            <div className="gallery-page-stat">
              <span className="gallery-page-stat-icon" aria-hidden="true">
                <Video size={18} />
              </span>
              <div>
                <div className="gallery-page-stat-val tabular-nums">{videoCount}</div>
                <div className="gallery-page-stat-lbl">Videos</div>
              </div>
            </div>
            <div className="gallery-page-stat">
              <span className="gallery-page-stat-icon" aria-hidden="true">
                <Sprout size={18} />
              </span>
              <div>
                <div className="gallery-page-stat-val tabular-nums">{PAGE_FILTERS.length - 1}</div>
                <div className="gallery-page-stat-lbl">Categories</div>
              </div>
            </div>
          </div>
        </div>

        <div className="gallery-page-filters" role="tablist" aria-label="Filter gallery items">
          {PAGE_FILTERS.map(({ id, label, icon: Icon }) => {
            const active = activeFilter === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(id);
                  setLightboxIdx(null);
                }}
                className={`gallery-page-filter-btn ${active ? 'is-active' : ''}`}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Asymmetric Bento Gallery */}
      <section className="mx-auto w-[88%] max-w-[1320px]" aria-label="Farm gallery items">
        <div className="gallery-page-bento">
          {filteredItems.map((item, idx) => {
            const colSpan = adaptiveSpans[idx] ?? 4;
            const mobileSpan = mobileSpans[idx] ?? 1;
            const isOddLastOnTablet =
              filteredItems.length % 2 === 1 && idx === filteredItems.length - 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  setReturnFocusEl(e.currentTarget);
                  setLightboxIdx(idx);
                }}
                className={`js-gallery-page-card gallery-page-card gallery-page-card--span-${colSpan} gallery-page-card--mobile-${
                  mobileSpan === 2 ? 'wide' : 'portrait'
                }${isOddLastOnTablet ? ' gallery-page-card--tablet-full' : ''}`}
                aria-label={`Open ${item.title}`}
              >
              <SafeImage
                src={item.image}
                alt={item.alt}
                className="gallery-page-card-img"
              />
              <div className="gallery-page-card-overlay" aria-hidden="true" />

              {item.type === 'video' && (
                <>
                  <span className="gallery-page-video-play" aria-hidden="true">
                    <Play size={22} fill="currentColor" className="translate-x-0.5" />
                  </span>
                  {item.durationLabel && (
                    <span className="gallery-page-duration-badge tabular-nums">
                      <Play size={10} fill="currentColor" aria-hidden="true" />
                      {item.durationLabel}
                    </span>
                  )}
                </>
              )}

              <div className="gallery-page-card-meta">
                <h2 className="gallery-page-card-title">{item.title}</h2>
                <span className="gallery-page-card-arrow" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              </div>
            </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Farmland CTA Banner */}
      <section className="gallery-page-cta-banner page-footer-blend">
        <div className="mx-auto w-[88%] max-w-[1320px]">
          <div className="gallery-page-cta-card">
            <div className="gallery-page-cta-left">
              <Camera size={38} strokeWidth={1.6} className="text-[#dff28f]" aria-hidden="true" />
              <div>
                <h2 className="m-0 font-serif text-2xl font-semibold text-[#fffdf5]">
                  Explore Our Moments
                </h2>
                <p className="mt-1 mb-0 text-sm text-[#fffdf5]/85">
                  Farms &middot; People &middot; Nature &middot; Experiences
                </p>
              </div>
            </div>

            <Link to="/experiences" className="gallery-page-cta-btn">
              <span>Explore Experiences</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      </div>

      {/* Lightbox & Video Playback Modal */}
      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
        returnFocusTo={returnFocusEl}
      />
    </div>
  );
}
