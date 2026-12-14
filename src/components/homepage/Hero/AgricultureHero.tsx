import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { HeroNavbar } from './HeroNavbar';
import { HeroVideoModal } from './HeroVideoModal';
import { HERO_MEDIA_DEFAULTS } from './hero.data';

gsap.registerPlugin(useGSAP);

interface AgricultureHeroProps {
  desktopBackground?: string;
  mobileBackground?: string;
  videoUrl?: string;
}

export function AgricultureHero({
  desktopBackground = HERO_MEDIA_DEFAULTS.desktopBackground,
  mobileBackground = HERO_MEDIA_DEFAULTS.mobileBackground,
  videoUrl = HERO_MEDIA_DEFAULTS.videoUrl,
}: AgricultureHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();

  const [videoOpen, setVideoOpen] = useState(false);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const handleExploreProducts = useCallback(() => {
    navigate('/experiences');
  }, [navigate]);

  const handleWatchVideo = useCallback((triggerEl?: HTMLElement | null) => {
    setReturnFocusEl(triggerEl ?? null);
    setVideoOpen(true);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.from('.js-hero-nav', {
        opacity: 0,
        y: -10,
        duration: 0.45,
        immediateRender: false,
        clearProps: 'transform,opacity',
      })
        .from(
          '.js-hero-line',
          {
            opacity: 0,
            y: 14,
            duration: 0.5,
            stagger: 0.1,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.25'
        )
        .from(
          '.js-hero-fade',
          {
            opacity: 0,
            y: 12,
            duration: 0.45,
            stagger: 0.08,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        );
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={heroRef} className="agriculture-hero-shell">
      <HeroNavbar />

      <section
        className="agriculture-hero"
        aria-label="Kuku Partner — Farming Solutions for a Greener Tomorrow"
      >
        <HeroBackground
          desktopBackground={desktopBackground}
          mobileBackground={mobileBackground}
        />

        <HeroContent
          onExploreProducts={handleExploreProducts}
          onWatchVideo={handleWatchVideo}
        />

        <HeroVideoModal
          open={videoOpen}
          videoUrl={videoUrl}
          posterUrl={desktopBackground}
          onClose={() => setVideoOpen(false)}
          returnFocusTo={returnFocusEl}
        />
      </section>
    </div>
  );
}
