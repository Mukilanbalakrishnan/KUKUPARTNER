import { CirclePlay, Images, Leaf, ShoppingBasket, Sprout, UsersRound } from 'lucide-react';
import { GALLERY_FILTERS } from './gallery.data';
import type { GalleryCategory } from './gallery.types';

interface GalleryFiltersProps {
  activeCategory: GalleryCategory | 'all';
  onSelectCategory: (category: GalleryCategory | 'all') => void;
}

function FilterIcon({ id }: { id: GalleryCategory | 'all' }) {
  switch (id) {
    case 'all':
      return <Images size={16} strokeWidth={1.8} aria-hidden="true" />;
    case 'farm-life':
      return <Leaf size={16} strokeWidth={1.8} aria-hidden="true" />;
    case 'visitors':
      return <UsersRound size={16} strokeWidth={1.8} aria-hidden="true" />;
    case 'cultivation':
      return <Sprout size={16} strokeWidth={1.8} aria-hidden="true" />;
    case 'harvest':
      return <ShoppingBasket size={16} strokeWidth={1.8} aria-hidden="true" />;
    case 'videos':
      return <CirclePlay size={16} strokeWidth={1.8} aria-hidden="true" />;
  }
}

export function GalleryFilters({
  activeCategory,
  onSelectCategory,
}: GalleryFiltersProps) {
  return (
    <div
      className="gallery-ref-filters js-gallery-filters"
      role="group"
      aria-label="Filter farm gallery"
    >
      {GALLERY_FILTERS.map((filter) => {
        const isActive = activeCategory === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelectCategory(filter.id)}
            className={`gallery-ref-filter ${isActive ? 'is-active' : ''}`}
          >
            <FilterIcon id={filter.id} />
            <span>{filter.label}</span>
          </button>
        );
      })}
    </div>
  );
}
