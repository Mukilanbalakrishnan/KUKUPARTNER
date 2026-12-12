import { ArrowRight, Leaf, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AboutContentProps {
  onOurStoryClick?: () => void;
  onWatchJourneyClick?: () => void;
}

export function AboutContent({
  onOurStoryClick,
  onWatchJourneyClick,
}: AboutContentProps) {
  return (
    <div className="about-ref-content js-about-fade">
      <div className="about-ref-label-row">
        <span className="about-ref-label">ABOUT US</span>
        <span className="about-ref-label-line" aria-hidden="true" />
        <Leaf
          size={18}
          strokeWidth={1.6}
          className="about-ref-label-leaf"
          aria-hidden="true"
        />
      </div>

      <h2 className="about-ref-heading">
        Connecting
        <br />
        People, Farms
        <br />
        and <em className="about-ref-heading-em">Nature.</em>
      </h2>

      <p className="about-ref-desc">
        We create meaningful farm-based experiences that bring people closer to
        nature, learning, and sustainable living.
      </p>

      <div className="about-ref-actions">
        <Link
          to="/about"
          onClick={onOurStoryClick}
          className="about-ref-btn-primary"
          style={{ color: '#FFFFFF' }}
        >
          <span>Our Story</span>
          <ArrowRight size={17} className="about-ref-btn-arrow" aria-hidden="true" />
        </Link>

        <Link
          to="/farm-visits"
          onClick={onWatchJourneyClick}
          className="about-ref-btn-secondary"
        >
          <span className="about-ref-play-circle" aria-hidden="true">
            <Play size={13} fill="currentColor" />
          </span>
          <span>Watch Our Journey</span>
        </Link>
      </div>
    </div>
  );
}
