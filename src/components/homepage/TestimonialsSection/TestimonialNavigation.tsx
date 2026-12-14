import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TestimonialNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
}

export function TestimonialNavigation({
  onPrev,
  onNext,
  disabled = false,
}: TestimonialNavigationProps) {
  if (disabled) return null;

  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className="testimonials-ref-nav testimonials-ref-nav--prev"
        aria-label="Previous testimonial"
      >
        <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onNext}
        className="testimonials-ref-nav testimonials-ref-nav--next"
        aria-label="Next testimonial"
      >
        <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
      </button>
    </>
  );
}
