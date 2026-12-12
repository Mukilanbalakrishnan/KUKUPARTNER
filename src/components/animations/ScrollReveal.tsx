import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  stagger?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 28,
  stagger = 0,
  className = '',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      const targets =
        stagger > 0 ? containerRef.current.children : containerRef.current;

      gsap.from(targets, {
        y,
        opacity: 0,
        duration: 0.85,
        delay,
        stagger: stagger > 0 ? stagger : undefined,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion, delay, y, stagger] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
