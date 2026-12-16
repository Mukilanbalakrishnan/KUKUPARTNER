import { useId, useState } from 'react';

interface FooterAgriculturalLandscapeProps {
  primaryImage?: string;
  fallbackImage?: string;
}

export function FooterAgriculturalLandscape({
  primaryImage = '/assets/footer/agricultural-panorama.webp',
  fallbackImage = '/assets/testimonials/testimonials-farmland-panorama.webp',
}: FooterAgriculturalLandscapeProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `footerLandscapeClip-${uid}`;
  const [src, setSrc] = useState(primaryImage);

  return (
    <div className="footer-landscape" aria-hidden="true">
      <svg
        className="footer-landscape-mask"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M 0 45 C 170 110, 280 50, 440 82 C 620 120, 740 105, 910 45 C 1080 -12, 1280 0, 1440 12 V 220 H 0 Z" />
          </clipPath>
        </defs>

        <image
          href={src}
          width="1440"
          height="220"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
          onError={() => {
            if (src !== fallbackImage) setSrc(fallbackImage);
          }}
        />
      </svg>
    </div>
  );
}
