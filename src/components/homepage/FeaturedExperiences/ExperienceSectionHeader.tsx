import { Leaf } from 'lucide-react';

export function ExperienceSectionHeader() {
  return (
    <header className="exp-ref-header js-exp-header">
      <div className="exp-ref-eyebrow-row">
        <span className="exp-ref-eyebrow-line" aria-hidden="true" />
        <span className="exp-ref-eyebrow-text">FEATURED</span>
        <Leaf className="exp-ref-eyebrow-leaf" size={20} strokeWidth={1.75} aria-hidden="true" />
        <span className="exp-ref-eyebrow-text">EXPERIENCES</span>
        <span className="exp-ref-eyebrow-line" aria-hidden="true" />
      </div>

      <h2 className="exp-ref-heading">
        Hands-on <em>Farm Experiences</em>
      </h2>

      <p className="exp-ref-subtitle">
        Step into our farms, learn, explore, and experience agriculture in its most natural form.
      </p>
    </header>
  );
}
