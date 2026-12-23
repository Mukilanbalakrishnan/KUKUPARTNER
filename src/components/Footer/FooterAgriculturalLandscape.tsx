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
  const hillBackGrad = `footerHillBack-${uid}`;
  const hillMidGrad = `footerHillMid-${uid}`;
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
          <linearGradient id={hillBackGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(74, 124, 44, 0.36)" />
            <stop offset="100%" stopColor="rgba(14, 46, 22, 0.92)" />
          </linearGradient>
          <linearGradient id={hillMidGrad} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(52, 102, 34, 0.45)" />
            <stop offset="100%" stopColor="rgba(12, 42, 20, 0.98)" />
          </linearGradient>
        </defs>

        {/* Layered agricultural hills for natural depth */}
        <path
          d="M 0 72 C 260 18, 480 96, 760 44 C 1020 -4, 1240 42, 1440 22 V 220 H 0 Z"
          fill={`url(#${hillBackGrad})`}
        />
        <path
          d="M 0 98 C 220 56, 420 120, 680 76 C 960 28, 1200 78, 1440 46 V 220 H 0 Z"
          fill={`url(#${hillMidGrad})`}
        />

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

      {/* Seamless bottom-edge blend into dark-green footer wave */}
      <div className="footer-landscape-blend" />

      {/* Realistic swaying tropical foliage at landscape edges */}
      <img
        src="/assets/botanical/botanical-leaf-left.webp"
        alt=""
        className="footer-landscape-foliage footer-landscape-foliage--left"
      />
      <img
        src="/assets/botanical/botanical-leaf-right.webp"
        alt=""
        className="footer-landscape-foliage footer-landscape-foliage--right"
      />
    </div>
  );
}
