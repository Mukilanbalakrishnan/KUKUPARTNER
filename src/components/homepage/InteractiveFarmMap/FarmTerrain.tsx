import { useId } from 'react';
import { SafeImage } from '../../common/SafeImage';
import { FarmLocationMarker } from './FarmLocationMarker';
import type { FarmCategory, FarmLocation } from './farmMap.types';

interface FarmTerrainProps {
  locations: FarmLocation[];
  selectedLocationId: string | null;
  activeCategory: FarmCategory | null;
  terrainImageUrl?: string;
  onSelectLocation: (locationId: string) => void;
}

const TERRAIN_SILHOUETTE_OBB =
  'M0.16,0.34 C0.19,0.23 0.28,0.16 0.40,0.13 C0.48,0.06 0.62,0.04 0.72,0.10 C0.82,0.11 0.90,0.18 0.94,0.27 C0.99,0.36 0.96,0.46 0.89,0.52 C0.91,0.61 0.88,0.72 0.80,0.79 C0.73,0.86 0.63,0.92 0.52,0.90 C0.42,0.96 0.28,0.93 0.20,0.85 C0.12,0.79 0.05,0.69 0.04,0.57 C0.02,0.46 0.08,0.38 0.16,0.34 Z';

const TERRAIN_SILHOUETTE_VIEWBOX =
  'M160 204 C190 138 280 96 400 78 C480 36 620 24 720 60 C820 66 900 108 940 162 C990 216 960 276 890 312 C910 366 880 432 800 474 C730 516 630 552 520 540 C420 576 280 558 200 510 C120 474 50 414 40 342 C20 276 80 228 160 204 Z';

export function FarmTerrain({
  locations,
  selectedLocationId,
  activeCategory,
  terrainImageUrl = '/assets/farm-map/farm-map-floating-terrain.webp',
  onSelectLocation,
}: FarmTerrainProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `farmTerrainClip-${uid}`;
  const glowFilterId = `farmTerrainGlow-${uid}`;

  const matchingCount = activeCategory
    ? locations.filter((loc) => loc.category === activeCategory).length
    : locations.length;

  return (
    <div className="farm-map-ref-terrain-stage js-farm-map-terrain">
      {/* Layer 3: Ambient golden light behind floating terrain */}
      <div className="farm-map-ref-terrain-ambient" aria-hidden="true" />

      {/* Layer 4: Drop shadow beneath floating landmass */}
      <div className="farm-map-ref-terrain-shadow" aria-hidden="true" />

      <svg width="0" height="0" className="farm-map-ref-svg-defs" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={TERRAIN_SILHOUETTE_OBB} />
          </clipPath>
        </defs>
      </svg>

      {/* Layer 6: Clipped floating isometric agricultural terrain */}
      <div
        className="farm-map-ref-terrain-img-wrap"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
      >
        <SafeImage
          src={terrainImageUrl}
          alt="Illustrative aerial view of Kuku Partner farm locations across Tamil Nadu"
          className="farm-map-ref-terrain-img"
        />
      </div>

      {/* Layer 5: Golden glowing geographical terrain boundary */}
      <svg
        className="farm-map-ref-terrain-boundary"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id={glowFilterId} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d={TERRAIN_SILHOUETTE_VIEWBOX}
          fill="none"
          stroke="#D9EF55"
          strokeWidth="5"
          strokeOpacity="0.6"
          filter={`url(#${glowFilterId})`}
        />
        <path
          d={TERRAIN_SILHOUETTE_VIEWBOX}
          fill="none"
          stroke="#F7FFA8"
          strokeWidth="2.2"
          strokeOpacity="0.92"
        />
      </svg>

      {/* Layers 7-9: Interactive Location Markers */}
      {locations.map((loc) => {
        const isMuted = Boolean(activeCategory && loc.category !== activeCategory);
        return (
          <FarmLocationMarker
            key={loc.id}
            location={loc}
            active={selectedLocationId === loc.id}
            muted={isMuted}
            onSelect={() => onSelectLocation(loc.id)}
            style={{
              left: `${loc.position.x}%`,
              top: `${loc.position.y}%`,
            }}
          />
        );
      })}

      {matchingCount === 0 && (
        <div className="farm-map-ref-empty" role="status">
          No locations match this category filter yet.
        </div>
      )}
    </div>
  );
}

