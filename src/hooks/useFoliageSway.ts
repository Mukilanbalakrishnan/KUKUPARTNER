import { useEffect, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

/**
 * Pauses CSS botanical sway animations when the host section leaves the viewport
 * so GPU-composited CSS keyframes never conflict with GSAP transforms.
 */
export function useFoliageSway(
  scopeRef: RefObject<HTMLElement | null>,
  selector = 'img[src*="/leaf/"], img[src*="/botanical/"]'
) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = scopeRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;

    const setPlayState = (state: 'running' | 'paused') => {
      const items = el.querySelectorAll<HTMLElement>(selector);
      items.forEach((node) => {
        node.style.animationPlayState = state;
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        setPlayState(entry.isIntersecting && !document.hidden ? 'running' : 'paused');
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      setPlayState('running');
    };
  }, [scopeRef, reducedMotion, selector]);
}
