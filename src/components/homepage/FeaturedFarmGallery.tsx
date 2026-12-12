import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { FARMS } from '../../data/mockData';
import { SafeImage } from '../common/SafeImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FeaturedFarmGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeSlug, setActiveSlug] = useState(FARMS[0]?.slug ?? '');
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (
        reducedMotion ||
        !pinRef.current ||
        !trackRef.current ||
        window.innerWidth < 900
      ) {
        return;
      }

      const track = trackRef.current;
      const getScrollDistance = () => {
        const containerWidth = track.parentElement?.clientWidth ?? window.innerWidth;
        return Math.max(0, track.scrollWidth - containerWidth);
      };

      if (getScrollDistance() <= 0) return;

      // Inside FeaturedFarmGallery.tsx -> useGSAP:
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          refreshPriority: -1,
        },
      });

      tl.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
      });

      if (progressRef.current) {
        tl.to(
          progressRef.current,
          {
            scaleX: 1,
            ease: 'none',
          },
          0
        );
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  const activeIndex = Math.max(
    0,
    FARMS.findIndex((f) => f.slug === activeSlug)
  );

  return (
    <section
      ref={sectionRef}
      className="featured-farm-gallery"
      aria-label="Featured Partner Farms"
    >
      {/* Inner wrapper is pinned so React's outer <section> is never reparented */}
      <div ref={pinRef} className="featured-farm-gallery__pin">
        <div className="featured-farm-gallery__container">
          <header className="featured-farm-gallery__header">
            <div>
              <div className="featured-farm-gallery__eyebrow">
                <span className="featured-farm-gallery__eyebrow-dot" aria-hidden="true" />
                <span>Featured Partner Farms</span>
              </div>
              <h2 className="featured-farm-gallery__heading">
                <span>Stewarded landscapes </span>
                <em>across India</em>
              </h2>
            </div>

            <div className="featured-farm-gallery__counter" aria-live="polite">
              <span className="featured-farm-gallery__counter-current">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="featured-farm-gallery__counter-sep">/</span>
              <span>{String(FARMS.length).padStart(2, '0')}</span>
            </div>
          </header>

          <div className="featured-farm-gallery__viewport">
            <div ref={trackRef} className="featured-farm-gallery__track">
              {FARMS.map((farm) => {
                const isActive = farm.slug === activeSlug;
                return (
                  <article
                    key={farm.slug}
                    className={`featured-farm-gallery__slide ${
                      isActive ? 'featured-farm-gallery__slide--active' : ''
                    }`}
                    onMouseEnter={() => setActiveSlug(farm.slug)}
                    onFocus={() => setActiveSlug(farm.slug)}
                    tabIndex={0}
                  >
                    <div className="featured-farm-gallery__frame">
                      <SafeImage src={farm.coverImage} alt={farm.name} />
                      <div className="featured-farm-gallery__scrim" aria-hidden="true" />

                      <div className="featured-farm-gallery__location-pill">
                        <MapPin size={12} aria-hidden="true" />
                        <span>
                          {farm.district}, {farm.region}
                        </span>
                      </div>

                      <div className="featured-farm-gallery__overlay">
                        <h3 className="featured-farm-gallery__name">{farm.name}</h3>
                        <p className="featured-farm-gallery__summary">{farm.summary}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="featured-farm-gallery__nav">
            <span className="featured-farm-gallery__hint">
              Scroll to explore featured farms
            </span>
            <div className="featured-farm-gallery__progress-track" aria-hidden="true">
              <div ref={progressRef} className="featured-farm-gallery__progress-fill" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}