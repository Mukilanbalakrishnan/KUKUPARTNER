import { Check, MapPin, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ExperienceCard } from '../../components/cards/ExperienceCard';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { getExperiences, getFarmBySlug } from '../../services/api';
import type { Experience, Farm } from '../../types';

export function FarmProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const [farm, setFarm] = useState<Farm | null>(null);
  const [linked, setLinked] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    let active = true;
    void Promise.all([getFarmBySlug(slug), getExperiences()]).then(([f, exps]) => {
      if (!active) return;
      setFarm(f ?? null);
      setLinked(exps.filter((e) => e.farmSlug === slug));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ paddingBlock: '10rem' }}>
        <p className="lead">Loading farm profile…</p>
      </div>
    );
  }

  if (!farm) {
    return (
      <div className="container" style={{ paddingBlock: '10rem', textAlign: 'center' }}>
        <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
          Farm profile not found
        </h1>
        <Button to="/experiences">Explore All Experiences</Button>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section className="container" style={{ paddingBottom: '2rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Experiences', to: '/experiences' },
            { label: farm.name },
          ]}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
          <Badge tone="forest">{farm.farmType}</Badge>
          <Badge tone="sage">
            <ShieldCheck size={14} aria-hidden="true" />
            {farm.verificationLevel}
          </Badge>
        </div>

        <h1 className="heading-xl" style={{ maxWidth: '18ch', marginBottom: '0.75rem' }}>
          {farm.name}
        </h1>
        <p
          style={{
            margin: '0 0 2rem',
            color: 'var(--color-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontSize: '1rem',
          }}
        >
          <MapPin size={16} aria-hidden="true" />
          {farm.district}, {farm.region} &middot; {farm.seasonality}
        </p>

        <div
          className="media-frame"
          style={{ aspectRatio: '21 / 9', minHeight: '280px', borderRadius: 'var(--radius-lg)' }}
        >
          <SafeImage src={farm.coverImage} alt={farm.name} priority />
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container grid-asymmetric" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: '0.85rem' }}>
                About the Land &amp; Stewards
              </h2>
              <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.75 }}>{farm.introduction}</p>
            </div>

            <div className="grid-2">
              <div className="card-surface" style={{ padding: '1.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '0.85rem' }}>
                  On-Farm Activities
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem' }}>
                  {farm.activities.map((act) => (
                    <li key={act} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                      <Check size={16} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-surface" style={{ padding: '1.5rem' }}>
                <h3 className="heading-sm" style={{ marginBottom: '0.85rem' }}>
                  Visitor Facilities
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.55rem' }}>
                  {farm.facilities.map((fac) => (
                    <li key={fac} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.92rem' }}>
                      <Check size={16} color="var(--color-leaf)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{fac}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h3 className="heading-sm" style={{ marginBottom: '0.75rem' }}>
                Approved Farm Gallery
              </h3>
              <div className="grid-3">
                {farm.gallery.map((img, i) => (
                  <div key={img + i} className="media-frame" style={{ aspectRatio: '4 / 3' }}>
                    <SafeImage src={img} alt={`${farm.name} view ${i + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface" style={{ padding: '1.5rem', backgroundColor: 'var(--color-cream)' }}>
              <h3 className="heading-sm" style={{ marginBottom: '0.75rem' }}>
                Visitor Suitability &amp; Farm Policies
              </h3>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>
                Suitable for: {farm.suitability.join(' · ')}
              </p>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.45rem', fontSize: '0.92rem', color: 'var(--color-muted)' }}>
                {farm.policies.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>

          <aside
            className="card-surface sticky-aside"
            style={{ padding: '1.5rem' }}
          >
            <EnquiryForm
              enquiryType="farm-visit"
              referenceTitle={farm.name}
              referenceSlug={farm.slug}
              heading={`Enquire about ${farm.name}`}
              subtitle={`Indicative range: ${farm.indicativeRange}. Exact gate directions shared after confirmation.`}
            />
          </aside>
        </div>
      </section>

      {linked.length > 0 ? (
        <section className="section section--cream">
          <div className="container">
            <h2 className="heading-md" style={{ marginBottom: '2rem' }}>
              Experiences Hosted at {farm.name}
            </h2>
            <div className="grid-2">
              {linked.map((exp) => (
                <ExperienceCard key={exp.slug} experience={exp} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
