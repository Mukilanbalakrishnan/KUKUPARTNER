function TwoLeafIcon() {
  return (
    <svg
      className="journey-ref-header-leaf"
      width="36"
      height="26"
      viewBox="0 0 40 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 25V12" />
      <path d="M20 19C12 19 7 14 7 7C14 7 19 12 20 19Z" fill="#8FB339" fillOpacity="0.35" />
      <path d="M20 16C28 16 33 11 33 4C26 4 21 9 20 16Z" fill="#567D2A" fillOpacity="0.45" />
    </svg>
  );
}

export function JourneyHeader() {
  return (
    <header className="journey-ref-header js-journey-header">
      <div className="journey-ref-leaf-wrap">
        <TwoLeafIcon />
      </div>

      <div className="journey-ref-eyebrow-row">
        <span className="journey-ref-eyebrow-line" aria-hidden="true" />
        <span className="journey-ref-eyebrow">YOUR JOURNEY BEGINS HERE</span>
        <span className="journey-ref-eyebrow-line" aria-hidden="true" />
      </div>

      <h2 className="journey-ref-heading">Plan Your Farm Experience</h2>

      <p className="journey-ref-subtitle">
        A simple and seamless journey from discovery to a memorable farm experience.
      </p>
    </header>
  );
}
