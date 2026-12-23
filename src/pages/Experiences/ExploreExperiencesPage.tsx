import {
  ArrowRight,
  Heart,
  HeartHandshake,
  LayoutGrid,
  Leaf,
  Map as MapIcon,
  MapPin,
  Play,
  Search,
  SlidersHorizontal,
  Sprout,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExperienceCard } from '../../components/cards/ExperienceCard';
import { BotanicalFoliage } from '../../components/common/BotanicalFoliage';
import { Button } from '../../components/common/Button';
import { ModernSelect } from '../../components/common/ModernSelect';
import { useFoliageSway } from '../../hooks/useFoliageSway';
import { getExperiences } from '../../services/api';
import type { AudienceType, Experience, ExperienceCategory, FilterState } from '../../types';
import './ExploreExperiencesPage.css';

const CATEGORY_TABS: { value: ExperienceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Experiences' },
  { value: 'farm-visits', label: 'Farm Visits' },
  { value: 'farm-stays', label: 'Farm Stays' },
  { value: 'workshops', label: 'Workshops' },
  { value: 'education', label: 'Education' },
  { value: 'group-experiences', label: 'Group Experiences' },
];

const AUDIENCE_OPTIONS: (AudienceType | 'all')[] = [
  'all',
  'Families',
  'Solo & Couples',
  'Schools & Colleges',
  'Corporate Groups',
];

const TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    city: 'Mumbai',
    quote:
      '“An unforgettable experience! The farm stay was peaceful, and the hosts were so warm.”',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Rohan Mehta',
    city: 'Bengaluru',
    quote:
      '“A perfect getaway. Learnt so much about sustainable farming and living soil.”',
    avatar:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80',
  },
  {
    name: 'Priya Nair',
    city: 'Chennai',
    quote:
      '“Loved the organic cooking workshop. Fresh harvest straight from the field!”',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
  },
];

