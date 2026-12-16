import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Binoculars, Check, FilePenLine, Handshake, Leaf, Sprout, Users } from 'lucide-react';
import { useRef } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { PartnerApplicationForm } from '../../components/forms/PartnerApplicationForm';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Share Your Farm Profile',
    detail: 'Tell us about your land, ecological practices, and the kinds of visitors you enjoy hosting.',
    icon: FilePenLine,
    stone: '/images/onboarding-stone-01.webp',
    desktopShift: '',
    padClass: 'pt-[18%] pb-[20%] pl-[21%] pr-[17%]',
  },
  {
    step: '02',
    title: 'Field Review & Alignment',
    detail: 'Our onboarding team visits or conducts a structured review of safety, sanitation, and seasonal capacity.',
    icon: Binoculars,
    stone: '/images/onboarding-stone-02.webp',
    desktopShift: '',
    padClass: 'pt-[18%] pb-[20%] px-[19%]',
  },
  {
    step: '03',
    title: 'Coordinated Hosting',
    detail: 'You approve every enquiry manually based on your farm calendar — never forced instant bookings.',
    icon: Handshake,
    stone: '/images/onboarding-stone-03.webp',
    desktopShift: '',
    padClass: 'pt-[18%] pb-[20%] pl-[18%] pr-[20%]',
  },
];

