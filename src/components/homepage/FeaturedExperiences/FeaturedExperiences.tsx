import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { DiscoveryJourneyOverlay } from './DiscoveryJourneyOverlay';
import { ExperienceBackground } from './ExperienceBackground';
import { ExperienceCategoryFilters } from './ExperienceCategoryFilters';
import { ExperienceGrid } from './ExperienceGrid';
import { ExperienceSectionCTA } from './ExperienceSectionCTA';
import { ExperienceSectionHeader } from './ExperienceSectionHeader';
import {
  DEFAULT_FEATURED_EXPERIENCES,
  type ExperienceCategory,
  type FarmExperience,
} from './experience.types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FeaturedExperiencesProps {
  experiences?: FarmExperience[];
  landscapeUrl?: string;
  exploreAllHref?: string;
  onExploreAll?: () => void;
  onSelectExperience?: (experience: FarmExperience) => void;
}

export function FeaturedExperiences({
  experiences = DEFAULT_FEATURED_EXPERIENCES,
  landscapeUrl,
  exploreAllHref = '/experiences',
  onExploreAll,
  onSelectExperience,
}: FeaturedExperiencesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<ExperienceCategory | 'all'>('all');

  const filteredExperiences = useMemo(() => {
    if (activeCategory === 'all') return experiences;
    return experiences.filter((exp) => exp.categories.includes(activeCategory));
  }, [experiences, activeCategory]);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-exp-header', {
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

      gsap.from('.js-exp-filters', {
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

      gsap.from('.js-exp-card', {
        y: 16,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.exp-ref-grid',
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
      className="exp-ref-section"
      aria-label="Featured Experiences"
    >
      <ExperienceBackground landscapeUrl={landscapeUrl} />

      <div className="exp-ref-inner">
        <ExperienceSectionHeader />

        <ExperienceCategoryFilters
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <ExperienceGrid
          experiences={filteredExperiences}
          isFiltered={activeCategory !== 'all'}
          onSelectExperience={onSelectExperience}
        />

        <ExperienceSectionCTA
          exploreAllHref={exploreAllHref}
          onExploreAll={onExploreAll}
        />
      </div>

      <DiscoveryJourneyOverlay />
    </section>
  );
}
