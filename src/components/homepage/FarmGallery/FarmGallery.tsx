import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import { GalleryBackground } from './GalleryBackground';
import { GalleryCTA } from './GalleryCTA';
import { GalleryFilters } from './GalleryFilters';
import { GalleryHeader } from './GalleryHeader';
import { GalleryLightbox } from './GalleryLightbox';
import { GalleryMosaic } from './GalleryMosaic';
import { GalleryPagination } from './GalleryPagination';
import { DEFAULT_GALLERY_ITEMS } from './gallery.data';
import type { GalleryCategory, GalleryItem } from './gallery.types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FarmGalleryProps {
  items?: GalleryItem[];
  landscapeUrl?: string;
  ctaHref?: string;
  onViewFullGallery?: () => void;
}

const TOTAL_CAROUSEL_PAGES = 4;

export function FarmGallery({
  items = DEFAULT_GALLERY_ITEMS,
  landscapeUrl,
  ctaHref = '/gallery',
  onViewFullGallery,
}: FarmGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);

  const [activeCategory, setActiveCategory] = useState<GalleryCategory | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const totalPages = filteredItems.length >= 9 ? TOTAL_CAROUSEL_PAGES : 1;
  const safePage = currentPage % totalPages;

  const handleSelectCategory = useCallback((cat: GalleryCategory | 'all') => {
    setActiveCategory(cat);
    setCurrentPage(0);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const handleOpenItem = useCallback(
    (item: GalleryItem, triggerEl?: HTMLElement | null) => {
      const idx = filteredItems.findIndex((i) => i.id === item.id);
      if (idx >= 0) {
        setReturnFocusEl(triggerEl ?? null);
        setLightboxIndex(idx);
      }
    },
    [filteredItems]
  );

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-gallery-header', {
        y: 12,
        duration: 0.65,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-gallery-filters', {
        y: 10,
        duration: 0.6,
        delay: 0.06,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.js-gallery-center', {
        scale: 0.94,
        duration: 0.7,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.gallery-ref-mosaic-wrap',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.js-gallery-left', {
        x: -18,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: '.gallery-ref-mosaic-wrap',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.js-gallery-right', {
        x: 18,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: '.gallery-ref-mosaic-wrap',
          start: 'top 86%',
          once: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  // Independent ambient animations (paused offscreen)
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const tl = gsap.timeline({ repeat: -1, yoyo: true });

      tl.to('.js-gallery-butterfly', {
        x: 64,
        y: -24,
        rotation: 8,
        duration: 4.6,
        ease: 'sine.inOut',
        force3D: true,
      }, 0)
        .to('.js-gallery-wing-l', {
          scaleX: 0.25,
          duration: 0.2,
          repeat: 22,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '100% 50%',
          force3D: true,
        }, 0)
        .to('.js-gallery-wing-r', {
          scaleX: 0.25,
          duration: 0.2,
          repeat: 22,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0)
        .to('.js-gallery-sun-particle', {
          y: -16,
          opacity: 0.85,
          scale: 1.2,
          duration: 3.4,
          stagger: 0.35,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-gallery-droplet', {
          y: 12,
          opacity: 0,
          duration: 1.4,
          stagger: 0.3,
          repeat: 2,
          ease: 'power1.in',
          force3D: true,
        }, 0.2);

      ambientTlRef.current = tl;
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          ambientTlRef.current?.resume();
        } else {
          ambientTlRef.current?.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="gallery-ref-section"
      aria-label="Our Farm Gallery — Moments From The Farm"
    >
      <GalleryBackground landscapeUrl={landscapeUrl} />

      <div className="gallery-ref-inner">
        <GalleryHeader />

        <GalleryFilters
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        <GalleryMosaic
          items={filteredItems}
          rotationOffset={safePage}
          onPrev={handlePrev}
          onNext={handleNext}
          onOpenItem={handleOpenItem}
          canNavigate={totalPages > 1}
        />

        <GalleryPagination
          totalPages={totalPages}
          currentPage={safePage}
          onSelectPage={setCurrentPage}
        />

        <GalleryCTA
          ctaHref={ctaHref}
          onViewFullGallery={onViewFullGallery}
        />
      </div>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        returnFocusTo={returnFocusEl}
      />

      {/* Non-obstructive ambient layers (butterfly, particles, mist, droplets) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
        <svg className="js-gallery-butterfly absolute top-[26%] left-[22%] w-8 h-8 opacity-85" viewBox="0 0 36 36" fill="none">
          <path className="js-gallery-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#C9A652" />
          <path className="js-gallery-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#DFBA6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <span className="js-gallery-sun-particle absolute top-[18%] left-[14%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-45" />
        <span className="js-gallery-sun-particle absolute top-[32%] right-[16%] w-1.5 h-1.5 rounded-full bg-[#F7E3A3] opacity-40" />
        <span className="js-gallery-sun-particle absolute bottom-[22%] left-[12%] w-2 h-2 rounded-full bg-[#F7E3A3] opacity-45" />
        <span className="js-gallery-droplet absolute bottom-[18%] right-[22%] w-1.5 h-2.5 rounded-full bg-[#7EC8E3]/70" />
        <span className="js-gallery-droplet absolute bottom-[20%] right-[24%] w-1.5 h-2.5 rounded-full bg-[#7EC8E3]/60" />
      </div>
    </section>
  );
}
