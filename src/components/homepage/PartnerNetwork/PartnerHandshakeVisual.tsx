import { useId, useState } from 'react';

interface PartnerHandshakeVisualProps {
  primaryImage: string;
  fallbackImage: string;
}

const LEAF_CLIP_PATH_D = `
  M 65 448
  C 20 420, 65 355, 45 290
  C 10 180, 125 105, 255 65
  C 385 22, 520 25, 560 100
  C 615 190, 515 320, 410 382
  C 300 445, 155 480, 65 448
  Z
`;

export function PartnerHandshakeVisual({
  primaryImage,
  fallbackImage,
}: PartnerHandshakeVisualProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `partnerHandshakeClip-${uid}`;
  const [src, setSrc] = useState(primaryImage);

  return (
    <svg
      className="partner-handshake-svg js-partner-image"
      viewBox="0 0 600 500"
      role="img"
      aria-label="Agricultural partnership collaboration in sunlit green farmland"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={LEAF_CLIP_PATH_D} />
        </clipPath>
      </defs>

      <image
        href={src}
        width="600"
        height="500"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
        onError={() => {
          if (src !== fallbackImage) setSrc(fallbackImage);
        }}
      />

      {/* Thin white organic separation curve */}
      <path
        d={LEAF_CLIP_PATH_D}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
