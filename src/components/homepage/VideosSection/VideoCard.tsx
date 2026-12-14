import { Play, X } from 'lucide-react';
import type { CSSProperties } from 'react';
import { SafeImage } from '../../common/SafeImage';
import type { FarmVideo } from './videosData';

interface VideoCardProps {
  video: FarmVideo;
  offset: number;
  isPlayingInline: boolean;
  onActivate: () => void;
  onPlayInline: (video: FarmVideo) => void;
  onStopInline: () => void;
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

function ReelsBadgeIcon() {
  return (
    <svg
      className="videos-ref-reels-icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="16" rx="4" />
      <path d="M3 9H21" />
      <path d="M8.5 4L10.5 9" />
      <path d="M14.5 4L16.5 9" />
      <polygon points="10.5,12 10.5,17 15,14.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function formatViews(video: FarmVideo): string | null {
  if (video.viewsLabel) return video.viewsLabel;
  if (typeof video.views === 'number' && video.views > 0) {
    if (video.views >= 1000) {
      return `${(video.views / 1000).toFixed(1)}K Views`;
    }
    return `${video.views} Views`;
  }
  return null;
}

export function VideoCard({
  video,
  offset,
  isPlayingInline,
  onActivate,
  onPlayInline,
  onStopInline,
}: VideoCardProps) {
  const distance = Math.abs(offset);
  const isActive = offset === 0;
  const isHidden = distance > 2;
  const playingNow = isActive && isPlayingInline;

  const scale = distance === 0 ? 1 : distance === 1 ? 0.83 : 0.65;
  const rotation = offset === 0 ? 0 : -Math.sign(offset) * (distance === 1 ? 16 : 24);
  const tiltZ = offset === 0 ? 0 : Math.sign(offset) * (distance === 1 ? -1.4 : -2.6);
  const xFactor = distance === 2 ? offset * 0.92 : offset;
  const translateY = distance === 0 ? -10 : distance === 1 ? 10 : 22;
  const translateZ = distance === 0 ? 60 : distance === 1 ? -80 : -170;

  const style: CSSProperties = {
    transform: `
      translate(-50%, -50%)
      translateX(calc(var(--card-spacing) * ${xFactor}))
      translateY(${translateY}px)
      translateZ(${translateZ}px)
      rotateY(${rotation}deg)
      rotateZ(${tiltZ}deg)
      scale(${scale})
    `,
    zIndex: 20 - distance,
    opacity: isHidden ? 0 : 1,
    pointerEvents: isHidden ? 'none' : 'auto',
  };

  const viewText = formatViews(video);
  const youtubeEmbed = playingNow && video.videoUrl ? getYouTubeEmbedUrl(video.videoUrl) : null;
  const fullTitle = `${video.title} ${video.highlightedTitle ?? ''}`.trim();

  return (
    <div
      className={`videos-ref-card ${isActive ? 'videos-ref-card--active' : 'videos-ref-card--side'} ${
        playingNow ? 'videos-ref-card--playing' : ''
      }`}
      style={style}
      aria-hidden={isHidden || undefined}
    >
      <div
        className="videos-ref-card-surface"
        onClick={
          !isActive && !isHidden
            ? onActivate
            : isActive && !playingNow
              ? () => onPlayInline(video)
              : undefined
        }
        role={(!isActive && !isHidden) || (isActive && !playingNow) ? 'button' : undefined}
        tabIndex={!isActive && !isHidden ? 0 : undefined}
        aria-label={
          !isActive && !isHidden
            ? `Focus ${fullTitle}`
            : isActive && !playingNow
              ? `Play ${fullTitle}`
              : undefined
        }
        onKeyDown={
          !isActive && !isHidden
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onActivate();
                }
              }
            : undefined
        }
      >
        {playingNow && youtubeEmbed ? (
          <iframe
            src={youtubeEmbed}
            title={fullTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="videos-ref-inline-media"
          />
        ) : playingNow && video.videoUrl ? (
          <video
            src={video.videoUrl}
            poster={video.thumbnail}
            controls
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={(e) => {
              e.currentTarget.play().catch(() => {});
            }}
            className="videos-ref-inline-media"
          />
        ) : (
          <SafeImage
            src={video.thumbnail}
            alt={video.thumbnailAlt || fullTitle}
            className={`videos-ref-card-thumb ${
              playingNow ? 'videos-ref-card-thumb--playing' : ''
            } ${video.imagePosition === 'center 25%' ? 'object-[center_25%]' : 'object-center'}`}
          />
        )}

        {(!playingNow || !video.videoUrl) && (
          <div className="videos-ref-card-overlay" aria-hidden="true" />
        )}

        {playingNow ? (
          <button
            type="button"
            className="videos-ref-inline-close"
            aria-label={`Stop ${fullTitle}`}
            onClick={(e) => {
              e.stopPropagation();
              onStopInline();
            }}
          >
            <X size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        ) : (
          <ReelsBadgeIcon />
        )}

        {isActive && !playingNow && (
          <button
            type="button"
            className="videos-ref-play-btn"
            aria-label={`Play ${fullTitle}`}
            onClick={(e) => {
              e.stopPropagation();
              onPlayInline(video);
            }}
          >
            <Play size={26} fill="currentColor" strokeWidth={1.5} className="translate-x-0.5" aria-hidden="true" />
          </button>
        )}

        {(!playingNow || !video.videoUrl) && (
          <div className="videos-ref-card-meta">
            <h3 className="videos-ref-card-title">
              <span>{video.title}</span>
              {video.highlightedTitle && (
                <>
                  <br />
                  <span className="videos-ref-card-title-highlight">{video.highlightedTitle}</span>
                </>
              )}
            </h3>

            {viewText && (
              <div className="videos-ref-card-views">
                <Play size={10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                <span>{viewText}</span>
              </div>
            )}

            {isActive && !playingNow && <div className="videos-ref-card-gold-rule" aria-hidden="true" />}

            {playingNow && !video.videoUrl && (
              <div className="videos-ref-inline-progress" aria-hidden="true">
                <div className="videos-ref-inline-progress-bar" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
