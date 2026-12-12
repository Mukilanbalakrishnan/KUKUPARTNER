import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { AboutContent } from './AboutContent';
import { AboutStatistics, type StatItem } from './AboutStatistics';
import { CoreValues } from './CoreValues';
import { FarmImagePanels } from './FarmImagePanels';
import { OrganicBackground } from './OrganicBackground';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AboutSectionProps {
  stats?: StatItem[];
  onOurStoryClick?: () => void;
  onWatchJourneyClick?: () => void;
}

export function AboutSection({
  stats,
  onOurStoryClick,
  onWatchJourneyClick,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-about-fade', {
        y: 15,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.js-about-panel', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.js-about-stat', {
        y: 12,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.js-about-value', {
        y: 14,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.about-ref-values',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="about-ref-section"
      aria-label="About Us"
    >
      {/* Layer 1, 2, 3, 4: Mountain, Dark Forest Green Shape, Gold Line, Cream Wave */}
      <OrganicBackground />

      {/* Layer 5: Four 3D Staggered Image Panels */}
      <FarmImagePanels />

      {/* Layer 6: Left Editorial Heading, Description & Buttons */}
      <AboutContent
        onOurStoryClick={onOurStoryClick}
        onWatchJourneyClick={onWatchJourneyClick}
      />

      {/* Layer 7 (Right): Statistics */}
      <AboutStatistics stats={stats} />

      {/* Layer 7 (Bottom): Core Values */}
      <CoreValues />

      {/* Layer 8: Foreground Botanical Foliage Accents (cropped at edges, pointer-events: none) */}
      <svg
        className="about-ref-leaf about-ref-leaf--tl"
        viewBox="0 0 220 140"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-8 14C34 2 76 18 96 54C56 62 18 46 -8 14Z" fill="#2A5828" />
        <path d="M48 4C86 -6 124 8 142 38C104 44 68 32 48 4Z" fill="#3B6D34" opacity="0.9" />
        <path d="M112 2C146 -4 182 10 198 34C164 40 132 28 112 2Z" fill="#4E8342" opacity="0.82" />
        <path d="M6 52C38 42 74 56 88 86C52 92 22 80 6 52Z" fill="#214C28" opacity="0.88" />
      </svg>

      <svg
        className="about-ref-leaf about-ref-leaf--bl"
        viewBox="0 0 220 140"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-10 120C32 82 88 76 134 102C92 132 34 142 -10 120Z" fill="#3B6D34" opacity="0.72" />
        <path d="M24 136C66 96 118 92 162 120C118 148 64 152 24 136Z" fill="#4E8342" opacity="0.6" />
      </svg>

      <svg
        className="about-ref-leaf about-ref-leaf--br"
        viewBox="0 0 220 140"
        fill="none"
        aria-hidden="true"
      >
        <path d="M230 116C182 78 122 84 82 118C128 144 184 146 230 116Z" fill="#2A5828" opacity="0.88" />
        <path d="M196 138C152 104 98 106 58 136C104 158 156 158 196 138Z" fill="#4E8342" opacity="0.78" />
      </svg>
    </section>
  );
}
