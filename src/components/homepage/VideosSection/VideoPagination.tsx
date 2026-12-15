import type { FarmVideo } from './videosData';

interface VideoPaginationProps {
  videos: FarmVideo[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function VideoPagination({ videos, activeIndex, onSelect }: VideoPaginationProps) {
  if (videos.length <= 1) return null;

  return (
    <div className="videos-ref-pagination" role="tablist" aria-label="Video slide navigation">
      {videos.map((video, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={video.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Select ${video.title} ${video.highlightedTitle ?? ''}`.trim()}
            className={`videos-ref-dot ${isActive ? 'videos-ref-dot--active' : ''}`}
            onClick={() => onSelect(index)}
          />
        );
      })}
    </div>
  );
}
