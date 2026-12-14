import { Binoculars, GraduationCap, Leaf, Sprout, UsersRound } from 'lucide-react';
import { EXPERIENCE_FILTER_ITEMS, type ExperienceCategory } from './experience.types';

interface ExperienceCategoryFiltersProps {
  activeCategory: ExperienceCategory | 'all';
  onSelectCategory: (category: ExperienceCategory | 'all') => void;
}

function FilterIcon({ id }: { id: ExperienceCategory | 'all' }) {
  switch (id) {
    case 'all':
    case 'sustainable':
      return <Leaf size={16} strokeWidth={1.85} aria-hidden="true" />;
    case 'farming':
      return <Sprout size={16} strokeWidth={1.85} aria-hidden="true" />;
    case 'learning':
      return <GraduationCap size={16} strokeWidth={1.85} aria-hidden="true" />;
    case 'explore':
      return <Binoculars size={16} strokeWidth={1.85} aria-hidden="true" />;
    case 'family':
      return <UsersRound size={16} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function ExperienceCategoryFilters({
  activeCategory,
  onSelectCategory,
}: ExperienceCategoryFiltersProps) {
  return (
    <div
      className="exp-ref-filters js-exp-filters"
      role="group"
      aria-label="Filter featured experiences"
    >
      {EXPERIENCE_FILTER_ITEMS.map((item) => {
        const isPressed = activeCategory === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className="exp-ref-filter"
            aria-pressed={isPressed}
            onClick={() => onSelectCategory(item.id)}
          >
            <FilterIcon id={item.id} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