export function BecomePartnerPage() {
  const stepsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !stepsRef.current) return;
      gsap.from('.partner-step-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: stepsRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: stepsRef, dependencies: [reducedMotion] }
  );

  return (
    <div>
      {/* Farmer-First Hero */}
      <section
        className="section section--cream flex items-center lg:min-h-[65vh]"
        style={{ paddingTop: '5.5rem', paddingBottom: '2.5rem', overflow: 'hidden' }}
      >
        <div className="container w-full" style={{ maxWidth: '1320px' }}>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Become a Partner' }]} />
          <div className="mt-2 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.52fr_0.48fr] lg:gap-10">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
              <div className="mb-3.5 inline-flex items-center gap-3">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#103D28]">
                  Farmer-First Partnership
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-10 rounded-full bg-[#C9A652]"
                />
              </div>

              <h1
                className="font-serif font-medium text-[#0E3323]"
                style={{
                  fontSize: 'clamp(36px, 3.2vw, 56px)',
                  lineHeight: 1.08,
                  letterSpacing: '-0.015em',
                  margin: 0,
                }}
              >
                Share your stewardship
                <br />
                without losing{' '}
                <span className="relative inline-block whitespace-nowrap">
                  your rhythm
                  <svg
                    viewBox="0 0 260 22"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-2 left-[-2%] h-[14px] w-[104%]"
                  >
                    <path
                      d="M4 13.5C58 6.5 148 3.5 256 9.5"
                      stroke="#8BA455"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                      opacity="0.72"
                    />
                    <path
                      d="M12 16.5C82 10.5 162 8.2 248 13.2"
                      stroke="#6E8A3D"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      opacity="0.58"
                    />
                  </svg>
                </span>
              </h1>

              <p
                className="mt-6 max-w-[490px] text-[15.5px] leading-[1.6] text-[#3E4C42]"
                style={{ marginBottom: 0 }}
              >
                We partner with working organic farms, heritage orchards, agroforestry estates,
                and community seed keepers across India.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-y-4 sm:flex-nowrap">
                {[
                  { icon: Sprout, line1: 'Co-create', line2: 'field experiences.' },
                  { icon: Users, line1: 'Support', line2: 'rural learning.' },
                  { icon: Leaf, line1: 'Build lasting', line2: 'ecological impact.' },
                ].map(({ icon: Icon, line1, line2 }, idx) => (
                  <div
                    key={line1}
                    className={`flex items-center gap-2.5 ${
                      idx > 0
                        ? 'sm:border-l sm:border-[#D9D5C3] sm:pl-4 md:pl-5'
                        : ''
                    } ${idx < 2 ? 'pr-4 md:pr-5' : ''}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1ECD2] text-[#2C5537]">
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
                src="/images/partner-hero-artwork.webp"
                alt="Smiling partner farmer inside a lush coffee and pepper agroforestry plantation framed by a watercolor olive brush circle, golden sun, flying birds, Western Ghats mountains, terraced fields, coconut palms, and a farmhouse"
                className="h-auto w-full max-w-[640px] select-none object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits & Eligibility */}
      <section className="py-12 md:py-16">
        <div className="mx-auto w-[88%] max-w-[1440px]">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
            {/* Left Card: Why Host with Us */}
            <div className="relative flex h-full flex-col rounded-[28px] border border-[#EAE5D8] bg-[#FCFBF6] shadow-[0_14px_38px_-14px_rgba(32,48,36,0.12)]">
              {/* Clipped Background + Bottom Landscape */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                <img
                  src="/images/partner/host-landscape-bottom.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[34%] w-full select-none object-cover object-bottom"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)',
                    maskImage:
                      'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)',
                  }}
                />
              </div>

              {/* Overhanging Top-Right Cacao Branch */}
              <img
                src="/images/partner/host-cacao-branch.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-7 z-20 hidden w-[180px] select-none object-contain sm:block lg:w-[215px]"
              />

              {/* Card Content */}
              <div className="relative z-10 flex h-full flex-col p-8 pb-32 sm:p-9 sm:pb-36 lg:p-10 lg:pb-40">
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 42% 38%, #E7F0CE 0%, #EFF5DC 68%, rgba(239,245,220,0.45) 100%)',
                    }}
                  >
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      aria-hidden="true"
                      className="h-9 w-9 text-[#214C20]"
                    >
                      <path
                        d="M24 23V13"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M24 18C24 13.8 20.4 10.6 15.5 10.6C15.5 15.2 18.8 18 24 18Z"
                        fill="#A9C96E"
                        fillOpacity="0.45"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M24 16C24 11.8 27.6 8.8 32.5 8.8C32.5 13.4 29.2 16 24 16Z"
                        fill="#A9C96E"
                        fillOpacity="0.45"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11 31.5C13.8 29.2 17.5 28.5 21 29.4L26.2 30.8C27.5 31.1 28.2 32.2 27.8 33.4C27.4 34.4 26.2 34.9 24.8 34.6L20.5 33.7"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11 34.5L17.4 37.8C19.8 39 22.8 39.2 25.5 38.2L35.4 34.3C36.9 33.7 37.5 32.1 36.8 30.8C36 29.5 34.4 29 32.9 29.6L27.6 31.8"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div className="pr-14 sm:pr-28">
                    <h2
                      className="font-serif font-medium text-[#0E3323]"
                      style={{
                        fontSize: 'clamp(1.85rem, 2.5vw, 2.25rem)',
                        lineHeight: 1.12,
                        margin: 0,
                      }}
                    >
                      Why Host with Us
                    </h2>
                    <svg
                      viewBox="0 0 180 12"
                      fill="none"
                      aria-hidden="true"
                      className="mt-1.5 h-[10px] w-[150px] sm:w-[175px]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 7.5C48 3.2 114 3 177 6.8"
                        stroke="#8FA959"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                    </svg>
                  </div>
                </div>

                <ul className="m-0 flex list-none flex-col p-0">
                  {[
                    'Full control over your calendar — every visit is coordinated manually',
                    'Private exact farm coordinates stay hidden until booking confirmation',
                    'Pre-screened families, schools, and teams aligned with ecological respect',
                    'Transparent, fair host compensation without commercial resort pressure',
                  ].map((b, i, arr) => (
                    <li
                      key={b}
                      className={`flex items-start gap-3.5 py-3.5 text-[17px] leading-[1.58] text-[#1D2A22] lg:text-[18px] ${
                        i < arr.length - 1 ? 'border-b border-[#EAE5D8]' : ''
                      }`}
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E8F0D2] text-[#214C20]">
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Card: Eligibility & Readiness */}
            <div className="relative flex h-full flex-col rounded-[28px] border border-[#DCE6CC] bg-[#EEF4E1] shadow-[0_14px_38px_-14px_rgba(32,48,36,0.12)]">
              {/* Clipped Background + Palm Silhouettes + Bottom Landscape */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
                <img
                  src="/images/partner/eligibility-palm-bg.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute -right-6 top-6 w-[210px] select-none object-contain opacity-65 sm:w-[250px]"
                />
                <img
                  src="/images/partner/eligibility-landscape-bottom.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[34%] w-full select-none object-cover object-bottom"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)',
                    maskImage:
                      'linear-gradient(to bottom, transparent 0%, black 28%, black 100%)',
                  }}
                />
              </div>

              {/* Overhanging Bottom-Right Coffee Branch */}
              <img
                src="/images/partner/eligibility-coffee-branch.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-3 z-20 hidden w-[165px] select-none object-contain sm:block lg:w-[200px]"
              />

              {/* Card Content */}
              <div className="relative z-10 flex h-full flex-col p-8 pb-32 sm:p-9 sm:pb-36 lg:p-10 lg:pb-40">
                <div className="mb-6 flex items-center gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle at 42% 38%, #DFEBC5 0%, #E7F0D3 70%, rgba(231,240,211,0.45) 100%)',
                    }}
                  >
                    <svg
                      viewBox="0 0 48 48"
                      fill="none"
                      aria-hidden="true"
                      className="h-9 w-9 text-[#214C20]"
                    >
                      <path
                        d="M19 30.5L15.8 40L21 37.2L23 41L24 31.8"
                        fill="#A9C96E"
                        fillOpacity="0.4"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M29 30.5L32.2 40L27 37.2L25 41L24 31.8"
                        fill="#A9C96E"
                        fillOpacity="0.4"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M24 8.5L27.4 10.6L31.4 10.4L33.1 14L36.5 16.1L36.1 20.1L37.8 23.7L35.4 26.8L35 30.8L31.2 32.1L28.8 35.2L24.8 34.4L21.2 35.2L18.8 32.1L15 30.8L14.6 26.8L12.2 23.7L13.9 20.1L13.5 16.1L16.9 14L18.6 10.4L22.6 10.6L24 8.5Z"
                        fill="#E8F2D1"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M19.5 22.5L22.6 25.6L28.8 19.4"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h2
                      className="font-serif font-medium text-[#0E3323]"
                      style={{
                        fontSize: 'clamp(1.85rem, 2.5vw, 2.25rem)',
                        lineHeight: 1.12,
                        margin: 0,
                      }}
                    >
                      Eligibility &amp; Readiness
                    </h2>
                    <svg
                      viewBox="0 0 210 12"
                      fill="none"
                      aria-hidden="true"
                      className="mt-1.5 h-[10px] w-[170px] sm:w-[205px]"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M3 7.5C56 3.2 132 3 207 6.8"
                        stroke="#8FA959"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        opacity="0.72"
                      />
                    </svg>
                  </div>
                </div>

                <ul className="m-0 flex list-none flex-col p-0 sm:pr-10">
                  {[
                    'Active agricultural, agroforestry, dairy, or ecological conservation practice',
                    'Safe walking paths, clean drinking water, and hygienic visitor restrooms',
                    'Willingness to host small-group educational walks or seasonal workshops',
                    'Commitment to chemical-free or low-impact land stewardship',
                  ].map((e, i, arr) => (
                    <li
                      key={e}
                      className={`flex items-start gap-3.5 py-3.5 text-[17px] leading-[1.58] text-[#1D2A22] lg:text-[18px] ${
                        i < arr.length - 1 ? 'border-b border-[#DCE5CC]' : ''
                      }`}
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#DCE9C4] text-[#214C20]">
                        <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Onboarding Steps */}
      <section
        className="section--cream overflow-hidden"
        style={{ padding: '40px 0' }}
        ref={stepsRef}
      >
        <div className="mx-auto w-[92%] max-w-[1440px]">
          {/* Centered Eyebrow + Heading */}
          <div className="mb-6 text-center">
            <div className="mb-2 inline-flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-9 rounded-full bg-[#C9A652]"
              />
              <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#183828]">
                Onboarding
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-9 rounded-full bg-[#C9A652]"
              />
            </div>
            <h2
              className="font-serif font-medium text-[#0E3323]"
              style={{
                fontSize: 'clamp(2.1rem, 3vw, 2.6rem)',
                lineHeight: 1.12,
                margin: 0,
              }}
            >
              Three transparent steps to join
            </h2>
          </div>

          {/* Isolated Composition Container */}
          <div className="relative isolate mx-auto w-full max-w-[1440px]">
            {/* Mobile-only top-left botanical corner accent */}
            <img
              src="/images/botanical/climbing-vine.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 -left-4 z-0 h-[120px] w-[90px] select-none object-contain opacity-85 mix-blend-multiply md:hidden"
            />

            {/* Row 1: Three Stone Cards + Dotted Connectors */}
            <div className="relative">
              {/* Layer 2: Dotted Curved Connecting Paths (Desktop) */}
              <svg
                viewBox="0 0 1200 120"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[28%] z-[2] hidden h-[90px] w-full select-none lg:block"
                preserveAspectRatio="none"
              >
                <path
                  d="M368 64C390 22 412 22 434 62"
                  stroke="#4F6B36"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="2 8"
                  opacity="0.72"
                />
                <path
                  d="M766 64C788 22 810 22 832 62"
                  stroke="#4F6B36"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="2 8"
                  opacity="0.72"
                />
              </svg>

              {/* Three Equal-Width Stone Cards */}
              <div className="grid grid-cols-1 items-end gap-0 md:grid-cols-3 md:gap-5 lg:gap-8">
                {ONBOARDING_STEPS.map((s, idx) => {
                  const Icon = s.icon;
                  const reverseCurve = idx % 2 === 1;
                  return (
                    <div key={s.step} className="contents md:block">
                      <article
                        className="partner-step-card relative flex min-h-[260px] w-full items-center justify-center sm:min-h-[275px] md:h-[275px] lg:h-[305px]"
                      >
                        {/* Layer 1: Stone Background Image */}
                        <img
                          src={s.stone}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-[1] !h-full !w-full select-none object-fill"
                        />

                        {/* Mobile-only leaf-shaped step badge (01, 02, 03) at upper-left */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[11%] left-[12%] z-[5] flex items-center justify-center drop-shadow-sm md:hidden"
                        >
                          <svg viewBox="0 0 64 38" className="h-[34px] w-[58px]">
                            <defs>
                              <linearGradient id={`stoneLeaf-${s.step}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#7EAA35" />
                                <stop offset="100%" stopColor="#43701D" />
                              </linearGradient>
                            </defs>
                            <path
                              d="M6,32 C10,10 34,2 60,4 C56,26 36,36 6,32 Z"
                              fill={`url(#stoneLeaf-${s.step})`}
                            />
                            <text
                              x="33"
                              y="24"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="14"
                              fontWeight="700"
                              fontFamily="var(--font-serif)"
                            >
                              {s.step}
                            </text>
                          </svg>
                        </div>

                        {/* Mobile-only subtle watercolor bottom hill inside stone */}
                        <svg
                          viewBox="0 0 260 56"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute right-[10%] bottom-[9%] left-[10%] z-[2] h-[44px] w-[80%] opacity-65 md:hidden"
                        >
                          <path
                            d={
                              idx === 1
                                ? 'M0,56 L0,38 C55,22 115,44 175,26 C215,14 240,28 260,36 L260,56 Z'
                                : 'M0,56 L0,42 C60,28 130,40 195,20 C225,10 245,22 260,28 L260,56 Z'
                            }
                            fill="#B8CE8F"
                            fillOpacity="0.65"
                          />
                          <path
                            d="M120,56 C165,36 215,28 260,40 L260,56 Z"
                            fill="#79A343"
                            fillOpacity="0.55"
                          />
                        </svg>

                        {/* Layer 4: Readable Content Inside Stone Safe Area */}
                        <div
                          className={`relative z-[4] flex h-full w-full flex-col justify-center max-md:items-center max-md:!px-[18%] max-md:py-7 max-md:text-center md:text-left ${s.padClass}`}
                        >
                          {/* Mobile-only circular light-green icon badge */}
                          <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#8EB452]/40 bg-gradient-to-br from-[#EDF6D5] to-[#D8E9B3] text-[#2B5921] shadow-sm md:hidden">
                            <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                          </span>

                          {/* Desktop-only step + icon row */}
                          <div className="mb-2.5 hidden items-center gap-2.5 md:flex">
                            <span className="font-serif text-[24px] font-semibold leading-none text-[#2A5323]">
                              {s.step}
                            </span>
                            <Icon
                              size={24}
                              strokeWidth={1.75}
                              className="shrink-0 text-[#416B27]"
                              aria-hidden="true"
                            />
                          </div>

                          <h3 className="mb-1.5 font-serif text-[20px] font-semibold leading-[1.2] text-[#0E3323] md:text-[18px] lg:text-[22px]">
                            {s.title}
                          </h3>
                          <p className="m-0 text-[13.5px] leading-[1.48] text-[#2F3E33] md:text-[13px] lg:text-[14.5px]">
                            {s.detail}
                          </p>
                        </div>
                      </article>

                      {/* Mobile-only S-shaped green vine connector between cards */}
                      {idx < ONBOARDING_STEPS.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none relative z-[3] -my-2 flex h-[56px] w-full items-center justify-center select-none md:hidden"
                        >
                          <svg
                            viewBox="0 0 260 64"
                            fill="none"
                            className="h-full w-[240px] overflow-visible"
                          >
                            {/* Thin solid vine curve + dashed trail */}
                            <path
                              d={
                                reverseCurve
                                  ? 'M78,0 C74,26 186,38 182,64'
                                  : 'M182,0 C186,26 74,38 78,64'
                              }
                              stroke="#5E8B32"
                              strokeWidth="1.5"
                              opacity="0.7"
                            />
                            <path
                              d={
                                reverseCurve
                                  ? 'M88,0 C84,26 196,38 192,64'
                                  : 'M172,0 C176,26 64,38 68,64'
                              }
                              stroke="#4E7827"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeDasharray="4 6"
                              opacity="0.88"
                            />
                            {/* Small botanical leaves along connector */}
                            <ellipse
                              cx={reverseCurve ? 170 : 90}
                              cy="36"
                              rx="7"
                              ry="3.2"
                              fill="#739E42"
                              transform={reverseCurve ? 'rotate(-28 170 36)' : 'rotate(28 90 36)'}
                            />
                            <ellipse
                              cx={reverseCurve ? 96 : 164}
                              cy="24"
                              rx="6"
                              ry="2.8"
                              fill="#8EB856"
                              transform={reverseCurve ? 'rotate(26 96 24)' : 'rotate(-26 164 24)'}
                            />
                          </svg>
                          {/* Circular green badge with white downward chevron */}
                          <span className="absolute flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FAF8F1] bg-[#4E7827] text-white shadow-md">
                            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M4 6l4 4 4-4" />
                            </svg>
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile-only soft watercolor agricultural landscape at section bottom */}
            <svg
              viewBox="0 0 420 54"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none mt-4 block h-[46px] w-full select-none opacity-80 md:hidden"
            >
              <path
                d="M0,54 L0,30 C85,12 165,34 255,18 C325,6 375,20 420,14 L420,54 Z"
                fill="#DCE8C9"
              />
              <path
                d="M0,54 L0,40 C110,24 220,44 330,28 C375,22 400,28 420,32 L420,54 Z"
                fill="#BFD49A"
                fillOpacity="0.7"
              />
            </svg>

            {/* Row 2 (Layer 3): Separate Low-Profile Continuous Forest Log Base */}
            <div className="pointer-events-none relative z-[3] -mt-[18px] hidden w-full select-none md:block lg:-mt-[22px]">
              <img
                src="/images/onboarding-forest-base-v2.webp"
                alt=""
                aria-hidden="true"
                className="block h-[72px] w-full object-cover object-bottom lg:h-[92px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-8 pb-14 md:py-12 md:pb-16 page-footer-blend" style={{ paddingTop: '28px' }}>
        <div className="mx-auto w-[88%] max-w-[1440px]">
          <div className="overflow-hidden rounded-[28px] border border-[#EAE5D8] bg-[#FCFBF6] shadow-[0_14px_38px_-14px_rgba(32,48,36,0.12)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-[0.26fr_0.74fr]">
              {/* Left Organic Brushstroke Landscape (Desktop) + Balanced Mobile Decorative Header */}
              <div className="relative flex items-center justify-between overflow-hidden bg-gradient-to-r from-[#FCFBF6] via-[#F4F7EC] to-[#E9F0DA] pt-3 pb-1 lg:justify-start lg:bg-none lg:py-3">
                <img
                  src="/images/partner-application-landscape.webp"
                  alt="Sunlit terraced agricultural fields with coconut palms and misty mountains"
                  className="pointer-events-none relative z-[2] h-[175px] w-auto select-none object-contain object-left sm:h-[210px] lg:h-[96%] lg:w-full lg:max-h-[560px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none relative z-[1] flex flex-1 flex-col items-end justify-center pr-5 text-right lg:hidden"
                >
                  <img
                    src="/images/botanical/small-leaf-branch.webp"
                    alt=""
                    className="mb-1 h-[84px] w-[96px] -rotate-12 object-contain opacity-85 mix-blend-multiply sm:h-[104px] sm:w-[116px]"
                  />
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#2A6242] uppercase">
                    Host Onboarding
                  </span>
                  <span className="mt-0.5 font-serif text-[16px] font-medium text-[#103D28] sm:text-[18px]">
                    Join our living farms
                  </span>
                </div>
              </div>

              {/* Right Application Form */}
              <div className="p-6 sm:p-8 lg:py-9 lg:pl-4 lg:pr-11">
                <h2
                  className="font-serif font-medium text-[#0E3323]"
                  style={{
                    fontSize: 'clamp(1.9rem, 2.5vw, 2.25rem)',
                    lineHeight: 1.12,
                    margin: 0,
                  }}
                >
                  Partner Farm Application
                </h2>
                <p className="mb-5 mt-1.5 text-[14.5px] leading-[1.5] text-[#566458] sm:text-[15.5px]">
                  Submit your details below. Our field team reviews every application personally.
                </p>
                <PartnerApplicationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
