import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES } from '../../data/mockData';
import { SafeImage } from '../common/SafeImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const HOST_PROMISES = [
  'You set group caps & seasonal dates',
  'Direct coordination with vetted guests',
  'Zero commercial resort conversion',
] as const;

export function PartnerCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-pc-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.partner-cta__card',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.fromTo(
        '.partner-cta__media-wrap',
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.partner-cta__card',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="partner-cta"
      aria-label="Become a Farm Partner"
    >
      <div className="partner-cta__container">
        <div className="partner-cta__card">
          <div className="partner-cta__media-wrap" aria-hidden="true">
            <SafeImage
              className="partner-cta__media"
              src={IMAGES.teaTerraces}
              alt="Rolling agricultural terraces under soft morning light"
              priority
            />
          </div>

          <div className="partner-cta__overlay" aria-hidden="true" />

          <div className="partner-cta__inner">
            <div className="partner-cta__content">
              <div className="partner-cta__eyebrow js-pc-reveal">
                <span className="partner-cta__eyebrow-dot" aria-hidden="true" />
                <span>For Farm Owners &amp; Ecological Stewards</span>
              </div>

              <h2 className="partner-cta__heading js-pc-reveal">
                <span>Open your farm gates </span>
                <em>on your own terms</em>
              </h2>

              <p className="partner-cta__lead js-pc-reveal">
                Host curated family visits, seasonal workshops, or student
                cohorts without turning your working land into a commercial
                resort.
              </p>

              <div className="partner-cta__actions js-pc-reveal">
                <Link
                  to="/become-a-partner"
                  className="partner-cta__btn-primary"
                  aria-label="Apply as a Partner Farm"
                >
                  <span>Apply as a Partner Farm</span>
                  <span className="partner-cta__btn-icon" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </Link>

                <Link
                  to="/contact"
                  className="partner-cta__btn-secondary"
                  aria-label="Speak with Our Team"
                >
                  <span>Speak with Our Team</span>
                </Link>
              </div>
            </div>

            <aside className="partner-cta__promises js-pc-reveal" aria-label="Partner terms">
              <span className="partner-cta__promises-title">
                Grower-first hosting
              </span>
              <ul className="partner-cta__promises-list">
                {HOST_PROMISES.map((item) => (
                  <li key={item} className="partner-cta__promise-item">
                    <span className="partner-cta__check" aria-hidden="true">
                      <Check size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}