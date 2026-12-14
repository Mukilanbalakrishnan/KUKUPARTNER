import { Leaf } from 'lucide-react';

export function ImpactHeader() {
  return (
    <header className="impact-ref-header js-impact-header">
      <div className="impact-ref-leaf-top" aria-hidden="true">
        <Leaf size={26} strokeWidth={1.65} />
      </div>

      <div className="impact-ref-eyebrow-row">
        <span className="impact-ref-eyebrow-line" aria-hidden="true" />
        <span className="impact-ref-eyebrow">OUR AGRICULTURAL IMPACT</span>
        <span className="impact-ref-eyebrow-line" aria-hidden="true" />
      </div>

      <h2 className="impact-ref-heading">
        <span>Creating Lasting Value</span>
        <span className="impact-ref-heading-second">
          <em className="impact-ref-heading-prefix">for</em>{' '}
          <em className="impact-ref-heading-highlight">Farmers &amp; Communities</em>
        </span>
      </h2>

      <p className="impact-ref-description">
        Beyond farming &mdash; we empower people, enable sustainable practices, and build a stronger agricultural ecosystem.
      </p>
    </header>
  );
}
