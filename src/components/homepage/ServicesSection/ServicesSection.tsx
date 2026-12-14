import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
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
  const reducedMotion = useReducedMotion();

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

        <div className="services-ref-grid">
          {services.slice(0, 6).map((service, index) => (
            <ServiceCard
              key={service.id}
              service={{
                ...service,
                shapeVariant: service.shapeVariant ?? index,
              }}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
