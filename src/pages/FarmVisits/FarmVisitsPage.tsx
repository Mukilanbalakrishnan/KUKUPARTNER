import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sprout } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ClipReveal } from '../../components/animations/ClipReveal';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { TextReveal } from '../../components/animations/TextReveal';
import { ExperienceCard } from '../../components/cards/ExperienceCard';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getExperiences } from '../../services/api';
import type { Experience } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Hero3DScene = lazy(() =>
  import('../../components/3d/Hero3DScene').then((m) => ({ default: m.Hero3DScene }))
);

const FARM_PILLARS = [
  {
    num: '01',
    title: 'Dairy & Indigenous Cattle',
    region: 'Kongu & Sahyadri Pastures',
    description:
      'Meet indigenous cattle breeds on rotational pastures, observe morning milking ethics, and learn cultured bilona ghee craft.',
    image: IMAGES.dairyPasture,
  },
  {
    num: '02',
    title: 'Organic & Living Soil',
    region: 'Pollachi & Mulshi Homesteads',
    description:
      'Walk chemical-free vegetable beds, inspect vermicompost pits, and harvest seasonal greens straight from living topsoil.',
    image: IMAGES.soilHands,
  },
  {
    num: '03',
    title: 'Nilgiri Tea & Shade Orchards',
    region: 'Kotagiri & Western Ghats',
    description:
      'Trace multi-tier pepper, cardamom, mango, and orthodox tea slopes where forest canopy supports resilient yields.',
    image: IMAGES.teaTerraces,
  },
  {
    num: '04',
    title: 'Cauvery Delta Wetlands & Paddy',
    region: 'Thanjavur, Tamil Nadu',
    description:
      'Explore heritage Tamil paddy bunds, duck-integrated wetland plots, and community seed banks with resident stewards.',
    image: IMAGES.ricePaddies,
  },
];

export function FarmVisitsPage() {
  const [visits, setVisits] = useState<Experience[]>([]);
  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const stageRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    void getExperiences().then((all) =>
      setVisits(all.filter((e) => e.category === 'farm-visits'))
    );
  }, []);

  // GSAP 3D Hero Camera & Landscape Depth Scrub
  useGSAP(
    () => {
      if (reducedMotion || !heroRef.current || !heroBgRef.current) return;

      gsap.to(heroBgRef.current, {
        scale: 1.15,
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        },
      });
    },
    { scope: heroRef, dependencies: [reducedMotion] }
  );

  // GSAP ScrollTrigger 3D Z-Space Depth Stack for Farm Visit Pillars
  useGSAP(
    () => {
      if (reducedMotion || !stageRef.current || window.innerWidth < 900) return;

      const cards = gsap.utils.toArray<HTMLElement>('.visit-3d-card');
      if (cards.length === 0) return;

      gsap.set(cards, {
        transformPerspective: 1400,
        transformOrigin: 'center center',
      });

      // Card 0 starts visible in front; subsequent cards fly up from 3D Z-depth
      cards.forEach((card, i) => {
        if (i > 0) {
          gsap.set(card, {
            opacity: 0,
            z: -420,
            y: 120,
            rotateX: 12,
            scale: 0.84,
          });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${cards.length * 95}%`,
          pin: true,
          scrub: 0.75,
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        const prev = cards[i - 1];
        const stepStart = (i - 1) * 1;

        tl.to(
          prev,
          {
            opacity: 0,
            z: 220,
            y: -90,
            rotateX: -8,
            scale: 1.08,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          stepStart
        ).to(
          card,
          {
            opacity: 1,
            z: 0,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
          },
          stepStart + 0.15
        );
      });
    },
    { scope: stageRef, dependencies: [reducedMotion] }
  );

  return (
    <div>
      {/* 1. 3D Parallax & Floating Leaves Hero */}
      <section ref={heroRef} className="visits-hero">
        <div ref={heroBgRef} className="visits-hero__bg">
          <SafeImage
            src={IMAGES.farmOrchard}
            alt="South Indian organic orchard and pasture farm at golden hour"
            priority
          />
        </div>

        <Suspense fallback={null}>
          <Hero3DScene scrollProgressRef={scrollProgressRef} />
        </Suspense>

        <div className="visits-hero__scrim" aria-hidden="true" />

        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Farm Visits' }]} />
          <span className="eyebrow" style={{ color: 'var(--color-sage)', marginBottom: '0.75rem' }}>
            Experience the Living Farm
          </span>
          <TextReveal
            text="Walk the land with the people who tend it"
            as="h1"
            className="heading-xl"
          />
          <p className="lead" style={{ color: 'rgba(246, 243, 233, 0.88)', marginTop: '1rem' }}>
            Half-day and full-day guided visits across verified Tamil Nadu &amp; South Indian
            orchards, wetlands, tea slopes, and dairy homesteads.
          </p>
        </div>
      </section>

      {/* 2. GSAP 3D Scroll-Driven Pillar Stage */}
      <section ref={stageRef} className="visits-3d-stage" aria-label="Farm Visit Pillars">
        <div className="container visits-3d-stage__inner">
          <div className="visits-3d-stage__header">
            <span className="eyebrow" style={{ color: 'var(--color-sage)' }}>
              Scroll in 3D Depth
            </span>
            <h2 className="heading-lg" style={{ color: '#ffffff', marginTop: '0.5rem' }}>
              Four living rhythms across the land
            </h2>
          </div>

          <div className="visits-3d-deck">
            {FARM_PILLARS.map((pillar) => (
              <article key={pillar.num} className="visit-3d-card">
                <div className="visit-3d-card__media">
                  <SafeImage src={pillar.image} alt={pillar.title} />
                </div>
                <div className="visit-3d-card__body">
                  <span className="eyebrow" style={{ color: 'var(--color-sage)' }}>
                    <Sprout size={14} aria-hidden="true" />
                    {pillar.num} &middot; {pillar.region}
                  </span>
                  <h3 className="heading-lg" style={{ color: '#ffffff', margin: '0.6rem 0 0.85rem' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ margin: 0, color: 'rgba(246, 243, 233, 0.84)', fontSize: '1.05rem', lineHeight: 1.65 }}>
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Curated Farm Visits */}
      <section className="section section--cream">
        <div className="container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Available Farm Visits"
              title="Open for family & small-group enquiries"
            />
          </ScrollReveal>
          <div className="grid-2" style={{ marginTop: '2.5rem' }}>
            {visits.map((exp) => (
              <ExperienceCard key={exp.slug} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Direct Visit Enquiry */}
      <section className="section">
        <div className="container grid-asymmetric" style={{ alignItems: 'center' }}>
          <ClipReveal
            src={IMAGES.harvestBasket}
            alt="Fresh organic farm harvest"
            aspectRatio="4 / 5"
          />
          <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 2.75rem)' }}>
            <EnquiryForm
              enquiryType="farm-visit"
              heading="Plan a Family or Individual Farm Visit"
              subtitle="Tell us your preferred region, date, and group size. We will coordinate directly with a suitable host farm."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
