import type { TestimonialItem } from './testimonialsData';

interface TestimonialPaginationProps {
  testimonials: TestimonialItem[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function TestimonialPagination({
  testimonials,
  activeIndex,
  onSelect,
}: TestimonialPaginationProps) {
  if (testimonials.length <= 1) return null;

  return (
    <div className="testimonials-ref-pagination" role="tablist" aria-label="Testimonial slides">
      {testimonials.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`View testimonial from ${item.name}`}
            className={`testimonials-ref-dot ${isActive ? 'testimonials-ref-dot--active' : ''}`}
            onClick={() => onSelect(idx)}
          />
        );
      })}
    </div>
  );
}
