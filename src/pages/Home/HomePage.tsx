import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { lazy, Suspense, useEffect, useMemo, useRef } from 'react';
import { CinematicHeroCanvas } from '../../components/3d/CinematicHeroCanvas';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { ImmersiveServiceJourney } from '../../components/homepage/immersive/ImmersiveServiceJourney';
import { AboutUsSection } from '../../components/homepage/AboutUsSection';
import { EditorialTestimonials } from '../../components/homepage/EditorialTestimonials';
import { FounderSection } from '../../components/homepage/FounderSection';
import { PartnerCTASection } from '../../components/homepage/PartnerCTASection';
import { ServicesSection } from '../../components/homepage/ServicesSection';
import { VideoSection } from '../../components/homepage/VideoSection';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero3DScene = lazy(() =>
  import('../../components/3d/Hero3DScene').then((m) => ({ default: m.Hero3DScene }))
);

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const caption2Ref = useRef<HTMLDivElement>(null);
  const caption3Ref = useRef<HTMLDivElement>(null);
  const caption4Ref = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const reducedMotion = useReducedMotion();

  const heroScenes = useMemo(
    () => [
      { src: IMAGES.heroLandscape },
      { src: IMAGES.farmOrchard },
      { src: IMAGES.farmStayCottage },
      { src: IMAGES.soilHands },
    ],
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      window.dispatchEvent(new CustomEvent('hero-nav-visibility', { detail: true }));
    }
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;

      const captions = [caption2Ref.current, caption3Ref.current, caption4Ref.current].filter(
        Boolean
      );
      if (captions.length) {
        gsap.set(captions, { opacity: 0, y: 34, scale: 0.96 });
      }

      if (heroTextRef.current) {
        gsap.set(heroTextRef.current, {
          opacity: 0,
          y: 56,
          scale: 0.94,
          pointerEvents: 'none',
        });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: window.innerWidth >= 900 ? '+=380%' : '+=280%',
          pin: true,
          scrub: 1.2,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const showHeroText = self.progress >= 0.82;
            const showNavbar = self.progress >= 0.96;
            if (heroTextRef.current) {
              heroTextRef.current.style.pointerEvents = showHeroText ? 'auto' : 'none';
            }
            window.dispatchEvent(
              new CustomEvent('hero-nav-visibility', { detail: showNavbar })
            );
          },
          onLeave: () => {
            window.dispatchEvent(new CustomEvent('hero-nav-visibility', { detail: true }));
          },
        },
      });

      if (caption2Ref.current) {
        tl.fromTo(
          caption2Ref.current,
          { opacity: 0, y: 34, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.1, ease: 'power2.out' },
          0.22
        ).to(
          caption2Ref.current,
          { opacity: 0, y: -28, scale: 1.03, duration: 0.09, ease: 'power2.in' },
          0.38
        );
      }

      if (caption3Ref.current) {
        tl.fromTo(
          caption3Ref.current,
          { opacity: 0, y: 34, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.1, ease: 'power2.out' },
          0.46
        ).to(
          caption3Ref.current,
          { opacity: 0, y: -28, scale: 1.03, duration: 0.09, ease: 'power2.in' },
          0.62
        );
      }

      if (caption4Ref.current) {
        tl.fromTo(
          caption4Ref.current,
          { opacity: 0, y: 34, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.09, ease: 'power2.out' },
          0.68
        ).to(
          caption4Ref.current,
          { opacity: 0, y: -28, scale: 1.03, duration: 0.08, ease: 'power2.in' },
          0.79
        );
      }

      if (vignetteRef.current) {
        tl.to(
          vignetteRef.current,
          { opacity: 0.84, duration: 0.14, ease: 'power1.out' },
          0.81
        );
      }

      if (heroTextRef.current) {
        tl.to(
          heroTextRef.current,
          { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power3.out' },
          0.83
        );
      }

      const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(rafId);
    },
    { scope: heroRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <div className="w-full overflow-x-clip bg-[#111c14]">
      <section
        ref={heroRef}
        aria-label="Return to Nature Hero"
        className="relative h-[100svh] w-full overflow-hidden bg-[#111c14] text-[#f7f5ef]"
      >
        {/* Background Canvas / Static Fallback */}
        <div className="absolute inset-0 z-0 h-full w-full">
          {reducedMotion ? (
            <SafeImage
              src={IMAGES.heroLandscape}
              alt="Lush green agricultural valley and misty mountains at golden sunrise"
              priority
              className="h-full w-full object-cover"
            />
          ) : (
            <CinematicHeroCanvas scenes={heroScenes} progressRef={scrollProgressRef} />
          )}
        </div>

        {/* 3D Overlay Scene */}
        {!reducedMotion && (
          <div className="pointer-events-none absolute inset-0 z-[1] h-full w-full">
            <Suspense fallback={null}>
              <Hero3DScene scrollProgressRef={scrollProgressRef} />
            </Suspense>
          </div>
        )}

        {/* Protective Vignette */}
        <div
          ref={vignetteRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0c140e]/90 via-[#0c140e]/35 to-[#0c140e]/45 opacity-45"
        />

        {/* Scroll Stage Captions */}
        <div
          ref={caption2Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <span className="mb-3 text-xs font-medium tracking-[0.24em] text-[#9dc49e] uppercase">
            01 &middot; Inside the Forest Valley
          </span>
          <h2 className="font-serif text-4xl font-normal tracking-tight text-[#f7f5ef] drop-shadow-lg sm:text-6xl">
            Farm Village
          </h2>
        </div>

        <div
          ref={caption3Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <span className="mb-3 text-xs font-medium tracking-[0.24em] text-[#9dc49e] uppercase">
            02 &middot; Countryside Hospitality
          </span>
          <h2 className="font-serif text-4xl font-normal tracking-tight text-[#f7f5ef] drop-shadow-lg sm:text-6xl">
            Farm Stay
          </h2>
        </div>

        <div
          ref={caption4Ref}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center px-6 text-center opacity-0"
        >
          <span className="mb-3 text-xs font-medium tracking-[0.24em] text-[#9dc49e] uppercase">
            03 &middot; Regenerative Craft
          </span>
          <h2 className="font-serif text-4xl font-normal tracking-tight text-[#f7f5ef] drop-shadow-lg sm:text-6xl">
            Workshop &amp; Learning
          </h2>
        </div>

        {/* Final Hero Lockup */}
        {/* Final Hero Lockup — Centered */}
        <div
          ref={heroTextRef}
          className={`relative z-10 mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-center px-6 text-center sm:px-10 ${
            reducedMotion ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <span className="mb-4 block text-xs font-medium tracking-[0.22em] text-[#9dc49e] uppercase">
            Farm Experiences &amp; Agriculture Impact
          </span>

          <h1 className="font-serif text-5xl leading-[0.95] font-normal tracking-tight text-[#f7f5ef] sm:text-7xl lg:text-8xl">
            RETURN
            <br />
            TO NATURE
          </h1>

          <p className="mt-6 max-w-md text-lg font-light text-[#e5ece6]/90 sm:text-xl">
            Discover Farms. Experience Life.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Button
              to="/experiences"
              variant="light"
              className="group inline-flex items-center gap-2 rounded-full bg-[#f7f5ef] px-6 py-3 text-sm font-medium text-[#16241a] transition hover:bg-[#f0cb75]"
            >
              <span>Explore Experiences</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>
            <Button
              to="/farm-visits"
              variant="outline-light"
              className="inline-flex items-center rounded-full border border-[#f7f5ef]/45 bg-[#111c14]/40 px-6 py-3 text-sm font-medium text-[#f7f5ef] backdrop-blur-sm transition hover:border-[#f7f5ef] hover:bg-[#f7f5ef]/15"
            >
              Discover Our Farms
            </Button>
          </div>
        </div>
      </section>

      <ImmersiveServiceJourney />

      <div className="relative z-20 bg-[#f7f5ef] text-[#1b241d]">
        <AboutUsSection />
        <FounderSection />
        <ServicesSection />
        <VideoSection />
        <EditorialTestimonials />
        <PartnerCTASection />
      </div>
    </div>
  );
}