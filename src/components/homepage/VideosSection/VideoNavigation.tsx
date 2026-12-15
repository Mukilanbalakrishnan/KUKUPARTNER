import { ChevronLeft, ChevronRight } from 'lucide-react';

interface VideoNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
}

export function VideoNavigation({ onPrev, onNext, disabled = false }: VideoNavigationProps) {
  if (disabled) return null;

  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className="videos-ref-nav-btn videos-ref-nav-btn--prev"
        aria-label="Previous video"
      >
        <ChevronLeft size={22} strokeWidth={2} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onNext}
        className="videos-ref-nav-btn videos-ref-nav-btn--next"
        aria-label="Next video"
      >
        <ChevronRight size={22} strokeWidth={2} aria-hidden="true" />
      </button>
    </>
  );
}
