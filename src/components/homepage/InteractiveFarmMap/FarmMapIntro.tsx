import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FarmCategoryFilters } from './FarmCategoryFilters';
import type { FarmCategory } from './farmMap.types';

interface FarmMapIntroProps {
  activeCategory: FarmCategory | null;
  onToggleCategory: (category: FarmCategory) => void;
  exploreAllHref?: string;
  onExploreAll?: () => void;
}

export function FarmMapIntro({
  activeCategory,
  onToggleCategory,
  exploreAllHref = '/experiences',
  onExploreAll,
}: FarmMapIntroProps) {
  return (
    <div className="farm-map-ref-intro js-farm-map-intro">
      <div className="farm-map-ref-eyebrow-pill">
        <span className="farm-map-ref-eyebrow-icon" aria-hidden="true">
          <MapPin size={14} strokeWidth={2.2} />
        </span>
        <span>EXPLORE OUR FARMS</span>
      </div>

      <h2 className="farm-map-ref-heading">
        Interactive
        <span>
          Farm <em>Map</em>
        </span>
      </h2>

      <svg
        className="farm-map-ref-gold-underline"
        viewBox="0 0 340 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 20 C85 2 215 1 338 8"
          fill="none"
          stroke="#D9EF55"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      <p className="farm-map-ref-desc">
        Discover our farm locations, ongoing projects, and the unique agricultural experiences at each site.
      </p>

      <FarmCategoryFilters
        activeCategory={activeCategory}
        onToggleCategory={onToggleCategory}
      />

      {onExploreAll ? (
        <button type="button" onClick={onExploreAll} className="farm-map-ref-explore-btn">
          <MapPin size={16} strokeWidth={2} aria-hidden="true" />
          <span>Explore All Locations</span>
          <ArrowRight size={16} strokeWidth={2} className="farm-map-ref-explore-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={exploreAllHref} className="farm-map-ref-explore-btn">
          <MapPin size={16} strokeWidth={2} aria-hidden="true" />
          <span>Explore All Locations</span>
          <ArrowRight size={16} strokeWidth={2} className="farm-map-ref-explore-arrow" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

