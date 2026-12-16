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

      {/* Realistic corner foliage framing from public/leaf */}
      <div className="hero-foreground-leaf hero-foreground-top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="hero-foreground-leaf hero-foreground-left" aria-hidden="true">
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="hero-foreground-leaf hero-foreground-right" aria-hidden="true">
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
