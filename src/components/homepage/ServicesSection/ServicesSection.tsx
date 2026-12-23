import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { ServiceCard } from './ServiceCard';
import { ServicesBackground } from './ServicesBackground';
import { ServicesHeader } from './ServicesHeader';
import { DEFAULT_SERVICES, type ServiceItem } from './servicesData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ServicesSectionProps {
  services?: ServiceItem[];
  allServicesHref?: string;
  landscapeUrl?: string;
  onAllServices?: () => void;
  onSelectService?: (service: ServiceItem) => void;
}

export function ServicesSection({
  services = DEFAULT_SERVICES,
  allServicesHref = '/experiences',
  landscapeUrl,
  onAllServices,
  onSelectService,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();
  const visibleServices = services.slice(0, 6);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(visibleServices.length - 1, index));
    setActiveSlide(clamped);
    const el = gridRef.current;
    if (!el) return;
    const child = el.children[clamped] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({
        left: child.offsetLeft,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  const handleGridScroll = () => {
    const el = gridRef.current;
    if (!el) return;
    const firstChild = el.children[0] as HTMLElement | undefined;
    if (!firstChild) return;
    const step = firstChild.offsetWidth;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(visibleServices.length - 1, idx)));
    }
  };

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-services-heading', {
        y: 12,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.js-services-card', {
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.services-ref-grid',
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

      ambient
        .to('.services-ref-foliage--top-left', {
          rotation: 10,
          x: 8,
          duration: 3.6,
          ease: 'sine.inOut',
          transformOrigin: '0% 0%',
          force3D: true,
        }, 0)
        .to('.services-ref-foliage--bottom-right', {
          rotation: -10,
          y: -6,
          duration: 4.0,
          ease: 'sine.inOut',
          transformOrigin: '100% 100%',
          force3D: true,
        }, 0.2)
        .to('.js-services-drift-leaf', {
          y: 30,
          x: 20,
          rotation: 24,
          opacity: 0.8,
          duration: 4.6,
          stagger: 0.45,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-services-birds', {
          x: 34,
          y: -10,
          opacity: 0.55,
          duration: 5.5,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-services-butterfly-1', {
          x: 42,
          y: -22,
          rotation: 8,
          duration: 4.4,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.1)
        .to('.js-services-butterfly-2', {
          x: -36,
          y: -18,
          rotation: -8,
          duration: 5.0,
          ease: 'sine.inOut',
          force3D: true,
        }, 0.35)
        .to('.js-services-wing-l', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '100% 50%',
          force3D: true,
        }, 0)
        .to('.js-services-wing-r', {
          scaleX: 0.24,
          duration: 0.2,
          repeat: 24,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0)
        .to('.js-services-sun-particle', {
          y: -14,
          opacity: 0.85,
          scale: 1.2,
          duration: 3.2,
          stagger: 0.35,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-services-grass', {
          skewX: 8,
          duration: 2.8,
          stagger: 0.2,
          ease: 'sine.inOut',
          transformOrigin: '50% 100%',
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
      className="services-ref-section"
      aria-label="Our Services"
    >
      <ServicesBackground landscapeUrl={landscapeUrl} />

      {/* Non-obstructive agricultural & botanical ambient layers */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[4]" aria-hidden="true">
        {/* Distant birds */}
        <svg className="js-services-birds absolute top-[12%] left-[18%] w-20 h-10 opacity-40" viewBox="0 0 100 50" fill="none">
          <path d="M10 22 Q15 17 20 22 Q25 17 30 22" stroke="#183828" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M46 14 Q50 10 54 14 Q58 10 62 14" stroke="#183828" strokeWidth="1.2" strokeLinecap="round" />
        </svg>

        {/* Drifting leaves */}
        <svg className="js-services-drift-leaf absolute top-[18%] right-[16%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-services-drift-leaf absolute top-[26%] left-[10%] w-5 h-5 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>

        {/* Butterflies above cards */}
        <svg className="js-services-butterfly-1 absolute top-[16%] left-[34%] w-8 h-8 opacity-85" viewBox="0 0 36 36" fill="none">
          <path className="js-services-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#C9A652" />
          <path className="js-services-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#DFBA6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <svg className="js-services-butterfly-2 absolute top-[20%] right-[28%] w-7 h-7 opacity-80" viewBox="0 0 36 36" fill="none">
          <path className="js-services-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#8DB654" />
          <path className="js-services-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#A9CF6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        {/* Sunlight particles */}
        <span className="js-services-sun-particle absolute top-[14%] left-[24%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-40" />
        <span className="js-services-sun-particle absolute top-[22%] right-[22%] w-1.5 h-1.5 rounded-full bg-[#F7E3A3] opacity-35" />

        {/* Grass along bottom edge */}
        <svg className="js-services-grass absolute bottom-0 left-[6%] w-16 h-8 opacity-45" viewBox="0 0 64 32" fill="none">
          <path d="M8 32 Q10 16 14 8 Q16 20 14 32 Z" fill="#477A45" />
          <path d="M24 32 Q28 14 34 6 Q34 20 30 32 Z" fill="#6BA347" />
          <path d="M44 32 Q46 18 50 10 Q52 22 48 32 Z" fill="#477A45" />
        </svg>
        <svg className="js-services-grass absolute bottom-0 right-[8%] w-16 h-8 opacity-45" viewBox="0 0 64 32" fill="none">
          <path d="M12 32 Q14 16 18 8 Q20 20 18 32 Z" fill="#477A45" />
          <path d="M30 32 Q34 14 40 6 Q40 20 36 32 Z" fill="#6BA347" />
        </svg>
      </div>

      <div className="services-ref-inner">
        <ServicesHeader
          allServicesHref={allServicesHref}
          onAllServices={onAllServices}
        />

        <div
          ref={gridRef}
          onScroll={handleGridScroll}
          className="services-ref-grid"
        >
          {visibleServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={{
                ...service,
                shapeVariant: service.shapeVariant ?? index,
              }}
              onSelect={onSelectService}
              isMobileActive={inView && activeSlide === index}
            />
          ))}
        </div>

        {/* Mobile-only slider controls (< 768px) with curved botanical lines & leaf sprigs */}
        <div className="services-mobile-controls relative mt-[10px] flex items-center justify-center gap-3 md:hidden">
          <svg
            viewBox="0 0 96 42"
            fill="none"
            aria-hidden="true"
            className="services-mobile-sprig services-mobile-sprig--left pointer-events-none h-9 w-20 shrink-0"
          >
            <path d="M4 36 C28 10, 56 26, 92 20" stroke="#78A744" strokeWidth="1.25" strokeLinecap="round" opacity="0.65" />
            <path d="M22 25 C16 17 18 9 25 7 C27 15 26 21 22 25 Z" fill="#6BB319" />
            <path d="M12 31 C6 25 6 18 11 15 C15 20 15 26 12 31 Z" fill="#8CD12D" />
            <path d="M28 24 C34 21 39 23 41 28 C35 30 30 28 28 24 Z" fill="#4D910E" />
          </svg>

          <div className="relative flex items-center justify-center gap-2.5">
            <svg
              viewBox="0 0 64 20"
              fill="none"
              aria-hidden="true"
              className="services-mobile-sprig services-mobile-sprig--top pointer-events-none absolute -top-3.5 left-1/2 h-4 w-14 -translate-x-1/2"
            >
              <path d="M4 16 Q32 4 60 14" stroke="#78A744" strokeWidth="1.15" strokeLinecap="round" opacity="0.6" />
              <path d="M24 10 C28 4 36 2 42 5 C37 11 30 13 24 10 Z" fill="#6BB319" />
            </svg>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous service"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/20 bg-[#FCFBF6] text-[#103D28] shadow-xs transition disabled:opacity-40"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Service slides">
              {visibleServices.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSlide === idx}
                  aria-label={`Go to ${s.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    activeSlide === idx ? 'w-5 bg-[#103D28]' : 'w-2 bg-[#103D28]/25'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToSlide(activeSlide + 1)}
              disabled={activeSlide === visibleServices.length - 1}
              aria-label="Next service"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/20 bg-[#FCFBF6] text-[#103D28] shadow-xs transition disabled:opacity-40"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <svg
            viewBox="0 0 96 42"
            fill="none"
            aria-hidden="true"
            className="services-mobile-sprig services-mobile-sprig--right pointer-events-none h-9 w-20 shrink-0 -scale-x-100"
          >
            <path d="M4 36 C28 10, 56 26, 92 20" stroke="#78A744" strokeWidth="1.25" strokeLinecap="round" opacity="0.65" />
            <path d="M22 25 C16 17 18 9 25 7 C27 15 26 21 22 25 Z" fill="#6BB319" />
            <path d="M12 31 C6 25 6 18 11 15 C15 20 15 26 12 31 Z" fill="#8CD12D" />
            <path d="M28 24 C34 21 39 23 41 28 C35 30 30 28 28 24 Z" fill="#4D910E" />
          </svg>
        </div>
      </div>
    </section>
  );
}
