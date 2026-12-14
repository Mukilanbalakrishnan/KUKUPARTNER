interface GalleryPaginationProps {
  totalPages: number;
  currentPage: number;
  onSelectPage: (page: number) => void;
}

export function GalleryPagination({
  totalPages,
  currentPage,
  onSelectPage,
}: GalleryPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="gallery-ref-pagination" role="tablist" aria-label="Gallery pages">
      {Array.from({ length: totalPages }, (_, idx) => {
        const isActive = idx === currentPage;
        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Gallery page ${idx + 1}`}
            onClick={() => onSelectPage(idx)}
            className={`gallery-ref-dot ${isActive ? 'is-active' : ''}`}
          />
        );
      })}
    </div>
  );
}
