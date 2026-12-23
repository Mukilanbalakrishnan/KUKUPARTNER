import { Check, Clock, Globe, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getWorkshopBySlug } from '../../services/api';
import type { Workshop } from '../../types';

export function WorkshopDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [workshop, setWorkshop] = useState<Workshop | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    void getWorkshopBySlug(slug).then((data) => {
      if (!active) return;
      setWorkshop(data ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '10rem' }}>
        <p className="lead">Loading workshop…</p>
      </div>
    );
  }

  if (!workshop) {
    return (
      <div className="container" style={{ paddingBlock: '10rem', textAlign: 'center' }}>
        <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
          Workshop not found
        </h1>
        <Button to="/workshops">Back to Workshops</Button>
      </div>
    );
  }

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

      <section className="container" style={{ paddingBottom: '1.75rem', position: 'relative', zIndex: 1 }}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Workshops', to: '/workshops' },
            { label: workshop.title },
          ]}
        />

        <div className="grid-asymmetric" style={{ alignItems: 'center' }}>
          <div>
            <Badge tone="sage">{workshop.topic}</Badge>
            <h1 className="heading-xl" style={{ marginBlock: '1rem' }}>
              {workshop.title}
            </h1>
            <p className="lead" style={{ marginBottom: '1rem' }}>
              {workshop.summary}
            </p>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-muted)' }}>
              Hosted at{' '}
              <Link to={`/farms/${workshop.farmSlug}`} style={{ textDecoration: 'underline', color: 'var(--color-forest)', fontWeight: 600 }}>
                {workshop.farmName}
              </Link>{' '}
              &middot; {workshop.district}
            </p>
          </div>
          <div className="media-frame" style={{ aspectRatio: '4 / 3', borderRadius: 'var(--radius-lg)' }}>
            <SafeImage src={workshop.coverImage} alt={workshop.title} priority />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container grid-asymmetric" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="card-surface" style={{ padding: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>DURATION</div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Clock size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {workshop.duration}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>LANGUAGE</div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Globe size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {workshop.language}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>CAPACITY</div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Users size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {workshop.capacity}
                </div>
              </div>
            </div>

            <div className="card-surface" style={{ padding: '1.75rem' }}>
              <h2 className="heading-md" style={{ marginBottom: '0.9rem', fontSize: '1.55rem' }}>
                Learning Outcomes
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {workshop.learningOutcomes.map((out) => (
                  <li key={out} style={{ display: 'flex', gap: '0.6rem' }}>
                    <Check size={17} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid-2">
              <div className="card-surface" style={{ padding: '1.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '0.65rem' }}>
                  Facilitator
                </h3>
                <p style={{ margin: '0 0 0.4rem', fontWeight: 700 }}>{workshop.facilitator}</p>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                  {workshop.facilitatorBio}
                </p>
              </div>
              <div className="card-surface" style={{ padding: '1.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '0.65rem' }}>
                  Materials Included
                </h3>
                <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem', fontSize: '0.92rem' }}>
                  {workshop.materialsIncluded.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="card-surface sticky-aside" style={{ padding: '1.5rem' }}>
            <div style={{ paddingBottom: '1rem', marginBottom: '1.25rem', borderBottom: '1px solid var(--color-border)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                Indicative Programme Fee
              </div>
              <div className="heading-md tabular-nums" style={{ color: 'var(--color-forest)', marginTop: '0.25rem', fontSize: '1.4rem' }}>
                {workshop.indicativeFee}
              </div>
            </div>
            <EnquiryForm
              enquiryType="workshop"
              referenceTitle={workshop.title}
              referenceSlug={workshop.slug}
              heading="Register Interest"
            />
          </aside>
        </div>
      </section>
    </div>
  );
}
