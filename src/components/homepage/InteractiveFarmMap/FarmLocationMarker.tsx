import { ChevronRight, Flower2, Sprout, Tent, Warehouse } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { FarmCategory, FarmLocation } from './farmMap.types';

interface FarmLocationMarkerProps {
  location: FarmLocation;
  active: boolean;
  muted?: boolean;
  onSelect: () => void;
  style?: CSSProperties;
}

function MarkerCategoryIcon({ category }: { category: FarmCategory }) {
  switch (category) {
    case 'farms':
      return <Sprout size={18} strokeWidth={2} aria-hidden="true" />;
    case 'nursery':
      return <Flower2 size={18} strokeWidth={2} aria-hidden="true" />;
    case 'facilities':
      return <Warehouse size={17} strokeWidth={2} aria-hidden="true" />;
    case 'farm-stays':
      return <Tent size={18} strokeWidth={2} aria-hidden="true" />;
  }
}

export function FarmLocationMarker({
  location,
  active,
  muted = false,
  onSelect,
  style,
}: FarmLocationMarkerProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      style={style}
      aria-pressed={active}
      aria-label={`${location.name}, ${location.city}${active ? ' (selected)' : ''}`}
      className={`farm-map-ref-marker ${active ? 'farm-map-ref-marker--active' : ''} ${
        muted ? 'farm-map-ref-marker--muted' : ''
      }`}
    >
      {/* Floating cream location pill */}
      <span className="farm-map-ref-marker-label">
        <span className="farm-map-ref-marker-icon" aria-hidden="true">
          <MarkerCategoryIcon category={location.category} />
        </span>
        <span className="farm-map-ref-marker-text">
          <span className="farm-map-ref-marker-name">{location.name}</span>
          <span className="farm-map-ref-marker-city">{location.city}</span>
        </span>
        <ChevronRight size={15} strokeWidth={2.2} className="farm-map-ref-marker-chevron" aria-hidden="true" />
      </span>

      {/* Upright lime-green geographical pin */}
      <span className="farm-map-ref-pin-wrap" aria-hidden="true">
        <svg viewBox="0 0 48 60" className="farm-map-ref-pin">
          <path
            d="M24 2 C11 2 2 12 2 24 C2 39 24 58 24 58 C24 58 46 39 46 24 C46 12 37 2 24 2Z"
            fill="#D9EF55"
          />
          <circle cx="24" cy="23" r="9" fill="#47751F" />
        </svg>
        <span className="farm-map-ref-ground-ring" />
      </span>
    </button>
  );
}

