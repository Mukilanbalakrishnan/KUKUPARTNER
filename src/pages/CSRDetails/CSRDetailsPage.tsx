import { Check, MapPin, ShieldCheck } from 'lucide-react';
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

  return (
    <div style={{ paddingTop: '5.25rem' }}>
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
  );
}
