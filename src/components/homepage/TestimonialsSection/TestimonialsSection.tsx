import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import { TestimonialsBackground } from './TestimonialsBackground';
import { TestimonialsCarousel } from './TestimonialsCarousel';
import { TestimonialsHeader } from './TestimonialsHeader';
import { DEFAULT_TESTIMONIALS, type TestimonialItem } from './testimonialsData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
  panoramaUrl?: string;
  activeLandscapeUrl?: string;
}

export function TestimonialsSection({
  testimonials = DEFAULT_TESTIMONIALS,
  panoramaUrl,
  activeLandscapeUrl,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);

  const initialIndex = (() => {
    const featuredIdx = testimonials.findIndex((t) => t.featured);
    if (featuredIdx >= 0) return featuredIdx;
    return testimonials.length >= 2 ? 1 : 0;
  })();

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const safeActiveIndex =
    testimonials.length > 0 ? Math.min(activeIndex, testimonials.length - 1) : 0;

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-testimonials-header', {
        opacity: 0,
        y: 12,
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

      gsap.from('.js-testimonials-carousel', {
        opacity: 0,
        y: 16,
        duration: 0.75,
        delay: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  if (!testimonials.length) return null;

  return (
    <section
      ref={sectionRef}
      className="testimonials-ref-section"
      aria-label="Client Testimonials"
    >
      <TestimonialsBackground panoramaUrl={panoramaUrl} />

      <div className="testimonials-ref-inner">
        <TestimonialsHeader />

        <TestimonialsCarousel
          testimonials={testimonials}
          activeIndex={safeActiveIndex}
          activeLandscapeUrl={activeLandscapeUrl}
          onChangeIndex={setActiveIndex}
        />
      </div>
    </section>
  );
}
