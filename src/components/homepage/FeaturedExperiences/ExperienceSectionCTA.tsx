import { ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ExperienceSectionCTAProps {
  exploreAllHref?: string;
  onExploreAll?: () => void;
}

function LeafBranchSvg({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={`exp-ref-cta-branch ${mirrored ? 'exp-ref-cta-branch--right' : ''}`}
      width="44"
      height="24"
      viewBox="0 0 44 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 14 C14 14 26 12 40 8" stroke="#567D2A" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 13 C12 7 18 4 22 7 C20 11 16 14 12 13Z" fill="#7FA63E" opacity="0.85" />
      <path d="M24 11 C25 5 31 2 35 5 C33 9 28 12 24 11Z" fill="#567D2A" opacity="0.85" />
      <path d="M19 14 C22 19 28 21 32 18 C29 14 24 13 19 14Z" fill="#94BA4B" opacity="0.82" />
    </svg>
  );
}

export function ExperienceSectionCTA({
  exploreAllHref = '/experiences',
  onExploreAll,
}: ExperienceSectionCTAProps) {
  return (
    <div className="exp-ref-cta-wrapper js-exp-cta">
      <span className="exp-ref-cta-line exp-ref-cta-line--left" aria-hidden="true" />
      <LeafBranchSvg />

      {onExploreAll ? (
        <button type="button" onClick={onExploreAll} className="exp-ref-cta-btn">
          <CalendarDays size={17} strokeWidth={1.85} className="exp-ref-cta-cal" aria-hidden="true" />
          <span>Explore All Experiences</span>
          <ArrowRight size={17} strokeWidth={1.9} className="exp-ref-cta-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={exploreAllHref} className="exp-ref-cta-btn">
          <CalendarDays size={17} strokeWidth={1.85} className="exp-ref-cta-cal" aria-hidden="true" />
          <span>Explore All Experiences</span>
          <ArrowRight size={17} strokeWidth={1.9} className="exp-ref-cta-arrow" aria-hidden="true" />
        </Link>
      )}

      <LeafBranchSvg mirrored />
      <span className="exp-ref-cta-line exp-ref-cta-line--right" aria-hidden="true" />
    </div>
  );
}
