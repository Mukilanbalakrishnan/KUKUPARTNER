import { useId } from 'react';

interface BannerLandscapeLeafProps {
  farmLandscape: string;
}

const LEAF_CLIP_PATH_D = `
  M 15 420
  C 55 270, 120 120, 245 55
  C 340 5, 470 12, 590 8
  C 565 150, 515 285, 405 355
  C 290 430, 145 438, 15 420
  Z
`;

export function BannerLandscapeLeaf({ farmLandscape }: BannerLandscapeLeafProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `agriLandscapeClip-${uid}`;

  return (
    <svg
      className="agri-landscape-leaf js-agri-landscape"
      viewBox="0 0 600 440"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <path d={LEAF_CLIP_PATH_D} />
        </clipPath>
      </defs>

      <image
        href={farmLandscape}
        width="600"
        height="440"
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />

      <path
        d={LEAF_CLIP_PATH_D}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
