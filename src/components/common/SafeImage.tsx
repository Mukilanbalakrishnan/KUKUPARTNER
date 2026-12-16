import { useState } from 'react';
import { IMAGES } from '../../data/mockData';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => {
        if (imgSrc !== IMAGES.farmOrchard) {
          setImgSrc(IMAGES.farmOrchard);
        }
      }}
    />
  );
}
