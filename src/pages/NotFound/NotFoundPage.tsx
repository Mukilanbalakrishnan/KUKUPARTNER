import { Button } from '../../components/common/Button';

export function NotFoundPage() {
  return (
    <section
      className="section"
      style={{
        paddingTop: '10rem',
        paddingBottom: '8rem',
        textAlign: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: '40rem' }}>
        <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
          404 &middot; Trail Not Found
        </span>
        <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
          This path leads off the map
        </h1>
        <p className="lead" style={{ marginInline: 'auto', marginBottom: '2rem' }}>
          The page you are looking for may have moved or is not available. Return to the
          homepage or explore our verified farm experiences.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
          <Button to="/" variant="primary">
            Return Home
          </Button>
          <Button to="/experiences" variant="outline">
            Explore Experiences
          </Button>
        </div>
      </div>
    </section>
  );
}
