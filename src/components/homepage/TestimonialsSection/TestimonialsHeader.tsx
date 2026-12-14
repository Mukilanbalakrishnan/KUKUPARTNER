function BotanicalSproutIcon() {
  return (
    <svg
      className="testimonials-ref-header-sprout"
      width="40"
      height="34"
      viewBox="0 0 44 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 31V15" />
      <path d="M22 22C13 22 7 16 7 8C15 8 21 13 22 22Z" />
      <path d="M22 18C31 18 37 12 37 5C29 5 23 10 22 18Z" />
      <path d="M12 13L18 19" strokeOpacity="0.6" />
      <path d="M32 10L25 16" strokeOpacity="0.6" />
    </svg>
  );
}

export function TestimonialsHeader() {
  return (
    <header className="testimonials-ref-header js-testimonials-header">
      <div className="testimonials-ref-sprout-wrap">
        <BotanicalSproutIcon />
      </div>

      <div className="testimonials-ref-eyebrow-row">
        <span className="testimonials-ref-eyebrow-line" aria-hidden="true" />
        <span className="testimonials-ref-eyebrow">CLIENT TESTIMONIALS</span>
        <span className="testimonials-ref-eyebrow-line" aria-hidden="true" />
      </div>

      <h2 className="testimonials-ref-heading">
        <span>What Our </span>
        <em>Customers Say</em>
      </h2>

      <p className="testimonials-ref-subtitle">
        Trusted by farmers, landowners, and agriculture enthusiasts across Tamil Nadu.
      </p>
    </header>
  );
}
