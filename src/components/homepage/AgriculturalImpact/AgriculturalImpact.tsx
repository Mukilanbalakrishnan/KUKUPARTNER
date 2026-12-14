import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { ImpactBackground } from './ImpactBackground';
import { ImpactCTA } from './ImpactCTA';
import { ImpactCard } from './ImpactCard';
import { ImpactHeader } from './ImpactHeader';
import { ImpactPortrait } from './ImpactPortrait';
import { ImpactStatistics } from './ImpactStatistics';
import {
  IMPACT_CARDS,
  IMPACT_STATISTICS,
  type ImpactCardItem,
  type ImpactStatisticItem,
} from './impact.data';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AgriculturalImpactProps {
  cards?: ImpactCardItem[];
  statistics?: ImpactStatisticItem[];
  portraitUrl?: string;
  landscapeUrl?: string;
  ctaHref?: string;
  onLearnMore?: () => void;
}

export function AgriculturalImpact({
  cards = IMPACT_CARDS,
  statistics = IMPACT_STATISTICS,
  portraitUrl,
  landscapeUrl,
  ctaHref = '/csr-projects',
  onLearnMore,
}: AgriculturalImpactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const leftCards = cards.filter((c) => c.position.startsWith('left'));
  const rightCards = cards.filter((c) => c.position.startsWith('right'));

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-impact-header', {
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

      gsap.from('.js-impact-card-left', {
        x: -18,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.impact-ref-composition',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-impact-card-right', {
        x: 18,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.impact-ref-composition',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-impact-portrait', {
        scale: 0.96,
        duration: 0.75,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.impact-ref-composition',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-impact-stats', {
        y: 14,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.js-impact-stats',
          start: 'top 90%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="impact-ref-section"
      aria-label="Our Agricultural Impact"
    >
      <ImpactBackground landscapeUrl={landscapeUrl} />

      <div className="impact-ref-inner">
        <ImpactHeader />

        <div className="impact-ref-composition">
          <div className="impact-ref-card-col impact-ref-card-col--left">
            {leftCards.map((card) => (
              <ImpactCard key={card.id} card={card} />
            ))}
          </div>

          <div className="impact-ref-portrait-col">
            <ImpactPortrait portraitUrl={portraitUrl} />
          </div>

          <div className="impact-ref-card-col impact-ref-card-col--right">
            {rightCards.map((card) => (
              <ImpactCard key={card.id} card={card} />
            ))}
          </div>
        </div>

        <ImpactStatistics statistics={statistics} />

        <ImpactCTA ctaHref={ctaHref} onLearnMore={onLearnMore} />
      </div>
    </section>
  );
}
