interface ExperienceBackgroundProps {
  landscapeUrl?: string;
}

export function ExperienceBackground(_props: ExperienceBackgroundProps) {
  return (
    <>
      {/* Layer 12: Realistic corner leaves from public/leaf */}
      <div className="exp-ref-foliage exp-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="exp-ref-foliage exp-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="exp-ref-foliage exp-ref-foliage--bottom-right" aria-hidden="true">
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
}
