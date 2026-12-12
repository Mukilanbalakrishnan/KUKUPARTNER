import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { FounderCard } from './FounderCard';
import { FoundersBackground } from './FoundersBackground';
import { FoundersIntro } from './FoundersIntro';
import { DEFAULT_FOUNDERS, type Founder } from './foundersData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface FoundersSectionProps {
  founders?: Founder[];
  landscapeUrl?: string;
  onMeetTeam?: () => void;
  meetTeamHref?: string;
}

export function FoundersSection({
  founders = DEFAULT_FOUNDERS,
  landscapeUrl,
  onMeetTeam,
  meetTeamHref = '/about',
}: FoundersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      gsap.from('.js-founders-reveal', {
        y: 15,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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
      className="founders-ref-section"
      aria-label="Our Founders"
    >
      <FoundersBackground landscapeUrl={landscapeUrl} />

      <div className="founders-ref-layout">
        <FoundersIntro onMeetTeam={onMeetTeam} meetTeamHref={meetTeamHref} />

        <div className="founders-ref-cards">
          {founders.slice(0, 2).map((founder, idx) => (
            <FounderCard
              key={founder.id}
              founder={founder}
              className={idx === 0 ? 'founders-ref-card--first' : 'founders-ref-card--second'}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
