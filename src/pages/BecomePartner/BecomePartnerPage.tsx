import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Handshake } from 'lucide-react';
import { useRef } from 'react';
import { ClipReveal } from '../../components/animations/ClipReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { TiltCard } from '../../components/animations/TiltCard';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SectionHeading } from '../../components/common/SectionHeading';
import { PartnerApplicationForm } from '../../components/forms/PartnerApplicationForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Share Your Farm Profile',
    detail: 'Tell us about your land, ecological practices, and the kinds of visitors you enjoy hosting.',
  },
  {
    step: '02',
    title: 'Field Review & Alignment',
    detail: 'Our onboarding team visits or conducts a structured review of safety, sanitation, and seasonal capacity.',
  },
  {
    step: '03',
    title: 'Coordinated Hosting',
    detail: 'You approve every enquiry manually based on your farm calendar — never forced instant bookings.',
  },
];

export function BecomePartnerPage() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !stepsRef.current) return;
      gsap.from('.partner-step-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: stepsRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: stepsRef, dependencies: [reducedMotion] }
  );

  return (
    <div>
      {/* Farmer-First Hero */}
      <section className="section section--cream" style={{ paddingTop: '5.75rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Become a Partner' }]} />
          <div className="grid-asymmetric" style={{ marginTop: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Farmer-First Partnership
              </span>
              <TextReveal
                text="Share your stewardship without losing your rhythm"
                as="h1"
                className="heading-xl"
              />
              <p className="lead" style={{ marginTop: '1.25rem' }}>
                We partner with working organic farms, heritage orchards, agroforestry estates,
                and community seed keepers across India.
              </p>
            </div>
            <ClipReveal
              src={IMAGES.partnerFarmer}
              alt="Partner farmer standing beside coffee and pepper vines"
              aspectRatio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      {/* Benefits & Eligibility */}
      <section className="section">
        <div className="container grid-2">
          <div className="card-surface" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Handshake size={20} color="var(--color-leaf)" aria-hidden="true" />
              <h2 className="heading-md" style={{ fontSize: '1.5rem' }}>
                Why Host with Us
              </h2>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.8rem' }}>
              {[
                'Full control over your calendar — every visit is coordinated manually',
                'Private exact farm coordinates stay hidden until booking confirmation',
                'Pre-screened families, schools, and teams aligned with ecological respect',
                'Transparent, fair host compensation without commercial resort pressure',
              ].map((b) => (
                <li key={b} style={{ display: 'flex', gap: '0.55rem' }}>
                  <Check size={17} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-surface" style={{ padding: '2rem', backgroundColor: 'var(--color-sage)' }}>
            <h2 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
              Eligibility &amp; Readiness
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.8rem' }}>
              {[
                'Active agricultural, agroforestry, dairy, or ecological conservation practice',
                'Safe walking paths, clean drinking water, and hygienic visitor restrooms',
                'Willingness to host small-group educational walks or seasonal workshops',
                'Commitment to chemical-free or low-impact land stewardship',
              ].map((e) => (
                <li key={e} style={{ display: 'flex', gap: '0.55rem' }}>
                  <Check size={17} color="var(--color-forest)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Onboarding Steps */}
      <section className="section section--cream" ref={stepsRef}>
        <div className="container">
          <SectionHeading eyebrow="Onboarding" title="Three transparent steps to join" />
          <div className="grid-3" style={{ marginTop: '2.5rem' }}>
            {ONBOARDING_STEPS.map((s) => (
              <TiltCard key={s.step} className="partner-step-card">
                <div className="card-surface" style={{ padding: '1.75rem', height: '100%' }}>
                  <div className="font-serif" style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--color-leaf)', marginBottom: '0.75rem' }}>
                    {s.step}
                  </div>
                  <h3 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                    {s.title}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                    {s.detail}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section">
        <div className="container" style={{ maxWidth: '54rem' }}>
          <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
            <h2 className="heading-lg" style={{ marginBottom: '0.5rem' }}>
              Partner Farm Application
            </h2>
            <p className="lead" style={{ fontSize: '1rem', marginBottom: '2rem' }}>
              Submit your details below. Our field team reviews every application personally.
            </p>
            <PartnerApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
