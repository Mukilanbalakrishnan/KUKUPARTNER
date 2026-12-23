import { useId } from 'react';

export function FooterTopWave() {
  const uid = useId().replace(/:/g, '');
  const accentGrad = `footerTopAccent-${uid}`;

  return (
    <svg
      className="footer-top-wave"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={accentGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3C8A13" />
          <stop offset="100%" stopColor="#B1ED21" />
        </linearGradient>
      </defs>

      <path
        d="M -2 -4 H 1442 V 26 C 1300 -5, 1270 75, 1100 40 C 950 5, 860 0, 720 42 C 560 95, 470 115, 330 70 C 180 22, 85 25, -2 82 Z"
        fill="#F2F7E9"
      />
      <path
        d="M 1080 38 C 1220 65, 1340 -5, 1440 0 V 24 C 1300 12, 1230 77, 1080 38 Z"
        fill={`url(#${accentGrad})`}
      />
    </svg>
  );
}
