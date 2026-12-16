import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Leaf, MapPin, ShieldCheck, Sprout, Users } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TextReveal } from '../../components/animations/TextReveal';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { ModernSelect } from '../../components/common/ModernSelect';
import { SafeImage } from '../../components/common/SafeImage';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { getCSRProjects } from '../../services/api';
import type { CSRProject } from '../../types';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PROJECT_STATS: Record<string, { icon: typeof Sprout; value: string; label: string }[]> = {
  'palakkad-watershed-agroforestry-corridor': [
    { icon: Sprout, value: '180 ha', label: 'Land Restored' },
    { icon: Users, value: '12+', label: 'Farmer Groups' },
  ],
  'cauvery-heritage-seed-network': [
    { icon: Sprout, value: '65', label: 'Women-led Groups' },
    { icon: Leaf, value: '18+', label: 'Traditional Varieties' },
  ],
};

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
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: 'scale(1.06)',
            opacity: 0.56,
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
      <section className="relative overflow-hidden bg-[#F8F7F0] px-5 pt-10 pb-12 sm:px-8 lg:pt-12 lg:pb-14 page-footer-blend">
        {/* Top-left & top-right botanical foliage tucked in outer gutters */}
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-4 -left-10 z-0 hidden h-[160px] w-[115px] rotate-12 select-none object-contain opacity-65 mix-blend-multiply xl:block"
        />
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -right-6 z-0 hidden h-[135px] w-[145px] -rotate-12 select-none object-contain opacity-75 mix-blend-multiply xl:block"
        />

        <div className="relative z-[1] mx-auto max-w-[1260px]">
          {/* Header & Filters in a single horizontal row */}
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="mb-1.5 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                REVIEWED INITIATIVES
              </p>
              <h2 className="font-serif text-[32px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[40px]">
                Active rural impact collaborations
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#525e54]">
                Field-driven projects that restore ecosystems, strengthen farmer
                communities, and build climate-resilient rural landscapes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="min-w-[180px] [&_button]:!rounded-full [&_button]:!bg-white [&_button]:!shadow-sm">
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
              <div className="min-w-[160px] [&_button]:!rounded-full [&_button]:!bg-white [&_button]:!shadow-sm">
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

          {/* Two horizontal project cards side by side */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            {filtered.map((proj) => {
              const stats = PROJECT_STATS[proj.slug] ?? [
                { icon: Sprout, value: proj.district, label: 'Focus District' },
                { icon: Users, value: proj.state, label: 'State' },
              ];
              return (
                <article
                  key={proj.slug}
                  className="flex flex-col gap-4 rounded-[22px] border border-[#1B241D]/8 bg-[#FFFEF8] p-4 shadow-[0_14px_34px_-14px_rgba(16,61,40,0.14)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-16px_rgba(16,61,40,0.18)] md:min-h-[370px] md:flex-row"
                >
                  {/* Left 40% image */}
                  <Link
                    to={`/csr-projects/${proj.slug}`}
                    className="relative block min-h-[240px] w-full shrink-0 self-stretch overflow-hidden rounded-[16px] bg-[#103D28] md:min-h-[340px] md:w-[40%]"
                  >
                    <SafeImage
                      src={proj.coverImage}
                      alt={proj.title}
                      className="absolute inset-0 !h-full !w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </Link>

                  {/* Right 60% info */}
                  <div className="flex flex-1 flex-col justify-between p-1 md:p-2">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCF2CE] px-3 py-1 text-[11.5px] font-bold text-[#103D28]">
                          <Leaf size={12} aria-hidden="true" />
                          <span>{proj.category}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#2C5E2E]">
                          <ShieldCheck size={14} aria-hidden="true" />
                          <span>Documented Project</span>
                        </span>
                      </div>

                      <h3 className="font-serif text-[25px] leading-[1.18] font-semibold text-[#103D28] sm:text-[28px]">
                        <Link
                          to={`/csr-projects/${proj.slug}`}
                          className="transition hover:underline"
                        >
                          {proj.title}
                        </Link>
                      </h3>

                      <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#525e54]">
                        <MapPin size={13} className="shrink-0 text-[#103D28]" aria-hidden="true" />
                        <span>
                          {proj.district}, {proj.state} · {proj.implementingOrganisation}
                        </span>
                      </p>

                      <p className="mt-3 text-[13.5px] leading-relaxed text-[#3B473E]">
                        {proj.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#1B241D]/10 pt-4">
                      {/* Two impact statistics */}
                      <div className="mb-4 grid grid-cols-2 gap-4">
                        {stats.map((st, i) => {
                          const Icon = st.icon;
                          return (
                            <div
                              key={st.label}
                              className={`flex items-center gap-2.5 ${
                                i > 0 ? 'border-l border-[#1B241D]/10 pl-4' : ''
                              }`}
                            >
                              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3A7D3B]/30 bg-[#F4F8EC] text-[#103D28]">
                                <Icon size={17} aria-hidden="true" />
                              </span>
                              <div className="leading-tight">
                                <p className="text-[18px] font-bold text-[#103D28] tabular-nums">
                                  {st.value}
                                </p>
                                <p className="text-[11px] font-medium text-[#525e54]">
                                  {st.label}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <Link
                        to={`/csr-projects/${proj.slug}`}
                        style={{ backgroundColor: '#103D28', color: '#F8F7EF' }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[11.5px] font-bold tracking-wider uppercase shadow-sm transition hover:brightness-110"
                      >
                        <span>View Project &amp; Route Enquiry</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
