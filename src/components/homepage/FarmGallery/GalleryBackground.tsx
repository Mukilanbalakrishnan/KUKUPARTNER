interface GalleryBackgroundProps {
  landscapeUrl?: string;
}

export function GalleryBackground(_props: GalleryBackgroundProps) {
  return (
    <>
      {/* Layer 9: Wooden fence & harvest basket foreground at bottom-left */}
      <div className="gallery-ref-harvest-fg" aria-hidden="true">
        <svg viewBox="0 0 280 180" fill="none">
          <rect x="18" y="42" width="16" height="138" rx="3" fill="#6D4C2F" />
          <rect x="74" y="54" width="15" height="126" rx="3" fill="#7D5838" />
          <rect x="130" y="68" width="14" height="112" rx="3" fill="#6D4C2F" />
          <path d="M-8 76 L158 98 L158 112 L-8 90 Z" fill="#8B633F" />
          <path d="M-8 114 L154 134 L154 147 L-8 127 Z" fill="#785434" />
          <path d="M98 134 Q148 126 198 134 L186 178 Q148 184 110 178 Z" fill="#B57B40" />
          <path d="M96 134 Q148 124 200 134" stroke="#8C5928" strokeWidth="5" strokeLinecap="round" />
          <circle cx="122" cy="126" r="11" fill="#D93B2B" />
          <circle cx="142" cy="122" r="12" fill="#E54835" />
          <circle cx="164" cy="125" r="10" fill="#F08A24" />
          <path d="M104 128 C112 108 134 106 144 120 Z" fill="#4C8624" />
          <path d="M158 122 C170 104 190 108 192 126 Z" fill="#5D9B2C" />
        </svg>
      </div>

      {/* Layer 10: Realistic corner foliage from public/leaf */}
      <div className="gallery-ref-foliage gallery-ref-foliage--top-left" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="gallery-ref-foliage gallery-ref-foliage--top-right" aria-hidden="true">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="w-full h-auto block object-contain scale-x-[-1]"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="gallery-ref-foliage gallery-ref-foliage--bottom-right" aria-hidden="true">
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
