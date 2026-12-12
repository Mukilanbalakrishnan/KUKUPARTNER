import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Discover',
    body: 'Explore verified farms, stays, workshops, or CSR initiatives by region and season.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    alt: 'Misty tea terraces and agricultural landscape',
  },
  {
    num: '02',
    title: 'Explore',
    body: 'Learn about each farmâ€™s practices, seasonality, and guest experiences through detailed profiles.',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80',
    alt: 'Hands working with soil and compost on a farm',
  },
  {
    num: '03',
    title: 'Enquire',
    body: 'Share preferred dates and group size without creating an account. Our team coordinates with the grower.',
    image:
      'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Students learning in a school garden',
  },
  {
    num: '04',
    title: 'Experience',
    body: 'Receive clear inclusions, pricing confirmation, and exact gate directions for your visit.',
    image:
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80',
    alt: 'Long table farm dining under trees',
  },
] as const;

export function AnimatedJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-aj-header', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.animated-journey__header',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.from('.animated-journey__step', {
        opacity: 0,
        x: -20,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.animated-journey__steps',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.animated-journey__rail-fill', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.animated-journey__steps',
          start: 'top 75%',
          end: 'bottom 65%',
          scrub: 0.6,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const activeStep = JOURNEY_STEPS[activeIndex] ?? JOURNEY_STEPS[0];

  return (
    <section
      ref={sectionRef}
      className="animated-journey"
      aria-label="How It Works - Coordinated Enquiry Journey"
    >
      <div className="animated-journey__container">
        <header className="animated-journey__header">
          <div className="animated-journey__eyebrow js-aj-header">
            <span className="animated-journey__eyebrow-dot" aria-hidden="true" />
            <span>How It Works</span>
          </div>
          <div className="animated-journey__header-row">
            <h2 className="animated-journey__heading js-aj-header">
              <span>Coordinated directly </span>
              <em>with the grower</em>
            </h2>
            <p className="animated-journey__sub js-aj-header">
              A calm, four-step enquiry journey designed around real agricultural calendars.
            </p>
          </div>
        </header>

        <div className="animated-journey__layout">
          {/* Left: Interactive 4-Step Rail */}
          <div className="animated-journey__steps" role="tablist" aria-label="Journey steps">
            <div className="animated-journey__rail" aria-hidden="true">
              <div className="animated-journey__rail-fill" />
            </div>

            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`animated-journey__step ${
                    isActive ? 'animated-journey__step--active' : ''
                  }`}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <div className="animated-journey__step-head">
                    <span className="animated-journey__number">{step.num}</span>
                    <h3 className="animated-journey__title">{step.title}</h3>
                    <ArrowRight
                      size={15}
                      className="animated-journey__step-arrow"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="animated-journey__body">{step.body}</p>

                  {/* Mobile inline image */}
                  <div className="animated-journey__mobile-media">
                    <img src={step.image} alt={step.alt} loading="lazy" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Crossfading Visual Preview (Desktop) */}
          <div className="animated-journey__preview" aria-live="polite">
            <div className="animated-journey__frame">
              {JOURNEY_STEPS.map((step, idx) => (
                <img
                  key={step.num}
                  src={step.image}
                  alt={step.alt}
                  loading="lazy"
                  className={`animated-journey__preview-img ${
                    idx === activeIndex ? 'is-visible' : ''
                  }`}
                />
              ))}
              <div className="animated-journey__preview-scrim" aria-hidden="true" />
              <div className="animated-journey__preview-caption">
                <span className="animated-journey__preview-pill">
                  Step {activeStep.num} Â· {activeStep.title}
                </span>
                <p className="animated-journey__preview-alt">{activeStep.alt}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}