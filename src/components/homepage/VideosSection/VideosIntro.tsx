import { ArrowRight, Clapperboard, Leaf, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

interface VideosIntroProps {
  watchAllHref?: string;
  onWatchAll?: () => void;
}

export function VideosIntro({
  watchAllHref,
  onWatchAll,
}: VideosIntroProps) {
  return (
    <div className="videos-ref-intro js-videos-intro">
      <div className="videos-ref-eyebrow-row">
        <Clapperboard className="videos-ref-eyebrow-icon" size={32} strokeWidth={1.5} aria-hidden="true" />
        <span className="videos-ref-eyebrow">OUR VIDEOS</span>
        <span className="videos-ref-eyebrow-line" aria-hidden="true" />
        <Leaf className="videos-ref-eyebrow-leaf" size={34} strokeWidth={1.45} aria-hidden="true" />
      </div>

      <h2 className="videos-ref-heading">
        <span>Stories from</span>
        <em>Our Fields</em>
      </h2>

      <svg
        className="videos-ref-gold-underline"
        viewBox="0 0 280 25"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 22 C70 2 160 2 278 10"
          fill="none"
          stroke="#D0CA69"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      <p className="videos-ref-desc">
        Watch real stories, field updates, farming tips, and success journeys from Kuku Partner.
      </p>

      {watchAllHref ? (
        <Link to={watchAllHref} className="videos-ref-watch-btn">
          <Play size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          <span>Watch All Videos</span>
          <ArrowRight size={17} strokeWidth={1.85} className="videos-ref-watch-arrow" aria-hidden="true" />
        </Link>
      ) : (
        <button
          type="button"
          onClick={onWatchAll}
          className="videos-ref-watch-btn"
        >
          <Play size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          <span>Watch All Videos</span>
          <ArrowRight size={17} strokeWidth={1.85} className="videos-ref-watch-arrow" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
