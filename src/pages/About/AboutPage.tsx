import { Compass, Leaf, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';
import { SafeImage } from '../../components/common/SafeImage';
import { SectionHeading } from '../../components/common/SectionHeading';
import { IMAGES } from '../../data/mockData';

export function AboutPage() {
  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section style={{ paddingTop: '0.5rem', paddingBottom: '2.25rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & How It Works' }]} />
          <div className="grid-asymmetric" style={{ marginTop: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                About Our Platform
              </span>
              <h1 className="heading-xl" style={{ marginBottom: '1.25rem' }}>
                Connecting urban curiosity with living agricultural stewardship
              </h1>
              <p className="lead">
                We are an enquiry-led farm experiences and agriculture impact platform. We
                exist to make authentic farm visits, stays, workshops, and rural CSR discovery
                accessible without commercializing working farmland.
              </p>
            </div>
            <div className="rounded-3xl overflow-hidden aspect-[4/3]">
              <SafeImage
                src={IMAGES.forestMist}
                alt="Morning mist over forested agricultural valley"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading
            eyebrow="Trust & Verification"
            title="Our operating principles"
          />
          <div className="grid-3" style={{ marginTop: '2.5rem' }}>
            <div className="card-surface" style={{ padding: '1.75rem' }}>
              <ShieldCheck size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
              <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                Field-Reviewed Profiles
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                We clearly distinguish Field-Verified Partners, Reviewed Host Farms, and
                Documented Impact Partners — never inventing ratings or badges.
              </p>
            </div>

            <div className="card-surface" style={{ padding: '1.75rem' }}>
              <Compass size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
              <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                Manual Availability
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                Farms are living ecosystems, not hotel inventories. Every enquiry is confirmed
                directly with the host before you travel.
              </p>
            </div>

            <div className="card-surface" style={{ padding: '1.75rem' }}>
              <Leaf size={22} color="var(--color-leaf)" style={{ marginBottom: '0.75rem' }} aria-hidden="true" />
              <h2 className="heading-sm" style={{ marginBottom: '0.5rem' }}>
                Host Privacy Protected
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                Public listings show district and region only. Exact gate coordinates are shared
                strictly after booking confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '46rem' }}>
          <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
            Ready to plan a visit or collaboration?
          </h2>
          <p className="lead" style={{ marginInline: 'auto', marginBottom: '2rem' }}>
            Explore open experiences or reach out to our coordination team directly.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
            <Button to="/experiences" variant="primary">
              Explore Experiences
            </Button>
            <Button to="/contact" variant="outline">
              Contact Coordination Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
