import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function EditorialTestimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !TESTIMONIALS.length) return;

      gsap.from('.js-et-header', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.editorial-testimonials__header',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.editorial-testimonials__slide', {
        opacity: 0,
        y: 26,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.editorial-testimonials__track',
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  if (!TESTIMONIALS.length) return null;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      ref={sectionRef}
      className="editorial-testimonials"
      aria-label="Testimonials & Farm Stories"
    >
      <div className="editorial-testimonials__container">
        <header className="editorial-testimonials__header">
          <div>
            <div className="editorial-testimonials__eyebrow js-et-header">
              <span className="editorial-testimonials__eyebrow-dot" aria-hidden="true" />
              <span>Field Notes</span>
            </div>
            <h2 className="editorial-testimonials__heading js-et-header">
              <span>What guests </span>
              <em>carry home</em>
            </h2>
          </div>

          <div className="editorial-testimonials__controls js-et-header">
            <button
              type="button"
              className="editorial-testimonials__ctrl-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="editorial-testimonials__ctrl-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </header>

        <div
          className="editorial-testimonials__track"
          role="region"
          aria-label="Testimonials"
        >
          {TESTIMONIALS.map((t, idx) => {
            const isActive = idx === activeIndex;
            const initial = t.author.trim().charAt(0).toUpperCase();

            return (
              <article
                key={t.author}
                className={`editorial-testimonials__slide ${
                  isActive ? 'editorial-testimonials__slide--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                tabIndex={0}
              >
                <div className="editorial-testimonials__card">
                  <div className="editorial-testimonials__card-top">
                    <span className="editorial-testimonials__quote-icon" aria-hidden="true">
                      <Quote size={16} />
                    </span>
                    <span className="editorial-testimonials__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="editorial-testimonials__quote">{t.quote}</p>

                  <footer className="editorial-testimonials__footer">
                    <span className="editorial-testimonials__avatar" aria-hidden="true">
                      {initial}
                    </span>
                    <div>
                      <p className="editorial-testimonials__author">{t.author}</p>
                      <p className="editorial-testimonials__role">{t.role}</p>
                    </div>
                  </footer>
                </div>
              </article>
            );
          })}
        </div>

        <div className="editorial-testimonials__nav">
          {TESTIMONIALS.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.author}
                type="button"
                className={`editorial-testimonials__dot ${
                  isActive ? 'editorial-testimonials__dot--active' : ''
                }`}
                aria-label={`Testimonial ${idx + 1}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}