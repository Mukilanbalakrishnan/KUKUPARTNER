import { Breadcrumbs } from '../../components/common/Breadcrumbs';

interface PolicyContent {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

const POLICIES: Record<'privacy' | 'terms' | 'cancellation' | 'safety', PolicyContent> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an enquiry or partner application, we collect your name, email address, phone number, and visit preferences solely to coordinate your request with the relevant farm partner or implementing organisation.',
      },
      {
        heading: 'How Information Is Shared',
        body: 'Enquiry details are shared only with the specific host farm or organisation you enquire about. We do not sell or rent visitor contact details to third parties.',
      },
      {
        heading: 'Host Farm Location Privacy',
        body: 'Public farm profiles display district and region information only. Exact rural gate directions are shared privately after booking confirmation.',
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Enquiry-Led Coordination',
        body: 'Our platform operates as an enquiry-led discovery and coordination service. Submitting an enquiry does not constitute an instant or guaranteed reservation until confirmed in writing by our coordination team.',
      },
      {
        heading: 'Indicative Pricing',
        body: 'Prices displayed on experience and stay pages are indicative. Final quotations depend on group size, seasonal schedules, and specific itinerary requirements.',
      },
      {
        heading: 'Respectful Conduct on Working Farms',
        body: 'Visitors agree to follow host guidelines regarding livestock boundaries, plastic-free premises, quiet hours, and photography consent.',
      },
    ],
  },
  cancellation: {
    title: 'Cancellation and Refund Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Day Visits & Workshops',
        body: 'Rescheduling or cancellation requests received at least 48 hours before a confirmed day visit or workshop are eligible for a full adjustment or refund as specified in your confirmation quotation.',
      },
      {
        heading: 'Farm Stays',
        body: 'Farm stay cancellations communicated 7 or more days prior to confirmed check-in are eligible for a full refund or date shift, subject to host calendar availability.',
      },
      {
        heading: 'Weather & Agricultural Contingencies',
        body: 'In the event of severe weather or unavoidable agricultural emergencies, we coordinate alternative dates or full refunds without penalty.',
      },
    ],
  },
  safety: {
    title: 'Safety Policy',
    updated: 'December 2026',
    sections: [
      {
        heading: 'Working Farm Awareness',
        body: 'Partner farms are active agricultural environments with uneven terrain, natural water bodies, and livestock. Visitors are briefed on safe walking routes upon arrival.',
      },
      {
        heading: 'Child & Student Supervision',
        body: 'Children under 12 must remain accompanied by a parent, guardian, or faculty supervisor near ponds, tools, and cattle enclosures.',
      },
      {
        heading: 'First Aid & Sanitation',
        body: 'All verified partner farms maintain basic first-aid supplies, clean drinking water, and hygienic restroom facilities.',
      },
    ],
  },
};

export function PoliciesPage({
  type,
}: {
  type: 'privacy' | 'terms' | 'cancellation' | 'safety';
}) {
  const policy = POLICIES[type];

  return (
    <div style={{ paddingTop: '5.25rem' }}>
      <section className="section" style={{ paddingTop: '0.75rem' }}>
        <div className="container" style={{ maxWidth: '50rem' }}>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Policies' },
              { label: policy.title },
            ]}
          />
          <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>
            Platform Governance
          </span>
          <h1 className="heading-xl" style={{ marginBottom: '0.5rem' }}>
            {policy.title}
          </h1>
          <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', marginBottom: '2.5rem' }}>
            Last reviewed: {policy.updated}
          </p>

          <div style={{ display: 'grid', gap: '1.75rem' }}>
            {policy.sections.map((sec) => (
              <section key={sec.heading} className="card-surface" style={{ padding: '1.75rem' }}>
                <h2 className="heading-sm" style={{ marginBottom: '0.6rem' }}>
                  {sec.heading}
                </h2>
                <p style={{ margin: 0, color: 'var(--color-text)', lineHeight: 1.7 }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
