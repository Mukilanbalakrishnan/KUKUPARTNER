import { ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Farm } from '../../types';
import { TiltCard } from '../animations/TiltCard';
import { Badge } from '../common/Badge';
import { SafeImage } from '../common/SafeImage';

export function FarmCard({ farm }: { farm: Farm }) {
  return (
    <TiltCard>
      <article
        className="card-surface"
        style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}
      >
        <Link
          to={`/farms/${farm.slug}`}
          className="media-frame"
          style={{ borderRadius: 0, aspectRatio: '16 / 10', display: 'block' }}
        >
          <SafeImage src={farm.coverImage} alt={`${farm.name} in ${farm.district}`} />
        </Link>

        <div style={{ padding: '1.15rem 1.25rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.65rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
            <Badge tone="cream">{farm.farmType}</Badge>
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
              {farm.verificationLevel}
            </span>
          </div>

          <div>
            <h3 className="heading-sm" style={{ marginBottom: '0.25rem' }}>
              <Link to={`/farms/${farm.slug}`}>{farm.name}</Link>
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '0.82rem',
                color: 'var(--color-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
              }}
            >
              <MapPin size={13} aria-hidden="true" />
              {farm.district}, {farm.region}
            </p>
          </div>

          <p className="line-clamp-2" style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text)', lineHeight: 1.55 }}>
            {farm.summary}
          </p>

          <div
            style={{
              marginTop: 'auto',
              paddingTop: '1rem',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.85rem',
            }}
          >
            <span style={{ color: 'var(--color-muted)' }}>{farm.indicativeRange}</span>
            <Link
              to={`/farms/${farm.slug}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontWeight: 700,
                color: 'var(--color-forest)',
              }}
            >
              Explore farm <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
