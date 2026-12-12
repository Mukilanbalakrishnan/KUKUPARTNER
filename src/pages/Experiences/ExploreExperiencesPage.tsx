import { LayoutGrid, Map as MapIcon, MapPin, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TextReveal } from '../../components/animations/TextReveal';
import { ExperienceCard } from '../../components/cards/ExperienceCard';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { ModernSelect } from '../../components/common/ModernSelect';
import { getExperiences } from '../../services/api';
import type { AudienceType, Experience, ExperienceCategory, FilterState } from '../../types';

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

export function ExploreExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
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
    return list;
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

  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section style={{ paddingTop: '0.5rem', paddingBottom: '1.75rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Explore Experiences' }]} />
          <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Editorial Discovery
          </span>
          <TextReveal
            text="Explore living farms across India"
            as="h1"
            className="heading-xl"
          />
          <p className="lead" style={{ marginTop: '0.75rem' }}>
            Filter by district, season, audience, or farming practice. Every listing is
            enquiry-led with transparent indicative pricing.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <section
        aria-label="Search and filters"
        style={{
          position: 'sticky',
          top: '62px',
          zIndex: 40,
          backgroundColor: 'rgba(246, 243, 233, 0.96)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--color-border)',
          borderBottom: '1px solid var(--color-border)',
          paddingBlock: '0.9rem',
        }}
      >
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {CATEGORY_TABS.map((tab) => {
                const active = filters.category === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, category: tab.value }))}
                    style={{
                      padding: '0.45rem 1rem',
                      borderRadius: 'var(--radius-pill)',
                      border: `1px solid ${active ? 'var(--color-forest)' : 'var(--color-border-strong)'}`,
                      backgroundColor: active ? 'var(--color-forest)' : 'var(--color-surface)',
                      color: active ? 'var(--color-cream)' : 'var(--color-text)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '0.4rem' }} role="group" aria-label="View layout">
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border-strong)',
                  backgroundColor: viewMode === 'grid' ? 'var(--color-sage)' : 'var(--color-surface)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                Grid
              </button>
              <button
                type="button"
                aria-label="Region map view"
                aria-pressed={viewMode === 'map'}
                onClick={() => setViewMode('map')}
                style={{
                  padding: '0.45rem 0.75rem',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--color-border-strong)',
                  backgroundColor: viewMode === 'map' ? 'var(--color-sage)' : 'var(--color-surface)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                }}
              >
                <MapIcon size={15} aria-hidden="true" />
                Regions
              </button>
            </div>
          </div>

          <div className="filter-controls-grid">
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-muted)',
                }}
              />
              <input
                type="search"
                aria-label="Search by district, farm, or keyword"
                placeholder="Search district, crop, or farm…"
                value={filters.query}
                onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
                className="form-input"
                style={{
                  paddingLeft: '2.4rem',
                  paddingBlock: '0.56rem',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '0.86rem',
                }}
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
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1.75rem',
              fontSize: '0.9rem',
              color: 'var(--color-muted)',
            }}
          >
            <span className="tabular-nums">
              <SlidersHorizontal size={14} style={{ verticalAlign: 'middle', marginRight: '0.4rem' }} aria-hidden="true" />
              Showing {filtered.length} {filtered.length === 1 ? 'experience' : 'experiences'}
            </span>
            <button
              type="button"
              onClick={resetFilters}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-forest)',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
              }}
            >
              <X size={14} aria-hidden="true" />
              Reset filters
            </button>
          </div>

          {viewMode === 'map' ? (
            <div
              className="card-surface"
              style={{
                padding: '2rem',
                marginBottom: '2.5rem',
                backgroundColor: 'var(--color-cream)',
              }}
            >
              <h2 className="heading-md" style={{ marginBottom: '0.5rem' }}>
                Bioregion Directory
              </h2>
              <p style={{ margin: '0 0 1.5rem', color: 'var(--color-muted)', fontSize: '0.92rem' }}>
                Select a district below to filter listings. Exact farm gate coordinates are shared
                only after booking confirmation.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {districts.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setFilters((f) => ({ ...f, district: f.district === d ? 'all' : d }))}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.65rem 1.15rem',
                      borderRadius: 'var(--radius-pill)',
                      border: `1px solid ${filters.district === d ? 'var(--color-forest)' : 'var(--color-border-strong)'}`,
                      backgroundColor: filters.district === d ? 'var(--color-forest)' : 'var(--color-surface)',
                      color: filters.district === d ? 'var(--color-cream)' : 'var(--color-text)',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    <MapPin size={15} aria-hidden="true" />
                    {d}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {filtered.length === 0 ? (
            <div
              className="card-surface"
              style={{ padding: '3.5rem 2rem', textAlign: 'center', maxWidth: '36rem', marginInline: 'auto' }}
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
            <div className="grid-3">
              {filtered.map((exp) => (
                <ExperienceCard key={exp.slug} experience={exp} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
