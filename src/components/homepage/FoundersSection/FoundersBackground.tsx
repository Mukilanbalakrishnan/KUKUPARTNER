import { useId } from 'react';
import { SafeImage } from '../../common/SafeImage';

interface FoundersBackgroundProps {
  landscapeUrl?: string;
}

export function FoundersBackground({
  landscapeUrl = '/images/farm-dairy-orchard.jpg',
}: FoundersBackgroundProps) {
  const uid = useId().replace(/:/g, '');
  const greenGradId = `foundersGreen-${uid}`;
  const leafGradTopId = `foundersLeafTop-${uid}`;
  const leafGradBottomId = `foundersLeafBottom-${uid}`;

  return (
    <>
      {/* Layer 1: Bottom-left agricultural sunrise landscape masked smoothly into cream */}
      <div className="founders-ref-landscape-wrap" aria-hidden="true">
        <SafeImage
          src={landscapeUrl}
          alt=""
          className="founders-ref-landscape"
        />
        <div className="founders-ref-landscape-sunrise" />
      </div>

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

      {/* Layer 9: Foreground botanical leaves cropped at edges (pointer-events: none) */}
      <div className="founders-ref-foliage founders-ref-foliage--top-left" aria-hidden="true">
        <svg viewBox="0 0 320 260" fill="none">
          <defs>
            <linearGradient id={leafGradTopId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5D8A1E" />
              <stop offset="100%" stopColor="#2D5211" />
            </linearGradient>
          </defs>
          <path d="M-10 15 Q95 55 185 18" stroke="#4D771A" strokeWidth="3" fill="none" />
          <path d="M18 22 C45 55 40 112 10 138 C-14 102 -8 52 18 22Z" fill={`url(#${leafGradTopId})`} opacity="0.92" />
          <path d="M74 34 C112 72 98 134 62 162 C36 120 44 64 74 34Z" fill="#6D9B24" opacity="0.88" />
          <path d="M132 32 C164 60 162 108 136 132 C110 100 112 58 132 32Z" fill="#4B7419" opacity="0.9" />
          <path d="M196 14 C232 34 242 74 218 98 C190 74 182 36 196 14Z" fill="#77A32A" opacity="0.84" />
          <path d="M36 96 C68 128 58 182 22 212 C2 168 12 118 36 96Z" fill="#527B1C" opacity="0.82" />
        </svg>
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--top-right" aria-hidden="true">
        <svg viewBox="0 0 180 180" fill="none">
          <path d="M180 0 C128 24 105 72 112 126 C152 108 178 62 180 0Z" fill="#46701A" opacity="0.9" />
          <path d="M142 0 C102 22 86 58 96 92 C126 78 144 40 142 0Z" fill="#6B9824" opacity="0.85" />
        </svg>
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--mid-left" aria-hidden="true">
        <svg viewBox="0 0 110 120" fill="none">
          <path d="M0 10 C48 26 78 64 72 104 C32 94 4 62 0 10Z" fill="#639022" opacity="0.72" />
        </svg>
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--bottom-left" aria-hidden="true">
        <svg viewBox="0 0 340 220" fill="none">
          <defs>
            <linearGradient id={leafGradBottomId} x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#2E5412" />
              <stop offset="100%" stopColor="#6D9A24" />
            </linearGradient>
          </defs>
          <path d="M-20 220 C24 128 98 78 176 86 C156 154 96 208 -20 220Z" fill={`url(#${leafGradBottomId})`} opacity="0.86" />
          <path d="M84 220 C128 156 206 132 288 158 C242 204 176 226 84 220Z" fill="#4C771A" opacity="0.78" />
        </svg>
      </div>

      <div className="founders-ref-foliage founders-ref-foliage--bottom-right" aria-hidden="true">
        <svg viewBox="0 0 260 210" fill="none">
          <path d="M260 210 C222 122 152 68 72 78 C98 146 164 198 260 210Z" fill="#497319" opacity="0.85" />
          <path d="M260 156 C210 104 148 92 102 122 C144 158 200 176 260 156Z" fill="#6E9A26" opacity="0.78" />
        </svg>
      </div>
    </>
  );
}
