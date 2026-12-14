import { ArrowRight, Images } from 'lucide-react';
import { Link } from 'react-router-dom';

interface GalleryCTAProps {
  ctaHref?: string;
  onViewFullGallery?: () => void;
}

function OutwardLeafSprig({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`gallery-ref-cta-sprig ${mirrored ? 'gallery-ref-cta-sprig--right' : ''}`}
      width="56"
      height="26"
      viewBox="0 0 56 26"
      fill="none"
      aria-hidden="true"
    >
      <path d="M54 14 C38 15 20 13 4 8" stroke="#557D29" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M40 13 C38 7 31 4 27 8 C30 12 35 14 40 13Z" fill="#7CA738" opacity="0.88" />
      <path d="M26 11 C24 5 17 2 13 6 C16 10 21 12 26 11Z" fill="#557D29" opacity="0.88" />
      <path d="M32 14 C28 20 21 22 17 18 C21 14 26 13 32 14Z" fill="#95BC46" opacity="0.84" />
    </svg>
  );
}

export function GalleryCTA({
  ctaHref = '/experiences',
  onViewFullGallery,
}: GalleryCTAProps) {
  return (
    <div className="gallery-ref-cta-wrap js-gallery-cta">
      <OutwardLeafSprig />

      {onViewFullGallery ? (
        <button type="button" onClick={onViewFullGallery} className="gallery-ref-cta">
          <Images size={18} strokeWidth={1.85} className="gallery-ref-cta-icon" aria-hidden="true" />
          <span>View Full Gallery</span>
          <ArrowRight size={17} strokeWidth={1.9} className="gallery-ref-cta-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={ctaHref} className="gallery-ref-cta">
          <Images size={18} strokeWidth={1.85} className="gallery-ref-cta-icon" aria-hidden="true" />
          <span>View Full Gallery</span>
          <ArrowRight size={17} strokeWidth={1.9} className="gallery-ref-cta-arrow" aria-hidden="true" />
        </Link>
      )}

      <OutwardLeafSprig mirrored />
    </div>
  );
}
