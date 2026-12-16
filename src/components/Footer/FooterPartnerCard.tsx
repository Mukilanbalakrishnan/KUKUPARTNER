import { ArrowRight, Handshake } from 'lucide-react';
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';

interface FooterPartnerCardProps {
  primarySeedling?: string;
  fallbackSeedling?: string;
}

export function FooterPartnerCard({
  primarySeedling = '/assets/footer/partner-seedling.webp',
  fallbackSeedling = '/assets/farm-map/farm-nursery-coimbatore.webp',
}: FooterPartnerCardProps) {
  const uid = useId().replace(/:/g, '');
  const clipId = `footerSeedlingClip-${uid}`;
  const [src, setSrc] = useState(primarySeedling);

  return (
    <div className="footer-partner-card">
      <div className="footer-partner-content">
        <div className="footer-partner-heading">
          <Handshake aria-hidden="true" />
          <span>Our Partner Network</span>
        </div>

        <p className="footer-partner-description">
          Join hands with us for a greener and more sustainable future.
        </p>

        <Link to="/become-a-partner" className="footer-partner-button">
          <span>Become a Partner</span>
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </div>

      <svg
        className="footer-partner-visual"
        viewBox="0 0 300 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M 12 220 C 95 170, 90 80, 165 28 C 205 0, 255 0, 300 0 L 300 140 C 300 195, 260 220, 210 220 Z" />
          </clipPath>
        </defs>

        <image
          href={src}
          width="300"
          height="220"
          preserveAspectRatio="xMidYMid slice"
          clipPath={`url(#${clipId})`}
          onError={() => {
            if (src !== fallbackSeedling) setSrc(fallbackSeedling);
          }}
        />

        <path
          d="M 12 220 C 95 170, 90 80, 165 28 C 205 0, 255 0, 300 0"
          fill="none"
          stroke="#B8ED62"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}