export function ExploreExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [filters, setFilters] = useState<FilterState>({
    query: '',
    district: 'all',
    category: 'all',
    audience: 'all',
    farmType: 'all',
    duration: 'all',
    budgetMax: 'all',
    sortBy: 'relevance',
  });

  useEffect(() => {
    void getExperiences().then(setExperiences);
  }, []);

  const districts = useMemo(
    () => Array.from(new Set(experiences.map((e) => e.district))),
    [experiences]
  );

  const farmTypes = useMemo(
    () => Array.from(new Set(experiences.map((e) => e.farmType))),
    [experiences]
  );

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const list = experiences.filter((item) => {
      if (q) {
        const hay = `${item.title} ${item.district} ${item.region} ${item.farmName} ${item.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.district !== 'all' && item.district !== filters.district) return false;
      if (filters.category !== 'all' && item.category !== filters.category) return false;
      if (
        filters.audience !== 'all' &&
        !item.suitableAudience.includes(filters.audience)
      ) {
        return false;
      }
      if (filters.farmType !== 'all' && item.farmType !== filters.farmType) return false;
      if (filters.budgetMax !== 'all' && item.indicativePrice !== null) {
        if (item.indicativePrice > Number(filters.budgetMax)) return false;
      }
      return true;
    });

    if (filters.sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.indicativePrice ?? 999999) - (b.indicativePrice ?? 999999)
      );
    }
    if (filters.sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) => (b.indicativePrice ?? -1) - (a.indicativePrice ?? -1)
      );
    }
    if (filters.sortBy === 'recently-checked') {
      return [...list].sort((a, b) =>
        b.recentlyChecked.localeCompare(a.recentlyChecked)
      );
    }
    const TARGET_ORDER = [
      'school-wetland-seed-ecology-field-day',
      'corporate-agroforestry-leadership-retreat',
      'nilgiri-orthodox-tea-orchard-immersion',
      'morning-shade-coffee-spice-trail',
      'living-soil-dairy-homestead-day',
      'natural-composting-kitchen-garden-workshop',
    ];
    return [...list].sort((a, b) => {
      const ia = TARGET_ORDER.indexOf(a.slug);
      const ib = TARGET_ORDER.indexOf(b.slug);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [experiences, filters]);

  const resetFilters = () => {
    setFilters({
      query: '',
      district: 'all',
      category: 'all',
      audience: 'all',
      farmType: 'all',
      duration: 'all',
      budgetMax: 'all',
      sortBy: 'relevance',
    });
  };

  const orderedTestimonials = useMemo(() => {
    return TESTIMONIALS.map(
      (_, i) => TESTIMONIALS[(i + testimonialIdx) % TESTIMONIALS.length]
    );
  }, [testimonialIdx]);

  const scrollToExperiences = () => {
    const el = document.getElementById('experiences-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const pageRef = useRef<HTMLDivElement>(null);
  useFoliageSway(pageRef, '[class*="explore-hero-foliage-"]');

  return (
    <div ref={pageRef} className="explore-page relative overflow-x-clip">
      {/* 1. Full-Bleed Hero Section */}
      <section className="explore-hero">
        <img
          src="/images/explore-hero-farm.webp"
          alt="Lush green terraced Indian farm landscape with mountains and traditional farmhouse at sunrise"
          className="explore-hero-bg-photo"
        />

        {/* Organic sweeping curve transitioning ivory/sage into the full-bleed photo */}
        <svg
          className="explore-hero-curve"
          viewBox="0 0 1440 480"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="exploreIvoryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EFF4E4" />
              <stop offset="55%" stopColor="#F8F7EF" />
              <stop offset="100%" stopColor="#F3F6EA" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L595,0 C525,95 640,195 605,295 C575,380 520,435 485,480 L0,480 Z"
            fill="url(#exploreIvoryGrad)"
          />
          <path
            d="M595,0 C525,95 640,195 605,295 C575,380 520,435 485,480 L513,480 C553,430 607,375 635,292 C667,195 555,95 630,0 Z"
            fill="rgba(220, 232, 201, 0.55)"
          />
        </svg>

        {/* Botanical decorations: far-left upper, lower-left, central S-curve (top/mid/bottom), far-right */}
        <div className="explore-hero-foliage-left" aria-hidden="true">
          <BotanicalFoliage variant="foreground-blur" />
        </div>
        <div className="explore-hero-foliage-left-crisp" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-hero-foliage-curve-top" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-hero-foliage-curve-mid" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-hero-foliage-curve-bottom" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-hero-foliage-right" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>

        <div className="explore-hero-quote">
          <span className="explore-quote-mark" aria-hidden="true">“</span>
          <span>
            Experience the roots
            <br />
            of mindful living.”
          </span>
        </div>

        <div className="container explore-hero-inner">
          <div className="explore-hero-content">
            <span className="explore-eyebrow">Editorial Discovery</span>
            <h1 className="explore-hero-title">
              Explore living farms
              <br />
              across <em>India</em>
            </h1>
            <p className="explore-hero-subtitle">
              Filter by district, season, audience, or farming practice. Every listing is
              enquiry-led with transparent indicative pricing.
            </p>
            <div className="explore-hero-actions">
              <button
                type="button"
                onClick={scrollToExperiences}
                className="explore-btn-primary"
              >
                Discover Experiences
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/about" className="explore-btn-video">
                <span className="explore-video-icon">
                  <Play size={12} fill="currentColor" aria-hidden="true" />
                </span>
                Watch Video
              </Link>
            </div>
          </div>

          <div className="explore-stats-card">
            <div className="explore-stat-item">
              <Sprout size={18} color="#103D2B" aria-hidden="true" />
              <span className="explore-stat-value">120+</span>
              <span className="explore-stat-label">Farms</span>
            </div>
            <div className="explore-stat-item">
              <Users size={18} color="#103D2B" aria-hidden="true" />
              <span className="explore-stat-value">50k+</span>
              <span className="explore-stat-label">Visitors</span>
            </div>
            <div className="explore-stat-item">
              <MapPin size={18} color="#103D2B" aria-hidden="true" />
              <span className="explore-stat-value">28+</span>
              <span className="explore-stat-label">States</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Filter Panel */}
      <section className="explore-filter-section" aria-label="Search and filters">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--filter-left"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--filter-right"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <div className="explore-filter-foliage-left" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-filter-foliage-right" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="container">
          <div className="explore-filter-panel">
            <div className="explore-filter-top">
              <div className="explore-category-tabs">
                {CATEGORY_TABS.map((tab) => {
                  const active = filters.category === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      onClick={() => setFilters((f) => ({ ...f, category: tab.value }))}
                      className={`explore-tab-btn ${active ? 'active' : ''}`}
                    >
                      {tab.value === 'all' && <Sprout size={14} aria-hidden="true" />}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="explore-view-toggle" role="group" aria-label="View layout">
                <button
                  type="button"
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`explore-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                >
                  <LayoutGrid size={14} aria-hidden="true" />
                  Grid
                </button>
                <button
                  type="button"
                  aria-label="Region map view"
                  aria-pressed={viewMode === 'map'}
                  onClick={() => setViewMode('map')}
                  className={`explore-view-btn ${viewMode === 'map' ? 'active' : ''}`}
                >
                  <MapIcon size={14} aria-hidden="true" />
                  Regions
                </button>
              </div>
            </div>

            <div className="explore-filter-bottom">
              <div className="explore-search-wrap">
                <Search size={15} className="explore-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search by district, farm, or keyword"
                  placeholder="Search district, crop, or farm…"
                  value={filters.query}
                  onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                  className="explore-search-input"
                />
              </div>

              <ModernSelect
                ariaLabel="Filter by district"
                value={filters.district}
                onChange={(val) => setFilters((f) => ({ ...f, district: val }))}
                options={[
                  { value: 'all', label: 'All Districts' },
                  ...districts.map((d) => ({ value: d, label: d })),
                ]}
              />

              <ModernSelect
                ariaLabel="Filter by audience"
                value={filters.audience}
                onChange={(val) =>
                  setFilters((f) => ({ ...f, audience: val as AudienceType | 'all' }))
                }
                options={AUDIENCE_OPTIONS.map((a) => ({
                  value: a,
                  label: a === 'all' ? 'All Audiences' : a,
                }))}
              />

              <ModernSelect
                ariaLabel="Filter by farm type"
                value={filters.farmType}
                onChange={(val) => setFilters((f) => ({ ...f, farmType: val }))}
                options={[
                  { value: 'all', label: 'All Farm Types' },
                  ...farmTypes.map((ft) => ({ value: ft, label: ft })),
                ]}
              />

              <ModernSelect
                ariaLabel="Sort experiences"
                value={filters.sortBy}
                onChange={(val) =>
                  setFilters((f) => ({
                    ...f,
                    sortBy: val as FilterState['sortBy'],
                  }))
                }
                options={[
                  { value: 'relevance', label: 'Sort: Relevance' },
                  { value: 'price-asc', label: 'Price: Low to High' },
                  { value: 'price-desc', label: 'Price: High to Low' },
                  { value: 'recently-checked', label: 'Recently Checked' },
                ]}
              />

              <button
                type="button"
                className="explore-filters-pill"
                onClick={scrollToExperiences}
              >
                <SlidersHorizontal size={14} aria-hidden="true" />
                Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Six Experience Cards Grid */}
      <section id="experiences-catalog" className="explore-catalog-section">
        <div className="explore-ambient-glow explore-ambient-glow--left" aria-hidden="true" />
        <div className="explore-ambient-glow explore-ambient-glow--right" aria-hidden="true" />
        <div className="explore-grid-foliage-left" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        <div className="explore-grid-foliage-right" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        {/* Side & bottom margin botanical foliage */}
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--mid-left"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--mid-right"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--bot-left"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--bot-right"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <div className="container">
          <div className="explore-results-bar">
            <span className="tabular-nums" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sprout size={15} color="#2A6242" aria-hidden="true" />
              Showing {filtered.length} {filtered.length === 1 ? 'experience' : 'experiences'}
            </span>
            <button type="button" onClick={resetFilters} className="explore-reset-btn">
              Reset filters
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          {viewMode === 'map' ? (
            <div
              className="card-surface"
              style={{
                padding: '1.75rem',
                marginBottom: '2rem',
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
              }}
            >
              <h2 className="heading-md" style={{ marginBottom: '0.4rem' }}>
                Bioregion Directory
              </h2>
              <p style={{ margin: '0 0 1.25rem', color: '#55665B', fontSize: '0.9rem' }}>
                Select a district below to filter listings. Exact farm gate coordinates are shared
                only after booking confirmation.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {districts.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() =>
                      setFilters((f) => ({ ...f, district: f.district === d ? 'all' : d }))
                    }
                    className={`explore-tab-btn ${filters.district === d ? 'active' : ''}`}
                  >
                    <MapPin size={14} aria-hidden="true" />
                    {d}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <div
              className="card-surface"
              style={{
                padding: '3.5rem 2rem',
                textAlign: 'center',
                maxWidth: '36rem',
                marginInline: 'auto',
                borderRadius: '20px',
              }}
            >
              <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
                No matching experiences found
              </h2>
              <p className="lead" style={{ marginInline: 'auto', marginBottom: '1.5rem', fontSize: '1rem' }}>
                Try clearing one of your filters or send us a custom enquiry for a specific district.
              </p>
              <Button onClick={resetFilters} variant="outline">
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className="explore-cards-grid">
              {filtered.map((exp) => (
                <ExperienceCard key={exp.slug} experience={exp} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Sustainability Benefits Section */}
      <section className="explore-benefits-section">
        <img
          src="/images/explore-hero-farm.webp"
          alt=""
          aria-hidden="true"
          className="explore-benefits-panorama"
        />
        <img
          src="/images/botanical/climbing-vine.webp"
          alt=""
          aria-hidden="true"
          className="explore-benefits-vine-left"
        />
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="explore-benefits-sprig-bl"
        />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="explore-benefits-grid">
            <div>
              <span className="explore-eyebrow">Why Choose Us</span>
              <h2 className="explore-section-title">
                Experience
                <br />
                Sustainable Living
              </h2>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#45574C', margin: '0 0 1.4rem', maxWidth: '21rem' }}>
                Connect with local farmers, learn sustainable practices, and be a part of India’s
                green future.
              </p>
              <Link to="/about" className="explore-btn-primary">
                Learn More
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="explore-benefits-cards">
              <div className="explore-benefit-card">
                <div className="explore-benefit-icon">
                  <Leaf size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="explore-benefit-label">Support Local Farmers</span>
              </div>
              <div className="explore-benefit-card">
                <div className="explore-benefit-icon">
                  <HeartHandshake size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="explore-benefit-label">Promote Sustainable Travel</span>
              </div>
              <div className="explore-benefit-card">
                <div className="explore-benefit-icon">
                  <Sprout size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="explore-benefit-label">Learn Organic Practices</span>
              </div>
              <div className="explore-benefit-card">
                <div className="explore-benefit-icon">
                  <Heart size={24} strokeWidth={1.8} aria-hidden="true" />
                </div>
                <span className="explore-benefit-label">Experience Authentic India</span>
              </div>
            </div>

            <div className="explore-benefits-visual">
              <svg
                viewBox="0 0 420 340"
                className="explore-benefits-blob-svg"
                role="img"
                aria-label="Young green seedlings sprouting in rich organic soil"
              >
                <defs>
                  <clipPath id="benefitsSeedlingBlob">
                    <path d="M58,72 C102,26 178,42 238,24 C308,4 374,34 396,102 C418,172 394,254 328,294 C262,334 186,314 114,302 C52,292 14,244 18,176 C22,126 32,98 58,72 Z" />
                  </clipPath>
                </defs>
                {/* Layered green organic backing shapes */}
                <path
                  d="M42,84 C88,30 172,48 238,28 C316,4 390,40 408,114 C426,188 398,274 326,310 C254,346 172,320 98,306 C36,294 2,240 8,172 C12,122 20,108 42,84 Z"
                  fill="#9DC352"
                  fillOpacity="0.55"
                />
                <path
                  d="M66,64 C112,20 184,36 244,18 C312,-2 380,30 400,98 C420,168 396,252 330,292 C266,330 190,310 120,298 C58,288 22,238 26,172 C30,124 40,88 66,64 Z"
                  fill="#5A8F32"
                  fillOpacity="0.35"
                />
                <image
                  href="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80"
                  x="0"
                  y="0"
                  width="420"
                  height="340"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#benefitsSeedlingBlob)"
                />
                <path
                  d="M58,72 C102,26 178,42 238,24 C308,4 374,34 396,102 C418,172 394,254 328,294 C262,334 186,314 114,302 C52,292 14,244 18,176 C22,126 32,98 58,72 Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="5"
                />
              </svg>
              <div className="explore-benefits-blob-leaf" aria-hidden="true">
                <BotanicalFoliage variant="corner-sprig" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="explore-testimonials-section">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--testi-left"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="explore-side-foliage explore-side-foliage--testi-right"
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <img
          src="/images/explore-hero-farm.webp"
          alt=""
          aria-hidden="true"
          className="explore-testimonials-panorama"
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="explore-testimonials-layout">
            <div>
              <span className="explore-eyebrow">Our Community</span>
              <h2 className="explore-section-title" style={{ marginBottom: '0.35rem' }}>
                Real Experiences.
                <br />
                Real Stories.
              </h2>
              <svg
                viewBox="0 0 180 12"
                className="mb-3 h-2.5 w-36"
                aria-hidden="true"
              >
                <path
                  d="M2,8 C48,2 115,2 176,9"
                  fill="none"
                  stroke="#93BA53"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#55665B', margin: '0 0 1.4rem', maxWidth: '18rem' }}>
                Hear from travellers who chose to explore farms across India.
              </p>
              <Link to="/about" className="explore-btn-outline">
                Read More Stories
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="explore-testimonials-cards-wrap">
              <div className="explore-testimonials-nav">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="explore-nav-circle"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                  }
                  className="explore-nav-circle"
                >
                  →
                </button>
              </div>
              <div className="explore-testimonials-cards">
                {orderedTestimonials.map((t) => (
                  <article key={t.name} className="explore-testimonial-card">
                    <span className="explore-testimonial-quote-badge" aria-hidden="true">
                      ”
                    </span>
                    <div className="explore-testimonial-header">
                      <img src={t.avatar} alt={t.name} className="explore-testimonial-avatar" />
                      <div>
                        <p className="explore-testimonial-name">{t.name}</p>
                        <p className="explore-testimonial-city">
                          <MapPin size={11} aria-hidden="true" />
                          <span>{t.city}</span>
                        </p>
                      </div>
                    </div>
                    <p className="explore-testimonial-quote">{t.quote}</p>
                    <div className="explore-testimonial-stars" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} fill="currentColor" aria-hidden="true" />
                      ))}
                    </div>
                    <svg
                      viewBox="0 0 260 44"
                      preserveAspectRatio="none"
                      className="explore-testimonial-wave"
                      aria-hidden="true"
                    >
                      <path
                        d="M0,44 L0,28 C65,12 125,36 190,18 C222,10 245,18 260,24 L260,44 Z"
                        fill="#DCE8C9"
                        fillOpacity="0.55"
                      />
                    </svg>
                    <div className="explore-testimonial-leaf" aria-hidden="true">
                      <BotanicalFoliage variant="corner-sprig" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full-Width Scenic CTA Banner */}
      <section className="explore-cta-banner-wrap page-footer-blend">
        <div className="container">
          <div className="explore-cta-banner">
            <img
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
              alt=""
              className="explore-cta-bg"
            />
            <div className="explore-cta-content">
              <h2 className="explore-cta-title">Ready to explore India’s living farms?</h2>
              <p className="explore-cta-sub">Plan your next farm experience today.</p>
            </div>
            <button
              type="button"
              onClick={scrollToExperiences}
              className="explore-cta-btn"
            >
              Explore Now
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom-left & bottom-right decorative leaves */}
      <img
        src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
        alt=""
        aria-hidden="true"
        className="explore-bottom-leaf-left pointer-events-none absolute bottom-2 left-0 z-[2] hidden w-28 opacity-80 sm:block"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
        alt=""
        aria-hidden="true"
        className="explore-bottom-leaf-right pointer-events-none absolute bottom-2 right-0 z-[2] hidden w-28 opacity-80 sm:block"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
