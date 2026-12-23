import { ArrowRight } from 'lucide-react';
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../../common/SafeImage';
import { ServiceCardWave } from './ServiceCardWave';
import { ServiceIcon } from './ServiceIcon';
import type { ServiceItem } from './servicesData';

interface ServiceCardProps {
  service: ServiceItem;
  onSelect?: (service: ServiceItem) => void;
  isMobileActive?: boolean;
}

const ORGANIC_SHAPE_PATHS = [
  // Variant 0: gentle rising crest toward upper-right
  'M0.02,0.22 C0.02,0.14 0.18,0.12 0.34,0.09 C0.53,0.05 0.71,-0.02 0.85,0.02 C0.96,0.05 1,0.12 1,0.20 L1,0.88 C1,0.96 0.94,1 0.83,1 L0.17,1 C0.06,1 0,0.96 0,0.88 L0,0.30 Q0,0.25 0.02,0.22 Z',
  // Variant 1: slightly lower left dip
  'M0.02,0.24 C0.04,0.15 0.22,0.13 0.38,0.10 C0.56,0.06 0.72,0.00 0.87,0.03 C0.97,0.06 1,0.13 1,0.21 L1,0.88 C1,0.96 0.94,1 0.83,1 L0.17,1 C0.06,1 0,0.96 0,0.88 L0,0.31 Q0,0.26 0.02,0.24 Z',
  // Variant 2: balanced mid-arch rise
  'M0.02,0.20 C0.05,0.12 0.20,0.11 0.36,0.07 C0.54,0.03 0.70,-0.01 0.86,0.02 C0.96,0.05 1,0.11 1,0.19 L1,0.88 C1,0.96 0.94,1 0.83,1 L0.17,1 C0.06,1 0,0.96 0,0.88 L0,0.28 Q0,0.23 0.02,0.20 Z',
  // Variant 3: softer slope right
  'M0.02,0.23 C0.04,0.15 0.19,0.11 0.35,0.08 C0.52,0.04 0.69,0.00 0.84,0.03 C0.95,0.06 1,0.13 1,0.21 L1,0.88 C1,0.96 0.94,1 0.83,1 L0.17,1 C0.06,1 0,0.96 0,0.88 L0,0.30 Q0,0.25 0.02,0.23 Z',
  // Variant 4: steeper right peak
  'M0.02,0.21 C0.03,0.14 0.21,0.13 0.37,0.09 C0.55,0.04 0.73,-0.01 0.88,0.02 C0.97,0.05 1,0.12 1,0.20 L1,0.88 C1,0.96 0.94,1 0.83,1 L0.17,1 C0.06,1 0,0.96 0,0.88 L0,0.29 Q0,0.24 0.02,0.21 Z',
];

function CardBotanicalSprig() {
  return (
    <svg
      className="services-ref-card-botanical"
      viewBox="0 0 72 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 56C22 42 36 28 56 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M28 38C20 32 16 22 20 14C30 18 34 28 28 38Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M40 28C48 28 56 32 60 40C50 42 42 36 40 28Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ServiceCard({
  service,
  onSelect,
  isMobileActive = false,
}: ServiceCardProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `serviceOrganicShape-${uid}`;
  const variantIndex = (service.shapeVariant ?? 0) % ORGANIC_SHAPE_PATHS.length;
  const clipPathD = ORGANIC_SHAPE_PATHS[variantIndex];

  return (
    <div className="js-services-card" style={{ height: '100%' }}>
      <article
        className={`services-ref-card ${
          service.featured ? 'services-ref-card--featured' : ''
        } ${isMobileActive ? 'is-mobile-active' : ''}`}
      >
      <svg width="0" height="0" className="services-ref-clip-defs" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={clipPathD} />
          </clipPath>
        </defs>
      </svg>

      <div
        className="services-ref-card-surface"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
      >
        <div className="services-ref-card-image">
          <SafeImage
            src={service.image}
            alt={service.imageAlt || service.title}
            className={service.imagePosition === 'center 25%' ? 'object-[center_25%]' : 'object-center'}
          />
        </div>

        <div className="services-ref-card-content">
          <ServiceCardWave featured={service.featured} />

          <div className="services-ref-card-icon" aria-hidden="true">
            <ServiceIcon type={service.icon} />
          </div>

          <div className="services-ref-card-text-wrap">
            <h3 className="services-ref-card-title">
              {service.titleLines.length > 1 ? (
                <>
                  <span>{service.titleLines[0]}</span>
                  <br />
                  <span>{service.titleLines[1]}</span>
                </>
              ) : (
                service.title
              )}
            </h3>

            <div className="services-ref-card-desc-reveal">
              <div className="services-ref-card-desc-inner">
                <p className="services-ref-card-desc">{service.description}</p>
              </div>
            </div>
          </div>

          {service.featured ? (
            <div className="services-ref-card-gold-rule" aria-hidden="true" />
          ) : (
            <CardBotanicalSprig />
          )}

          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(service)}
              className="services-ref-card-arrow"
              aria-label={`View ${service.title}`}
            >
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </button>
          ) : (
            <Link
              to={service.href}
              className="services-ref-card-arrow"
              aria-label={`View ${service.title}`}
            >
              <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
      </article>
    </div>
  );
}
