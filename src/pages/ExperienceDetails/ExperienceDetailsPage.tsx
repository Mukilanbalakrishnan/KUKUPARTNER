import { Calendar, Check, Clock, Leaf, MapPin, ShieldCheck, Sprout, Users, Utensils, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getExperienceBySlug } from '../../services/api';
import type { Experience } from '../../types';

export function ExperienceDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    void getExperienceBySlug(slug).then((data) => {
      if (!active) return;
      setExperience(data ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '10rem' }}>
        <p className="lead">Loading experience details…</p>
      </div>
    );
  }

  if (!experience) {
    return (
      <div className="container" style={{ paddingBlock: '10rem', textAlign: 'center' }}>
        <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
          Experience not found
        </h1>
        <Button to="/experiences">Back to Explore</Button>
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
            { label: 'Explore', to: '/experiences' },
            { label: experience.title },
          ]}
        />

        <div className="grid-asymmetric" style={{ alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              <Badge tone="sage">{experience.farmType}</Badge>
              <Badge tone="cream">
                <ShieldCheck size={14} aria-hidden="true" />
                {experience.verificationLevel}
              </Badge>
            </div>
            <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
              {experience.title}
            </h1>
            <p className="lead" style={{ marginBottom: '1.25rem' }}>
              {experience.summary}
            </p>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-muted)' }}>
              Hosted by{' '}
              <Link
                to={`/farms/${experience.farmSlug}`}
                style={{ fontWeight: 700, color: 'var(--color-forest)', textDecoration: 'underline' }}
              >
                {experience.farmName}
              </Link>{' '}
              &middot; {experience.district}
            </p>
          </div>

          <div className="media-frame" style={{ aspectRatio: '4 / 3', borderRadius: 'var(--radius-lg)' }}>
            <SafeImage src={experience.coverImage} alt={experience.title} priority />
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container grid-asymmetric" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
            {/* Key Facts */}
            <div
              className="card-surface"
              style={{
                padding: '1.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>
                  DURATION
                </div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Clock size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {experience.duration}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>
                  CAPACITY
                </div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Users size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {experience.capacity}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>
                  SEASONALITY
                </div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <Calendar size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {experience.seasonality}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontWeight: 600 }}>
                  LOCATION
                </div>
                <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
                  <MapPin size={15} color="var(--color-leaf)" aria-hidden="true" />
                  {experience.district}
                </div>
              </div>
            </div>

            {/* Itinerary */}
            <div>
              <h2 className="heading-md" style={{ marginBottom: '1.15rem' }}>
                Flow of the Experience
              </h2>
              <div className="exp-timeline">
                {experience.itinerary.map((step, idx) => {
                  const stepImg =
                    experience.gallery?.[idx % (experience.gallery?.length || 1)];
                  const StepIcon = [Clock, Leaf, Sprout, Utensils][idx % 4];
                  return (
                    <div key={step.time + step.activity} className="exp-timeline-item">
                      <div className="exp-timeline-rail" aria-hidden="true">
                        <span className="exp-timeline-node">
                          <StepIcon size={15} strokeWidth={2.2} />
                        </span>
                      </div>
                      <div className="exp-timeline-card">
                        <div className="exp-timeline-body">
                          <span className="exp-timeline-time tabular-nums">{step.time}</span>
                          <div>
                            <h3 className="exp-timeline-title">{step.activity}</h3>
                            <p className="exp-timeline-desc">{step.detail}</p>
                          </div>
                        </div>
                        {stepImg && (
                          <div className="exp-timeline-media">
                            <SafeImage
                              src={stepImg}
                              alt={step.activity}
                              className="exp-timeline-img"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid-2">
              <div className="card-surface exp-inc-card">
                <h3 className="heading-sm" style={{ marginBottom: '0.85rem' }}>
                  What is Included
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem' }}>
                  {experience.inclusions.map((inc) => (
                    <li key={inc} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                      <Check size={16} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-surface exp-exc-card">
                <h3 className="heading-sm" style={{ marginBottom: '0.85rem' }}>
                  Not Included
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem' }}>
                  {experience.exclusions.map((exc) => (
                    <li key={exc} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                      <XCircle size={16} style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Enquiry Panel */}
          <aside
            className="card-surface sticky-aside exp-enquiry-aside"
            style={{ padding: '1.5rem' }}
          >
            <img
              src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
              alt=""
              aria-hidden="true"
              className="exp-aside-leaf"
              loading="lazy"
              decoding="async"
            />
            <div
              style={{
                paddingBottom: '1rem',
                marginBottom: '1.25rem',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                Indicative Pricing
              </div>
              <div className="heading-md tabular-nums" style={{ color: 'var(--color-forest)', marginTop: '0.25rem', fontSize: 'clamp(1.75rem, 2.4vw, 2.15rem)' }}>
                {experience.indicativePrice !== null
                  ? `₹${experience.indicativePrice.toLocaleString('en-IN')}`
                  : 'Custom Quotation'}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>
                {experience.pricingBasis}
              </div>
            </div>

            <EnquiryForm
              enquiryType={
                experience.category === 'group-experiences'
                  ? 'corporate-group'
                  : experience.category === 'education'
                    ? 'school-college'
                    : experience.category === 'workshops'
                      ? 'workshop'
                      : 'farm-visit'
              }
              referenceTitle={experience.title}
              referenceSlug={experience.slug}
              heading="Request Availability"
            />
          </aside>
        </div>

        {/* Full-Width Suitable Audience & Policies */}
        <div className="container" style={{ marginTop: '1.75rem' }}>
          <div className="card-surface exp-audience-panel">
            <div className="exp-audience-left">
              <span className="exp-audience-icon" aria-hidden="true">
                <Users size={20} strokeWidth={2} />
              </span>
              <div>
                <h3 className="heading-sm" style={{ margin: '0 0 0.35rem' }}>
                  Suitable Audience &amp; Policies
                </h3>
                <span className="exp-audience-badge">
                  Ideal for: {experience.suitableAudience.join(' · ')}
                </span>
              </div>
            </div>
            <ul className="exp-audience-policies">
              {experience.policies.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
