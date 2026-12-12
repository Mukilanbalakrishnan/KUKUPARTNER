import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../../components/animations/TextReveal';
import { TiltCard } from '../../components/animations/TiltCard';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { ModernSelect } from '../../components/common/ModernSelect';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getCSRProjects } from '../../services/api';
import type { CSRProject } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CSRProjectsPage() {
  const [projects, setProjects] = useState<CSRProject[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedState, setSelectedState] = useState<string>('all');
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void getCSRProjects().then(setProjects);
  }, []);

  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current || !heroBgRef.current) return;
      gsap.to(heroBgRef.current, {
        scale: 1.12,
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  const categories = useMemo(
    () => Array.from(new Set(projects.map((p) => p.category))),
    [projects]
  );

  const states = useMemo(
    () => Array.from(new Set(projects.map((p) => p.state))),
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedState !== 'all' && p.state !== selectedState) return false;
      return true;
    });
  }, [projects, selectedCategory, selectedState]);

  return (
    <div>
      {/* Documentary Hero */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          minHeight: '68svh',
          display: 'flex',
          alignItems: 'flex-end',
          padding: '8rem 0 4rem',
          backgroundColor: 'var(--color-forest-deep)',
          color: 'var(--color-cream)',
          overflow: 'hidden',
        }}
      >
        <img
          ref={heroBgRef}
          src={IMAGES.watershedHills}
          alt="Misty watershed valley and community agroforestry landscape"
          style={{
            position: 'absolute',
            inset: '-4%',
            width: '108%',
            height: '108%',
            objectFit: 'cover',
            opacity: 0.52,
            willChange: 'transform',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(16,43,32,0.25) 0%, rgba(16,43,32,0.92) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'CSR Projects' }]} />
          <span className="eyebrow" style={{ color: 'var(--color-sage)', marginBottom: '0.75rem' }}>
            Social &amp; Ecological Impact Routing
          </span>
          <TextReveal
            text="Grassroots agriculture & watershed initiatives"
            as="h1"
            className="heading-xl"
          />
          <p className="lead" style={{ color: 'rgba(246, 243, 233, 0.86)', marginTop: '1rem' }}>
            We connect CSR teams with documented rural collectives for field visits and
            institutional dialogue. We do not collect donations online.
          </p>
        </div>
      </section>

      {/* Filters & Projects */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <SectionHeading
              eyebrow="Reviewed Initiatives"
              title="Active rural impact collaborations"
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div style={{ minWidth: '180px' }}>
                <ModernSelect
                  ariaLabel="Filter by CSR category"
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  options={[
                    { value: 'all', label: 'All Categories' },
                    ...categories.map((c) => ({ value: c, label: c })),
                  ]}
                />
              </div>
              <div style={{ minWidth: '160px' }}>
                <ModernSelect
                  ariaLabel="Filter by state"
                  value={selectedState}
                  onChange={setSelectedState}
                  options={[
                    { value: 'all', label: 'All States' },
                    ...states.map((s) => ({ value: s, label: s })),
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="grid-2">
            {filtered.map((proj) => (
              <TiltCard key={proj.slug} maxTilt={4}>
                <article
                  className="card-surface"
                  style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}
                >
                <Link
                  to={`/csr-projects/${proj.slug}`}
                  className="media-frame"
                  style={{ borderRadius: 0, aspectRatio: '16 / 10', display: 'block' }}
                >
                  <SafeImage src={proj.coverImage} alt={proj.title} />
                </Link>
                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <Badge tone="sage">{proj.category}</Badge>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-leaf)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <ShieldCheck size={14} aria-hidden="true" />
                      Documented Project
                    </span>
                  </div>

                  <h2 className="heading-md" style={{ fontSize: '1.55rem' }}>
                    <Link to={`/csr-projects/${proj.slug}`}>{proj.title}</Link>
                  </h2>

                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={14} aria-hidden="true" />
                    {proj.district}, {proj.state} &middot; {proj.implementingOrganisation}
                  </p>

                  <p style={{ margin: 0, lineHeight: 1.6 }}>{proj.summary}</p>

                  <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
                    <Button to={`/csr-projects/${proj.slug}`} variant="outline">
                      View Project &amp; Route Enquiry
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
    </div>
  );
}
