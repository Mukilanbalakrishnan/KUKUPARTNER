import { ArrowRight, Clock, Signal, Star, UsersRound } from 'lucide-react';
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../common/SafeImage';
import type { FarmExperience } from './experience.types';

interface FeaturedExperienceCardProps {
  experience: FarmExperience;
  onSelect?: (experience: FarmExperience) => void;
}

export function FeaturedExperienceCard({
  experience,
  onSelect,
}: FeaturedExperienceCardProps) {
  const uid = useId().replace(/:/g, '');
  const waveGradId = `expFeaturedWave-${uid}`;

  return (
    <article className="exp-ref-card exp-ref-card--featured js-exp-card">
      <SafeImage
        src={experience.image}
        alt={experience.imageAlt || `${experience.title} ${experience.highlightedTitle ?? ''}`.trim()}
        className="exp-ref-card-image"
      />

      {experience.popular && (
        <div className="exp-ref-popular-badge">
          <Star size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>Most Popular</span>
        </div>
      )}

      {/* Organic curved dark-green overlay */}
      <svg
        className="exp-ref-featured-wave"
        viewBox="0 0 600 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={waveGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#173F18" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#426B16" stopOpacity="0.94" />
          </linearGradient>
        </defs>
        <path
          d="M0 12
             C100 18 150 32 230 58
             C350 92 480 65 600 130
             L600 220
             L0 220 Z"
          fill={`url(#${waveGradId})`}
        />
      </svg>

      <div className="exp-ref-featured-content">
        <h3 className="exp-ref-featured-title">
          {experience.title}
          {experience.highlightedTitle && <span>{experience.highlightedTitle}</span>}
        </h3>

        <p className="exp-ref-featured-desc">{experience.description}</p>

        {(experience.duration || experience.ageGroup || experience.difficulty) && (
          <div className="exp-ref-meta">
            {experience.duration && (
              <span className="exp-ref-meta-item">
                <Clock size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{experience.duration}</span>
              </span>
            )}
            {experience.ageGroup && (
              <span className="exp-ref-meta-item">
                <UsersRound size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{experience.ageGroup}</span>
              </span>
            )}
            {experience.difficulty && (
              <span className="exp-ref-meta-item">
                <Signal size={15} strokeWidth={1.85} aria-hidden="true" />
                <span>{experience.difficulty}</span>
              </span>
            )}
          </div>
        )}
      </div>

      {experience.detailsUrl && !onSelect ? (
        <Link
          to={experience.detailsUrl}
          className="exp-ref-featured-arrow"
          aria-label={`Explore ${experience.title} ${experience.highlightedTitle ?? ''}`.trim()}
        >
          <ArrowRight size={20} strokeWidth={2.1} aria-hidden="true" />
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => onSelect?.(experience)}
          className="exp-ref-featured-arrow"
          aria-label={`Explore ${experience.title} ${experience.highlightedTitle ?? ''}`.trim()}
        >
          <ArrowRight size={20} strokeWidth={2.1} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}
