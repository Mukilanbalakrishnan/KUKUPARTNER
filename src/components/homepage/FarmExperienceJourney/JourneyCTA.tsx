import { ArrowRight, Route } from 'lucide-react';
import { Link } from 'react-router-dom';

interface JourneyCTAProps {
  ctaHref?: string;
  onStartJourney?: () => void;
}

export function JourneyCTA({
  ctaHref = '/contact',
  onStartJourney,
}: JourneyCTAProps) {
  return (
    <div className="journey-ref-cta-wrap js-journey-cta">
      {onStartJourney ? (
        <button type="button" onClick={onStartJourney} className="journey-ref-cta">
          <Route size={18} strokeWidth={1.9} className="journey-ref-cta-icon" aria-hidden="true" />
          <span>Start Your Journey Today</span>
          <ArrowRight size={17} strokeWidth={1.9} className="journey-ref-cta-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={ctaHref} className="journey-ref-cta">
          <Route size={18} strokeWidth={1.9} className="journey-ref-cta-icon" aria-hidden="true" />
          <span>Start Your Journey Today</span>
          <ArrowRight size={17} strokeWidth={1.9} className="journey-ref-cta-arrow" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
