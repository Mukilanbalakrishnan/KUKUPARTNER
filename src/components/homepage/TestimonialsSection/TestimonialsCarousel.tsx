import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { TestimonialCard } from './TestimonialCard';
import { TestimonialNavigation } from './TestimonialNavigation';
import { TestimonialPagination } from './TestimonialPagination';
import type { TestimonialItem } from './testimonialsData';

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
  activeIndex: number;
  activeLandscapeUrl?: string;
  onChangeIndex: (index: number) => void;
}

function getSlidePosition(
  index: number,
  activeIndex: number,
  total: number
): 'left' | 'active' | 'right' | 'hidden' {
  if (index === activeIndex) return 'active';
  if (total === 2) {
    return index === (activeIndex + 1) % total ? 'right' : 'hidden';
  }
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;
  if (index === prevIdx) return 'left';
  if (index === nextIdx) return 'right';
  return 'hidden';
}

export function TestimonialsCarousel({
  testimonials,
  activeIndex,
  activeLandscapeUrl,
  onChangeIndex,
}: TestimonialsCarouselProps) {
  const touchStartX = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      onChangeIndex((activeIndex + 1) % count);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex, count, isPaused, onChangeIndex]);

  if (count === 0) return null;

  const goPrev = () => {
    if (count <= 1) return;
    onChangeIndex((activeIndex - 1 + count) % count);
  };

  const goNext = () => {
    if (count <= 1) return;
    onChangeIndex((activeIndex + 1) % count);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="testimonials-ref-carousel js-testimonials-carousel"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials carousel"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="testimonials-ref-stage">
        {testimonials.map((item, idx) => (
          <TestimonialCard
            key={item.id}
            item={item}
            position={getSlidePosition(idx, activeIndex, count)}
            activeLandscapeUrl={activeLandscapeUrl}
            onActivate={() => onChangeIndex(idx)}
          />
        ))}

        <TestimonialNavigation
          onPrev={goPrev}
          onNext={goNext}
          disabled={count <= 1}
        />
      </div>

      <TestimonialPagination
        testimonials={testimonials}
        activeIndex={activeIndex}
        onSelect={onChangeIndex}
      />
    </div>
  );
}
