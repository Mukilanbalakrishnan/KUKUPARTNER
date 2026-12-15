import { CalendarDays, Check, Headset, Search, Sprout } from 'lucide-react';
import { SafeImage } from '../../common/SafeImage';
import type { JourneyStep } from './journey.data';

interface JourneyCardProps {
  step: JourneyStep;
  index: number;
}

function StepIcon({ iconKey }: { iconKey: JourneyStep['iconKey'] }) {
  switch (iconKey) {
    case 'search':
      return <Search aria-hidden="true" />;
    case 'calendar':
      return <CalendarDays aria-hidden="true" />;
    case 'headset':
      return <Headset aria-hidden="true" />;
    case 'sprout':
      return <Sprout aria-hidden="true" />;
  }
}

function DiscoverLaptopVisual({ image, alt }: { image: string; alt: string }) {
  return (
    <div className="journey-ref-laptop-scene" aria-label={alt}>
      <div className="journey-ref-laptop">
        <div className="journey-ref-laptop-screen">
          <div className="journey-ref-laptop-topbar">
            <span />
            <span />
            <span />
          </div>
          <SafeImage src={image} alt={alt} className="journey-ref-laptop-photo" />
        </div>
        <div className="journey-ref-laptop-base" />
      </div>
    </div>
  );
}

function PlanCalendarVisual() {
  const days = Array.from({ length: 20 }, (_, i) => i + 1);
  const highlighted = new Set([4, 8, 9, 13, 15]);

  return (
    <div className="journey-ref-calendar-scene" aria-hidden="true">
      <div className="journey-ref-calendar-stand">
        <div className="journey-ref-calendar-spirals">
          {Array.from({ length: 8 }, (_, idx) => (
            <span key={idx} className="journey-ref-calendar-ring" />
          ))}
        </div>
        <div className="journey-ref-calendar-header" />
        <div className="journey-ref-calendar-grid">
          {days.map((d) => (
            <span
              key={d}
              className={`journey-ref-calendar-cell ${
                highlighted.has(d) ? 'journey-ref-calendar-cell--active' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function JourneyCard({ step, index }: JourneyCardProps) {
  return (
    <li className={`journey-ref-card journey-ref-card--step-${index + 1} js-journey-card`}>
      {/* Overlapping numbered dark-green leaf badge */}
      <div className="journey-ref-step-number" aria-hidden="true">
        {step.number}
      </div>

      {/* Upper-right circular icon badge */}
      <div className="journey-ref-step-icon" aria-hidden="true">
        <StepIcon iconKey={step.iconKey} />
      </div>

      <div className="journey-ref-card-content">
        <h3 className="journey-ref-card-title">{step.title}</h3>
        <p className="journey-ref-card-desc">{step.description}</p>
      </div>

      {/* Custom visual for 01 (Laptop) & 02 (Spiral Calendar), Photo for 03 & 04 */}
      <div className="journey-ref-card-img-wrap">
        {step.id === 'discover' ? (
          <DiscoverLaptopVisual image={step.image} alt={step.imageAlt} />
        ) : step.id === 'plan' ? (
          <PlanCalendarVisual />
        ) : (
          <SafeImage
            src={step.image}
            alt={step.imageAlt}
            className={`journey-ref-card-img ${
              step.imagePosition === 'center 20%' ? 'object-[center_20%]' : 'object-center'
            }`}
          />
        )}
      </div>

      {step.hasCalendarCheck && (
        <div className="journey-ref-calendar-check" aria-hidden="true">
          <Check size={20} strokeWidth={2.6} />
        </div>
      )}
    </li>
  );
}
