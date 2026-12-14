import { useId } from 'react';

export function ImpactBotanicalRibbons() {
  const uid = useId().replace(/:/g, '');
  const ribbonGradId = `impactRibbonGrad-${uid}`;

  return (
    <svg
      className="impact-ref-botanical-ribbons"
      viewBox="0 0 650 150"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={ribbonGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#789C2E" />
          <stop offset="45%" stopColor="#4E7C25" />
          <stop offset="100%" stopColor="#244D1D" />
        </linearGradient>
      </defs>

      <path
        d="M 0 78
           C 100 15, 155 24, 245 78
           C 350 143, 455 140, 650 58
           C 520 148, 360 168, 230 110
           C 125 62, 65 50, 0 78 Z"
        fill={`url(#${ribbonGradId})`}
      />

      <path
        d="M 0 78
           C 100 15, 155 24, 245 78
           C 350 143, 455 140, 650 58"
        fill="none"
        stroke="#D3E87A"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <path
        d="M 15 86
           C 100 42, 165 48, 240 96
           C 350 153, 480 145, 635 72"
        fill="none"
        stroke="#A9C94C"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
