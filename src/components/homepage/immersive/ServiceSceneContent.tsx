import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Fragment, useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { Button } from '../../common/Button';
import type { ServiceScene } from './serviceScenes';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ServiceSceneContentProps {
  scene: ServiceScene;
  index: number;
  isStatic: boolean;
  chapterHeightSvh?: number;
}

const ROW_JUSTIFY: Record<string, string> = {
  left: 'justify-start items-center',
  right: 'justify-end items-center',
  center: 'justify-center items-start pt-10 sm:pt-14',
};

const TEXT_ALIGN: Record<string, string> = {
  left: 'items-start text-left',
  right: 'items-start text-left',
  center: 'items-center text-center',
};

function SplitLetters({ text, enabled }: { text: string; enabled: boolean }) {
  if (!enabled) {
    return <>{text}</>;
  }

  const lines = text.split('\n');

  return (
    <>
      {lines.map((line, lineIdx) => {
        const tokens = line.split(/(\s+)/);
        return (
          <Fragment key={lineIdx}>
            {tokens.map((token, tokenIdx) => {
              if (!token) return null;
              if (/^\s+$/.test(token)) {
                return <span key={tokenIdx}>{token}</span>;
              }
              return (
                <span key={tokenIdx} className="inline-block whitespace-nowrap">
                  {Array.from(token).map((char, charIdx) => (
                    <span
                      key={charIdx}
                      data-char
                      className="inline-block opacity-0 will-change-[opacity,transform]"
                    >
                      {char}
                    </span>
                  ))}
                </span>
              );
            })}
            {lineIdx < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </>
  );
}

export function ServiceSceneContent({
  scene,
  index,
  isStatic,
  chapterHeightSvh = 150,
}: ServiceSceneContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion && !isStatic;

  useGSAP(
    () => {
      if (!animate || !containerRef.current || !contentRef.current) return;

      const chars = contentRef.current.querySelectorAll<HTMLElement>('[data-char]');

      gsap.set(chars, { opacity: 0, y: 6 });
      if (ctaRef.current) {
        gsap.set(ctaRef.current, { opacity: 0, y: 16 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=50%',
          pin: true,
          pinSpacing: false,
          scrub: 0.4,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      if (chars.length > 0) {
        tl.to(chars, {
          opacity: 1,
          y: 0,
          duration: 0.04,
          stagger: 0.012,
          ease: 'none',
        });
      }

      if (ctaRef.current) {
        tl.to(ctaRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.25,
          ease: 'power2.out',
        });
      }

      // Brief hold once full text & CTA are visible before advancing
      tl.to({}, { duration: 0.35 });
    },
    {
      scope: containerRef,
      dependencies: [animate, scene.heading, scene.description],
      revertOnUpdate: true,
    }
  );

  const rowJustifyClass = ROW_JUSTIFY[scene.layout] ?? ROW_JUSTIFY.left;
  const textAlignClass = TEXT_ALIGN[scene.layout] ?? TEXT_ALIGN.left;

  return (
    <div
      ref={containerRef}
      id={`isj-scene-${index + 1}`}
      aria-label={scene.heading}
      className="pointer-events-none absolute top-0 left-0 z-10 flex h-[100svh] w-full items-center px-6 py-16 sm:px-10 lg:px-16"
      style={{
        top: `${index * chapterHeightSvh}svh`,
        ...(isStatic
          ? {
              backgroundImage: `linear-gradient(180deg, rgba(17, 28, 20, 0.55) 0%, rgba(17, 28, 20, 0.72) 100%), url("${scene.bgImage}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : {}),
      }}
    >
      <div className={`mx-auto flex h-full w-full max-w-7xl ${rowJustifyClass}`}>
        <div
          ref={contentRef}
          className={`pointer-events-auto flex max-w-md flex-col ${textAlignClass}`}
        >
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] text-[#9dc49e] uppercase drop-shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f0cb75]" aria-hidden="true" />
            <SplitLetters text={scene.eyebrow} enabled={animate} />
          </span>

          <h2 className="font-serif text-4xl leading-[1.1] font-normal tracking-tight text-[#f7f5ef] drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-6xl">
            <SplitLetters text={scene.heading} enabled={animate} />
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#f7f5ef]/90 drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)] sm:text-lg">
            <SplitLetters text={scene.description} enabled={animate} />
          </p>

          <div
            ref={ctaRef}
            className={`mt-7 flex flex-wrap items-center gap-3.5 ${
              scene.layout === 'center' ? 'justify-center' : 'justify-start'
            }`}
          >
            <Button
              to={scene.cta.to}
              variant="outline-light"
              className="group inline-flex items-center gap-2 rounded-full border-[#f7f5ef]/50 bg-[#111c14]/35 px-6 py-3 text-sm font-medium text-[#f7f5ef] backdrop-blur-sm transition hover:border-[#f0cb75] hover:bg-[#f0cb75] hover:text-[#16241a]"
            >
              <span>{scene.cta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>

            {scene.secondaryCta && (
              <Button
                to={scene.secondaryCta.to}
                variant="outline-light"
                className="group inline-flex items-center gap-2 rounded-full border-white/30 bg-[#111c14]/25 px-6 py-3 text-sm font-medium text-[#e5ece6] backdrop-blur-sm transition hover:border-white/65 hover:bg-white/15 hover:text-white"
              >
                <span>{scene.secondaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}