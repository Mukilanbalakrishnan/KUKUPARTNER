import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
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
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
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

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const ambient = gsap.timeline({ repeat: -1, yoyo: true });

      // Top-left hanging vine & bottom-left/right foliage noticeable wind sway
      ambient
        .to('.about-ref-leaf--tl', {
          rotation: 10,
          x: 10,
          duration: 3.4,
          ease: 'sine.inOut',
          transformOrigin: '0% 0%',
          force3D: true,
        }, 0)
        .to('.about-ref-leaf--bl', {
          rotation: 12,
          y: -8,
          duration: 3.9,
          ease: 'sine.inOut',
          transformOrigin: '0% 100%',
          force3D: true,
        }, 0.25)
        .to('.about-ref-leaf--br', {
          rotation: -12,
          y: -8,
          duration: 4.1,
          ease: 'sine.inOut',
          transformOrigin: '100% 100%',
          force3D: true,
        }, 0.45)
        // Drifting leaves across empty spaces
        .to('.js-about-drift-leaf', {
          y: 36,
          x: 24,
          rotation: 28,
          opacity: 0.85,
          duration: 4.8,
          stagger: 0.4,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        // Butterflies curved flight + visible wing flap
        .to('.js-about-butterfly-1', {
          x: 46,
          y: -28,
          rotation: 10,
          duration: 4.6,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.1)
        .to('.js-about-butterfly-2', {
          x: -38,
          y: -22,
          rotation: -8,
          duration: 5.2,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.4)
        .to('.js-about-wing-l', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '100% 50%',
          force3D: true,
        }, 0)
        .to('.js-about-wing-r', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0)
        // Moving sunlight rays near foliage
        .to('.js-about-sun-ray', {
          x: 24,
          opacity: 0.85,
          duration: 4.5,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        // Golden sunlight particles near foliage
        .to('.js-about-sun-particle', {
          y: -18,
          opacity: 0.9,
          scale: 1.25,
          duration: 3.4,
          stagger: 0.35,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        // Outer edge growing botanical branches
        .to('.js-about-edge-branch', {
          rotation: 6,
          duration: 4.2,
          stagger: 0.3,
          ease: 'sine.inOut',
          transformOrigin: '0% 100%',
          force3D: true,
        }, 0);

      ambientTlRef.current = ambient;
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          ambientTlRef.current?.resume();
        } else {
          ambientTlRef.current?.pause();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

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

      {/* Subtle decorative botanical accents (pointer-events-none, non-obstructive) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
        {/* Moving sunlight rays near foliage */}
        <div
          className="js-about-sun-ray absolute -top-10 left-[4%] w-[42%] h-[55%] opacity-55"
          style={{
            background:
              'linear-gradient(125deg, rgba(255, 232, 163, 0.22) 0%, rgba(255, 232, 163, 0) 68%)',
            willChange: 'transform, opacity',
          }}
        />

        {/* 5 Drifting leaves */}
        <svg className="js-about-drift-leaf absolute top-[16%] left-[10%] w-7 h-7 opacity-65" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-about-drift-leaf absolute top-[24%] right-[12%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>
        <svg className="js-about-drift-leaf absolute bottom-[26%] left-[20%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#8DB654" />
        </svg>
        <svg className="js-about-drift-leaf absolute top-[48%] right-[24%] w-5 h-5 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-about-drift-leaf absolute bottom-[18%] right-[18%] w-6 h-6 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>

        {/* 2 Realistic butterflies */}
        <svg className="js-about-butterfly-1 absolute top-[20%] right-[20%] w-9 h-9 opacity-85" viewBox="0 0 36 36" fill="none">
          <path className="js-about-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#C9A652" />
          <path className="js-about-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#DFBA6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg className="js-about-butterfly-2 absolute bottom-[30%] left-[14%] w-8 h-8 opacity-80" viewBox="0 0 36 36" fill="none">
          <path className="js-about-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#8DB654" />
          <path className="js-about-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#A9CF6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        {/* Subtle golden sunlight particles near foliage */}
        <span className="js-about-sun-particle absolute top-[14%] left-[8%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-40" />
        <span className="js-about-sun-particle absolute bottom-[18%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#F7E3A3] opacity-35" />
        <span className="js-about-sun-particle absolute bottom-[22%] right-[11%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-40" />

        {/* Small outer-edge botanical branches */}
        <svg className="js-about-edge-branch absolute top-[46%] left-0 w-10 h-16 opacity-35" viewBox="0 0 40 64" fill="none">
          <path d="M0 56 Q16 36 28 12" stroke="#477A45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 36 C24 34 28 28 26 22 C20 24 16 29 16 36 Z" fill="#6BA347" />
        </svg>
        <svg className="js-about-edge-branch absolute top-[52%] right-0 w-10 h-16 opacity-35" viewBox="0 0 40 64" fill="none">
          <path d="M40 56 Q24 36 12 12" stroke="#477A45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 36 C16 34 12 28 14 22 C20 24 24 29 24 36 Z" fill="#6BA347" />
        </svg>
      </div>
    </section>
  );
}
