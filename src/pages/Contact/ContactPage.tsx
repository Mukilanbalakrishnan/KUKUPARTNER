import { Clock, Mail, MapPin } from 'lucide-react';
import { BotanicalFoliage } from '../../components/common/BotanicalFoliage';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';

const COORDINATION_CARDS = [
  {
    icon: Mail,
    label: 'Email Coordination',
    value: 'hello@farmexperiences.example',
  },
  {
    icon: Clock,
    label: 'Coordination Hours',
    value: 'Monday to Saturday, 9:00 AM – 6:00 PM IST',
  },
  {
    icon: MapPin,
    label: 'Base',
    value: 'Indiranagar District, Bengaluru, Karnataka',
  },
] as const;

export function ContactPage() {
  return (
    <div className="relative overflow-hidden bg-[#F8F7EF] pt-[5.25rem] pb-14 lg:pb-18">
      {/* Subtle outer botanical accents */}
      <div
        className="pointer-events-none absolute top-14 -left-10 z-0 hidden w-[150px] opacity-65 xl:block"
        aria-hidden="true"
      >
        <BotanicalFoliage variant="foreground-blur" />
      </div>
      <div
        className="pointer-events-none absolute right-[-2.5rem] bottom-8 z-0 hidden w-[165px] -rotate-110 opacity-75 xl:block"
        aria-hidden="true"
      >
        <BotanicalFoliage variant="corner-sprig" />
      </div>

      <section className="relative z-10 pt-2 pb-14 lg:pb-16 page-footer-blend">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="mt-4 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* Left: Coordination Desk */}
            <div>
              <span className="mb-2.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#2A6242] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#477A45]" aria-hidden="true" />
                Coordination Desk
              </span>
              <h1
                className="font-serif font-semibold text-[#103D2B]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.6vw, 3.15rem)',
                  lineHeight: 1.08,
                  margin: '0 0 1rem',
                }}
              >
                Speak with our field team
              </h1>
              <p className="mb-7 max-w-[30rem] text-[0.98rem] leading-[1.6] text-[#55665B]">
                Whether you are planning a family farm day, a school cohort, a corporate retreat,
                or a CSR field visit, we respond within 24–48 hours.
              </p>

              <div className="grid gap-3.5">
                {COORDINATION_CARDS.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-[18px] border border-[#103D2B]/10 bg-white/95 px-5 py-4 shadow-[0_10px_26px_-14px_rgba(16,61,43,0.12)]"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCE8C9]/75 text-[#103D2B]">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[0.9rem] font-bold text-[#103D2B]">{label}</div>
                      <div className="text-[0.92rem] text-[#55665B]">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="rounded-[24px] border border-[#103D2B]/10 bg-white p-6 shadow-[0_18px_42px_-18px_rgba(16,61,43,0.14)] sm:p-8">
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
