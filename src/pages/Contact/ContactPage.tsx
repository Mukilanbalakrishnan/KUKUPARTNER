import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Clock, Mail, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { BotanicalFoliage } from '../../components/common/BotanicalFoliage';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { useFoliageSway } from '../../hooks/useFoliageSway';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP);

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
  const pageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useFoliageSway(pageRef);

  useGSAP(
    () => {
      if (reducedMotion || !pageRef.current) return;
      gsap.from('.js-contact-card', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    },
    { scope: pageRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={pageRef} className="relative overflow-hidden bg-[#F8F7EF] pt-[5.25rem] pb-14 lg:pb-20">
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

      <section className="relative z-10 pt-2 pb-10 lg:pb-12 page-footer-blend">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

          <div className="mt-4 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            {/* Left: Coordination Desk */}
            <div>
              <span className="mb-2.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#2A6242] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#477A45]" aria-hidden="true" />
                <span>Coordination Desk</span>
                <span className="h-[1px] w-10 bg-[#477A45]/35" aria-hidden="true" />
              </span>

              <div className="relative inline-block">
                <h1
                  className="font-serif font-semibold text-[#103D2B]"
                  style={{
                    fontSize: 'clamp(2.35rem, 3.8vw, 3.25rem)',
                    lineHeight: 1.06,
                    margin: '0 0 1rem',
                  }}
                >
                  Speak with our
                  <br />
                  <em className="italic text-[#2E6F40]">field team</em>
                </h1>
                <img
                  src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 bottom-2 hidden w-14 opacity-80 sm:block"
                />
              </div>

              <p className="mb-7 max-w-[30rem] text-[0.98rem] leading-[1.6] text-[#55665B]">
                Whether you are planning a family farm day, a school cohort, a corporate retreat,
                or a CSR field visit, we respond within 24–48 hours.
              </p>

              <div className="grid gap-3.5">
                {COORDINATION_CARDS.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="js-contact-card card-surface flex items-center gap-4 rounded-full border border-[#103D2B]/10 border-l-4 border-l-[#8DB654] bg-white/95 px-5 py-3.5 shadow-[0_10px_26px_-14px_rgba(16,61,43,0.14)]"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDF2B5] text-[#103D2B]">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <div className="text-[0.9rem] font-bold text-[#103D2B]">{label}</div>
                      <div className="text-[0.92rem] text-[#55665B]">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Farm landscape beneath left contact cards only */}
              <div
                className="pointer-events-none relative mt-6 h-[175px] w-full overflow-hidden rounded-[24px] select-none"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 92% 88% at 50% 60%, #000 58%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 92% 88% at 50% 60%, #000 58%, transparent 100%)',
                }}
                aria-hidden="true"
              >
                <img
                  src="/assets/testimonials/testimonials-farmland-panorama.webp"
                  alt=""
                  className="h-full w-full object-cover object-bottom opacity-90"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            {/* Right: Enquiry Form */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#103D2B]/10 bg-white p-6 shadow-[0_20px_50px_-18px_rgba(16,61,43,0.18)] sm:p-8">
              <img
                src="/leaf/Watercolor%20Green%20Leaf%20Branch-3.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 w-20 opacity-45"
              />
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
