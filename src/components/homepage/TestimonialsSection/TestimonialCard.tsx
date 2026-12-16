import { useId } from 'react';
import { SafeImage } from '../../common/SafeImage';
import { TestimonialRating } from './TestimonialRating';
import type { TestimonialItem } from './testimonialsData';

interface TestimonialCardProps {
  item: TestimonialItem;
  position: 'left' | 'active' | 'right' | 'hidden';
  activeLandscapeUrl?: string;
  onActivate: () => void;
}

const CLIP_PATHS = {
  left: 'M0.01,0.15 C0.01,0.04 0.08,0 0.18,0.02 C0.42,0.05 0.72,0.12 0.96,0.12 L1,0.87 C1,0.95 0.91,0.98 0.81,0.98 L0.17,1 C0.06,1 0.01,0.95 0.01,0.85 Z',
  active: 'M0.01,0.12 C0.01,0.04 0.09,0 0.22,0.02 C0.44,0.05 0.68,0.09 0.92,0.06 C0.97,0.05 1,0.09 1,0.16 L1,0.88 C1,0.96 0.94,1 0.84,1 L0.16,1 C0.06,1 0,0.96 0,0.88 Z',
  right: 'M0.04,0.12 C0.28,0.12 0.58,0.05 0.82,0.02 C0.92,0 0.99,0.04 0.99,0.15 L0.99,0.85 C0.99,0.95 0.94,1 0.83,1 L0.19,0.98 C0.09,0.98 0,0.95 0,0.87 Z',
};

function FeaturedTopRightLeaf() {
  return (
    <svg
      className="testimonials-ref-active-leaf-top"
      viewBox="0 0 140 130"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tmActiveLeafTopGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#467217" />
          <stop offset="55%" stopColor="#72A428" />
          <stop offset="100%" stopColor="#AED448" />
        </linearGradient>
      </defs>
      <path
        d="M16 112 C20 56 64 16 128 10 C118 68 78 108 16 112Z"
        fill="url(#tmActiveLeafTopGrad)"
      />
      <path
        d="M22 106 C58 72 90 42 122 16"
        stroke="#E2F09A"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path d="M52 78 C48 62 52 48 62 38" stroke="#D5EA84" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
      <path d="M74 58 C88 60 100 56 108 48" stroke="#D5EA84" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

function FeaturedBottomLeftLeaf() {
  return (
    <svg
      className="testimonials-ref-active-leaf-bottom"
      viewBox="0 0 100 95"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tmActiveLeafBotGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#94C239" />
          <stop offset="100%" stopColor="#3B6815" />
        </linearGradient>
      </defs>
      <path
        d="M10 14 C50 18 82 44 88 86 C48 82 16 56 10 14Z"
        fill="url(#tmActiveLeafBotGrad)"
      />
      <path
        d="M16 20 C42 42 64 62 84 82"
        stroke="#DCF090"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

export function TestimonialCard({
  item,
  position,
  activeLandscapeUrl = '/assets/testimonials/testimonial-card-sunrise.webp',
  onActivate,
}: TestimonialCardProps) {
  const uid = useId().replace(/:/g, '');
  const isActive = position === 'active';
  const isHidden = position === 'hidden';
  const shapeKey = isActive ? 'active' : position === 'right' ? 'right' : 'left';
  const clipId = `testimonialShape-${shapeKey}-${uid}`;

  return (
    <article
      className={`testimonials-ref-slide testimonials-ref-slide--${position} ${
        isActive ? 'testimonials-ref-card--active' : 'testimonials-ref-card--side'
      }`}
      aria-hidden={isHidden || undefined}
    >
      <svg width="0" height="0" className="testimonials-ref-clip-defs" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={CLIP_PATHS[shapeKey]} />
          </clipPath>
        </defs>
      </svg>

      {isActive && <div className="testimonials-ref-active-glow" aria-hidden="true" />}

      <div
        className="testimonials-ref-card-surface"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
        onClick={!isActive && !isHidden ? onActivate : undefined}
        role={!isActive && !isHidden ? 'button' : undefined}
        tabIndex={!isActive && !isHidden ? 0 : undefined}
        aria-label={!isActive && !isHidden ? `View testimonial from ${item.name}` : undefined}
        onKeyDown={
          !isActive && !isHidden
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onActivate();
                }
              }
            : undefined
        }
      >
        {isActive && (
          <div className="testimonials-ref-active-landscape-wrap" aria-hidden="true">
            <SafeImage
              src={activeLandscapeUrl}
              alt=""
              className="testimonials-ref-active-landscape"
            />
            <div className="testimonials-ref-active-landscape-tint" />
          </div>
        )}

        <div className="testimonials-ref-card-content">
          <div className="testimonials-ref-quote-glyph" aria-hidden="true">
            &ldquo;
          </div>

          <blockquote className="testimonials-ref-quote-text">
            {item.testimonial}
          </blockquote>

          <div className="testimonials-ref-rating-wrap">
            <TestimonialRating rating={item.rating} isActive={isActive} />
          </div>

          <div className="testimonials-ref-customer">
            <div className="testimonials-ref-customer-info">
              <div className="testimonials-ref-customer-divider" aria-hidden="true" />
              <div className="testimonials-ref-customer-name">{item.name}</div>
              <div className="testimonials-ref-customer-role">{item.designation}</div>
            </div>

            <div className="testimonials-ref-avatar-wrap">
              <SafeImage
                src={item.image}
                alt={item.imageAlt || `Portrait of ${item.name}`}
                className="testimonials-ref-avatar"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative active-card leaves outside clipped surface */}
      {isActive && (
        <>
          <FeaturedTopRightLeaf />
          <FeaturedBottomLeftLeaf />
        </>
      )}
    </article>
  );
}
