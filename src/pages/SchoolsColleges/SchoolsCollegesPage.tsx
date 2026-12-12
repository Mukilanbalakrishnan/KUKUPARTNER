import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, GraduationCap, ShieldAlert } from 'lucide-react';
import { useRef, useState } from 'react';
import { ClipReveal } from '../../components/animations/ClipReveal';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SectionHeading } from '../../components/common/SectionHeading';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AGE_GROUPS = [
  {
    band: 'Primary (Grades 3 – 5)',
    focus: 'Sensory garden walks, seed germination, composting basics, and farm animal care.',
    outcomes: [
      'Identify common food crops and pollinators in the field',
      'Observe how kitchen scraps turn into living compost',
      'Practice respectful observation around indigenous cattle',
    ],
  },
  {
    band: 'Middle & High School (Grades 6 – 12)',
    focus: 'Soil biodiversity transects, water percolation, pollinator ecology, and food miles.',
    outcomes: [
      'Measure topsoil moisture and compare mulched vs bare plots',
      'Map multi-tier agroforestry shade canopies',
      'Document heirloom paddy & millet resilience in worksheets',
    ],
  },
  {
    band: 'Colleges & Universities',
    focus: 'Agroforestry economics, heritage seed conservation, and rural watershed field studies.',
    outcomes: [
      'Analyze smallholder crop diversification & ecological economics',
      'Study Cauvery delta community seed bank governance',
      'Engage directly with resident agronomists and growers',
    ],
  },
];

export function SchoolsCollegesPage() {
  const [activeCohort, setActiveCohort] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !timelineRef.current) return;
      gsap.from('.cohort-card-anim', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: timelineRef, dependencies: [reducedMotion] }
  );

  const selected = AGE_GROUPS[activeCohort] ?? AGE_GROUPS[0];

  return (
    <div>
      {/* Education Hero */}
      <section className="section section--sage" style={{ paddingTop: '5.75rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Schools & Colleges' }]} />
          <div className="grid-asymmetric" style={{ marginTop: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Learning Beyond Classrooms
              </span>
              <TextReveal
                text="Living farms as outdoor ecology laboratories"
                as="h1"
                className="heading-xl"
              />
              <p className="lead" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
                Structured, curriculum-aligned field days where students observe soil biology,
                water cycles, and seed diversity first-hand with trained farm educators.
              </p>
              <Button href="#institution-enquiry" variant="primary">
                Request Institutional Itinerary
              </Button>
            </div>
            <ClipReveal
              src={IMAGES.schoolGarden}
              alt="Students examining crops with a farm educator in an organic garden"
              aspectRatio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      {/* Interactive Age-Cohort Curriculum Explorer */}
      <section className="section" ref={timelineRef}>
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Classroom-to-Farm Journey"
              title="Tailored for every stage of learning"
              subtitle="Select an age group to inspect field modules and learning outcomes."
            />
          </ScrollReveal>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '2.25rem',
              marginBottom: '2rem',
            }}
          >
            {AGE_GROUPS.map((grp, idx) => {
              const active = idx === activeCohort;
              return (
                <button
                  key={grp.band}
                  type="button"
                  onClick={() => setActiveCohort(idx)}
                  style={{
                    padding: '0.65rem 1.25rem',
                    borderRadius: 'var(--radius-pill)',
                    border: `1px solid ${active ? 'var(--color-forest)' : 'var(--color-border-strong)'}`,
                    backgroundColor: active ? 'var(--color-forest)' : 'var(--color-surface)',
                    color: active ? 'var(--color-cream)' : 'var(--color-text)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  {grp.band}
                </button>
              );
            })}
          </div>

          <div className="card-surface cohort-card-anim" style={{ padding: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}>
            <div className="grid-asymmetric">
              <div>
                <GraduationCap size={26} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
                <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
                  {selected.band}
                </h2>
                <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '1rem', lineHeight: 1.65 }}>
                  {selected.focus}
                </p>
              </div>
              <div>
                <h3 className="heading-sm" style={{ marginBottom: '0.85rem' }}>
                  Field Learning Outcomes
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
                  {selected.outcomes.map((o) => (
                    <li key={o} style={{ display: 'flex', gap: '0.55rem' }}>
                      <Check size={17} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Readiness */}
      <section className="section section--cream">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <SectionHeading
              eyebrow="Institutional Safety"
              title="Clear field protocols for schools & colleges"
            />
            <ul style={{ listStyle: 'none', padding: 0, margin: '1.75rem 0 0', display: 'grid', gap: '0.85rem' }}>
              {[
                'Pre-visit risk & accessibility brief shared with faculty coordinators',
                'Dedicated bus parking, clean restrooms, and filtered drinking water stations',
                'On-site first-aid kits and clear livestock boundary guidelines',
                '1 complimentary educator pass per 15 students',
              ].map((item) => (
                <li key={item} style={{ display: 'flex', gap: '0.6rem' }}>
                  <Check size={18} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
              <ShieldAlert size={20} color="var(--color-forest)" aria-hidden="true" />
              <h3 className="heading-sm">Advance Coordination Required</h3>
            </div>
            <p style={{ margin: 0, color: 'var(--color-muted)', lineHeight: 1.65 }}>
              School and college visits require at least 10 days notice so our partner farms can
              prepare field worksheets, shaded seating, and fresh student meals.
            </p>
          </div>
        </div>
      </section>

      {/* Institutional Enquiry Form */}
      <section id="institution-enquiry" className="section">
        <div className="container" style={{ maxWidth: '54rem' }}>
          <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
            <EnquiryForm
              enquiryType="school-college"
              heading="School & College Field Visit Enquiry"
              subtitle="Share your institution name, student age group, preferred region, and tentative dates."
              submitLabel="Request School Itinerary"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
