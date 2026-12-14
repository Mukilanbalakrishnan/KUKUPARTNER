import { useId } from 'react';

export function FooterBottomWave() {
  const uid = useId().replace(/:/g, '');
  const accentGrad = `footerBottomAccent-${uid}`;
  const darkGrad = `footerBottomGreen-${uid}`;

  return (
    <svg
      className="footer-bottom-wave"
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={accentGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5EB70D" />
          <stop offset="50%" stopColor="#82D91C" />
          <stop offset="100%" stopColor="#C0F63B" />
        </linearGradient>

        <linearGradient id={darkGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#07501F" />
          <stop offset="100%" stopColor="#032B15" />
        </linearGradient>
      </defs>

      <path
        d="M 0 105 C 180 -35, 400 5, 650 65 C 930 140, 1160 180, 1440 75 V 180 H 0 Z"
        fill={`url(#${accentGrad})`}
      />
      <path
        d="M 0 115 C 180 -20, 400 18, 650 78 C 930 153, 1160 190, 1440 88 V 180 H 0 Z"
        fill={`url(#${darkGrad})`}
      />
    </svg>
  );
}
