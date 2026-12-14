interface TestimonialRatingProps {
  rating: number;
  isActive?: boolean;
}

export function TestimonialRating({ rating, isActive = false }: TestimonialRatingProps) {
  const clamped = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <div
      className={`testimonials-ref-rating ${isActive ? 'testimonials-ref-rating--active' : ''}`}
      role="img"
      aria-label={`Rated ${clamped} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, idx) => {
        const filled = idx < clamped;
        return (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={filled ? 'testimonials-ref-star--filled' : 'testimonials-ref-star--empty'}
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        );
      })}
    </div>
  );
}
