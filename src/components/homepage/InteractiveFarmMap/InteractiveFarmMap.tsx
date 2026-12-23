import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import { FarmMapBackground } from './FarmMapBackground';
import { FarmMapIntro } from './FarmMapIntro';
import { FarmTerrain } from './FarmTerrain';
import { FarmVideoModal } from './FarmVideoModal';
import { FeaturedFarmPanel } from './FeaturedFarmPanel';
import {
  DEFAULT_FARM_LOCATIONS,
  type FarmCategory,
  type FarmLocation,
} from './farmMap.types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface InteractiveFarmMapProps {
  locations?: FarmLocation[];
  backgroundUrl?: string;
  terrainImageUrl?: string;
  exploreAllHref?: string;
  onExploreAll?: () => void;
  onViewDetails?: (location: FarmLocation) => void;
}

export function InteractiveFarmMap({
  locations = DEFAULT_FARM_LOCATIONS,
  backgroundUrl,
  terrainImageUrl,
  exploreAllHref = '/experiences',
  onExploreAll,
  onViewDetails,
}: InteractiveFarmMapProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const loopTlRef = useRef<gsap.core.Timeline | null>(null);
  const manualPauseUntilRef = useRef<number>(0);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);

  const initialLocationId = (() => {
    const featured = locations.find((l) => l.featured);
    return featured?.id ?? locations[0]?.id ?? null;
  })();

  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(initialLocationId);
  const [activeCategory, setActiveCategory] = useState<FarmCategory | null>(null);
  const [videoLocation, setVideoLocation] = useState<FarmLocation | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const handleToggleCategory = useCallback(
    (category: FarmCategory) => {
      setActiveCategory((prev) => {
        const next = prev === category ? null : category;
        if (next) {
          const matching = locations.filter((l) => l.category === next);
          if (matching.length > 0 && !matching.some((l) => l.id === selectedLocationId)) {
            setSelectedLocationId(matching[0].id);
          }
        }
        return next;
      });
    },
    [locations, selectedLocationId]
  );

  const selectedLocation =
    locations.find((loc) => loc.id === selectedLocationId) ?? locations[0] ?? null;

  const handleManualSelect = useCallback((id: string | null) => {
    manualPauseUntilRef.current = Date.now() + 10000;
    setSelectedLocationId(id);
  }, []);

  const handlePlayVideo = useCallback(
    (location: FarmLocation, triggerEl?: HTMLElement | null) => {
      setReturnFocusEl(triggerEl ?? null);
      setVideoLocation(location);
    },
    []
  );

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-farm-map-intro', {
        y: 14,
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

      gsap.from('.js-farm-map-terrain', {
        y: 15,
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

      gsap.from('.js-farm-map-panel', {
        y: 16,
        duration: 0.7,
        delay: 0.14,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  // 16s location timeline (4s per farm) + drone & environment loops (paused offscreen)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && !document.hidden;
        setInView(visible);
        if (visible) {
          loopTlRef.current?.resume();
        } else {
          loopTlRef.current?.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !inView || locations.length === 0) return;
    const timer = window.setInterval(() => {
      if (Date.now() < manualPauseUntilRef.current) return;
      setSelectedLocationId((prev) => {
        const idx = locations.findIndex((l) => l.id === prev);
        const nextIdx = idx >= 0 ? (idx + 1) % locations.length : 0;
        return locations[nextIdx].id;
      });
    }, 4000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, inView, locations]);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const tl = gsap.timeline({ repeat: -1 });

      tl.to(
        '.js-map-drone',
        {
          x: 120,
          y: -26,
          rotation: 4,
          duration: 4,
          yoyo: true,
          repeat: 3,
          ease: 'sine.inOut',
          force3D: true,
        },
        0
      )
        .to(
          '.js-map-prop',
          {
            scaleX: 0.25,
            duration: 0.08,
            repeat: 199,
            yoyo: true,
            ease: 'none',
            transformOrigin: '50% 50%',
            force3D: true,
          },
          0
        )
        .to(
          '.js-map-birds',
          {
            x: 80,
            y: -14,
            opacity: 0.55,
            duration: 8,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
            force3D: true,
          },
          0
        );

      loopTlRef.current = tl;
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={sectionRef}
      className="farm-map-ref-section"
      aria-label="Interactive Farm Map"
    >
      <FarmMapBackground backgroundUrl={backgroundUrl} />

      <div className="farm-map-ref-stage-wrap">
        <FarmMapIntro
          activeCategory={activeCategory}
          onToggleCategory={handleToggleCategory}
          exploreAllHref={exploreAllHref}
          onExploreAll={onExploreAll}
        />

        <FarmTerrain
          locations={locations}
          selectedLocationId={selectedLocation?.id ?? null}
          activeCategory={activeCategory}
          terrainImageUrl={terrainImageUrl}
          onSelectLocation={handleManualSelect}
        />

        {/* Miniature agricultural drone & flying birds */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-[6]" aria-hidden="true">
          <svg className="js-map-birds absolute top-[14%] left-[18%] w-24 h-10 opacity-45" viewBox="0 0 110 44" fill="none">
            <path d="M12 20 Q17 15 22 20 Q27 15 32 20" stroke="#183828" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M48 12 Q52 8 56 12 Q60 8 64 12" stroke="#183828" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <svg className="js-map-drone absolute top-[34%] left-[38%] w-12 h-8 opacity-85 drop-shadow-md" viewBox="0 0 48 32" fill="none">
            <ellipse cx="24" cy="28" rx="10" ry="2.5" fill="rgba(0,0,0,0.22)" />
            <line x1="8" y1="8" x2="40" y2="8" stroke="#183F2D" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="18" y="6" width="12" height="6" rx="2" fill="#2E6F40" />
            <rect className="js-map-prop" x="3" y="4" width="10" height="2" rx="1" fill="#C9A652" />
            <rect className="js-map-prop" x="35" y="4" width="10" height="2" rx="1" fill="#C9A652" />
            <circle cx="24" cy="14" r="2" fill="#C4F500" />
          </svg>
        </div>
      </div>

      {/* Screen-reader accessible list of farm locations */}
      <ul className="sr-only" aria-label="Farm locations list">
        {locations.map((loc) => (
          <li key={`sr-${loc.id}`}>
            <button type="button" onClick={() => setSelectedLocationId(loc.id)}>
              {loc.name}, {loc.city} — {loc.description}
            </button>
          </li>
        ))}
      </ul>

      <FeaturedFarmPanel
        location={selectedLocation}
        onPlayVideo={handlePlayVideo}
        onViewDetails={onViewDetails}
      />

      <FarmVideoModal
        location={videoLocation}
        onClose={() => setVideoLocation(null)}
        returnFocusTo={returnFocusEl}
      />
    </section>
  );
}

