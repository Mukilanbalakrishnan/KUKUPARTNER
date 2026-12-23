import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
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
  const loopTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);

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

  // Continuous impact waves, connection paths & icon animations (paused offscreen)
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const tl = gsap.timeline({ repeat: -1 });

      // Expanding circular waves around farmer portrait
      tl.fromTo(
        '.js-impact-wave',
        { scale: 0.85, opacity: 0.55 },
        {
          scale: 1.35,
          opacity: 0,
          duration: 2.6,
          stagger: 0.8,
          repeat: 1,
          ease: 'power1.out',
          force3D: true,
        },
        0
      )
        // Curved connection paths from farmer to cards
        .fromTo(
          '.js-impact-conn',
          { strokeDashoffset: 120 },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            stagger: 0.35,
            ease: 'power2.out',
          },
          0.2
        )
        // Subtle icon micro-animations inside cards (no card movement)
        .to(
          '.impact-ref-card-icon',
          {
            scale: 1.1,
            duration: 0.6,
            stagger: 0.35,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
            force3D: true,
          },
          0.4
        )
        // Subtle CTA ripple
        .to(
          '.impact-ref-cta',
          {
            boxShadow: '0 0 20px rgba(71, 122, 69, 0.35)',
            duration: 0.7,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          },
          3.4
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
      className="impact-ref-section"
      aria-label="Our Agricultural Impact"
    >
      <ImpactBackground landscapeUrl={landscapeUrl} />

      <div className="impact-ref-inner">
        <ImpactHeader />

        <div className="impact-ref-composition relative">
          {/* Curved connection paths from farmer portrait to cards */}
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block z-[1]"
            viewBox="0 0 1000 420"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path className="js-impact-conn" d="M460 180 Q360 120 260 110" stroke="#75943F" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />
            <path className="js-impact-conn" d="M460 250 Q360 300 260 310" stroke="#75943F" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />
            <path className="js-impact-conn" d="M540 180 Q640 120 740 110" stroke="#75943F" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />
            <path className="js-impact-conn" d="M540 250 Q640 300 740 310" stroke="#75943F" strokeWidth="2" strokeDasharray="6 6" opacity="0.55" />
          </svg>

          <div className="impact-ref-card-col impact-ref-card-col--left">
            {leftCards.map((card) => (
              <ImpactCard key={card.id} card={card} />
            ))}
          </div>

          <div className="impact-ref-portrait-col relative">
            <span className="js-impact-wave pointer-events-none absolute inset-0 rounded-full border-2 border-[#75943F]/40" aria-hidden="true" />
            <span className="js-impact-wave pointer-events-none absolute inset-0 rounded-full border-2 border-[#C9A652]/35" aria-hidden="true" />
            <ImpactPortrait portraitUrl={portraitUrl} />
          </div>

          <div className="impact-ref-card-col impact-ref-card-col--right">
            {rightCards.map((card) => (
              <ImpactCard key={card.id} card={card} />
            ))}
          </div>
        </div>

        <div className="mt-8 relative z-10">
          <ImpactStatistics statistics={statistics} />
        </div>

        <ImpactCTA ctaHref={ctaHref} onLearnMore={onLearnMore} />
      </div>
    </section>
  );
}
