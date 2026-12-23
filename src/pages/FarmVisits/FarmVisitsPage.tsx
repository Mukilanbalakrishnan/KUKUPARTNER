import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Clock, Compass, Heart, MapPin, ShieldCheck, Sprout, Users } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { BotanicalFoliage } from '../../components/common/BotanicalFoliage';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getExperiences } from '../../services/api';
import type { Experience } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const FARM_PILLARS = [
  {
    num: '01',
    title: 'Dairy & Indigenous Cattle',
    region: 'Kongu & Sahyadri Pastures',
    description:
      'Meet indigenous cattle breeds on rotational pastures, observe morning milking ethics, and learn cultured bilona ghee craft.',
    image: '/images/farm-rhythm-dairy.webp',
  },
  {
    num: '02',
    title: 'Organic & Living Soil',
    region: 'Pollachi & Mulshi Homesteads',
    description:
      'Walk chemical-free vegetable beds, inspect vermicompost pits, and harvest seasonal greens straight from living topsoil.',
    image: '/images/farm-rhythm-organic.webp',
  },
  {
    num: '03',
    title: 'Nilgiri Tea & Shade Orchards',
    region: 'Kotagiri & Western Ghats',
    description:
      'Trace multi-tier pepper, cardamom, mango, and orthodox tea slopes where forest canopy supports resilient yields.',
    image: '/images/farm-rhythm-nilgiri.webp',
  },
  {
    num: '04',
    title: 'Cauvery Delta Wetlands & Paddy',
    region: 'Thanjavur, Tamil Nadu',
    description:
      'Explore heritage Tamil paddy bunds, duck-integrated wetland plots, and community seed banks with resident stewards.',
    image: '/images/farm-rhythm-paddy.webp',
  },
] as const;

const VISIT_CARD_IMAGES: Record<string, string> = {
  'morning-shade-coffee-spice-trail': '/images/farm-visit-coffee-spice.webp',
  'living-soil-dairy-homestead-day': '/images/farm-visit-gir-cattle.webp',
};

