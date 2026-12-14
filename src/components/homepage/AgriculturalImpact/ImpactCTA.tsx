import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ImpactCTAProps {
  ctaHref?: string;
  onLearnMore?: () => void;
}

export function ImpactCTA({
  ctaHref = '/csr-projects',
  onLearnMore,
}: ImpactCTAProps) {
  return (
    <div className="impact-ref-cta-wrapper js-impact-cta">
      {onLearnMore ? (
        <button type="button" onClick={onLearnMore} className="impact-ref-cta">
          <Leaf size={18} strokeWidth={1.85} className="impact-ref-cta-leaf" aria-hidden="true" />
          <span>Learn More About Our Impact</span>
          <ArrowRight size={17} strokeWidth={1.9} className="impact-ref-cta-arrow" aria-hidden="true" />
        </button>
      ) : (
        <Link to={ctaHref} className="impact-ref-cta">
          <Leaf size={18} strokeWidth={1.85} className="impact-ref-cta-leaf" aria-hidden="true" />
          <span>Learn More About Our Impact</span>
          <ArrowRight size={17} strokeWidth={1.9} className="impact-ref-cta-arrow" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
