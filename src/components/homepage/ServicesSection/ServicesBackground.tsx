interface ServicesBackgroundProps {
  landscapeUrl?: string;
}

export function ServicesBackground(_props: ServicesBackgroundProps) {
  return (
    <>
      {/* Layer 9: Realistic corner foliage from public/leaf */}
      <div className="services-ref-foliage services-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="services-ref-foliage services-ref-foliage--bottom-right" aria-hidden="true">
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
