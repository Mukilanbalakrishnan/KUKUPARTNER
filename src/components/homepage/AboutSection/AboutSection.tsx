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

      {/* Layer 8: Realistic Foreground Botanical Foliage from public/leaf */}
      <img
        src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
        alt=""
        aria-hidden="true"
        className="about-ref-leaf about-ref-leaf--tl object-contain"
        loading="lazy"
        decoding="async"
      />

      <img
        src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
        alt=""
        aria-hidden="true"
        className="about-ref-leaf about-ref-leaf--bl object-contain"
        loading="lazy"
        decoding="async"
      />

      <img
        src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
        alt=""
        aria-hidden="true"
        className="about-ref-leaf about-ref-leaf--br object-contain"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
