import { useId } from 'react';

interface VideosBackgroundProps {
  landscapeUrl?: string;
}

export function VideosBackground(_props: VideosBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const forestGradId = `videosForestGrad-${uid}`;

  return (
    <>
      {/* Layer 1 & 2: Secondary cream curve + Organic dark forest-green SVG */}
      <svg
        className="videos-ref-organic-bg"
        viewBox="0 0 1440 790"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={forestGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#244B32" />
            <stop offset="55%" stopColor="#103822" />
            <stop offset="100%" stopColor="#092D1D" />
          </linearGradient>
        </defs>

        {/* Secondary subtle cream organic wave */}
        <path
          d="M520 0 C430 60 390 155 340 265 C295 365 290 480 390 570 L0 570 L0 0 Z"
          fill="#FCF7EB"
          opacity="0.55"
        />

        {/* Primary organic dark-green background */}
        <path
          d="M650 0
             C540 25 485 120 425 220
             C350 345 345 465 430 550
             C545 660 720 675 920 642
             C1120 610 1330 675 1440 530
             L1440 0 Z"
          fill={`url(#${forestGradId})`}
        />
      </svg>

      {/* Layer 4: Controlled radial golden ambient light behind active video */}
      <div className="videos-ref-ambient-light" aria-hidden="true" />

      {/* Layer 12: Realistic foreground botanical leaves from public/leaf */}
      <div className="videos-ref-foliage videos-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="videos-ref-foliage videos-ref-foliage--upper-mid" aria-hidden="true">
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="videos-ref-foliage videos-ref-foliage--center-leaf" aria-hidden="true">
        <img
          src="/leaf/Watercolor%20Green%20Leaf%20Branch-3.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="videos-ref-foliage videos-ref-foliage--bottom-right" aria-hidden="true">
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}
