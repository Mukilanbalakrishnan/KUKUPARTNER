import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface TextRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
}

/** Word-by-word masked upward reveal powered by GSAP ScrollTrigger. */
export function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
}: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const words = text.split(' ');

  useGSAP(
    () => {
      if (reducedMotion || !containerRef.current) return;

      gsap.from('.word-inner', {
        yPercent: 115,
        opacity: 0,
        duration: 0.8,
        delay,
        stagger: 0.045,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion, delay] }
  );

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              verticalAlign: 'bottom',
              marginRight: '0.26em',
            }}
          >
            <span className="word-inner" style={{ display: 'inline-block' }}>
              {word}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
