import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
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
  const loopTlRef = useRef<gsap.core.Timeline | null>(null);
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

  // 12s synchronized journey loop (paused offscreen)
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const cards = gsap.utils.toArray<HTMLElement>('.js-journey-card');
      const milestones = gsap.utils.toArray<HTMLElement>('.journey-ref-milestone');
      const roadPaths = sectionRef.current.querySelectorAll<SVGPathElement>('.js-journey-road path');
      const mainRoad = roadPaths[1];

      if (mainRoad) {
        const len = mainRoad.getTotalLength();
        gsap.set(mainRoad, { strokeDasharray: len, strokeDashoffset: len });
      }

      const tl = gsap.timeline({ repeat: -1 });

      // Progressive road draw (0 - 10s)
      if (mainRoad) {
        tl.to(mainRoad, { strokeDashoffset: 0, duration: 10, ease: 'none' }, 0);
      }

      // Sequentially highlight 4 cards & pulse milestones (2.5s each)
      cards.forEach((card, idx) => {
        const start = idx * 2.5;
        tl.to(
          card,
          {
            y: -6,
            boxShadow: '0 18px 40px -10px rgba(71, 122, 69, 0.35)',
            duration: 0.45,
            ease: 'power2.out',
            force3D: true,
          },
          start
        ).to(
          card,
          {
            y: 0,
            boxShadow: '0 10px 24px -10px rgba(0, 0, 0, 0.08)',
            duration: 0.45,
            ease: 'power2.inOut',
            force3D: true,
          },
          start + 2.05
        );

        const node = milestones[idx];
        if (node) {
          tl.to(
            node,
            {
              scale: 1.18,
              boxShadow: '0 0 16px rgba(71, 122, 69, 0.55)',
              duration: 0.4,
              yoyo: true,
              repeat: 3,
              ease: 'sine.inOut',
              force3D: true,
            },
            start
          );
        }
      });

      // Destination flag & CTA glow upon completion (10 - 12s)
      tl.to(
        '.journey-ref-destination',
        {
          scale: 1.2,
          rotation: 8,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'back.out(1.6)',
          force3D: true,
        },
        10
      ).to(
        '.journey-ref-cta',
        {
          boxShadow: '0 0 24px rgba(196, 245, 0, 0.45)',
          scale: 1.03,
          duration: 0.6,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
          force3D: true,
        },
        10.2
      );

      loopTlRef.current = tl;
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          loopTlRef.current?.resume();
        } else {
          loopTlRef.current?.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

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
