interface ImpactBackgroundProps {
  landscapeUrl?: string;
}

export function ImpactBackground(_props: ImpactBackgroundProps) {
  return (
    <>
      {/* Layer 11: Realistic corner botanical foliage from public/leaf */}
      <div className="impact-ref-foliage impact-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="impact-ref-foliage impact-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="impact-ref-foliage impact-ref-foliage--bottom-left" aria-hidden="true">
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="impact-ref-foliage impact-ref-foliage--bottom-right" aria-hidden="true">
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
