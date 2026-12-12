import { Clock, Mail, MapPin } from 'lucide-react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';

export function ContactPage() {
  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section className="section" style={{ paddingTop: '0.75rem' }}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="grid-asymmetric" style={{ alignItems: 'start', marginTop: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
                Coordination Desk
              </span>
              <h1 className="heading-xl" style={{ marginBottom: '1.25rem' }}>
                Speak with our field team
              </h1>
              <p className="lead" style={{ marginBottom: '2.5rem' }}>
                Whether you are planning a family farm day, a school cohort, a corporate retreat,
                or a CSR field visit, we respond within 24–48 hours.
              </p>

              <div style={{ display: 'grid', gap: '1.25rem' }}>
                <div className="card-surface" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Mail size={18} color="var(--color-leaf)" style={{ marginTop: '3px' }} aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Email Coordination</div>
                    <div style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
                      hello@farmexperiences.example
                    </div>
                  </div>
                </div>

                <div className="card-surface" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Clock size={18} color="var(--color-leaf)" style={{ marginTop: '3px' }} aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Coordination Hours</div>
                    <div style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
                      Monday to Saturday, 9:00 AM – 6:00 PM IST
                    </div>
                  </div>
                </div>

                <div className="card-surface" style={{ padding: '1.25rem 1.5rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <MapPin size={18} color="var(--color-leaf)" style={{ marginTop: '3px' }} aria-hidden="true" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Base</div>
                    <div style={{ color: 'var(--color-muted)', fontSize: '0.95rem' }}>
                      Indiranagar District, Bengaluru, Karnataka
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-surface" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
              <EnquiryForm
                enquiryType="general-contact"
                heading="Send a General Enquiry"
                subtitle="Tell us what you are looking for and our coordination team will follow up."
                submitLabel="Send Message"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
