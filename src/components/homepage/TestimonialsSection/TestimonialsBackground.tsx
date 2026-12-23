interface TestimonialsBackgroundProps {
  panoramaUrl?: string;
}

export function TestimonialsBackground(_props: TestimonialsBackgroundProps) {
  return (
    <>
      {/* Layer 13: Realistic foreground botanical decorations from public/leaf */}
      <div className="testimonials-ref-foliage testimonials-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="testimonials-ref-foliage testimonials-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="testimonials-ref-foliage testimonials-ref-foliage--bottom-left" aria-hidden="true">
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="testimonials-ref-foliage testimonials-ref-foliage--bottom-right" aria-hidden="true">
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
