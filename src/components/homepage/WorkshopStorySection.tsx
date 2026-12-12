import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { ArrowRight, Clock, Sprout, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WORKSHOPS } from '../../data/mockData';
import { SafeImage } from '../common/SafeImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function WorkshopStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const workshop = WORKSHOPS[0];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !workshop) return;

      gsap.from('.js-ws-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.workshop-story__copy',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.workshop-story__frame', {
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.workshop-story__media',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.workshop-story__media', {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.workshop-story__media',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  if (!workshop) return null;

  return (
    <section
      ref={sectionRef}
      className="workshop-story"
      aria-label="Workshops & Learning"
    >
      <div className="workshop-story__grid">
        {/* Left: Editorial Copy & Workshop Details */}
        <div className="workshop-story__copy">
          <div className="workshop-story__eyebrow js-ws-reveal">
            <span className="workshop-story__eyebrow-dot" aria-hidden="true" />
            <span>Workshops &amp; Learning</span>
          </div>

          <h2 className="workshop-story__heading js-ws-reveal">
            <span>Learn from the soil, </span>
            <em>with your hands</em>
          </h2>

          <p className="workshop-story__lead js-ws-reveal">
            Practical, regenerative agriculture taught by growers who live it.
            From compost craft to pollinator design, every workshop is rooted in
            real farm work.
          </p>

          <div className="workshop-story__meta-card js-ws-reveal">
            <div className="workshop-story__meta-topic">
              <Sprout size={16} aria-hidden="true" />
              <span>{workshop.topic}</span>
            </div>
            <div className="workshop-story__meta-pills">
              <span className="workshop-story__meta-pill">
                <Clock size={14} aria-hidden="true" />
                <span>{workshop.duration}</span>
              </span>
              <span className="workshop-story__meta-pill">
                <Users size={14} aria-hidden="true" />
                <span>{workshop.capacity}</span>
              </span>
            </div>
          </div>

          <div className="workshop-story__actions js-ws-reveal">
            <Link
              to="/workshops"
              className="workshop-story__cta"
              aria-label="Browse Workshops & Learning"
            >
              <span>Browse Workshops</span>
              <span className="workshop-story__cta-icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Framed Visual */}
        <div className="workshop-story__media">
          <div className="workshop-story__frame">
            <SafeImage src={workshop.coverImage} alt={workshop.title} priority />
            <div className="workshop-story__scrim" aria-hidden="true" />
            <div className="workshop-story__caption">
              <span className="workshop-story__caption-kicker">
                Featured Session
              </span>
              <h3 className="workshop-story__caption-title">{workshop.title}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}