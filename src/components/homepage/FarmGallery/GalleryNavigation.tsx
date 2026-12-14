import { ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  disabled?: boolean;
}

export function GalleryNavigation({
  onPrev,
  onNext,
  disabled = false,
}: GalleryNavigationProps) {
  if (disabled) return null;

  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        className="gallery-ref-nav gallery-ref-nav--prev"
        aria-label="Previous gallery view"
      >
        <ChevronLeft size={22} strokeWidth={2.1} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onNext}
        className="gallery-ref-nav gallery-ref-nav--next"
        aria-label="Next gallery view"
      >
        <ChevronRight size={22} strokeWidth={2.1} aria-hidden="true" />
      </button>
    </>
  );
}
