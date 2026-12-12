import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { CalendarCheck, Leaf, ShieldCheck, Users } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PRINCIPLES = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'Verified Ecological Practices',
    desc: 'Clear verification tiers without invented star ratings or anonymous reviews.',
  },
  {
    num: '02',
    icon: Users,
    title: 'Small-Group Carrying Capacity',
    desc: 'Visitor slots are capped to protect soil health, livestock calm, and authentic dialogue.',
  },
  {
    num: '03',
    icon: CalendarCheck,
    title: 'Field-Checked Availability',
    desc: 'Every listing reflects real farm schedules confirmed directly with the grower.',
  },
  {
    num: '04',
    icon: Leaf,
    title: 'Seasonal Honesty',
    desc: 'Open only when the land and host can welcome guests responsibly.',
  },
] as const;

export function ImmersiveNatureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!sectionRef.current || reducedMotion) return;

      gsap.from('.js-in-intro', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.immersive-nature__intro',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.immersive-nature__principle', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.immersive-nature__principles',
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
      className="immersive-nature"
      aria-label="Immersive Nature & Trust"
    >
      <div className="immersive-nature__container">
        <div className="immersive-nature__grid">
          {/* Left: Editorial Anchor */}
          <div className="immersive-nature__intro">
            <div className="immersive-nature__eyebrow js-in-intro">
              <span className="immersive-nature__eyebrow-dot" aria-hidden="true" />
              <span>Trust &amp; Transparency</span>
            </div>

            <h2 className="immersive-nature__heading js-in-intro">
              <span>No fake availability. </span>
              <em>No hidden farm addresses.</em>
            </h2>

            <p className="immersive-nature__lead js-in-intro">
              Every partner listing reflects field-checked capacity, honest
              seasonal windows, and manual host coordinationâ€”built for people who
              care about how land is actually stewarded.
            </p>

            <div className="immersive-nature__seal js-in-intro">
              <span className="immersive-nature__seal-dot" aria-hidden="true" />
              <span>Direct grower coordination Â· Zero algorithmic middlemen</span>
            </div>
          </div>

          {/* Right: 2x2 Principle Cards */}
          <div className="immersive-nature__principles">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.num} className="immersive-nature__principle">
                  <div className="immersive-nature__principle-top">
                    <span className="immersive-nature__principle-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="immersive-nature__principle-number">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="immersive-nature__principle-title">
                    {p.title}
                  </h3>
                  <p className="immersive-nature__principle-desc">{p.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}