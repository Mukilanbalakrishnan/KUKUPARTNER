import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { HeroBackground } from './HeroBackground';
import { HeroContent } from './HeroContent';
import { HeroVideoModal } from './HeroVideoModal';
import { HERO_MEDIA_DEFAULTS } from './hero.data';

gsap.registerPlugin(useGSAP, ScrollTrigger);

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
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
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

      // Botanical underline SVG drawing & leaf unfolding
      const stem = heroRef.current.querySelector<SVGPathElement>('.js-hero-underline-stem');
      if (stem) {
        const len = stem.getTotalLength();
        gsap.set(stem, { strokeDasharray: len, strokeDashoffset: len });
        tl.to(stem, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 0.35);
      }
      gsap.set('.js-hero-underline-leaf', { scale: 0, transformOrigin: '0% 100%' });
      tl.to(
        '.js-hero-underline-leaf',
        { scale: 1, duration: 0.4, stagger: 0.1, ease: 'back.out(1.6)', force3D: true },
        0.85
      );

      // Seamless ambient wind & sunrise breathing loops (paused when offscreen)
      const ambient = gsap.timeline({ repeat: -1, yoyo: true });
      ambient
        .to('.js-hero-leaf-top', {
          rotation: 2.2,
          x: 4,
          duration: 3.6,
          ease: 'sine.inOut',
          transformOrigin: '0% 0%',
          force3D: true,
        }, 0)
        .to('.js-hero-leaf-left', {
          rotation: 1.8,
          y: -3,
          duration: 4.2,
          ease: 'sine.inOut',
          transformOrigin: '0% 100%',
          force3D: true,
        }, 0.2)
        .to('.js-hero-leaf-right', {
          rotation: -1.8,
          y: -3,
          duration: 4.0,
          ease: 'sine.inOut',
          transformOrigin: '100% 100%',
          force3D: true,
        }, 0.4)
        .to('.js-hero-sunrise', {
          scale: 1.06,
          opacity: 0.9,
          duration: 4.5,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-hero-crop-wind', {
          xPercent: 4,
          opacity: 0.75,
          duration: 3.8,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-hero-birds', {
          x: 26,
          y: -8,
          opacity: 0.35,
          duration: 6.5,
          ease: 'sine.inOut',
          force3D: true,
        }, 0);

      ambientTlRef.current = ambient;

      // Minimal scroll parallax on hero background
      gsap.to('.hero-background img', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  // Pause offscreen ambient animations to save CPU/GPU
  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          ambientTlRef.current?.resume();
        } else {
          ambientTlRef.current?.pause();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={heroRef} className="agriculture-hero-shell">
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
