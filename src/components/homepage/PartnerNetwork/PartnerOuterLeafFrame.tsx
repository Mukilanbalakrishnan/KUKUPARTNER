import { useId } from 'react';

export function PartnerOuterLeafFrame() {
  const uid = useId().replace(/:/g, '');
  const outerGrad = `partnerOuterGreen-${uid}`;

  return (
    <svg
      className="partner-outer-leaf js-partner-frame"
      viewBox="0 0 600 500"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={outerGrad} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#286E22" />
          <stop offset="55%" stopColor="#79BA16" />
          <stop offset="100%" stopColor="#A7D936" />
        </linearGradient>
      </defs>

      <path
        d="M 150 450 C 300 485, 470 410, 540 285 C 590 200, 600 120, 570 65 C 595 220, 455 375, 330 420 C 250 450, 190 455, 150 450 Z"
        fill={`url(#${outerGrad})`}
      />
      <path
        d="M 165 452 C 290 495, 420 430, 470 385 C 350 435, 260 425, 165 452 Z"
        fill="#398A39"
      />
    </svg>
  );
}
