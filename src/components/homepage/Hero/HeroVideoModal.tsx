import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

interface HeroVideoModalProps {
  open: boolean;
  videoUrl: string;
  posterUrl: string;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

export function HeroVideoModal({
  open,
  videoUrl,
  posterUrl,
  onClose,
  returnFocusTo,
}: HeroVideoModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      returnFocusTo?.focus?.();
    };
  }, [open, onClose, returnFocusTo]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kuku Partner overview video"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#091C12]/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#B5D849]/35 bg-[#102D1B] text-[#FFFDF5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/80"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-video w-full bg-black">
          <video
            src={videoUrl}
            poster={posterUrl}
            controls
            autoPlay
            muted
            playsInline
            onCanPlay={(e) => {
              e.currentTarget.play().catch(() => {});
            }}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
