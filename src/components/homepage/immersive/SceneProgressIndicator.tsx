import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, type RefObject } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCENE_COUNT = 6;

interface SceneProgressIndicatorProps {
  journeyRef: RefObject<HTMLElement | null>;
}

/**
 * Lightweight chapter indicator (01 / 06 …) + progress bar.
 * Updates DOM directly on scroll — zero React re-renders per frame.
 */
export function SceneProgressIndicator({
  journeyRef,
}: SceneProgressIndicatorProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const lastIndexRef = useRef<number>(-1);

  useGSAP(
    () => {
      const triggerEl = journeyRef.current;
      if (!triggerEl || !elRef.current) return;

      const trigger = ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: 'bottom bottom',
        invalidateOnRefresh: true,
        refreshPriority: -1,
        onUpdate: (self) => {
          const p = Math.max(0, Math.min(1, self.progress));
          const index = Math.min(SCENE_COUNT - 1, Math.floor(p * SCENE_COUNT));

          if (index !== lastIndexRef.current && valueRef.current) {
            lastIndexRef.current = index;
            valueRef.current.textContent = `${String(index + 1).padStart(
              2,
              '0'
            )} / ${String(SCENE_COUNT).padStart(2, '0')}`;
          }

          if (barRef.current) {
            barRef.current.style.transform = `scaleX(${p})`;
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
      className="isj-progress pointer-events-none absolute right-5 bottom-5 z-50 flex flex-col gap-1.5 rounded-2xl border border-white/15 bg-[#111c14]/80 px-4 py-2.5 text-[#f7f5ef] shadow-lg backdrop-blur-md sm:right-8 sm:bottom-8"
      aria-label="Scroll progress"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="isj-progress__label text-[10px] font-semibold tracking-[0.16em] text-[#9dc49e] uppercase">
          Chapter
        </span>
        <span
          ref={valueRef}
          className="isj-progress__value font-mono text-xs font-semibold tabular-nums text-[#f7f5ef]"
        >
          01 / 06
        </span>
      </div>

      <div
        className="h-0.5 w-full overflow-hidden rounded-full bg-white/15"
        aria-hidden="true"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left scale-x-0 bg-[#d9b25f] will-change-transform"
        />
      </div>
    </div>
  );
}