import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  speed?: number;
  priority?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  aspectRatio = '4 / 3',
  speed = 14,
  priority = false,
}: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !wrapperRef.current || !imgRef.current) return;
      if (window.innerWidth < 768) return;

      gsap.fromTo(
        imgRef.current,
        { yPercent: -speed / 2, scale: 1.08 },
        {
          yPercent: speed / 2,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    },
    { scope: wrapperRef, dependencies: [reducedMotion, speed] }
  );

  return (
    <div
      ref={wrapperRef}
      className={`media-frame ${className}`.trim()}
      style={{ aspectRatio }}
    >
      <div
        ref={imgRef}
        style={{ width: '100%', height: '100%', willChange: 'transform' }}
      >
        <SafeImage src={src} alt={alt} priority={priority} />
      </div>
    </div>
  );
}
