import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { FarmVideo } from './videosData';

interface VideoPlayerModalProps {
  video: FarmVideo | null;
  onClose: () => void;
  returnFocusTo?: HTMLElement | null;
}

function getYouTubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
        return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
      }
      const id = parsed.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function VideoPlayerModal({
  video,
  onClose,
  returnFocusTo,
}: VideoPlayerModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      returnFocusTo?.focus?.();
    };
  }, [video, onClose, returnFocusTo]);

  if (!video) return null;

  const fullTitle = `${video.title} ${video.highlightedTitle ?? ''}`.trim();
  const youtubeEmbed = video.videoUrl ? getYouTubeEmbedUrl(video.videoUrl) : null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={fullTitle}
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#091810]/88 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#FFF0A1]/25 bg-[#102819] text-[#FFFDF5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative aspect-[9/14] w-full bg-black">
          {youtubeEmbed ? (
            <iframe
              src={youtubeEmbed}
              title={fullTitle}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : video.videoUrl ? (
            <video
              src={video.videoUrl}
              poster={video.thumbnail}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative h-full w-full">
              <img
                src={video.thumbnail}
                alt={fullTitle}
                className="h-full w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#081A0F] via-[#081A0F]/25 to-transparent p-6 text-center">
                <h3 className="font-serif text-2xl text-[#FFFDF5]">{fullTitle}</h3>
                {video.description && (
                  <p className="mt-2 text-sm leading-relaxed text-[#E5EED9]/85">
                    {video.description}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
