import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ClipRevealProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  className?: string;
  priority?: boolean;
}

/** GSAP clip-path image reveal with inner scale settle. */
export function ClipReveal({
  src,
  alt,
  aspectRatio = '4 / 3',
  className = '',
  priority = false,
}: ClipRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !frameRef.current || !imgWrapRef.current) return;

      gsap.fromTo(
        frameRef.current,
        { clipPath: 'inset(14% 0% 14% 0% round 18px)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 18px)',
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgWrapRef.current,
        { scale: 1.14 },
        {
          scale: 1,
          duration: 1.25,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: frameRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: frameRef, dependencies: [reducedMotion] }
  );

  return (
    <div
      ref={frameRef}
      className={`media-frame ${className}`.trim()}
      style={{ aspectRatio, overflow: 'hidden' }}
    >
      <div ref={imgWrapRef} style={{ width: '100%', height: '100%', willChange: 'transform' }}>
        <SafeImage src={src} alt={alt} priority={priority} />
      </div>
    </div>
  );
}
