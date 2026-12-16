import { useId } from 'react';

interface FoundersBackgroundProps {
  landscapeUrl?: string;
}

export function FoundersBackground({
  landscapeUrl: _landscapeUrl,
}: FoundersBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const greenGradId = `foundersGreen-${uid}`;

  return (
    <>
      {/* Layer 2 & 3: Organic forest-green SVG shape & gold accent curve */}
      <svg
        className="founders-ref-organic-bg"
        viewBox="0 0 1648 928"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={greenGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#193D26" />
            <stop offset="62%" stopColor="#23472A" />
            <stop offset="88%" stopColor="#8DA083" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F8F2E7" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M1260 0
             C1040 52 885 178 755 335
             C640 468 594 580 578 690
             C640 785 745 856 885 928
             L1648 928
             L1648 0 Z"
          fill={`url(#${greenGradId})`}
        />

        <path
          d="M1215 0
             C1105 34 1038 72 975 118"
          fill="none"
          stroke="#A99C48"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      {/* Layer 9: Realistic foreground botanical leaves from public/leaf */}
      <div className="founders-ref-foliage founders-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--mid-left" aria-hidden="true">
        <img
          src="/leaf/Watercolor%20Green%20Leaf%20Branch-3.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--bottom-right" aria-hidden="true">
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
