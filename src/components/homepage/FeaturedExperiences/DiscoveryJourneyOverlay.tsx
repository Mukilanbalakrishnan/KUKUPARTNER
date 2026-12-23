import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Check, Droplets, Plane, Sprout, Users, Wheat } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP);

const STAGES = [
  {
    id: 'cultivation',
    label: 'Cultivation',
    src: '/assets/experiences/experience-smart-farming.webp',
    Icon: Sprout,
  },
  {
    id: 'plant-care',
    label: 'Plant Care',
    src: '/assets/farm-map/farm-nursery-coimbatore.webp',
    Icon: Droplets,
  },
  {
    id: 'smart-farming',
    label: 'Smart Farming',
    src: '/images/farm-rhythm-organic.webp',
    Icon: Plane,
  },
  {
    id: 'harvest',
    label: 'Harvest',
    src: '/assets/experiences/experience-fresh-harvest.webp',
    Icon: Wheat,
  },
  {
    id: 'learning',
    label: 'Learning',
    src: '/images/farm-visit-family-experience.webp',
    Icon: Users,
  },
] as const;

export function DiscoveryJourneyOverlay() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeStage, setActiveStage] = useState(0);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !overlayRef.current) return;

      const tl = gsap.timeline({
        repeat: -1,
        onUpdate: () => {
          const t = tl.time() % 15;
          const idx = Math.min(4, Math.floor(t / 3));
          setActiveStage((prev) => (prev === idx ? prev : idx));
        },
      });

      // Progressive connecting line fill across 15s
      tl.fromTo(
        '.js-timeline-progress',
        { scaleX: 0 },
        { scaleX: 1, duration: 15, ease: 'none', transformOrigin: '0% 50%', force3D: true },
        0
      );

      // Subtle continuous motion inside the active scene
      tl.to(
        '.js-scene-motion',
        {
          scale: 1.06,
          x: -6,
          duration: 3,
          repeat: 4,
          yoyo: true,
          ease: 'sine.inOut',
          force3D: true,
        },
        0
      );

      tlRef.current = tl;
    },
    { scope: overlayRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = overlayRef.current;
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
      ref={overlayRef}
      className="pointer-events-none relative mt-6 w-full z-[4] select-none overflow-hidden md:mt-0 md:absolute md:inset-x-0 md:bottom-0"
      aria-hidden="true"
    >
      {/* Left: Edge-to-edge bottom-left animated agricultural scene */}
      <div
        className="relative h-[200px] w-full md:absolute md:bottom-0 md:left-0 md:h-[168px] md:w-[40%] overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to top, #000 75%, transparent 100%)',
          maskImage:
            'linear-gradient(to top, #000 75%, transparent 100%)',
        }}
      >
        {STAGES.map((stage, idx) => (
          <img
            key={stage.id}
            src={stage.src}
            alt=""
            className={`js-scene-motion absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              activeStage === idx ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ filter: 'contrast(1.08) saturate(1.06)' }}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>

      {/* Right: Horizontal 5-stage timeline */}
      <div className="mx-auto flex max-w-[1280px] justify-end px-3 pb-4 pt-4 md:h-[168px] md:items-end md:px-4 md:pb-5 md:pt-8">
        <div className="relative flex w-full md:w-[58%] max-w-[680px] items-center justify-between">
          {/* Track */}
          <div className="absolute left-4 right-4 top-4 h-[2px] bg-[#183F2D]/15">
            <div className="js-timeline-progress h-full w-full bg-[#2E6F40]" />
          </div>

          {STAGES.map((stage, idx) => {
            const isCompleted = idx < activeStage;
            const isActive = idx === activeStage;
            const Icon = stage.Icon;

            return (
              <div key={stage.id} className="relative z-10 flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                    isActive
                      ? 'scale-110 border-[#2E6F40] bg-[#2E6F40] text-white shadow-[0_0_14px_rgba(46,111,64,0.45)] animate-pulse'
                      : isCompleted
                        ? 'border-[#2E6F40] bg-[#477A45] text-white'
                        : 'border-[#183F2D]/20 bg-[#FAF8EF] text-[#183F2D]/45'
                  }`}
                >
                  {isCompleted ? <Check size={14} strokeWidth={2.5} /> : <Icon size={14} strokeWidth={2} />}
                </div>
                <span
                  className={`text-[10px] sm:text-[11px] font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#183F2D] font-semibold'
                      : isCompleted
                        ? 'text-[#2E6F40]'
                        : 'text-[#183F2D]/45'
                  }`}
                >
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
