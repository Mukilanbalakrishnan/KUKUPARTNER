import { useRef, type KeyboardEvent, type TouchEvent } from 'react';
import { VideoCard } from './VideoCard';
import { VideoNavigation } from './VideoNavigation';
import { VideoPagination } from './VideoPagination';
import type { FarmVideo } from './videosData';

interface VideoCoverflowProps {
  videos: FarmVideo[];
  activeIndex: number;
  playingVideoId: string | null;
  onChangeIndex: (nextIndex: number) => void;
  onPlayInline: (video: FarmVideo) => void;
  onStopInline: () => void;
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 0) return 0;
  if (total <= 3) {
    return index - activeIndex;
  }
  const half = Math.floor(total / 2);
  let diff = index - activeIndex;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export function VideoCoverflow({
  videos,
  activeIndex,
  playingVideoId,
  onChangeIndex,
  onPlayInline,
  onStopInline,
}: VideoCoverflowProps) {
  const touchStartX = useRef<number | null>(null);
  const count = videos.length;

  if (count === 0) return null;

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + count) % count);
  };

  const goNext = () => {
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
      className="videos-ref-carousel js-videos-carousel"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Stories from our fields video carousel"
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="videos-ref-stage">
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            offset={getCircularOffset(index, activeIndex, count)}
            isPlayingInline={playingVideoId === video.id}
            onActivate={() => onChangeIndex(index)}
            onPlayInline={onPlayInline}
            onStopInline={onStopInline}
          />
        ))}

        <VideoNavigation
          onPrev={goPrev}
          onNext={goNext}
          disabled={count <= 1}
        />
      </div>

      <VideoPagination
        videos={videos}
        activeIndex={activeIndex}
        onSelect={onChangeIndex}
      />
    </div>
  );
}
