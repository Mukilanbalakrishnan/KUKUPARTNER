import { useRef, type TouchEvent } from 'react';
import { GalleryFeaturedTile } from './GalleryFeaturedTile';
import { GalleryNavigation } from './GalleryNavigation';
import { GalleryTile } from './GalleryTile';
import type { GalleryItem } from './gallery.types';

interface GalleryMosaicProps {
  items: GalleryItem[];
  rotationOffset: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenItem: (item: GalleryItem, triggerEl?: HTMLElement | null) => void;
  canNavigate: boolean;
}

const TILE_SHAPES = [
  'gallery-ref-tile--seedling',
  'gallery-ref-tile--cattle',
  'gallery-ref-tile--banana',
  'gallery-ref-tile--drone',
  'gallery-ref-tile--tomatoes',
  'gallery-ref-tile--greenhouse',
  'gallery-ref-tile--visitors',
  'gallery-ref-tile--chickens',
];

export function GalleryMosaic({
  items,
  rotationOffset,
  onPrev,
  onNext,
  onOpenItem,
  canNavigate,
}: GalleryMosaicProps) {
  const touchStartX = useRef<number | null>(null);

  if (items.length === 0) {
    return (
      <div className="gallery-ref-empty" role="status">
        No moments found in this category yet.
      </div>
    );
  }

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (!canNavigate || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) onNext();
      else onPrev();
    }
  };

  // When fewer than 9 items (e.g., filtered category), render an organic compact grid
  if (items.length < 9) {
    const featured = items.find((i) => i.featured) ?? items[0];
    const rest = items.filter((i) => i.id !== featured.id);
    return (
      <div
        className="gallery-ref-mosaic-wrap"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="gallery-ref-filtered-grid">
          <div className="gallery-ref-col gallery-ref-col--center">
            <GalleryFeaturedTile item={featured} onOpen={onOpenItem} />
          </div>
          {rest.map((item, idx) => (
            <div key={item.id} className="gallery-ref-filtered-cell">
              <GalleryTile
                item={item}
                shapeClass={TILE_SHAPES[idx % TILE_SHAPES.length]}
                onOpen={onOpenItem}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Rotate items smoothly while keeping exact 5-column curved structure (9 visible tiles)
  const count = items.length;
  const shifted = items.map((_, i) => items[(i + rotationOffset) % count]);
  const baseItems = shifted.slice(0, 9);

  // Put featured item in center slot (index 4) on initial page 0
  const featuredIdx = rotationOffset === 0 ? baseItems.findIndex((i) => i.featured) : 4;
  let arranged = [...baseItems];
  if (rotationOffset === 0 && featuredIdx >= 0 && featuredIdx !== 4) {
    const tmp = arranged[4];
    arranged[4] = arranged[featuredIdx];
    arranged[featuredIdx] = tmp;
  }

  const [seedling, cattle, banana, drone, centerFeatured, tomatoes, greenhouse, visitors, chickens] =
    arranged;

  return (
    <div
      className="gallery-ref-mosaic-wrap"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="gallery-ref-mosaic">
        <GalleryNavigation onPrev={onPrev} onNext={onNext} disabled={!canNavigate} />

        {/* Column 1: Outer Left */}
        <div className="gallery-ref-col gallery-ref-col--outer-left js-gallery-left">
          <GalleryTile item={seedling} shapeClass={TILE_SHAPES[0]} onOpen={onOpenItem} />
          <GalleryTile item={cattle} shapeClass={TILE_SHAPES[1]} onOpen={onOpenItem} />
        </div>

        {/* Column 2: Inner Left */}
        <div className="gallery-ref-col gallery-ref-col--inner-left js-gallery-left">
          <GalleryTile item={banana} shapeClass={TILE_SHAPES[2]} onOpen={onOpenItem} />
          <GalleryTile item={drone} shapeClass={TILE_SHAPES[3]} onOpen={onOpenItem} />
        </div>

        {/* Column 3: Center Featured */}
        <div className="gallery-ref-col gallery-ref-col--center">
          <GalleryFeaturedTile item={centerFeatured} onOpen={onOpenItem} />
        </div>

        {/* Column 4: Inner Right */}
        <div className="gallery-ref-col gallery-ref-col--inner-right js-gallery-right">
          <GalleryTile item={tomatoes} shapeClass={TILE_SHAPES[4]} onOpen={onOpenItem} />
          <GalleryTile item={greenhouse} shapeClass={TILE_SHAPES[5]} onOpen={onOpenItem} />
        </div>

        {/* Column 5: Outer Right */}
        <div className="gallery-ref-col gallery-ref-col--outer-right js-gallery-right">
          <GalleryTile item={visitors} shapeClass={TILE_SHAPES[6]} onOpen={onOpenItem} />
          <GalleryTile item={chickens} shapeClass={TILE_SHAPES[7]} onOpen={onOpenItem} />
        </div>
      </div>
    </div>
  );
}
