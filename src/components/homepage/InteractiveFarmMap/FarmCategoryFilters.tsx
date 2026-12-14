import { Flower2, Sprout, Tent, Warehouse } from 'lucide-react';
import { FARM_CATEGORIES, type FarmCategory } from './farmMap.types';

interface FarmCategoryFiltersProps {
  activeCategory: FarmCategory | null;
  onToggleCategory: (category: FarmCategory) => void;
}

function CategoryFilterIcon({ id }: { id: FarmCategory }) {
  switch (id) {
    case 'farms':
      return <Sprout size={28} strokeWidth={1.65} aria-hidden="true" />;
    case 'nursery':
      return <Flower2 size={28} strokeWidth={1.65} aria-hidden="true" />;
    case 'facilities':
      return <Warehouse size={27} strokeWidth={1.65} aria-hidden="true" />;
    case 'farm-stays':
      return <Tent size={28} strokeWidth={1.65} aria-hidden="true" />;
  }
}

export function FarmCategoryFilters({
  activeCategory,
  onToggleCategory,
}: FarmCategoryFiltersProps) {
  return (
    <div className="farm-map-ref-filters" role="group" aria-label="Filter farm locations by category">
      {FARM_CATEGORIES.map((cat) => {
        const isPressed = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            className="farm-map-ref-filter"
            aria-pressed={isPressed}
            onClick={() => onToggleCategory(cat.id)}
          >
            <CategoryFilterIcon id={cat.id} />
            <span>{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}

