import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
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
