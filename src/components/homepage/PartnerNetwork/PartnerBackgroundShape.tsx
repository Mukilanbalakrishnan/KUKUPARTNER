import { useId } from 'react';

export function PartnerBackgroundShape() {
  const uid = useId().replace(/:/g, '');
  const gradId = `partnerPaleGreen-${uid}`;

  return (
    <svg
      className="partner-back-shape"
      viewBox="0 0 600 500"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0F8DF" />
          <stop offset="100%" stopColor="#DCEFC0" />
        </linearGradient>
      </defs>

      <path
        d="M 45 390 C 5 280, 65 145, 210 75 C 340 5, 505 -10, 560 85 C 630 200, 500 375, 360 430 C 230 480, 95 470, 45 390 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
