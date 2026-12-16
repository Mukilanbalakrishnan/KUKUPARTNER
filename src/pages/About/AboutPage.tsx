import {
  Binoculars,
  Calendar,
  Compass,
  Handshake,
  Leaf,
  Mountain,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';

export function AboutPage() {
  return (
    <div style={{ paddingTop: '5.25rem' }}>
      {/* Hero Section */}
      <section className="py-4 md:py-6">
        <div className="mx-auto w-[88%] max-w-[1440px]">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & How It Works' }]} />
          <div className="mt-3 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <div className="mb-3 inline-flex items-center gap-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#183828]">
                  About Our Platform
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-9 rounded-full bg-[#C9A652]"
                />
              </div>

              <h1
                className="font-serif font-medium text-[#0E3323]"
                style={{
                  fontSize: 'clamp(2.25rem, 3.6vw, 3.45rem)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.015em',
                  margin: 0,
                }}
              >
                Connecting urban curiosity
                <br />
                with living{' '}
                <span className="relative inline-block">
                  agricultural
                  <svg
                    viewBox="0 0 260 18"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1.5 left-[-2%] h-[11px] w-[104%]"
                  >
                    <path
                      d="M4 11C62 5 152 3.5 256 8.5"
                      stroke="#7C9A46"
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.72"
                    />
                  </svg>
                </span>
                <br />
                stewardship
              </h1>

              <p className="mt-5 max-w-[520px] text-[15.5px] leading-[1.6] text-[#3E4C42]">
                We are an enquiry-led farm experiences and agriculture impact platform. We
                exist to make authentic farm visits, stays, workshops, and rural CSR discovery
                accessible without commercializing working farmland.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-y-3 sm:flex-nowrap">
                {[
                  { icon: Leaf, line1: 'Authentic', line2: 'Farm Experiences' },
                  { icon: Users, line1: 'Meaningful', line2: 'Rural Learning' },
                  { icon: Sprout, line1: 'Real', line2: 'Ecological Impact' },
                ].map(({ icon: Icon, line1, line2 }, idx) => (
                  <div
                    key={line1}
                    className={`flex items-center gap-2.5 ${
                      idx > 0 ? 'sm:border-l sm:border-[#D9D5C3] sm:pl-4 md:pl-5' : ''
                    } ${idx < 2 ? 'pr-4 md:pr-5' : ''}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDF2DA] text-[#285324]">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-medium leading-[1.28] text-[#1D3526]">
                      {line1}
                      <br />
                      {line2}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Artwork */}
            <div className="flex items-center justify-center lg:justify-end">
              <img
                src="/images/about-hero-landscape.webp"
                alt="Golden sunrise over misty Western Ghats mountains, green paddy fields, coconut palms, and a traditional South Indian farmhouse inside a painted brushstroke silhouette"
                className="h-auto w-full max-w-[660px] select-none object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-8 md:py-12">
        <div className="mx-auto w-[88%] max-w-[1440px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left Collage Artwork */}
            <div className="order-2 flex items-center justify-center lg:order-1 lg:justify-start">
              <img
                src="/images/about-story-collage.webp"
                alt="Overlapping Polaroid prints showing a farmer explaining coffee plants to a visitor and sunlit terraced agricultural hills with botanical leaf accents"
                className="h-auto w-full max-w-[580px] select-none object-contain"
              />
            </div>

            {/* Right Content */}
            <div className="order-1 flex flex-col justify-center lg:order-2">
              <div className="mb-2.5 inline-flex items-center gap-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#183828]">
                  Our Story
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-9 rounded-full bg-[#C9A652]"
                />
              </div>

              <h2
                className="font-serif font-medium text-[#0E3323]"
                style={{
                  fontSize: 'clamp(1.95rem, 2.8vw, 2.55rem)',
                  lineHeight: 1.12,
                  margin: 0,
                }}
              >
                Enabling meaningful
                <br />
                farm connections
              </h2>

              <p className="mt-4 max-w-[520px] text-[15px] leading-[1.62] text-[#3E4C42] sm:text-[15.5px]">
                Return to Nature was created to bridge the growing interest in nature-based,
                learning-rich experiences with the realities of working farms. We partner with
                farmers, orchardists, agroforestry estates, and community stewards who wish to
                share their land, knowledge, and practices — in their own time and on their own
                terms.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-y-3 sm:flex-nowrap">
                {[
                  { icon: Handshake, line1: 'Farmer-first', line2: 'approach' },
                  { icon: Sprout, line1: 'Respect for', line2: 'farm rhythms' },
                  { icon: Mountain, line1: 'Long-term', line2: 'community value' },
                ].map(({ icon: Icon, line1, line2 }, idx) => (
                  <div
                    key={line1}
                    className={`flex items-center gap-2.5 ${
                      idx > 0 ? 'sm:border-l sm:border-[#D9D5C3] sm:pl-4 md:pl-5' : ''
                    } ${idx < 2 ? 'pr-4 md:pr-5' : ''}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDF2DA] text-[#285324]">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="text-[12.5px] font-medium leading-[1.28] text-[#1D3526]">
                      {line1}
                      <br />
                      {line2}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Verification Section */}
      <section className="section--cream relative overflow-hidden py-10 md:py-12">
        <img
          src="/images/about-principles-landscape.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none object-cover object-center opacity-85"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)',
          }}
        />
        <div className="relative z-10 mx-auto w-[88%] max-w-[1440px]">
          <div className="mb-6">
            <div className="mb-2 inline-flex items-center gap-3">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#183828]">
                Trust &amp; Verification
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-9 rounded-full bg-[#C9A652]"
              />
            </div>
            <h2
              className="font-serif font-medium text-[#0E3323]"
              style={{
                fontSize: 'clamp(1.9rem, 2.6vw, 2.35rem)',
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              Our operating principles
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
            {[
              {
                icon: ShieldCheck,
                title: 'Field-Reviewed Profiles',
                desc: 'We clearly distinguish Field-Verified Partners, Reviewed Host Farms, and Documented Impact Partners — never inventing ratings or badges.',
              },
              {
                icon: Compass,
                title: 'Manual Availability',
                desc: 'Farms are living ecosystems, not hotel inventories. Every enquiry is confirmed directly with the host before you travel.',
              },
              {
                icon: Leaf,
                title: 'Host Privacy Protected',
                desc: 'Public listings show district and region only. Exact gate coordinates are shared strictly after booking confirmation.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[18px] border border-[#E6E2D5] bg-[#FCFBF6]/95 p-6 shadow-[0_10px_28px_-14px_rgba(24,44,28,0.12)] backdrop-blur-[1px] lg:p-7"
              >
                <Icon
                  size={26}
                  strokeWidth={1.75}
                  className="mb-3.5 text-[#3B6A2A]"
                  aria-hidden="true"
                />
                <h3 className="mb-2 font-serif text-[1.35rem] font-semibold leading-[1.2] text-[#0E3323]">
                  {title}
                </h3>
                <p className="m-0 text-[0.94rem] leading-[1.58] text-[#3F4E43]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative overflow-hidden py-12 md:py-14">
        <img
          src="/images/about-journey-landscape.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-full w-full select-none object-cover object-bottom opacity-95"
        />
        <div className="relative z-10 mx-auto w-[88%] max-w-[1440px]">
          <div className="mb-8 text-center md:mb-10">
            <div className="mb-2 inline-flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-8 rounded-full bg-[#C9A652]"
              />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#183828]">
                How It Works
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-8 rounded-full bg-[#C9A652]"
              />
            </div>
            <h2
              className="pl-5 font-serif font-medium text-[#0E3323] md:pl-0"
              style={{
                fontSize: 'clamp(1.9rem, 2.7vw, 2.4rem)',
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              A simple, transparent journey
            </h2>

            {/* Mobile botanical leaf divider */}
            <div className="mt-3 flex items-center justify-center gap-3 md:hidden" aria-hidden="true">
              <span className="h-[1px] w-14 bg-[#8BA86B]/55" />
              <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                <path d="M12 14C12 14 7 9 3 6C7 5 11 7 12 14Z" fill="#6F9A3D" />
                <path d="M12 14C12 14 16 7 21 4C19 9 15 12 12 14Z" fill="#4E7B2A" />
                <path d="M12 14C12 9 12 4 13 1" stroke="#3F6722" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="h-[1px] w-14 bg-[#8BA86B]/55" />
            </div>
          </div>

          {/* Mobile-only top-left corner botanical leaves */}
          <div
            className="pointer-events-none absolute -top-2 -left-2 z-0 w-24 opacity-85 md:hidden"
            aria-hidden="true"
          >
            <img
              src="/images/botanical/climbing-vine.webp"
              alt=""
              className="h-auto w-full object-contain drop-shadow-sm"
            />
          </div>

          <div className="relative mx-auto max-w-[920px] pb-6 md:pb-8">
            {/* Curved Dotted Connecting Paths with Arrowheads (Desktop) */}
            <svg
              viewBox="0 0 920 90"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1 z-0 hidden h-[82px] w-full select-none md:block"
              preserveAspectRatio="none"
            >
              <path
                d="M214 48C272 16 332 16 392 48"
                stroke="#6C8547"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 7"
                opacity="0.78"
              />
              <path
                d="M384 42L394 49L382 52"
                stroke="#6C8547"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.78"
              />
              <path
                d="M528 48C588 16 648 16 706 48"
                stroke="#6C8547"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="2 7"
                opacity="0.78"
              />
              <path
                d="M698 42L708 49L696 52"
                stroke="#6C8547"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.78"
              />
            </svg>

            {/* Mobile-only organic botanical journey timeline */}
            <div className="relative z-10 flex flex-col items-center pt-2 pb-16 md:hidden">
              {[
                {
                  badge: '01',
                  title: 'Explore',
                  desc: 'Discover farm experiences across regions.',
                  icon: Binoculars,
                  cardShape: 'rounded-[36px_44px_38px_48px/38px_36px_46px_40px]',
                },
                {
                  badge: '02',
                  title: 'Enquire',
                  desc: 'Share your interest and preferred dates.',
                  icon: Calendar,
                  cardShape: 'rounded-[42px_34px_46px_36px/36px_44px_34px_42px]',
                },
                {
                  badge: '03',
                  title: 'Connect & Visit',
                  desc: 'Confirm directly with the host and experience farm life.',
                  icon: Sprout,
                  cardShape: 'rounded-[38px_46px_34px_44px/44px_38px_42px_36px]',
                },
              ].map(({ badge, title, desc, icon: Icon, cardShape }, idx) => (
                <div key={badge} className="relative w-full max-w-[360px]">
                  <div className="relative pl-5">
                    {/* Botanical leaves behind circular icon */}
                    <svg
                      className="pointer-events-none absolute -top-5 -left-2 z-0 h-20 w-20"
                      viewBox="0 0 80 80"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M36 42C22 36 14 22 18 8C29 15 37 28 36 42Z" fill="#77A344" opacity="0.88" />
                      <path d="M34 45C19 46 6 38 2 24C14 25 27 32 34 45Z" fill="#92BD5C" opacity="0.82" />
                      <path d="M35 48C23 55 11 54 3 45C15 41 26 42 35 48Z" fill="#648E34" opacity="0.78" />
                    </svg>

                    {/* Organic cream-to-sage horizontal card */}
                    <div
                      className={`relative z-10 flex items-center gap-4 border border-[#DCE6C9]/80 bg-gradient-to-r from-[#FCFDF7] via-[#F7FAEE] to-[#EEF4DF] px-4 py-4 shadow-[0_12px_28px_-14px_rgba(16,61,43,0.18)] ${cardShape}`}
                    >
                      {/* Green leaf-shaped step number badge */}
                      <div
                        className="absolute -top-3 left-24 z-20 flex h-6 min-w-[46px] items-center justify-center rounded-[14px_2px_14px_2px] bg-gradient-to-r from-[#5D8C32] to-[#79A647] px-2.5 text-[11px] font-bold tracking-wider text-white shadow-sm"
                        aria-hidden="true"
                      >
                        {badge}
                      </div>

                      {/* Large circular icon container on left */}
                      <div className="relative z-10 flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border-[3px] border-white bg-gradient-to-br from-[#F4F9E6] to-[#DDECC0] shadow-[0_6px_16px_rgba(62,102,38,0.16)] ring-1 ring-[#9DC16B]/55">
                        <Icon className="h-7 w-7 text-[#2A5A22]" strokeWidth={1.75} />
                      </div>

                      {/* Step title and description on right */}
                      <div className="min-w-0 flex-1 text-left">
                        <h3 className="font-serif text-[20px] leading-tight font-semibold text-[#0E3323]">
                          {title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-snug text-[#46554B]">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Curved dashed SVG connector with downward arrow badge & leaf */}
                  {idx < 2 && (
                    <div className="relative mx-auto -my-1 h-14 w-full max-w-[260px]" aria-hidden="true">
                      <svg
                        className="h-full w-full overflow-visible"
                        viewBox="0 0 260 56"
                        fill="none"
                        preserveAspectRatio="none"
                      >
                        {idx === 0 ? (
                          <path
                            d="M42 2 C46 34, 198 18, 206 54"
                            stroke="#6F9440"
                            strokeWidth="1.75"
                            strokeDasharray="5 5"
                            strokeLinecap="round"
                          />
                        ) : (
                          <path
                            d="M206 2 C198 34, 48 18, 42 54"
                            stroke="#6F9440"
                            strokeWidth="1.75"
                            strokeDasharray="5 5"
                            strokeLinecap="round"
                          />
                        )}
                      </svg>

                      {/* Small decorative leaf along path */}
                      <svg
                        className={`pointer-events-none absolute top-2 h-5 w-6 ${
                          idx === 0 ? 'left-[28%]' : 'right-[24%] -scale-x-100'
                        }`}
                        viewBox="0 0 24 20"
                        fill="none"
                      >
                        <path d="M12 18C10 11 13 4 21 2C20 10 16 15 12 18Z" fill="#77A344" />
                        <path d="M12 18C7 14 3 10 2 5C7 6 10 10 12 18Z" fill="#95BF60" />
                      </svg>

                      {/* Circular green downward chevron badge */}
                      <div className="absolute top-1/2 left-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF8F0] bg-[#648E34] text-white shadow-sm">
                        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 4.5L6 8L9.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              ))}

              {/* Subtle bottom watercolor agricultural landscape for mobile */}
              <div className="pointer-events-none absolute inset-x-0 -bottom-6 z-0 overflow-hidden opacity-85" aria-hidden="true">
                <svg className="h-24 w-full" viewBox="0 0 430 96" fill="none" preserveAspectRatio="none">
                  <path d="M0 54C70 36 140 42 215 58C290 74 360 32 430 48V96H0V54Z" fill="#DCE8C8" opacity="0.65" />
                  <path d="M0 68C90 52 175 76 260 60C335 46 390 58 430 66V96H0V68Z" fill="#B9D195" opacity="0.7" />
                  <path d="M0 78C110 66 210 88 310 72C370 62 405 70 430 76V96H0V78Z" fill="#8DB35B" opacity="0.55" />
                </svg>
              </div>
            </div>

            <div className="relative z-10 hidden grid-cols-1 gap-8 md:grid md:grid-cols-3 md:gap-6">
              {[
                {
                  num: '1. Explore',
                  desc: 'Discover farm experiences across regions.',
                  icon: Binoculars,
                  shape: 'rounded-[56%_44%_48%_52%/46%_56%_44%_54%]',
                },
                {
                  num: '2. Enquire',
                  desc: 'Share your interest and preferred dates.',
                  icon: Calendar,
                  shape: 'rounded-[46%_54%_52%_48%/54%_46%_54%_46%]',
                },
                {
                  num: '3. Connect & Visit',
                  desc: 'Confirm directly with the host and experience farm life.',
                  icon: Sprout,
                  shape: 'rounded-[52%_48%_44%_56%/48%_52%_48%_52%]',
                },
              ].map(({ num, desc, icon: Icon, shape }) => (
                <div key={num} className="flex flex-col items-center px-3 text-center">
                  <div
                    className={`mb-4 flex h-[84px] w-[84px] items-center justify-center ${shape}`}
                    style={{
                      background:
                        'radial-gradient(circle at 42% 38%, #E4EFC8 0%, #EFF5DC 70%, rgba(239,245,220,0.45) 100%)',
                    }}
                  >
                    <Icon
                      size={32}
                      strokeWidth={1.7}
                      className="text-[#2D5B24]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mb-1.5 font-serif text-[1.25rem] font-semibold leading-[1.2] text-[#0E3323]">
                    {num}
                  </h3>
                  <p className="m-0 max-w-[220px] text-[0.92rem] leading-[1.48] text-[#3F4E43]">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="pb-12 pt-4 md:pb-16 md:pt-6 page-footer-blend">
        <div className="mx-auto w-[88%] max-w-[1440px]">
          <div className="relative overflow-hidden rounded-[24px] border border-[#EAE5D8] bg-[#FAF8F1] px-6 py-10 text-center shadow-[0_12px_32px_-16px_rgba(24,44,28,0.12)] sm:px-10 sm:py-12">
            <img
              src="/images/about-cta-landscape.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 !h-full !w-full select-none object-cover object-center"
            />
            <div className="relative z-10 mx-auto max-w-[40rem] lg:translate-x-[72px]">
              <h2
                className="font-serif font-medium text-[#0E3323]"
                style={{
                  fontSize: 'clamp(1.75rem, 2.5vw, 2.25rem)',
                  lineHeight: 1.15,
                  margin: 0,
                }}
              >
                Ready to plan a visit or collaboration?
              </h2>
              <p className="mx-auto mb-6 mt-2.5 text-[15px] leading-[1.55] text-[#435247] sm:text-[15.5px]">
                Explore open experiences or reach out to our coordination team directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/experiences"
                  className="inline-flex h-[46px] items-center justify-center rounded-full bg-[#133E24] px-7 text-[12.5px] font-semibold uppercase tracking-[0.08em] !text-white transition-colors hover:bg-[#0D2E1A] hover:!text-white focus-visible:!text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#133E24] active:bg-[#092112] active:!text-white"
                >
                  Explore Experiences
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-[46px] items-center justify-center rounded-full border border-[#C9CCBE] bg-[#FCFBF6]/90 px-7 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1A3525] transition-colors hover:border-[#133E24] hover:bg-white"
                >
                  Contact Coordination Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
