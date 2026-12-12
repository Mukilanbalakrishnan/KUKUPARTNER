import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type RefObject } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCENE_COUNT = 6;

interface SceneTransitionProps {
  journeyRef: RefObject<HTMLElement | null>;
}

/**
 * A full-screen vignette that pulses briefly at interior chapter boundaries
 * (1..5), softening the crossfade between 3D environments.
 */
export function SceneTransition({ journeyRef }: SceneTransitionProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const lastOpacityRef = useRef<number>(-1);

  useGSAP(
    () => {
      const triggerEl = journeyRef.current;
      const transitionEl = elRef.current;
      if (!triggerEl || !transitionEl) return;

      const trigger = ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          const phase = self.progress * SCENE_COUNT;
          const nearest = Math.round(phase);
          const isInteriorBoundary = nearest >= 1 && nearest < SCENE_COUNT;
          const distance = Math.abs(phase - nearest);

          const opacity =
            isInteriorBoundary && distance < 0.28
              ? Number((Math.max(0, 1 - distance / 0.28) * 0.45).toFixed(3))
              : 0;

          if (lastOpacityRef.current !== opacity) {
            lastOpacityRef.current = opacity;
            transitionEl.style.opacity = String(opacity);
          }
        },
      });

      return () => trigger.kill();
    },
    { scope: elRef, dependencies: [], revertOnUpdate: true }
  );

  return (
    <div
      ref={elRef}
      className="isj-transition pointer-events-none absolute inset-0 z-20 bg-[#101c13] opacity-0 will-change-[opacity]"
      aria-hidden="true"
    />
  );
}