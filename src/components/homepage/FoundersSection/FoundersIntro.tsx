import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FoundersIntroProps {
  onMeetTeam?: () => void;
  meetTeamHref?: string;
}

export function FoundersIntro({
  onMeetTeam,
  meetTeamHref = '/about',
}: FoundersIntroProps) {
  return (
    <div className="founders-ref-intro js-founders-reveal">
      <div className="founders-ref-eyebrow-row">
        <span className="founders-ref-eyebrow">OUR FOUNDERS</span>
        <span className="founders-ref-eyebrow-line" aria-hidden="true" />
        <Leaf className="founders-ref-eyebrow-leaf" size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <h2 className="founders-ref-heading">
        <span>The Vision</span>
        <br />
        <span>Behind</span>
        <br />
        <em>Our Journey.</em>
      </h2>

      <p className="founders-ref-desc">
        A shared passion for nature, farming, and people-led experiences brought us together to build a platform that connects farms, learning, and communities.
      </p>

      {onMeetTeam ? (
        <button
          type="button"
          onClick={onMeetTeam}
          className="founders-ref-cta"
        >
          <span>Meet Our Team</span>
          <ArrowRight size={18} strokeWidth={1.75} className="founders-ref-cta-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={meetTeamHref} className="founders-ref-cta">
          <span>Meet Our Team</span>
          <ArrowRight size={18} strokeWidth={1.75} className="founders-ref-cta-arrow" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
