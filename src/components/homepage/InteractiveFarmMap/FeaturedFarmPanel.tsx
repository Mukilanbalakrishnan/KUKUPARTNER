import { ArrowRight, Play, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../common/SafeImage';
import { FarmStatistics } from './FarmStatistics';
import type { FarmLocation } from './farmMap.types';

interface FeaturedFarmPanelProps {
  location: FarmLocation | null;
  onPlayVideo: (location: FarmLocation, triggerEl?: HTMLElement | null) => void;
  onViewDetails?: (location: FarmLocation) => void;
}

export function FeaturedFarmPanel({
  location,
  onPlayVideo,
  onViewDetails,
}: FeaturedFarmPanelProps) {
  if (!location) return null;

  return (
    <div className="farm-map-ref-featured-panel js-farm-map-panel" role="region" aria-label="Featured farm details">
      <div className="farm-map-ref-featured-thumb">
        <SafeImage
          src={location.thumbnail}
          alt={`${location.name} in ${location.city}`}
          className="farm-map-ref-featured-img"
        />
        {location.videoUrl && (
          <button
            type="button"
            className="farm-map-ref-featured-play"
            aria-label={`Play video for ${location.name} — ${location.city}`}
            onClick={(e) => onPlayVideo(location, e.currentTarget)}
          >
            <Play size={19} fill="currentColor" strokeWidth={1.6} className="translate-x-0.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="farm-map-ref-featured-info">
        <div className="farm-map-ref-featured-eyebrow">
          <span className="farm-map-ref-featured-badge" aria-hidden="true">
            <Sprout size={12} strokeWidth={2.2} />
          </span>
          <span>FEATURED LOCATION</span>
        </div>

        <h3 className="farm-map-ref-featured-name">
          {location.name} &ndash; {location.city}
        </h3>

        <p className="farm-map-ref-featured-desc">{location.description}</p>
      </div>

      <FarmStatistics
        acres={location.acres}
        cropVarieties={location.cropVarieties}
        experiences={location.experiences}
      />

      <div className="farm-map-ref-featured-action">
        {location.detailsUrl && !onViewDetails ? (
          <Link to={location.detailsUrl} className="farm-map-ref-details-btn">
            <span>View Details</span>
            <ArrowRight size={16} strokeWidth={2} className="farm-map-ref-details-arrow" aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => onViewDetails?.(location)}
            className="farm-map-ref-details-btn"
          >
            <span>View Details</span>
            <ArrowRight size={16} strokeWidth={2} className="farm-map-ref-details-arrow" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

