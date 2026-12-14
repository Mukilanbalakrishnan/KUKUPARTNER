interface ServiceCardWaveProps {
  featured?: boolean;
}

export function ServiceCardWave(_props: ServiceCardWaveProps) {
  return (
    <div className="services-ref-card-wave-wrap" aria-hidden="true">
      {/* Subtle secondary back wave for layered liquid motion on hover */}
      <svg
        className="services-ref-card-wave services-ref-card-wave--back"
        viewBox="0 0 520 65"
        preserveAspectRatio="none"
      >
        <path
          d="M0 30
             C45 6 85 6 130 30
             C175 54 215 54 260 30
             C305 6 345 6 390 30
             C435 54 475 54 520 30
             L520 65
             L0 65 Z"
          fill="currentColor"
        />
      </svg>

      {/* Primary seamless looping foreground wave */}
      <svg
        className="services-ref-card-wave services-ref-card-wave--front"
        viewBox="0 0 520 65"
        preserveAspectRatio="none"
      >
        <path
          d="M0 28
             C45 4 85 4 130 28
             C175 52 215 52 260 28
             C305 4 345 4 390 28
             C435 52 475 52 520 28
             L520 65
             L0 65 Z"
          fill="currentColor"
        />
        <path
          className="services-ref-card-wave-gold"
          d="M0 28
             C45 4 85 4 130 28
             C175 52 215 52 260 28
             C305 4 345 4 390 28
             C435 52 475 52 520 28"
          fill="none"
          stroke="#C4C77B"
          strokeWidth="1.8"
        />
      </svg>
    </div>
  );
}
