import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { ArrowRight, Home, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FARM_STAYS } from '../../data/mockData';
import { SafeImage } from '../common/SafeImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FarmStayShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const featured = FARM_STAYS[0];

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current || !featured) return;

      gsap.from('.js-fss-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.farm-stay-showcase__copy',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.farm-stay-showcase__media-primary', {
        scale: 0.96,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.farm-stay-showcase__media-stack',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.to('.farm-stay-showcase__media-overlap', {
        y: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: '.farm-stay-showcase__media-stack',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  if (!featured) return null;

  return (
    <section
      ref={sectionRef}
      className="farm-stay-showcase"
      aria-label="Farm Stays & Accommodations"
    >
      <div className="farm-stay-showcase__grid">
        {/* Left: Layered Dual-Photo Stack */}
        <div className="farm-stay-showcase__media-stack">
          <div className="farm-stay-showcase__media-primary">
            <SafeImage
              src={featured.coverImage}
              alt={featured.title}
              priority
            />
            <span className="farm-stay-showcase__stay-pill">
              {featured.title}
            </span>
          </div>

          <div className="farm-stay-showcase__media-overlap">
            <SafeImage
              src={featured.gallery?.[1] ?? featured.coverImage}
              alt={`${featured.title} detail`}
            />
          </div>
        </div>

        {/* Right: Editorial Copy & Stay Specs */}
        <div className="farm-stay-showcase__copy">
          <div className="farm-stay-showcase__eyebrow js-fss-reveal">
            <span className="farm-stay-showcase__eyebrow-dot" aria-hidden="true" />
            <span>Farm Stays &amp; Experiences</span>
          </div>

          <h2 className="farm-stay-showcase__heading js-fss-reveal">
            <span>Slow evenings, </span>
            <em>open skies</em>
          </h2>

          <p className="farm-stay-showcase__lead js-fss-reveal">
            Stay in hand-built cottages and earth-plastered suites where the day
            begins with birdsong and ends with starlight over the fields.
          </p>

          <div className="farm-stay-showcase__specs js-fss-reveal">
            <div className="farm-stay-showcase__spec">
              <span className="farm-stay-showcase__spec-icon" aria-hidden="true">
                <Home size={16} />
              </span>
              <div>
                <span className="farm-stay-showcase__spec-label">Accommodation</span>
                <span className="farm-stay-showcase__spec-value">
                  {featured.unitType}
                </span>
              </div>
            </div>

            <div className="farm-stay-showcase__spec">
              <span className="farm-stay-showcase__spec-icon" aria-hidden="true">
                <Tag size={16} />
              </span>
              <div>
                <span className="farm-stay-showcase__spec-label">Indicative Tariff</span>
                <span className="farm-stay-showcase__spec-value">
                  {featured.indicativeTariff}
                </span>
              </div>
            </div>
          </div>

          <div className="farm-stay-showcase__actions js-fss-reveal">
            <Link
              to="/farm-stays"
              className="farm-stay-showcase__cta"
              aria-label="Explore Farm Stays"
            >
              <span>Explore Farm Stays</span>
              <span className="farm-stay-showcase__cta-icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}