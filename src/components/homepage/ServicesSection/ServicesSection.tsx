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

      gsap.from('.js-services-fade', {
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-services-heading', {
        y: 12,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-services-card', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-ref-grid',
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="services-ref-section"
      aria-label="Our Services"
    >
      <ServicesBackground landscapeUrl={landscapeUrl} />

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

        {/* Mobile-only slider controls (< 768px) */}
        <div className="mt-3 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Previous service"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/20 bg-[#FCFBF6] text-[#103D28] shadow-xs transition disabled:opacity-40"
          >
            <ChevronLeft size={18} aria-hidden="true" />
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
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/20 bg-[#FCFBF6] text-[#103D28] shadow-xs transition disabled:opacity-40"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
