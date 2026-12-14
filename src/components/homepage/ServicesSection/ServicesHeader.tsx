import { ArrowRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServicesHeaderProps {
  allServicesHref?: string;
  onAllServices?: () => void;
}

export function ServicesHeader({
  allServicesHref = '/experiences',
  onAllServices,
}: ServicesHeaderProps) {
  return (
    <header className="services-ref-header">
      <div className="services-ref-header-left">
        <div className="services-ref-eyebrow-row js-services-fade">
          <Leaf className="services-ref-eyebrow-leaf" size={26} strokeWidth={1.6} aria-hidden="true" />
          <span className="services-ref-eyebrow">OUR SERVICES</span>
          <span className="services-ref-eyebrow-line" aria-hidden="true" />
        </div>

        <h2 className="services-ref-heading js-services-heading">
          <span>Farm Experiences &amp; </span>
          <em>Nature Programs</em>
        </h2>

        <p className="services-ref-subtitle js-services-fade">
          Authentic countryside visits, farm stays, hands-on workshops, group immersions, CSR impact, and grower partnerships.
        </p>
      </div>

      <div className="services-ref-header-right js-services-fade">
        {onAllServices ? (
          <button
            type="button"
            onClick={onAllServices}
            className="services-ref-all-btn"
          >
            <span className="services-ref-all-btn-label">All Services</span>
            <span className="services-ref-all-btn-circle" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2} />
            </span>
          </button>
        ) : (
          <Link to={allServicesHref} className="services-ref-all-btn">
            <span className="services-ref-all-btn-label">All Services</span>
            <span className="services-ref-all-btn-circle" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2} />
            </span>
          </Link>
        )}
      </div>
    </header>
  );
}
