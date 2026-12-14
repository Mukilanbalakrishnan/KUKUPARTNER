import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCallback, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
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
  ctaHref = '/experiences',
  onViewFullGallery,
}: FarmGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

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
    </section>
  );
}
