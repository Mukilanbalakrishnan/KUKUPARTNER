import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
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
  const reducedMotion = useReducedMotion();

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
          onSelectLocation={setSelectedLocationId}
        />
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

