import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import { DecorativeFilmstrip } from './DecorativeFilmstrip';
import { VideoCoverflow } from './VideoCoverflow';
import { VideosBackground } from './VideosBackground';
import { VideosIntro } from './VideosIntro';
import { DEFAULT_FARM_VIDEOS, type FarmVideo } from './videosData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface VideosSectionProps {
  videos?: FarmVideo[];
  landscapeUrl?: string;
  watchAllHref?: string;
  onWatchAll?: () => void;
}

export function VideosSection({
  videos = DEFAULT_FARM_VIDEOS,
  landscapeUrl,
  watchAllHref,
  onWatchAll,
}: VideosSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);

  const initialIndex = (() => {
    const featuredIdx = videos.findIndex((v) => v.featured);
    if (featuredIdx >= 0) return featuredIdx;
    return videos.length >= 3 ? 2 : 0;
  })();

  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const safeActiveIndex = videos.length > 0 ? Math.min(activeIndex, videos.length - 1) : 0;

  const handleChangeIndex = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex);
    setPlayingVideoId(null);
  }, []);

  const handlePlayInline = useCallback((video: FarmVideo) => {
    setPlayingVideoId(video.id);
  }, []);

  const handleStopInline = useCallback(() => {
    setPlayingVideoId(null);
  }, []);

  const handleWatchAll = useCallback(() => {
    if (onWatchAll) {
      onWatchAll();
      return;
    }
    const active = videos[safeActiveIndex];
    if (active) {
      setPlayingVideoId((prev) => (prev === active.id ? null : active.id));
    }
  }, [onWatchAll, videos, safeActiveIndex]);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-videos-intro', {
        y: 12,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-videos-carousel', {
        y: 14,
        opacity: 0,
        duration: 0.75,
        delay: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      className="videos-ref-section"
      aria-label="Our Videos — Stories from Our Fields"
    >
      <VideosBackground landscapeUrl={landscapeUrl} />
      <DecorativeFilmstrip />

      {/* Mobile-only unified continuous background extending behind intro & carousel */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#FAF8F0] md:hidden"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 430 900"
          preserveAspectRatio="none"
        >
          {/* Layered sage-green curve */}
          <path
            d="M430 0 L430 785 C330 745, 195 795, 0 845 L0 790 C120 755, 155 620, 145 470 C138 355, 165 215, 228 118 C275 46, 355 18, 430 0 Z"
            fill="#CFE2A9"
            opacity="0.72"
          />
          {/* Continuous organic dark forest-green curved background */}
          <path
            d="M430 0 L430 755 C320 725, 190 770, 35 815 C140 740, 178 605, 170 465 C164 352, 188 218, 248 128 C295 58, 365 26, 430 0 Z"
            fill="#0D3B24"
          />
          {/* Smooth green-to-cream bottom transition waves */}
          <path
            d="M0 840 C115 790, 245 845, 365 815 C395 808, 415 800, 430 792 L430 900 L0 900 Z"
            fill="#95BF60"
            opacity="0.32"
          />
          <path
            d="M0 865 C130 822, 260 875, 430 832 L430 900 L0 900 Z"
            fill="#FAF8F0"
          />
        </svg>

        {/* Subtle bottom-left curved filmstrip decoration */}
        <div
          className="absolute bottom-6 -left-6 flex gap-1 rounded-xl bg-[#103D2B]/20 p-1.5 backdrop-blur-[1px]"
          style={{ transform: 'rotate(-14deg)' }}
        >
          <span className="h-7 w-9 rounded bg-[#95BF60]/35" />
          <span className="h-7 w-9 rounded bg-[#95BF60]/25" />
          <span className="h-7 w-9 rounded bg-[#95BF60]/20" />
        </div>
      </div>

      <div className="videos-ref-layout">
        <VideosIntro
          watchAllHref={watchAllHref}
          onWatchAll={!watchAllHref ? handleWatchAll : undefined}
        />

        <VideoCoverflow
          videos={videos}
          activeIndex={safeActiveIndex}
          playingVideoId={playingVideoId}
          onChangeIndex={handleChangeIndex}
          onPlayInline={handlePlayInline}
          onStopInline={handleStopInline}
        />
      </div>
    </section>
  );
}
