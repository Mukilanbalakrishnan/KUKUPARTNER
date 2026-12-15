import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { JourneyBackground } from './JourneyBackground';
import { JourneyCTA } from './JourneyCTA';
import { JourneyCard } from './JourneyCard';
import { JourneyHeader } from './JourneyHeader';
import { JourneyPathway } from './JourneyPathway';
import { JOURNEY_STEPS, type JourneyStep } from './journey.data';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FarmExperienceJourneyProps {
  steps?: JourneyStep[];
  landscapeUrl?: string;
  ctaHref?: string;
  onStartJourney?: () => void;
}

export function FarmExperienceJourney({
  steps = JOURNEY_STEPS,
  landscapeUrl,
  ctaHref = '/contact',
  onStartJourney,
}: FarmExperienceJourneyProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-journey-header', {
        y: 12,
        duration: 0.65,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-journey-card', {
        y: 18,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: '.journey-ref-cards',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.js-journey-cta', {
        y: 12,
        duration: 0.65,
        delay: 0.12,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-journey-cta',
          start: 'top 92%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="journey-ref-section"
      aria-label="Plan Your Farm Experience"
    >
      <JourneyBackground landscapeUrl={landscapeUrl} />

      <div className="journey-ref-inner">
        <JourneyHeader />

        <div className="journey-ref-stage">
          <ol className="journey-ref-cards">
            {steps.map((step, idx) => (
              <JourneyCard key={step.id} step={step} index={idx} />
            ))}
          </ol>

          <JourneyPathway />
        </div>

        <JourneyCTA ctaHref={ctaHref} onStartJourney={onStartJourney} />
      </div>
    </section>
  );
}
