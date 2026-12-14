import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, type TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import type { GalleryItem } from './gallery.types';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  returnFocusTo?: HTMLElement | null;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  returnFocusTo,
}: GalleryLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const count = items.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && count > 1) {
        onChangeIndex((activeIndex - 1 + count) % count);
      } else if (e.key === 'ArrowRight' && count > 1) {
        onChangeIndex((activeIndex + 1) % count);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      returnFocusTo?.focus?.();
    };
  }, [isOpen, activeIndex, count, onClose, onChangeIndex, returnFocusTo]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const goPrev = () => onChangeIndex((activeIndex - 1 + count) % count);
  const goNext = () => onChangeIndex((activeIndex + 1) % count);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || count <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#08170E]/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center overflow-hidden rounded-3xl border border-[#F4DE83]/30 bg-[#0F2A1A] p-4 sm:p-6 text-[#FFFDF5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative flex h-[65vh] w-full items-center justify-center overflow-hidden rounded-2xl bg-black/50">
          {current.type === 'video' && current.videoUrl ? (
            <video
              src={current.videoUrl}
              poster={current.image}
              controls
              autoPlay
              muted
              playsInline
              onCanPlay={(e) => {
                e.currentTarget.play().catch(() => {});
              }}
              className="h-full w-full object-contain"
            />
          ) : (
            <img
              src={current.image}
              alt={current.alt}
              className="h-full w-full object-contain"
            />
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF5]/90 text-[#173F23] shadow-lg transition hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next item"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF5]/90 text-[#173F23] shadow-lg transition hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="mt-3 flex w-full items-center justify-between gap-4 px-1">
          <p className="font-serif text-lg sm:text-xl text-[#FFFDF5]">{current.title}</p>
          <span className="text-xs font-medium tracking-wider text-[#C6DF43] uppercase">
            {activeIndex + 1} / {count}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
