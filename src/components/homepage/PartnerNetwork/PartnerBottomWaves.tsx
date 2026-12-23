import { useId } from 'react';

export function PartnerBottomWaves() {
  const uid = useId().replace(/:/g, '');
  const backHillGrad = `partnerBackHill-${uid}`;
  const midHillGrad = `partnerMidHill-${uid}`;
  const frontHillGrad = `partnerFrontHill-${uid}`;

  return (
    <svg
      className="partner-bottom-waves"
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={backHillGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6F8EC" />
          <stop offset="100%" stopColor="#E6F2D0" />
        </linearGradient>
        <linearGradient id={midHillGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E3F2C8" />
          <stop offset="100%" stopColor="#BFE28B" />
        </linearGradient>
        <linearGradient id={frontHillGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B7DF7E" />
          <stop offset="55%" stopColor="#D8ECC0" />
          <stop offset="100%" stopColor="#F2F7E9" />
        </linearGradient>
      </defs>

      {/* Back cream-to-sage hill */}
      <path
        d="M 0 38 C 190 68, 280 145, 480 132 C 680 120, 810 88, 1000 122 C 1180 154, 1300 42, 1440 74 V 220 H 0 Z"
        fill={`url(#${backHillGrad})`}
      />

      {/* Mid agricultural hill */}
      <path
        d="M 0 96 C 210 84, 340 178, 540 156 C 770 130, 920 186, 1120 142 C 1260 112, 1360 92, 1440 118 V 220 H 0 Z"
        fill={`url(#${midHillGrad})`}
      />

      {/* Foreground hill blending seamlessly into the footer top wave (#F2F7E9) */}
      <path
        d="M 0 148 C 240 132, 420 198, 690 176 C 950 154, 1180 196, 1440 152 V 220 H 0 Z"
        fill={`url(#${frontHillGrad})`}
      />
    </svg>
  );
}
