import { Play } from 'lucide-react';
import { SafeImage } from '../../common/SafeImage';
import type { GalleryItem } from './gallery.types';

interface GalleryTileProps {
  item: GalleryItem;
  shapeClass: string;
  onOpen: (item: GalleryItem, triggerEl?: HTMLElement | null) => void;
}

export function GalleryTile({ item, shapeClass, onOpen }: GalleryTileProps) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(item, e.currentTarget)}
      className={`gallery-ref-tile ${shapeClass}`}
      aria-label={`Open ${item.title}`}
    >
      <SafeImage
        src={item.image}
        alt={item.alt}
        className={`gallery-ref-tile-img ${
          item.objectPosition === 'center 22%' ? 'object-[center_22%]' : 'object-center'
        }`}
      />
      {item.type === 'video' && (
        <span className="gallery-ref-video-pill" aria-hidden="true">
          <Play size={13} fill="currentColor" strokeWidth={1.6} />
        </span>
      )}
    </button>
  );
}
