import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { FounderCard } from './FounderCard';
import { FoundersBackground } from './FoundersBackground';
import { FoundersIntro } from './FoundersIntro';
import { MiniatureFarmDiorama } from './MiniatureFarmDiorama';
import { DEFAULT_FOUNDERS, type Founder } from './foundersData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FoundersSectionProps {
  founders?: Founder[];
  landscapeUrl?: string;
  onMeetTeam?: () => void;
  meetTeamHref?: string;
}

export function FoundersSection({
  founders = DEFAULT_FOUNDERS,
  landscapeUrl,
  onMeetTeam,
  meetTeamHref = '/about',
}: FoundersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-founders-reveal', {
        y: 14,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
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

      ambient
        .to('.founders-ref-foliage--top-left', {
          rotation: 12,
          x: 10,
          duration: 3.5,
          ease: 'sine.inOut',
          transformOrigin: '0% 0%',
          force3D: true,
        }, 0)
        .to('.founders-ref-foliage--top-right', {
          rotation: -10,
          y: -6,
          duration: 4.0,
          ease: 'sine.inOut',
          transformOrigin: '100% 0%',
          force3D: true,
        }, 0.2)
        .to('.founders-ref-foliage--mid-left', {
          rotation: 8,
          x: 6,
          duration: 4.4,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0.35)
        .to('.founders-ref-foliage--bottom-right', {
          rotation: -10,
          y: -8,
          duration: 3.8,
          ease: 'sine.inOut',
          transformOrigin: '100% 100%',
          force3D: true,
        }, 0.15)
        .to('.js-founders-drift-leaf', {
          y: 34,
          x: 22,
          rotation: 26,
          opacity: 0.85,
          duration: 4.8,
          stagger: 0.4,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-founders-butterfly-1', {
          x: 42,
          y: -26,
          rotation: 10,
          duration: 4.5,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.1)
        .to('.js-founders-butterfly-2', {
          x: -36,
          y: -20,
          rotation: -8,
          duration: 5.1,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.4)
        .to('.js-founders-wing-l', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '100% 50%',
          force3D: true,
        }, 0)
        .to('.js-founders-wing-r', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0)
        .to('.js-founders-creeper', {
          rotation: 6,
          duration: 4.2,
          stagger: 0.3,
          ease: 'sine.inOut',
          transformOrigin: '0% 100%',
          force3D: true,
        }, 0)
        .to('.js-founders-sun-particle', {
          y: -16,
          opacity: 0.85,
          scale: 1.25,
          duration: 3.4,
          stagger: 0.35,
          ease: 'sine.inOut',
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
      className="founders-ref-section"
      aria-label="Our Founders"
    >
      <FoundersBackground landscapeUrl={landscapeUrl} />

      <MiniatureFarmDiorama />

      <div className="founders-ref-layout">
        <FoundersIntro onMeetTeam={onMeetTeam} meetTeamHref={meetTeamHref} />

        <div className="founders-ref-cards">
          {founders.slice(0, 2).map((founder, idx) => (
            <FounderCard
              key={founder.id}
              founder={founder}
              className={idx === 0 ? 'founders-ref-card--first' : 'founders-ref-card--second'}
            />
          ))}
        </div>
      </div>

      {/* Subtle decorative botanical accents (pointer-events-none, non-obstructive) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
        {/* 5 Drifting leaves */}
        <svg className="js-founders-drift-leaf absolute top-[14%] left-[12%] w-7 h-7 opacity-65" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-founders-drift-leaf absolute top-[22%] right-[14%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>
        <svg className="js-founders-drift-leaf absolute bottom-[24%] left-[18%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#8DB654" />
        </svg>
        <svg className="js-founders-drift-leaf absolute top-[48%] right-[10%] w-5 h-5 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-founders-drift-leaf absolute bottom-[16%] right-[22%] w-6 h-6 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>

        {/* 2 Realistic butterflies */}
        <svg className="js-founders-butterfly-1 absolute top-[18%] right-[22%] w-9 h-9 opacity-85" viewBox="0 0 36 36" fill="none">
          <path className="js-founders-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#C9A652" />
          <path className="js-founders-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#DFBA6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg className="js-founders-butterfly-2 absolute bottom-[28%] left-[12%] w-8 h-8 opacity-80" viewBox="0 0 36 36" fill="none">
          <path className="js-founders-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#8DB654" />
          <path className="js-founders-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#A9CF6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        {/* Outer-edge growing creepers */}
        <svg className="js-founders-creeper absolute top-[44%] left-0 w-10 h-16 opacity-35" viewBox="0 0 40 64" fill="none">
          <path d="M0 56 Q16 36 28 12" stroke="#477A45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 36 C24 34 28 28 26 22 C20 24 16 29 16 36 Z" fill="#6BA347" />
        </svg>
        <svg className="js-founders-creeper absolute top-[50%] right-0 w-10 h-16 opacity-35" viewBox="0 0 40 64" fill="none">
          <path d="M40 56 Q24 36 12 12" stroke="#477A45" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M24 36 C16 34 12 28 14 22 C20 24 24 29 24 36 Z" fill="#6BA347" />
        </svg>

        {/* Subtle golden light particles */}
        <span className="js-founders-sun-particle absolute top-[16%] left-[8%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-40" />
        <span className="js-founders-sun-particle absolute bottom-[20%] left-[10%] w-1.5 h-1.5 rounded-full bg-[#F7E3A3] opacity-35" />
        <span className="js-founders-sun-particle absolute bottom-[24%] right-[12%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-40" />
      </div>
    </section>
  );
}
