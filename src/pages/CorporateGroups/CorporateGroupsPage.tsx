import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Leaf, Users } from 'lucide-react';
import { useRef } from 'react';
import { ClipReveal } from '../../components/animations/ClipReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { TiltCard } from '../../components/animations/TiltCard';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SectionHeading } from '../../components/common/SectionHeading';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CorporateGroupsPage() {
  const formatsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !formatsRef.current) return;
      gsap.from('.corp-format-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: formatsRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: formatsRef, dependencies: [reducedMotion] }
  );

  return (
    <div>
      {/* Corporate Hero */}
      <section
        className="section--forest"
        style={{ paddingTop: '7.5rem', paddingBottom: 'clamp(3.5rem, 7vw, 5.5rem)' }}
      >
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Corporate Groups' }]} />
          <div className="grid-asymmetric" style={{ marginTop: '1.5rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Outdoor Corporate Retreats
              </span>
              <TextReveal
                text="Step out of conference rooms into living canopies"
                as="h1"
                className="heading-xl"
              />
              <p className="lead" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
                Unhurried off-grid team days combining guided nature walks, collaborative farm
                stewardship, and long-table seasonal dining.
              </p>
              <Button href="#corporate-quote" variant="light">
                Request Custom Quotation
              </Button>
            </div>
            <ClipReveal
              src={IMAGES.corporateTable}
              alt="Team gathered around a natural teakwood table under a shaded farm pavilion"
              aspectRatio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      {/* Formats */}
      <section className="section" ref={formatsRef}>
        <div className="container">
          <SectionHeading
            eyebrow="Group Formats"
            title="Designed for genuine connection, not trust-fall clichés"
          />

          <div className="grid-3" style={{ marginTop: '2.5rem' }}>
            <TiltCard className="corp-format-card">
              <div className="card-surface" style={{ padding: '1.75rem', height: '100%' }}>
                <Compass size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
                <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                  Leadership &amp; Strategy Offsites
                </h2>
                <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                  Shaded bamboo and timber pavilions for focused dialogue, paired with silent
                  morning forest walks.
                </p>
              </div>
            </TiltCard>

            <TiltCard className="corp-format-card">
              <div className="card-surface" style={{ padding: '1.75rem', height: '100%' }}>
                <Leaf size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
                <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                  Hands-On Stewardship Days
                </h2>
                <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                  Seasonal sapling potting, rainwater bund maintenance, or kitchen garden bed
                  building alongside host growers.
                </p>
              </div>
            </TiltCard>

            <TiltCard className="corp-format-card">
              <div className="card-surface" style={{ padding: '1.75rem', height: '100%' }}>
                <Users size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
                <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                  Long-Table Farm Hospitality
                </h2>
                <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                  Shared regional meals sourced directly from the estate’s kitchen garden and
                  neighbouring growers.
                </p>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Quotation Form */}
      <section id="corporate-quote" className="section section--cream page-footer-blend">
        <div className="container" style={{ maxWidth: '54rem' }}>
          <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
            <EnquiryForm
              enquiryType="corporate-group"
              heading="Request a Corporate Group Quotation"
              subtitle="Share your team size, preferred region, and objectives. We prepare custom itineraries within 48 hours."
              submitLabel="Request Quotation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
