import { ArrowRight, Clock, GraduationCap, Heart, Home, MapPin, ShieldCheck, Sprout, Users, Utensils } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Experience } from '../../types';
import { BotanicalFoliage } from '../common/BotanicalFoliage';
import { SafeImage } from '../common/SafeImage';

const CATEGORY_LABELS: Record<Experience['category'], string> = {
  'farm-visits': 'Farm Visit',
  'farm-stays': 'Farm Stay',
  workshops: 'Workshop',
  education: 'Education',
  'group-experiences': 'Group Experience',
};

function CategoryIcon({ category }: { category: Experience['category'] }) {
  switch (category) {
    case 'education':
      return <GraduationCap size={13} aria-hidden="true" />;
    case 'group-experiences':
      return <Users size={13} aria-hidden="true" />;
    case 'farm-stays':
      return <Home size={13} aria-hidden="true" />;
    case 'workshops':
      return <Utensils size={13} aria-hidden="true" />;
    default:
      return <Sprout size={13} aria-hidden="true" />;
  }
}

function formatCompactDuration(duration: string): string {
  const base = duration.split('(')[0].trim();
  return base.replace(/2 Nights\s*\/\s*3 Days/i, '2N / 3D').replace(/Full Day/i, '1 Day');
}

function formatCompactAudience(audience: string): string {
  return audience
    .replace('Schools & Colleges', 'Schools')
    .replace('Corporate Groups', 'Corporate')
    .replace('Solo & Couples', 'Couples');
}

export function ExperienceCard({ experience }: { experience: Experience }) {
  const detailPath = `/experiences/${experience.slug}`;
  const [liked, setLiked] = useState(false);

  return (
    <article className="exp-card">
      <div className="exp-card-media">
        <Link to={detailPath} style={{ display: 'block', width: '100%', height: '100%' }}>
          <SafeImage src={experience.coverImage} alt={experience.title} />
        </Link>
        <span className="exp-card-badge">
          <CategoryIcon category={experience.category} />
          {CATEGORY_LABELS[experience.category]}
        </span>
        <button
          type="button"
          className="exp-card-fav"
          aria-label={liked ? 'Remove from saved' : 'Save experience'}
          aria-pressed={liked}
          onClick={() => setLiked((prev) => !prev)}
        >
          <Heart
            size={15}
            fill={liked ? '#A63A2B' : 'none'}
            color={liked ? '#A63A2B' : '#103D2B'}
            aria-hidden="true"
          />
        </button>
        <div className="exp-card-corner-leaf" aria-hidden="true">
          <BotanicalFoliage variant="corner-sprig" />
        </div>
      </div>

      <div className="exp-card-body">
        <div className="exp-card-meta-row">
          <span className="exp-card-location">
            <MapPin size={13} aria-hidden="true" />
            {experience.district}
          </span>
          <span className="exp-card-verified">
            <ShieldCheck size={13} aria-hidden="true" />
            {experience.verificationLevel}
          </span>
        </div>

        <h3 className="exp-card-title">
          <Link to={detailPath}>{experience.title}</Link>
        </h3>

        <p className="exp-card-summary">{experience.summary}</p>

        <div className="exp-card-footer">
          <div className="exp-card-specs">
            <span className="exp-card-spec-item">
              <Clock size={12} aria-hidden="true" />
              {formatCompactDuration(experience.duration)}
            </span>
            <span className="exp-card-spec-item">
              <Users size={12} aria-hidden="true" />
              {formatCompactAudience(experience.suitableAudience[0])}
            </span>
          </div>

          <div className="exp-card-price-row">
            <span className="exp-card-price tabular-nums">
              {experience.indicativePrice !== null
                ? `From ₹${experience.indicativePrice.toLocaleString('en-IN')}`
                : 'Enquiry-led'}
            </span>
            <Link to={detailPath} className="exp-card-cta">
              View Details
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
