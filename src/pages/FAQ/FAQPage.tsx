import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { Button } from '../../components/common/Button';

const FAQ_GROUPS = [
  {
    category: 'Enquiries & Booking',
    items: [
      {
        q: 'Why can’t I book a farm visit or stay instantly online?',
        a: 'Working farms follow real agricultural calendars, seasonal harvests, and weather conditions. Every enquiry is checked manually with the host family so your visit is genuinely welcomed and uncrowded.',
      },
      {
        q: 'Do I need to create an account to submit an enquiry?',
        a: 'No. Guest enquiries are fully supported across all experiences, stays, workshops, and institutional forms.',
      },
      {
        q: 'When do I receive exact farm directions?',
        a: 'To protect host privacy, public pages list only the district and region. Exact gate directions and host contact details are shared once your booking is confirmed.',
      },
    ],
  },
  {
    category: 'Farm Stays & Visits',
    items: [
      {
        q: 'Are meals included in farm stays?',
        a: 'Yes, most farm stays include home-cooked seasonal meals sourced from the farm kitchen. Exact meal inclusions are listed on each stay page.',
      },
      {
        q: 'What should visitors wear on a farm walk?',
        a: 'Comfortable breathable clothing, closed-toe walking shoes, sun protection, and monsoon rain gear between June and September.',
      },
    ],
  },
  {
    category: 'Schools, Corporate & CSR',
    items: [
      {
        q: 'How far in advance should schools or corporate groups enquire?',
        a: 'We recommend at least 10–14 days prior notice for institutional and corporate groups so facilitators and meal arrangements can be coordinated.',
      },
      {
        q: 'Does the platform collect CSR donations?',
        a: 'No. We provide discovery and enquiry routing to documented rural collectives. All CSR funding or partnership agreements happen directly with the implementing organisation.',
      },
    ],
  },
];

export function FAQPage() {
  const [openKey, setOpenKey] = useState<string | null>('Enquiries & Booking-0');

  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section className="section" style={{ paddingTop: '0.75rem' }}>
        <div className="container" style={{ maxWidth: '56rem' }}>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]} />
          <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
            Questions &amp; Clarity
          </span>
          <h1 className="heading-xl" style={{ marginBottom: '1rem' }}>
            Frequently Asked Questions
          </h1>
          <p className="lead" style={{ marginBottom: '3rem' }}>
            Everything you need to know about enquiry-led farm visits, manual stay
            confirmations, institutional cohorts, and partner hosting.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {FAQ_GROUPS.map((group) => (
              <div key={group.category}>
                <h2 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                  {group.category}
                </h2>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  {group.items.map((item, idx) => {
                    const key = `${group.category}-${idx}`;
                    const isOpen = openKey === key;
                    return (
                      <div key={key} className="card-surface" style={{ overflow: 'hidden' }}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenKey(isOpen ? null : key)}
                          style={{
                            width: '100%',
                            padding: '1.25rem 1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            background: 'none',
                            border: 'none',
                            textAlign: 'left',
                            fontWeight: 600,
                            fontSize: '1rem',
                          }}
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.2s ease',
                            }}
                          />
                        </button>
                        {isOpen ? (
                          <div
                            style={{
                              padding: '0 1.5rem 1.25rem',
                              color: 'var(--color-muted)',
                              fontSize: '0.95rem',
                              lineHeight: 1.65,
                            }}
                          >
                            {item.a}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div
            className="card-surface"
            style={{
              marginTop: '3.5rem',
              padding: '2rem',
              backgroundColor: 'var(--color-cream)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div>
              <h2 className="heading-sm" style={{ marginBottom: '0.25rem' }}>
                Still have a question?
              </h2>
              <p style={{ margin: 0, color: 'var(--color-muted)', fontSize: '0.94rem' }}>
                Write directly to our coordination desk.
              </p>
            </div>
            <Button to="/contact" variant="primary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
