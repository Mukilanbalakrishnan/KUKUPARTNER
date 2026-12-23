import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP);

export function MiniatureFarmDiorama() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      const tl = gsap.timeline({ repeat: -1, yoyo: true });

      tl.to(
        '.js-mini-fg-right',
        {
          rotation: -8,
          y: -4,
          duration: 3.8,
          ease: 'sine.inOut',
          transformOrigin: '100% 100%',
          force3D: true,
        },
        0.25
      )
        .to(
          '.js-mini-crop-wave',
          {
            xPercent: 6,
            opacity: 0.75,
            duration: 3.6,
            ease: 'sine.inOut',
            force3D: true,
          },
          0
        )
        .to(
          '.js-mini-sun-glow',
          {
            x: -12,
            y: 6,
            scale: 1.08,
            opacity: 0.9,
            duration: 4.2,
            ease: 'sine.inOut',
            force3D: true,
          },
          0
        )
        .to(
          '.js-mini-butterfly',
          {
            x: 34,
            y: -16,
            rotation: 8,
            duration: 4.0,
            ease: 'sine.inOut',
            force3D: true,
          },
          0.2
        )
        .to(
          '.js-mini-bwing-l',
          {
            scaleX: 0.25,
            duration: 0.2,
            repeat: 19,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: '100% 50%',
            force3D: true,
          },
          0
        )
        .to(
          '.js-mini-bwing-r',
          {
            scaleX: 0.25,
            duration: 0.2,
            repeat: 19,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: '0% 50%',
            force3D: true,
          },
          0
        );

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          tlRef.current?.resume();
        } else {
          tlRef.current?.pause();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute bottom-0 left-0 w-full lg:w-[46%] h-[200px] sm:h-[240px] lg:h-[290px] pointer-events-none select-none overflow-hidden z-[2]"
      style={{
        WebkitMaskImage:
          'linear-gradient(to top, #000 62%, transparent 100%), linear-gradient(to right, #000 66%, transparent 100%)',
        WebkitMaskComposite: 'source-in',
        maskImage:
          'linear-gradient(to top, #000 62%, transparent 100%), linear-gradient(to right, #000 66%, transparent 100%)',
        maskComposite: 'intersect',
      }}
      aria-hidden="true"
    >
      {/* Photorealistic agricultural landscape */}
      <img
        src="/assets/testimonials/testimonials-farmland-panorama.webp"
        alt=""
        className="w-full h-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />

      {/* Subtle golden sunlight glow */}
      <div
        className="js-mini-sun-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 74% 26%, rgba(255, 224, 150, 0.28) 0%, transparent 58%)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Continuous crop wind wave shimmer */}
      <div
        className="js-mini-crop-wave absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            'linear-gradient(105deg, transparent 18%, rgba(196, 245, 0, 0.08) 50%, transparent 82%)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Butterfly */}
      <svg
        className="js-mini-butterfly absolute top-[26%] left-[44%] w-6 h-6 opacity-90"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path className="js-mini-bwing-l" d="M12 12 C6 6 2 7 3 12 C4 16 8 17 12 13 Z" fill="#C9A652" />
        <path className="js-mini-bwing-r" d="M12 12 C18 6 22 7 21 12 C20 16 16 17 12 13 Z" fill="#DFBA6A" />
        <line x1="12" y1="8" x2="12" y2="16" stroke="#2B2114" strokeWidth="1.2" strokeLinecap="round" />
      </svg>

      {/* Photorealistic transparent foreground foliage */}
      <img
        src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
        alt=""
        className="js-mini-fg-right absolute -bottom-3 -right-3 w-[26%] h-auto object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
