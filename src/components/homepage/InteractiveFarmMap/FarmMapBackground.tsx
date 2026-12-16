interface FarmMapBackgroundProps {
  backgroundUrl?: string;
}

export function FarmMapBackground(_props: FarmMapBackgroundProps) {
  return (
    <>
      {/* Layer 2: Left-side dark-green readability gradient */}
      <div className="farm-map-ref-bg-overlay" aria-hidden="true" />

      {/* Layer 11: Lower cream atmospheric transition */}
      <div className="farm-map-ref-bottom-transition" aria-hidden="true" />

      {/* Layer 13: Realistic foreground botanical leaves from public/leaf */}
      <div className="farm-map-ref-foliage farm-map-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}
