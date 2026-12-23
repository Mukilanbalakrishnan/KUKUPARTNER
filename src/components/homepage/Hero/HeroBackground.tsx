interface HeroBackgroundProps {
  desktopBackground: string;
  mobileBackground: string;
}

export function HeroBackground({
  desktopBackground,
  mobileBackground,
}: HeroBackgroundProps) {
  return (
    <>
      <picture className="hero-background">
        <source media="(max-width: 767px)" srcSet={mobileBackground} />
        <img
          src={desktopBackground}
          alt="Tamil Nadu agricultural farmland during golden sunrise with green crop rows and distant hills"
          fetchPriority="high"
          loading="eager"
        />
      </picture>

      <div className="hero-overlay" aria-hidden="true" />

      {/* Subtle atmospheric sunrise breathing & crop-field wind shimmer overlays */}
      <div
        className="js-hero-sunrise pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 68% 28%, rgba(255, 224, 150, 0.16) 0%, rgba(255, 210, 120, 0.05) 36%, transparent 65%)',
          willChange: 'transform, opacity',
        }}
        aria-hidden="true"
      />
      <div
        className="js-hero-crop-wind pointer-events-none absolute inset-x-0 bottom-0 h-[38%] z-[1]"
        style={{
          background:
            'linear-gradient(105deg, transparent 20%, rgba(196, 245, 0, 0.04) 48%, transparent 76%)',
          willChange: 'transform, opacity',
        }}
        aria-hidden="true"
      />

      {/* Subtle distant birds drifting across the morning sky */}
      <svg
        className="js-hero-birds pointer-events-none absolute top-[18%] left-[56%] w-24 h-12 z-[1] opacity-55"
        viewBox="0 0 120 60"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 24 Q18 18 24 24 Q30 18 36 24"
          stroke="#183828"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M54 14 Q59 9 64 14 Q69 9 74 14"
          stroke="#183828"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M84 30 Q88 26 92 30 Q96 26 100 30"
          stroke="#183828"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {/* Realistic corner foliage framing from public/leaf */}
      <div className="hero-foreground-leaf hero-foreground-top-left js-hero-leaf-top" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="hero-foreground-leaf hero-foreground-left js-hero-leaf-left" aria-hidden="true">
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="hero-foreground-leaf hero-foreground-right js-hero-leaf-right" aria-hidden="true">
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
    </>
  );
}
