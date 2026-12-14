import { Maximize2, Play } from 'lucide-react';
import { useId } from 'react';
import { SafeImage } from '../../common/SafeImage';
import type { GalleryItem } from './gallery.types';

interface GalleryFeaturedTileProps {
  item: GalleryItem;
  onOpen: (item: GalleryItem, triggerEl?: HTMLElement | null) => void;
}

export function GalleryFeaturedTile({ item, onOpen }: GalleryFeaturedTileProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `gallery-featured-clip-${uid}`;

  return (
    <div className="gallery-ref-featured-wrap js-gallery-center">
      <svg width="0" height="0" className="gallery-ref-svg-defs" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M .12 .035 Q .05 .045 .035 .15 L .005 .80 Q -.005 .96 .13 .985 L .84 .96 Q .985 .955 .99 .82 L .99 .14 Q .99 .005 .86 .015 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="gallery-ref-featured-tile"
        style={{ clipPath: `url(#${clipId})`, WebkitClipPath: `url(#${clipId})` }}
      >
        <SafeImage
          src={item.image}
          alt={item.alt}
          className={`gallery-ref-featured-img ${
            item.objectPosition === 'center 22%' ? 'object-[center_22%]' : 'object-center'
          }`}
        />

        {item.type === 'video' && (
          <button
            type="button"
            onClick={(e) => onOpen(item, e.currentTarget)}
            className="gallery-ref-featured-play"
            aria-label={`Play ${item.title}`}
          >
            <Play size={22} fill="currentColor" strokeWidth={1.6} className="translate-x-0.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={(e) => onOpen(item, e.currentTarget)}
          className="gallery-ref-expand-btn"
          aria-label={`Expand ${item.title}`}
        >
          <Maximize2 size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
