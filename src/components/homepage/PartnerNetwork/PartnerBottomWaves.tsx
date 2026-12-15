import { useId } from 'react';

export function PartnerBottomWaves() {
  const uid = useId().replace(/:/g, '');
  const waveGrad = `partnerWaveGrad-${uid}`;

  return (
    <svg
      className="partner-bottom-waves"
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={waveGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EAF5D5" />
          <stop offset="100%" stopColor="#CDE8A3" />
        </linearGradient>
      </defs>

      <path
        d="M 0 45 C 180 70, 250 160, 460 150 C 650 140, 780 115, 970 140 C 1150 160, 1290 45, 1440 85 V 200 H 0 Z"
        fill="#F0F8E3"
      />
      <path
        d="M 0 110 C 190 105, 320 200, 520 175 C 760 145, 900 205, 1100 160 C 1240 130, 1350 105, 1440 135 V 200 H 0 Z"
        fill={`url(#${waveGrad})`}
      />
    </svg>
  );
}
