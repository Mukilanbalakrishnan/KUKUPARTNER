import { Building2, Check, Droplets, Leaf, MapPin, ShieldCheck, Sprout, Trees, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getCSRProjectBySlug } from '../../services/api';
import type { CSRProject } from '../../types';

export function CSRDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<CSRProject | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    void getCSRProjectBySlug(slug).then((data) => {
      if (!active) return;
      setProject(data ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '10rem' }}>
        <p className="lead">Loading CSR project…</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container" style={{ paddingBlock: '10rem', textAlign: 'center' }}>
        <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
          CSR Project not found
        </h1>
        <Button to="/csr-projects">Back to CSR Projects</Button>
      </div>
    );
  }

  const objectiveIcons = [Droplets, Sprout, Trees, Users, Leaf];

  return (
    <div className="exp-details-page" style={{ paddingTop: '5.25rem' }}>
      {/* Side-margin animated botanical decorations */}
      <img
        src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--tl"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--tr"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--ml"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--mr"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--bl"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
        alt=""
        aria-hidden="true"
        className="exp-margin-leaf exp-margin-leaf--br"
        loading="lazy"
        decoding="async"
      />

      {/* Mobile-only Nature-Inspired CSR Details (< 768px) */}
      <div className="relative overflow-x-clip px-4 pt-2 pb-12 md:hidden">
        {/* Subtle top-right botanical leaf */}
        <svg
          className="pointer-events-none absolute -top-2 -right-3 z-0 h-24 w-24 opacity-60"
          viewBox="0 0 96 96"
          fill="none"
          aria-hidden="true"
        >
          <path d="M58 62C42 48 38 28 48 10C62 22 66 42 58 62Z" fill="#9AC268" />
          <path d="M62 66C46 66 34 56 32 42C46 42 56 52 62 66Z" fill="#77A344" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[520px]">
          <div className="mb-3 [&_.breadcrumbs]:flex-wrap [&_.breadcrumbs]:gap-y-1 [&_.breadcrumbs]:text-[12px]">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'CSR Projects', to: '/csr-projects' },
                { label: project.title },
              ]}
            />
          </div>

          {/* Category & Verification Badges */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge tone="sage">{project.category}</Badge>
            <Badge tone="cream">
              <ShieldCheck size={13} aria-hidden="true" />
              Reviewed Documentation
            </Badge>
          </div>

          {/* Title + Organic Green Underline */}
          <h1 className="font-serif text-[28px] leading-[1.14] font-medium tracking-tight text-[#103D28]">
            {project.title}
          </h1>
          <svg
            className="mt-2 mb-4 h-3 w-36"
            viewBox="0 0 144 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 8C42 2 96 2 142 7"
              stroke="#6F9A3D"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>

          {/* Compact Sage-Green Location & Organisation Card */}
          <div className="mb-6 flex flex-col gap-2 rounded-2xl border border-[#CFE0B4] bg-[#EDF3DF]/90 p-3.5 text-[13px] text-[#24422D] shadow-xs">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE8C9] text-[#103D28]">
                <MapPin size={13} aria-hidden="true" />
              </span>
              <span className="leading-snug font-medium">
                {project.district}, {project.state}
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DCE8C9] text-[#103D28]">
                <Building2 size={13} aria-hidden="true" />
              </span>
              <span className="leading-snug">
                Implementing Organisation:{' '}
                <strong className="font-semibold text-[#103D28]">
                  {project.implementingOrganisation}
                </strong>
              </span>
            </div>
          </div>

          {/* Organic Project Image with Layered Botanical Frame */}
          <div className="relative mb-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 -rotate-1 rounded-[30px_18px_30px_18px] bg-[#DCE8C9]/70"
            />
            <svg
              className="pointer-events-none absolute -bottom-3 -left-2 z-20 h-10 w-10"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path d="M22 28C12 24 8 14 11 5C19 10 23 19 22 28Z" fill="#6F9A3D" />
              <path d="M20 30C10 30 4 24 3 16C11 17 17 22 20 30Z" fill="#95BF60" />
            </svg>
            <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-[26px_14px_26px_14px] border-2 border-[#FCFBF5] shadow-[0_14px_28px_-12px_rgba(16,61,43,0.28)]">
              <SafeImage
                src={project.coverImage}
                alt={project.title}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Project Overview */}
          <section className="mb-7 rounded-3xl border border-[#DCE6C9]/85 bg-gradient-to-b from-[#FCFDF8] to-[#F4F7EA] p-5 shadow-[0_8px_22px_-12px_rgba(16,61,43,0.12)]">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCE8C9] text-[#103D28]">
                <Sprout size={16} aria-hidden="true" />
              </span>
              <h2 className="font-serif text-[21px] font-medium text-[#103D28]">
                Project Overview
              </h2>
            </div>
            <div className="mb-3 h-[1.5px] w-14 rounded-full bg-[#8DB35B]/70" aria-hidden="true" />
            <p className="m-0 text-[14px] leading-[1.68] text-[#35443A]">{project.summary}</p>
          </section>

          {/* Core Ecological & Community Objectives */}
          <section className="mb-7">
            <h3 className="mb-3.5 font-serif text-[20px] font-medium text-[#103D28]">
              Core Ecological &amp; Community Objectives
            </h3>
            <div className="flex flex-col">
              {project.objectives.map((obj, idx) => {
                const ObjIcon = objectiveIcons[idx % objectiveIcons.length];
                return (
                  <div key={obj} className="relative">
                    <div className="flex items-start gap-3 rounded-[22px_14px_22px_14px] border border-[#DCE6C9]/90 bg-gradient-to-r from-[#FCFDF8] to-[#F1F6E4] p-4 shadow-[0_8px_18px_-12px_rgba(16,61,43,0.14)]">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white bg-[#DCE8C9] text-[#103D28] shadow-xs">
                        <ObjIcon size={16} aria-hidden="true" />
                      </span>
                      <p className="m-0 text-[13.5px] leading-[1.55] text-[#2F3E34]">{obj}</p>
                    </div>
                    {idx < project.objectives.length - 1 && (
                      <div className="flex justify-center py-1" aria-hidden="true">
                        <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                          <path
                            d="M12 1C15 6 9 12 12 17"
                            stroke="#7AA346"
                            strokeWidth="1.5"
                            strokeDasharray="3 3"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Reviewed Project Information (Metrics & Details) */}
          <section className="mb-7 rounded-3xl border border-[#DCE6C9]/85 bg-[#FAF8F0] p-5 shadow-[0_8px_22px_-12px_rgba(16,61,43,0.1)]">
            <h3 className="mb-3.5 font-serif text-[20px] font-medium text-[#103D28]">
              Reviewed Project Information
            </h3>
            <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2">
              {project.reviewedInfo.map((info) => (
                <div
                  key={info.label}
                  className="rounded-2xl border border-[#E2E8D3] bg-white/85 p-3"
                >
                  <dt className="text-[11px] font-semibold tracking-wide text-[#5B6B5F] uppercase">
                    {info.label}
                  </dt>
                  <dd className="m-0 mt-1 text-[13.5px] font-semibold leading-snug text-[#103D28]">
                    {info.value}
                  </dd>
                </div>
              ))}
            </div>
            <p className="mt-3.5 mb-0 rounded-xl bg-[#EDF3DF]/70 px-3 py-2.5 text-[12px] leading-relaxed text-[#46564B]">
              {project.verificationNote}
            </p>
          </section>

          {/* Mobile Enquiry Form */}
          <aside className="rounded-3xl border border-[#DCE6C9]/90 bg-[#FCFBF6] p-5 shadow-[0_10px_26px_-14px_rgba(16,61,43,0.16)]">
            <EnquiryForm
              enquiryType="csr-project"
              referenceTitle={project.title}
              referenceSlug={project.slug}
              heading="Route a CSR Enquiry"
              subtitle="Our team connects institutional CSR representatives directly with the implementing organisation."
              submitLabel="Submit CSR Enquiry"
            />
          </aside>
        </div>
      </div>

      {/* Desktop & Tablet Layout (100% preserved) */}
      <div className="hidden md:block">
      <section className="container" style={{ paddingBottom: '1.75rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'CSR Projects', to: '/csr-projects' },
            { label: project.title },
          ]}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
          <Badge tone="sage">{project.category}</Badge>
          <Badge tone="cream">
            <ShieldCheck size={14} aria-hidden="true" />
            Reviewed Documentation
          </Badge>
        </div>

        <h1 className="heading-xl" style={{ maxWidth: '20ch', marginBottom: '0.75rem' }}>
          {project.title}
        </h1>
        <p style={{ margin: '0 0 2rem', color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <MapPin size={16} aria-hidden="true" />
          {project.district}, {project.state} &middot; Implementing Organisation:{' '}
          <strong>{project.implementingOrganisation}</strong>
        </p>

        <div className="media-frame" style={{ aspectRatio: '21 / 9', minHeight: '260px', borderRadius: 'var(--radius-lg)' }}>
          <SafeImage src={project.coverImage} alt={project.title} priority />
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container grid-asymmetric" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
                Project Overview
              </h2>
              <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.75 }}>{project.summary}</p>
            </div>

            <div className="card-surface" style={{ padding: '1.75rem' }}>
              <h3 className="heading-sm" style={{ marginBottom: '0.9rem' }}>
                Core Ecological &amp; Community Objectives
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {project.objectives.map((obj) => (
                  <li key={obj} style={{ display: 'flex', gap: '0.6rem' }}>
                    <Check size={17} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface" style={{ padding: '1.75rem', backgroundColor: 'var(--color-cream)' }}>
              <h3 className="heading-sm" style={{ marginBottom: '1rem' }}>
                Reviewed Project Information
              </h3>
              <dl style={{ margin: 0, display: 'grid', gap: '0.85rem' }}>
                {project.reviewedInfo.map((info) => (
                  <div
                    key={info.label}
                    className="dl-row"
                  >
                    <dt style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--color-muted)' }}>
                      {info.label}
                    </dt>
                    <dd style={{ margin: 0, fontSize: '0.94rem' }}>{info.value}</dd>
                  </div>
                ))}
              </dl>
              <p style={{ margin: '1rem 0 0', fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                {project.verificationNote}
              </p>
            </div>
          </div>

          <aside className="card-surface sticky-aside" style={{ padding: '1.5rem' }}>
            <EnquiryForm
              enquiryType="csr-project"
              referenceTitle={project.title}
              referenceSlug={project.slug}
              heading="Route a CSR Enquiry"
              subtitle="Our team connects institutional CSR representatives directly with the implementing organisation."
              submitLabel="Submit CSR Enquiry"
            />
          </aside>
        </div>
      </section>
      </div>
    </div>
  );
}
