import { IMAGES } from '../../../data/mockData';

export function OrganicBackground() {
  return (
    <>
      {/* Layer 1: Subtle Mountain & Sunrise Landscape (Lower-Left & Middle) */}
      <div
        aria-hidden="true"
        className="about-ref-mountain-bg"
        style={{
          backgroundImage: `url("${IMAGES.heroLandscape}")`,
        }}
      />

      {/* Layer 2 & 3: Organic Dark Forest-Green Right Shape + Gold Curved Accent */}
      <svg
        className="about-ref-green-svg"
        viewBox="0 0 1648 928"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="about-forest-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#123B23" />
            <stop offset="100%" stopColor="#092B1A" />
          </linearGradient>
        </defs>
        <path
          d="M 1345,0
             C 1292,130 1235,295 1255,465
             C 1272,610 1265,675 1300,720
             L 1648,660
             L 1648,0 Z"
          fill="url(#about-forest-grad)"
        />
      </svg>

      {/* Layer 4: Flowing Cream Bottom Wave + Muted Gold Accent Line */}
      <svg
        className="about-ref-wave-svg"
        viewBox="0 0 1648 928"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 855
             C180 800 320 705 520 686
             C720 665 850 755 1050 711
             C1280 666 1460 580 1648 602
             L1648 928
             L0 928 Z"
          fill="#F8F0E3"
        />
        <path
          d="M0 855
             C180 800 320 705 520 686
             C720 665 850 755 1050 711
             C1280 666 1460 580 1648 602"
          fill="none"
          stroke="#C5C47D"
          strokeWidth="2"
          strokeOpacity="0.55"
        />
      </svg>
    </>
  );
}
