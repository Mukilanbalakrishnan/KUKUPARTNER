import { Calendar, Check, Clock, MapPin, ShieldCheck, Users, XCircle } from 'lucide-react';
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
    <div style={{ paddingTop: '5.25rem' }}>
      <section className="container" style={{ paddingBottom: '1.75rem' }}>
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
              <h2 className="heading-md" style={{ marginBottom: '1rem' }}>
                Flow of the Experience
              </h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {experience.itinerary.map((step) => (
                  <div
                    key={step.time + step.activity}
                    className="card-surface itinerary-row"
                    style={{ padding: '1.15rem 1.35rem' }}
                  >
                    <span className="tabular-nums" style={{ fontWeight: 700, color: 'var(--color-leaf)', fontSize: '0.9rem' }}>
                      {step.time}
                    </span>
                    <div>
                      <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 700 }}>
                        {step.activity}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid-2">
              <div className="card-surface" style={{ padding: '1.5rem' }}>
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

              <div className="card-surface" style={{ padding: '1.5rem' }}>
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

            {/* Policies */}
            <div className="card-surface" style={{ padding: '1.5rem', backgroundColor: 'var(--color-cream)' }}>
              <h3 className="heading-sm" style={{ marginBottom: '0.65rem' }}>
                Suitable Audience &amp; Policies
              </h3>
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.9rem', fontWeight: 600 }}>
                Ideal for: {experience.suitableAudience.join(' · ')}
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.45rem', fontSize: '0.9rem', color: 'var(--color-muted)' }}>
                {experience.policies.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sticky Enquiry Panel */}
          <aside
            className="card-surface sticky-aside"
            style={{ padding: '1.5rem' }}
          >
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
              <div className="heading-md tabular-nums" style={{ color: 'var(--color-forest)', marginTop: '0.25rem' }}>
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
      </section>
    </div>
  );
}
