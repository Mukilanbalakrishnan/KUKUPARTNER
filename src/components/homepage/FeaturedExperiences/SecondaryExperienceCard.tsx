import { ArrowRight, GraduationCap, ShoppingBasket, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../common/SafeImage';
import type { FarmExperience } from './experience.types';

interface SecondaryExperienceCardProps {
  experience: FarmExperience;
  slotClass?: string;
  onSelect?: (experience: FarmExperience) => void;
}

function DroneSvgIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="7.5" cy="8.5" rx="4.5" ry="1.6" />
      <ellipse cx="24.5" cy="8.5" rx="4.5" ry="1.6" />
      <ellipse cx="7.5" cy="23.5" rx="4.5" ry="1.6" />
      <ellipse cx="24.5" cy="23.5" rx="4.5" ry="1.6" />
      <path d="M8.5 10.2L13 13.8M23.5 10.2L19 13.8M8.5 21.8L13 18.2M23.5 21.8L19 18.2" />
      <rect x="12.5" y="13" width="7" height="6" rx="2.2" />
      <circle cx="16" cy="16" r="1.2" />
    </svg>
  );
}

function CardBadgeIcon({ iconKey }: { iconKey: FarmExperience['iconKey'] }) {
  switch (iconKey) {
    case 'sprout':
      return <Sprout aria-hidden="true" />;
    case 'drone':
      return <DroneSvgIcon />;
    case 'basket':
      return <ShoppingBasket aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap aria-hidden="true" />;
  }
}

export function SecondaryExperienceCard({
  experience,
  slotClass = '',
  onSelect,
}: SecondaryExperienceCardProps) {
  return (
    <article className={`exp-ref-card exp-ref-card--secondary js-exp-card ${slotClass}`.trim()}>
      <SafeImage
        src={experience.image}
        alt={experience.imageAlt || experience.title}
        className="exp-ref-card-image"
      />

      <div className="exp-ref-card-icon" aria-hidden="true">
        <CardBadgeIcon iconKey={experience.iconKey} />
      </div>

      <div className="exp-ref-secondary-content">
        <h3 className="exp-ref-secondary-title">{experience.title}</h3>
        <p className="exp-ref-secondary-desc">{experience.description}</p>
      </div>

      {experience.detailsUrl && !onSelect ? (
        <Link
          to={experience.detailsUrl}
          className="exp-ref-secondary-arrow"
          aria-label={`View ${experience.title}`}
        >
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => onSelect?.(experience)}
          className="exp-ref-secondary-arrow"
          aria-label={`View ${experience.title}`}
        >
          <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}
