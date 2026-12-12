import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { ArrowRight, Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../common/SafeImage';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ECOSYSTEMS = [
  'Shade-Coffee Estates',
  'Organic Dairy Homesteads',
  'Heritage Seed Commons',
  'Watershed Collectives',
];

export function LivingLandscapesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaFrameRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-ll-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.living-landscapes__text',
          start: 'top 95%',
          once: true,
        },
      });

      if (mediaFrameRef.current) {
        gsap.from(mediaFrameRef.current, {
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: mediaFrameRef.current,
            start: 'top 95%',
            once: true,
          },
        });
      }

      gsap.from('.living-landscapes__badge', {
        y: 16,
        opacity: 0,
        duration: 0.7,
        delay: 0.2,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: mediaFrameRef.current,
          start: 'top 95%',
          once: true,
        },
      });

      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      className="living-landscapes"
      ref={sectionRef}
      aria-label="Living Landscapes"
    >
      <div className="living-landscapes__grid">
        {/* Left: Editorial Copy */}
        <div className="living-landscapes__text">
          <div className="living-landscapes__eyebrow js-ll-reveal">
            <span className="living-landscapes__eyebrow-dot" aria-hidden="true" />
            <span>Living Landscapes</span>
          </div>

          <h2 className="living-landscapes__heading js-ll-reveal">
            Step off paved itineraries into{' '}
            <em>working Indian farms</em>
          </h2>

          <p className="living-landscapes__lead js-ll-reveal">
            <strong>We connect families, learners, and organisations</strong>{' '}
            with living agricultural ecosystemsâ€”where soil, seed, and
            stewardship are experienced firsthand.
          </p>

          <ul className="living-landscapes__tags js-ll-reveal" aria-label="Featured ecosystems">
            {ECOSYSTEMS.map((item) => (
              <li key={item} className="living-landscapes__tag">
                {item}
              </li>
            ))}
          </ul>

          <div className="living-landscapes__actions js-ll-reveal">
            <Link
              to="/about"
              className="living-landscapes__cta"
              aria-label="Our Principles & Verification"
            >
              <span>Our Principles &amp; Verification</span>
              <span className="living-landscapes__cta-icon" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>

        {/* Right: Framed Visual + Floating Field Note */}
        <div className="living-landscapes__media" ref={parallaxRef}>
          <div
            className="living-landscapes__leaf living-landscapes__leaf--tl"
            aria-hidden="true"
          />
          <div
            className="living-landscapes__leaf living-landscapes__leaf--br"
            aria-hidden="true"
          />

          <div className="living-landscapes__frame" ref={mediaFrameRef}>
            <div className="living-landscapes__img-wrap">
              <SafeImage
                src={IMAGES.harvestBasket}
                alt="Freshly harvested organic produce in natural garden sunlight"
                priority
              />
            </div>
          </div>

          <div className="living-landscapes__badge">
            <div className="living-landscapes__badge-icon" aria-hidden="true">
              <Sprout size={18} />
            </div>
            <div className="living-landscapes__badge-copy">
              <span className="living-landscapes__badge-title">
                Field-Verified Hosts
              </span>
              <span className="living-landscapes__badge-sub">
                Direct stewardship Â· Zero middlemen
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}