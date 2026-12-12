import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, BookOpen, Clock, Globe, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipReveal } from '../../components/animations/ClipReveal';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { TiltCard } from '../../components/animations/TiltCard';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getWorkshops } from '../../services/api';
import type { Workshop } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function WorkshopsPage() {
  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void getWorkshops().then(setWorkshops);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !cardsRef.current || workshops.length === 0) return;

      gsap.from('.ws-stagger-card', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: cardsRef.current,
          start: 'top 84%',
          once: true,
        },
      });
    },
    { scope: cardsRef, dependencies: [reducedMotion, workshops.length] }
  );

  return (
    <div>
      {/* Workshop Editorial Hero */}
      <section className="section section--cream" style={{ paddingTop: '5.75rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Workshops & Learning' }]} />
          <div className="grid-asymmetric" style={{ marginTop: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Field Craft &amp; Ecological Learning
              </span>
              <TextReveal
                text="Learn regenerative skills directly in the soil"
                as="h1"
                className="heading-xl"
              />
              <p className="lead" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
                Small-cohort workshops led by practicing agronomists, composters, and
                agroforestry growers — designed for practical application at home or on your land.
              </p>
              <Button href="#programmes" variant="primary">
                Browse Programmes
              </Button>
            </div>

            <ClipReveal
              src={IMAGES.soilHands}
              alt="Hands working with rich organic compost soil"
              aspectRatio="4 / 3"
              priority
            />
          </div>
        </div>
      </section>

      {/* Editorial Syllabus Cards */}
      <section id="programmes" className="section">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Upcoming Cohorts"
              title="Structured field workshops"
              subtitle="Every programme lists facilitator background, language, materials included, and cohort capacity."
            />
          </ScrollReveal>

          <div ref={cardsRef} className="grid-2" style={{ marginTop: '3rem' }}>
            {workshops.map((ws) => (
              <TiltCard key={ws.slug} maxTilt={4} className="ws-stagger-card">
                <article
                  className="card-surface"
                  style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}
                >
                  <Link
                    to={`/workshops/${ws.slug}`}
                    className="media-frame"
                    style={{ borderRadius: 0, aspectRatio: '16 / 10', display: 'block' }}
                  >
                    <SafeImage src={ws.coverImage} alt={ws.title} />
                  </Link>

                  <div style={{ padding: '1.25rem 1.35rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                      <Badge tone="sage">{ws.topic}</Badge>
                      <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-forest)', fontSize: '0.88rem' }}>
                        {ws.indicativeFee}
                      </span>
                    </div>

                    <h2 className="heading-sm" style={{ fontSize: '1.25rem' }}>
                      <Link to={`/workshops/${ws.slug}`}>{ws.title}</Link>
                    </h2>

                    <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--color-muted)' }}>
                      {ws.summary}
                    </p>

                    <div style={{ display: 'grid', gap: '0.45rem', fontSize: '0.86rem', color: 'var(--color-text)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <BookOpen size={15} color="var(--color-leaf)" aria-hidden="true" />
                        Facilitator: {ws.facilitator}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Clock size={15} color="var(--color-leaf)" aria-hidden="true" />
                        {ws.duration}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Globe size={15} color="var(--color-leaf)" aria-hidden="true" />
                        Language: {ws.language}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <Users size={15} color="var(--color-leaf)" aria-hidden="true" />
                        {ws.capacity}
                      </span>
                    </div>

                    <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
                      <Button to={`/workshops/${ws.slug}`} variant="outline">
                        View Curriculum &amp; Enquire
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Enquiry */}
      <section className="section section--cream">
        <div className="container" style={{ maxWidth: '54rem' }}>
          <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
            <EnquiryForm
              enquiryType="workshop"
              heading="Register Workshop Interest"
              subtitle="Ask about upcoming weekend dates or request a private group workshop cohort."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
