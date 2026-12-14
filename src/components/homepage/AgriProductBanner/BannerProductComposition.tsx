import { useState } from 'react';

interface BannerProductCompositionProps {
  primarySrc: string;
  fallbackSrc: string;
}

export function BannerProductComposition({
  primarySrc,
  fallbackSrc,
}: BannerProductCompositionProps) {
  const [useFallback, setUseFallback] = useState(false);

  if (!useFallback) {
    return (
      <img
        src={primarySrc}
        alt="Agricultural seed packaging, fertilizer bottle, seed sack and fresh tomatoes"
        className="agri-product-composition js-agri-product"
        loading="lazy"
        decoding="async"
        onError={() => setUseFallback(true)}
      />
    );
  }

  return (
    <div
      className="agri-product-fallback js-agri-product"
      aria-label="Fresh organic agricultural harvest showcase"
    >
      <div className="agri-product-fallback-frame">
        <img
          src={fallbackSrc}
          alt="Freshly harvested organic vegetables and agricultural produce"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="agri-product-pedestal" aria-hidden="true" />
    </div>
  );
}