function FarmVisitHorizontalCard({ experience }: { experience: Experience }) {
  const [liked, setLiked] = useState(false);
  const detailPath = `/experiences/${experience.slug}`;
  const cardImg = VISIT_CARD_IMAGES[experience.slug] ?? experience.coverImage;
  const compactDuration = experience.duration.split('(')[0].trim();

  return (
    <article className="card-surface group relative grid h-auto grid-cols-1 overflow-hidden rounded-[24px] border border-[#75943F]/25 bg-[#FCFBF6] shadow-[0_14px_34px_-14px_rgba(46,111,64,0.2)] sm:grid-cols-[40%_60%] md:h-full lg:min-h-[320px]">
      {/* Left 40% Organic Curved Photograph */}
      <Link
        to={detailPath}
        className="relative block h-[240px] w-full overflow-hidden sm:h-full sm:rounded-r-[56px] sm:border-r-4 sm:border-[#8DB654]/60"
        aria-label={experience.title}
      >
        <img
          src={cardImg}
          alt={experience.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -right-2 w-12 opacity-80"
        />
      </Link>

      {/* Right 60% Structured Content */}
      <div className="flex h-full flex-col justify-between p-5 sm:p-6">
        <div>
          {/* 1 & 2. Location + Favorite Toggle */}
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] font-medium text-[#465349]">
              <MapPin size={14} className="shrink-0 text-[#477A45]" aria-hidden="true" />
              <span className="truncate">{experience.district}</span>
            </span>
            <button
              type="button"
              onClick={() => setLiked((prev) => !prev)}
              aria-label={liked ? 'Remove from saved' : 'Save experience'}
              aria-pressed={liked}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#183F2D] transition-colors hover:bg-[#EDF2DA]"
            >
              <Heart
                size={16}
                fill={liked ? '#A63A2B' : 'none'}
                color={liked ? '#A63A2B' : '#183F2D'}
                aria-hidden="true"
              />
            </button>
          </div>

          {/* 3. Verification Status */}
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#2E6F40] px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
            <ShieldCheck size={13} className="shrink-0" aria-hidden="true" />
            <span>{experience.verificationLevel}</span>
          </div>

          {/* 4. Experience Title */}
          <h3
            className="mb-2 font-serif font-medium text-[#0E3323]"
            style={{
              fontSize: 'clamp(1.38rem, 1.8vw, 1.6rem)',
              lineHeight: 1.15,
              margin: '0 0 0.5rem',
            }}
          >
            <Link to={detailPath} className="transition-colors hover:text-[#2D6239]">
              {experience.title}
            </Link>
          </h3>

          {/* 5. Short Description */}
          <p className="m-0 mb-3.5 line-clamp-3 text-[13.5px] leading-[1.52] text-[#4C594F]">
            {experience.summary}
          </p>

          {/* 6. Duration & Suitable Audience */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-[#37463C]">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="shrink-0 text-[#477A45]" aria-hidden="true" />
              {compactDuration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users size={14} className="shrink-0 text-[#477A45]" aria-hidden="true" />
              {experience.suitableAudience[0]}
            </span>
          </div>
        </div>

        {/* 7 & 8. Divider + Price & View Details */}
        <div className="mt-4 border-t border-[#EAE5D8] pt-3.5">
          <div className="flex items-end justify-between gap-3">
            <div className="flex flex-col leading-none">
              <span className="mb-0.5 text-[11px] font-medium text-[#647166]">
                {experience.indicativePrice !== null ? 'From' : 'Pricing'}
              </span>
              <span className="font-serif text-[25px] font-semibold leading-none text-[#103D28] tabular-nums lg:text-[27px]">
                {experience.indicativePrice !== null
                  ? `₹${experience.indicativePrice.toLocaleString('en-IN')}`
                  : 'Enquiry-led'}
              </span>
            </div>

            <Link
              to={detailPath}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#2E6F40] px-4 py-1.5 text-[12.5px] font-semibold text-[#103D28] transition hover:bg-[#2E6F40] hover:text-white"
            >
              View Details
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function FarmVisitsPage() {
  const [visits, setVisits] = useState<Experience[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);
  const mobilePinRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const activeIdxRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void getExperiences().then((all) =>
      setVisits(all.filter((e) => e.category === 'farm-visits'))
    );
  }, []);

  const applyDeckTransforms = useCallback((progress: number) => {
    const count = FARM_PILLARS.length;
    const activePos = Math.max(0, Math.min(count - 1, progress * (count - 1)));
    const deckW = deckRef.current?.clientWidth || 1200;
    const compact = typeof window !== 'undefined' && window.innerWidth < 900;

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const d = i - activePos;

      // Deck-relative horizontal pixels so all 4 cards stay cleanly visible inside the stage
      let x: number;
      let tz: number;
      let ry: number;
      let scale: number;
      let opacity: number;
      let dim: number;
      let zIndex: number;

      if (compact) {
        if (d <= 0) {
          const absD = Math.min(1.25, Math.abs(d));
          x = -absD * deckW * 0.68;
          tz = -absD * 140;
          ry = -2 + absD * 10;
          scale = 1 - absD * 0.14;
          opacity = Math.max(0, 1 - absD * 1.45);
          dim = Math.min(0.65, absD * 0.55);
          zIndex = Math.round(38 - absD * 30);
        } else if (d <= 1) {
          x = d * deckW * 0.14;
          tz = -d * 85;
          ry = -2 - d * 5;
          scale = 1 - d * 0.12;
          opacity = d <= 0.15 ? 1 : 1 - d * 0.08;
          dim = d * 0.28;
          zIndex = d < 0.45 ? 50 : 30;
        } else if (d <= 2) {
          const t = d - 1;
          x = deckW * (0.14 + t * 0.06);
          tz = -85 - t * 75;
          ry = -7 - t * 3;
          scale = 0.88 - t * 0.1;
          opacity = 0.92 - t * 0.14;
          dim = 0.28 + t * 0.14;
          zIndex = 20;
        } else {
          const t = Math.min(1.5, d - 2);
          x = deckW * (0.2 + t * 0.05);
          tz = -160 - t * 70;
          ry = -10 - t * 2;
          scale = 0.78 - t * 0.08;
          opacity = Math.max(0.45, 0.78 - t * 0.18);
          dim = Math.min(0.55, 0.42 + t * 0.12);
          zIndex = 10;
        }
      } else if (d <= 0) {
        // Exited card glides smoothly left-back and fades out
        const absD = Math.min(1.25, Math.abs(d));
        x = -absD * deckW * 0.44;
        tz = -absD * 220;
        ry = -3 + absD * 14;
        scale = 1 - absD * 0.16;
        opacity = Math.max(0, 1 - absD * 1.25);
        dim = Math.min(0.65, absD * 0.55);
        zIndex = Math.round(38 - absD * 30);
      } else if (d <= 1) {
        // Slot 0 (active foreground) -> Slot 1 (first receding card)
        x = d * deckW * 0.54;
        tz = -d * 130;
        ry = -3 - d * 8;
        scale = 1 - d * 0.18;
        opacity = 1 - d * 0.05;
        dim = d * 0.24;
        zIndex = d < 0.45 ? 40 : 30;
      } else if (d <= 2) {
        // Slot 1 -> Slot 2
        const t = d - 1;
        x = deckW * (0.54 + t * 0.16);
        tz = -130 - t * 120;
        ry = -11 - t * 4;
        scale = 0.82 - t * 0.14;
        opacity = 0.95 - t * 0.1;
        dim = 0.24 + t * 0.14;
        zIndex = 20;
      } else {
        // Slot 2 -> Slot 3 (furthest receding card)
        const t = Math.min(1.5, d - 2);
        x = deckW * (0.7 + t * 0.13);
        tz = -250 - t * 110;
        ry = -15 - t * 3;
        scale = 0.68 - t * 0.11;
        opacity = Math.max(0.55, 0.85 - t * 0.15);
        dim = Math.min(0.58, 0.38 + t * 0.12);
        zIndex = 10;
      }

      el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);

      const dimEl = dimRefs.current[i];
      if (dimEl) {
        dimEl.style.opacity = dim.toFixed(3);
      }
    });

    const nearest = Math.round(activePos);
    if (nearest !== activeIdxRef.current) {
      activeIdxRef.current = nearest;
      setActiveIndex(nearest);
    }
  }, []);

  // Hero GSAP Intro & Parallax Scrub
  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current) return;

      if (heroBgRef.current) {
        gsap.fromTo(
          heroBgRef.current,
          { scale: 1.04 },
          { scale: 1, duration: 1.15, ease: 'power2.out' }
        );

        gsap.to(heroBgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (heroContentRef.current) {
        gsap.from(heroContentRef.current.querySelectorAll('.hero-reveal'), {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  const { key: locationKey } = useLocation();

  const resetDeckToFirstCard = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ScrollTrigger.clearScrollMemory();
    activeIdxRef.current = 0;
    if (scrollTriggerRef.current) {
      scrollTriggerRef.current.animation?.progress(0);
    }
    applyDeckTransforms(0);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      ScrollTrigger.refresh();
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.animation?.progress(0);
      }
      setActiveIndex(0);
      applyDeckTransforms(0);
    });
  }, [applyDeckTransforms]);

  // Ensure fresh navigation/refresh always starts at Hero before ScrollTrigger initializes
  useLayoutEffect(() => {
    const prevRestoration =
      'scrollRestoration' in window.history ? window.history.scrollRestoration : undefined;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
      resetDeckToFirstCard();
    }
    window.addEventListener('kuku:farm-visits-reset', resetDeckToFirstCard);
    return () => {
      window.removeEventListener('kuku:farm-visits-reset', resetDeckToFirstCard);
      ScrollTrigger.clearScrollMemory();
      if (prevRestoration && 'scrollRestoration' in window.history) {
        window.history.scrollRestoration = prevRestoration;
      }
    };
  }, [locationKey, resetDeckToFirstCard]);

  // Responsive Pinned Master GSAP ScrollTrigger Timeline via gsap.matchMedia()
  useGSAP(
    () => {
      scrollTriggerRef.current = null;
      if (!stageRef.current || !pinnedRef.current) return;

      if (reducedMotion) {
        applyDeckTransforms(activeIdxRef.current / (FARM_PILLARS.length - 1));
        return;
      }

      const mm = gsap.matchMedia();

      const setupTimeline = (
        scrollMultiplier: number,
        scrubAmount: number,
        pinTarget: HTMLElement | null = pinnedRef.current
      ) => {
        const state = { p: 0 };
        applyDeckTransforms(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            pin: pinTarget,
            pinSpacing: true,
            anticipatePin: 1,
            fastScrollEnd: true,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * scrollMultiplier)}`,
            scrub: scrubAmount,
            invalidateOnRefresh: true,
            onRefresh: () => applyDeckTransforms(state.p),
          },
        });

        tl.to(state, {
          p: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => applyDeckTransforms(state.p),
        });

        scrollTriggerRef.current = tl.scrollTrigger ?? null;
        return state;
      };

      mm.add('(min-width: 900px)', () => {
        const state = setupTimeline(2.5, 0.75);
        const onResize = () => applyDeckTransforms(state.p);
        window.addEventListener('resize', onResize, { passive: true });
        return () => {
          window.removeEventListener('resize', onResize);
          scrollTriggerRef.current = null;
        };
      });

      mm.add('(min-width: 768px) and (max-width: 899px)', () => {
        const state = setupTimeline(1.85, 0.6);
        const onResize = () => {
          applyDeckTransforms(state.p);
          ScrollTrigger.refresh();
        };
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('orientationchange', onResize, { passive: true });
        return () => {
          window.removeEventListener('resize', onResize);
          window.removeEventListener('orientationchange', onResize);
          scrollTriggerRef.current = null;
        };
      });

      mm.add('(max-width: 767px)', () => {
        const state = setupTimeline(1.25, 0.55, mobilePinRef.current ?? pinnedRef.current);
        let lastWidth = window.innerWidth;
        const onResize = () => {
          const nextWidth = window.innerWidth;
          if (nextWidth === lastWidth) return;
          lastWidth = nextWidth;
          applyDeckTransforms(state.p);
          ScrollTrigger.refresh();
        };
        const onOrientationChange = () => {
          lastWidth = window.innerWidth;
          applyDeckTransforms(state.p);
          ScrollTrigger.refresh();
        };
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('orientationchange', onOrientationChange, { passive: true });
        return () => {
          window.removeEventListener('resize', onResize);
          window.removeEventListener('orientationchange', onOrientationChange);
          scrollTriggerRef.current = null;
        };
      });

      let alive = true;
      void document.fonts.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        mm.revert();
        scrollTriggerRef.current = null;
      };
    },
    { scope: stageRef, dependencies: [reducedMotion, applyDeckTransforms] }
  );

  const navigateToCard = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(FARM_PILLARS.length - 1, index));

      if (!reducedMotion && scrollTriggerRef.current) {
        const st = scrollTriggerRef.current;
        const targetY = st.start + (clamped / (FARM_PILLARS.length - 1)) * (st.end - st.start);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        return;
      }

      activeIdxRef.current = clamped;
      setActiveIndex(clamped);
      applyDeckTransforms(clamped / (FARM_PILLARS.length - 1));
    },
    [reducedMotion, applyDeckTransforms]
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Cinematic Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#092A1B] pb-16 pt-28 text-[#F6F3E9] md:pb-20"
      >
        {/* Background Photo */}
        <div
          ref={heroBgRef}
          className="pointer-events-none absolute inset-0 z-0 select-none will-change-transform"
        >
          <img
            src="/images/farm-visits-cinematic-hero.webp"
            alt="South Indian organic countryside farm at golden sunrise with grazing indigenous cattle, heritage tree, misty mountains, coconut palms, and a traditional tiled-roof farmhouse"
            fetchPriority="high"
            className="!h-full !w-full object-cover object-center"
          />
        </div>

        {/* Left Forest-Green Readability Gradient (keeps right sunrise bright) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(92deg, rgba(7, 30, 19, 0.88) 0%, rgba(9, 34, 22, 0.62) 38%, rgba(9, 34, 22, 0.14) 64%, rgba(9, 34, 22, 0.0) 100%), linear-gradient(180deg, rgba(7, 30, 19, 0.25) 0%, rgba(7, 30, 19, 0.06) 65%, rgba(9, 42, 27, 0.48) 100%)',
          }}
        />

        {/* Hero Content */}
        <div
          ref={heroContentRef}
          className="container relative z-[2]"
          style={{ maxWidth: '1320px' }}
        >
          <div className="hero-reveal mb-2.5 [&_a]:text-[#E4E9DC]/85 [&_li]:text-[#E4E9DC]/85 [&_span]:text-[#E4E9DC]/85">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Farm Visits' }]} />
          </div>

          <div className="hero-reveal mb-3 inline-flex items-center gap-3">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#DCE8CE]">
              Experience the Living Farm
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[1.5px] w-10 rounded-full bg-[#D1AF5D]"
            />
          </div>

          <h1
            className="hero-reveal font-serif font-medium text-white"
            style={{
              fontSize: 'clamp(2.5rem, 4.9vw, 4.45rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.015em',
              margin: 0,
              maxWidth: '14ch',
            }}
          >
            Walk the land with the people who tend it
          </h1>

          <p className="hero-reveal mt-4 max-w-[560px] text-[15.5px] leading-[1.58] text-[#F2F1E6]/90 sm:text-[16.5px]">
            Half-day and full-day guided visits across verified Tamil Nadu &amp; South Indian
            orchards, wetlands, tea slopes, and dairy homesteads.
          </p>

          <div className="hero-reveal mt-6 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('available-farm-visits')}
              className="inline-flex h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#DCEEB8] px-7 text-[12.5px] font-semibold uppercase tracking-[0.07em] !text-[#123D2A] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#E7F4CC] hover:!text-[#123D2A] focus-visible:!text-[#123D2A] active:!text-[#123D2A]"
            >
              Explore Farm Visits
              <ArrowRight size={16} strokeWidth={2.1} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('farm-visit-enquiry')}
              className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#F6F3E9]/65 bg-transparent px-7 text-[12.5px] font-semibold uppercase tracking-[0.07em] text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              Plan a Visit
            </button>
          </div>
        </div>
      </section>

      {/* 2. Four Living Rhythms + 3. Available Farm Visits (mobile pin wrapper keeps next section visible below cards) */}
      <div ref={mobilePinRef}>
      <section
        ref={stageRef}
        aria-label="Four living rhythms across the land"
        className="relative bg-gradient-to-b from-[#F5F3E8] to-[#E3EBD5] text-[#103D28]"
      >
        <div
          ref={pinnedRef}
          className="relative flex w-full flex-col overflow-x-clip bg-gradient-to-b from-[#F5F3E8] to-[#E3EBD5] pt-[72px] pb-4 md:py-10 lg:min-h-[100svh] lg:justify-center lg:py-12"
        >
        {/* Subtle Ambient Sage Ground Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
          style={{
            background:
              'radial-gradient(ellipse 68% 45% at 38% 82%, rgba(220, 232, 201, 0.65) 0%, transparent 72%)',
          }}
        />
        {/* Top curved decorative lines & botanical sprig */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[90px] w-full opacity-45 lg:block"
        >
          <path
            d="M0,36 C280,82 620,4 980,48 C1180,72 1330,38 1440,18"
            fill="none"
            stroke="#98B27A"
            strokeWidth="1.5"
          />
          <path
            d="M0,58 C340,16 680,88 1040,40 C1240,14 1360,46 1440,62"
            fill="none"
            stroke="#B9C99A"
            strokeWidth="1"
          />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-[-2rem] z-0 hidden w-[135px] -rotate-135 opacity-55 lg:block"
        >
          <BotanicalFoliage variant="corner-sprig" />
        </div>
        {/* Subtle Botanical Decorations in outer margins */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 -left-12 z-0 hidden w-[160px] opacity-60 xl:block"
        >
          <BotanicalFoliage variant="foreground-blur" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2.5rem] bottom-8 z-0 hidden w-[170px] -rotate-110 opacity-70 xl:block"
        >
          <BotanicalFoliage variant="corner-sprig" />
        </div>

        {/* Left vertical "DISCOVER FARM LIFE" label & progress line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-5 z-[5] hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
        >
          <span
            className="text-[10px] font-bold tracking-[0.22em] text-[#2A6242]/75 uppercase"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            DISCOVER FARM LIFE
          </span>
          <div className="relative h-24 w-[1.5px] overflow-hidden rounded-full bg-[#103D28]/15">
            <div
              className="w-full rounded-full bg-[#103D28] transition-all duration-300"
              style={{ height: `${((activeIndex + 1) / FARM_PILLARS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Bottom subtle landscape silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52px] w-full opacity-55 sm:h-[68px]"
        >
          <path
            d="M0,80 L0,46 C220,16 420,58 720,34 C980,14 1210,56 1440,28 L1440,80 Z"
            fill="#CBDAB5"
          />
          <path
            d="M0,80 L0,60 C300,36 580,68 920,48 C1150,34 1310,60 1440,50 L1440,80 Z"
            fill="#B5C998"
            fillOpacity="0.65"
          />
        </svg>

        <div className="container relative z-10 w-full" style={{ maxWidth: '1320px' }}>
          {/* Section Header & Synchronized Controls */}
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-8 lg:gap-5">
            <div>
              <span className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2A6242]">
                Scroll in 3D Depth
              </span>
              <h2
                className="font-serif font-medium text-[#103D28]"
                style={{
                  fontSize: 'clamp(1.9rem, 3.1vw, 2.75rem)',
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                Four living rhythms across the land
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {/* Step Indicator Track */}
              <div className="flex items-center gap-2" role="tablist" aria-label="Pillar steps">
                {FARM_PILLARS.map((pillar, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <div key={pillar.num} className="flex items-center gap-2">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`View ${pillar.title}`}
                        onClick={() => navigateToCard(i)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[13px] font-semibold transition-all duration-300 ${
                          isActive
                            ? 'bg-[#103D28] !text-white shadow-[0_8px_20px_-6px_rgba(16,61,40,0.35)]'
                            : 'bg-white/65 text-[#103D28]/75 hover:bg-white hover:text-[#103D28]'
                        }`}
                      >
                        {pillar.num}
                      </button>
                      {i < FARM_PILLARS.length - 1 ? (
                        <span
                          aria-hidden="true"
                          className="h-[1px] w-4 bg-[#103D28]/20 sm:w-5"
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Previous rhythm"
                  disabled={activeIndex === 0}
                  onClick={() => navigateToCard(activeIndex - 1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/25 bg-white/75 text-[#103D28] transition-colors hover:border-[#103D28] hover:bg-[#103D28] hover:text-[#F8F7EF] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next rhythm"
                  disabled={activeIndex === FARM_PILLARS.length - 1}
                  onClick={() => navigateToCard(activeIndex + 1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/25 bg-white/75 text-[#103D28] transition-colors hover:border-[#103D28] hover:bg-[#103D28] hover:text-[#F8F7EF] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Responsive 3D Perspective Card Deck */}
          <div
            ref={deckRef}
            className="relative h-[390px] w-full sm:h-[410px] lg:h-[clamp(360px,48vh,440px)]"
            style={{
              perspective: '1600px',
              perspectiveOrigin: '38% 50%',
            }}
          >
            <div
              className="relative h-full w-full"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {FARM_PILLARS.map((pillar, i) => {
                const isActive = i === activeIndex;
                return (
                  <article
                    key={pillar.num}
                    ref={(el) => {
                      cardRefs.current[i] = el;
                    }}
                    onClick={() => !isActive && navigateToCard(i)}
                    className={`absolute left-0 top-0 h-full w-[90%] overflow-hidden rounded-[22px] border bg-[#092A1B] transition-shadow duration-300 sm:w-[74%] lg:w-[57%] ${
                      isActive
                        ? 'border-[#DCE8CE]/45 shadow-[0_28px_60px_-20px_rgba(0,0,0,0.68)]'
                        : 'cursor-pointer border-[#DCE8CE]/24 shadow-[0_20px_42px_-18px_rgba(0,0,0,0.55)]'
                    }`}
                    style={{
                      transformOrigin: 'center center',
                      backfaceVisibility: 'hidden',
                      willChange: 'transform, opacity',
                    }}
                  >
                    {/* Full-bleed Photo */}
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      loading="eager"
                      onLoad={() => ScrollTrigger.refresh()}
                      className="!h-full !w-full object-cover object-center"
                    />

                      {/* Separate Depth-Dim Overlay (avoids CSS filter flattening preserve-3d) */}
                      <div
                        ref={(el) => {
                          dimRefs.current[i] = el;
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#061A11]"
                        style={{ opacity: i === 0 ? 0 : 0.28 }}
                      />

                      {/* Directional Scrim for Integrated Copy */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: isActive
                            ? 'linear-gradient(92deg, rgba(6, 26, 17, 0.92) 0%, rgba(8, 32, 21, 0.78) 52%, rgba(8, 32, 21, 0.25) 85%, transparent 100%)'
                            : 'linear-gradient(180deg, rgba(6, 26, 17, 0.58) 0%, rgba(6, 26, 17, 0.36) 52%, rgba(6, 26, 17, 0.68) 100%)',
                        }}
                      />

                      {/* Active Card Content */}
                      {isActive ? (
                        <div className="absolute inset-0 flex max-w-[90%] flex-col justify-between p-5 pb-6 sm:max-w-[84%] sm:p-6 lg:max-w-[66%] lg:p-9">
                          <div>
                            <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#DCEEB8] lg:mb-3 lg:text-[11.5px]">
                              <Sprout size={14} aria-hidden="true" />
                              {pillar.num} &middot; {pillar.region}
                            </span>
                            <h3
                              className="font-serif font-medium text-white"
                              style={{
                                fontSize: 'clamp(1.45rem, 4.4vw, 2.45rem)',
                                lineHeight: 1.08,
                                margin: '0 0 0.65rem',
                              }}
                            >
                              {pillar.title}
                            </h3>
                            <p className="m-0 text-[13px] leading-[1.48] text-[#EEF0E4]/92 sm:text-[14.5px] lg:text-[15.5px] lg:leading-[1.6]">
                              {pillar.description}
                            </p>
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                scrollToSection('available-farm-visits');
                              }}
                              className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-full border border-white/75 bg-[#092A1B]/55 px-5 text-[11.5px] font-semibold uppercase tracking-[0.1em] !text-white backdrop-blur-[2px] transition-colors hover:border-[#DCEEB8] hover:bg-[#DCEEB8] hover:!text-[#0D3020] focus-visible:!text-white active:!text-white"
                            >
                              Explore
                              <ArrowRight size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Inactive Receding Card Compact Label */
                        <div className="absolute inset-x-0 top-0 p-5 lg:p-6">
                          <span className="mb-1.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#DCEEB8]">
                            <Sprout size={12} aria-hidden="true" />
                            {pillar.num}
                          </span>
                          <h3 className="m-0 font-serif text-[1.45rem] font-medium leading-[1.15] text-white lg:text-[1.7rem]">
                            {pillar.title}
                          </h3>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>

          {/* Animated Scroll to Explore Indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-3 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#2A6242]/80 uppercase md:mt-5"
          >
            <span>Scroll to Explore</span>
            <span className="inline-block animate-bounce">↓</span>
          </div>
        </div>
        </div>
      </section>

      {/* 3. Available Farm Visits */}
      <section
        id="available-farm-visits"
        className="section--cream relative overflow-hidden pt-6 pb-10 md:py-14"
      >
        {/* Soft layered green landscape waves behind cards */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] w-full opacity-55"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,72 C320,16 680,118 1060,54 C1240,24 1360,48 1440,68 L1440,160 L0,160 Z"
            fill="#DCE8CE"
          />
          <path
            d="M0,104 C380,64 740,136 1120,88 C1290,68 1380,82 1440,98 L1440,160 L0,160 Z"
            fill="#E8F1DA"
          />
        </svg>

        {/* Top corner hanging vines */}
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-4 z-[2] hidden w-36 opacity-80 sm:block"
          loading="lazy"
          decoding="async"
        />

        <div className="relative z-[3] mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="relative mb-6 md:mb-7">
              <div className="mb-2 inline-flex items-center gap-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#183828]">
                  Available Farm Visits
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-10 rounded-full bg-[#C9A652]"
                />
              </div>
              <div className="relative inline-block">
                <h2
                  className="font-serif font-medium text-[#0E3323]"
                  style={{
                    fontSize: 'clamp(2.1rem, 3vw, 2.75rem)',
                    lineHeight: 1.1,
                    margin: 0,
                  }}
                >
                  Open for family &amp; small-group enquiries
                </h2>
                <img
                  src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-1 hidden w-12 opacity-80 sm:block"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-7">
            {visits.map((exp) => (
              <FarmVisitHorizontalCard key={exp.slug} experience={exp} />
            ))}
          </div>
        </div>
      </section>
      </div>

      {/* 4. Farm Visit Enquiry */}
      <section
        id="farm-visit-enquiry"
        className="section--cream pb-14 pt-2 md:pb-16 md:pt-4 page-footer-blend"
      >
        <style>{`
          .fv-enquiry-card .enquiry-form { gap: 0.85rem; }
          .fv-enquiry-card .enquiry-form h3.heading-md {
            font-family: var(--font-serif);
            font-size: clamp(1.85rem, 2.4vw, 2.2rem) !important;
            line-height: 1.12;
            color: #0E3323;
            font-weight: 500;
            margin-bottom: 0.3rem !important;
          }
          .fv-enquiry-card .form-note {
            font-size: 0.88rem;
            color: #556358;
            line-height: 1.45;
          }
          .fv-enquiry-card .form-grid-2 {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 1rem;
          }
          @media (max-width: 639px) {
            .fv-enquiry-card .form-grid-2 { grid-template-columns: 1fr; gap: 0.75rem; }
          }
          .fv-enquiry-card .form-label {
            font-size: 0.8125rem;
            font-weight: 600;
            color: #1B2C21;
            margin-bottom: 0.3rem;
          }
          .fv-enquiry-card .form-input {
            height: 42px;
            border-radius: 7px;
            border: 1px solid #D8D6CB;
            background: #FBFAF5;
            font-size: 0.875rem;
            padding: 0 0.75rem;
          }
          .fv-enquiry-card .form-textarea {
            min-height: 96px;
            height: 96px;
            border-radius: 7px;
            border: 1px solid #D8D6CB;
            background: #FBFAF5;
            font-size: 0.875rem;
            padding: 0.65rem 0.75rem;
          }
          .fv-enquiry-card .form-input:focus,
          .fv-enquiry-card .form-textarea:focus {
            border-color: #183F2D;
            background: #FFFFFF;
            outline: none;
            box-shadow: 0 0 0 2px rgba(24, 63, 45, 0.12);
          }
          .fv-enquiry-card button[type="submit"] {
            height: 44px;
            padding: 0 1.65rem;
            border-radius: 9999px;
            background-color: #104416;
            color: #FFFFFF;
            font-size: 0.78rem;
            font-weight: 600;
            letter-spacing: 0.06em;
            text-transform: uppercase;
            border: none;
          }
          .fv-enquiry-card button[type="submit"]:hover:not(:disabled) {
            background-color: #0B3310;
          }
        `}</style>
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-8">
            {/* Left Authentic Family Lifestyle Photo + Highlights */}
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E5E0D2] bg-[#FCFBF6] shadow-[0_12px_32px_-16px_rgba(24,44,28,0.16)]">
              <img
                src="/images/farm-visit-family-experience.webp"
                alt="Elderly South Indian farmer explaining organic vegetable crops to a visiting family in sunlit farmland"
                className="h-[290px] w-full object-cover object-center sm:h-[360px] lg:h-full lg:max-h-[540px]"
              />
              <div className="relative flex flex-1 flex-col justify-center px-6 py-4">
                <h3 className="font-serif text-[21px] font-medium leading-tight text-[#0E3323]">
                  Experience Farm Life Together
                </h3>
                <p className="mt-1 text-[13px] leading-snug text-[#4C594F]">
                  Reconnect with nature, discover sustainable farming and create meaningful memories with your family.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-semibold text-[#183F2D]">
                  <span className="inline-flex items-center gap-1.5">
                    <Sprout size={14} className="text-[#477A45]" aria-hidden="true" />
                    Hands-on Farming
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={14} className="text-[#477A45]" aria-hidden="true" />
                    Family-Friendly
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Compass size={14} className="text-[#477A45]" aria-hidden="true" />
                    Guided Farm Visits
                  </span>
                </div>
              </div>
            </div>

            {/* Right Compact Enquiry Form Card */}
            <div className="fv-enquiry-card flex flex-col justify-center rounded-[20px] border border-[#E5E0D2] bg-[#FCFBF6] p-6 shadow-[0_10px_28px_-14px_rgba(24,44,28,0.12)] sm:p-8">
              <EnquiryForm
                enquiryType="farm-visit"
                submitLabel="Submit Enquiry →"
                heading="Plan a Family or Individual Farm Visit"
                subtitle="Tell us your preferred region, date, and group size. We will coordinate directly with a suitable host farm."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
