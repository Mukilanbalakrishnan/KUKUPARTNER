import { ArrowUpRight, Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Experience } from '../../types';
import { TiltCard } from '../animations/TiltCard';
import { Badge } from '../common/Badge';
import { SafeImage } from '../common/SafeImage';

const CATEGORY_LABELS: Record<Experience['category'], string> = {
  'farm-visits': 'Farm Visit',
  'farm-stays': 'Farm Stay',
  workshops: 'Workshop',
  education: 'Education',
  'group-experiences': 'Group Experience',
};

export function ExperienceCard({ experience }: { experience: Experience }) {
  const detailPath = `/experiences/${experience.slug}`;

  return (
    <TiltCard>
      <article
        className="card-surface"
        style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}
      >
        <Link
          to={detailPath}
          className="media-frame"
          style={{
            borderRadius: 0,
            aspectRatio: '16 / 10',
            display: 'block',
          }}
        >
          <SafeImage src={experience.coverImage} alt={experience.title} />
        </Link>

        <div
          style={{
            padding: '1.15rem 1.25rem',
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            gap: '0.65rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
            }}
          >
            <Badge tone="sage">{CATEGORY_LABELS[experience.category]}</Badge>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--color-leaf)',
              }}
            >
              <ShieldCheck size={14} aria-hidden="true" />
              {experience.verificationLevel}
            </span>
          </div>

          <div>
            <h3 className="heading-sm" style={{ marginBottom: '0.35rem' }}>
              <Link to={detailPath}>{experience.title}</Link>
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '0.85rem',
                color: 'var(--color-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <MapPin size={14} aria-hidden="true" />
              {experience.district} · {experience.farmName}
            </p>
          </div>

          <p className="line-clamp-2" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text)', lineHeight: 1.55 }}>
            {experience.summary}
          </p>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              fontSize: '0.825rem',
              color: 'var(--color-muted)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Clock size={14} aria-hidden="true" />
                {experience.duration.split('(')[0].trim()}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Users size={14} aria-hidden="true" />
                {experience.suitableAudience[0]}
              </span>
            </div>

            <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-forest)' }}>
              {experience.indicativePrice !== null
                ? `From ₹${experience.indicativePrice.toLocaleString('en-IN')}`
                : 'Request Quote'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8rem',
              color: 'var(--color-leaf)',
              fontWeight: 600,
            }}
          >
            <span>{experience.enquiryStatus}</span>
            <Link
              to={detailPath}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
            >
              View details <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
