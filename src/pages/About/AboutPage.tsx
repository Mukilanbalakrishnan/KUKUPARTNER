import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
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
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutPage() {
  const howWorkRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !howWorkRef.current) return;

      gsap.from('.js-how-card', {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        immediateRender: false,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: howWorkRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      const pathEl = howWorkRef.current.querySelector<SVGPathElement>('.js-how-connect-path');
      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: howWorkRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }
    },
    { scope: howWorkRef, dependencies: [reducedMotion] }
  );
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
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8EF] via-[#EFF6E1] to-[#E3F0CD] py-12 md:py-16">
        {/* Top & Bottom Pastel Green SVG Waves */}
        <svg
          className="pointer-events-none absolute top-0 left-0 z-0 h-[90px] w-full opacity-75"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,36 C1120,76 760,12 420,54 C210,78 90,52 0,32 Z" fill="#FAF8EF" />
        </svg>
        <svg
          className="pointer-events-none absolute bottom-0 left-0 z-0 h-[84px] w-full opacity-80"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,48 C340,12 720,72 1080,28 C1260,8 1380,24 1440,36 L1440,84 L0,84 Z" fill="#FAF8EF" />
        </svg>

        {/* Botanical edge clusters */}
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -left-6 z-[1] hidden w-28 opacity-75 sm:block"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-6 -right-6 z-[1] hidden w-32 opacity-75 sm:block"
          loading="lazy"
          decoding="async"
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
            <div className="relative inline-flex items-center gap-3">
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
              <img
                src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none hidden w-11 opacity-85 sm:block"
              />
            </div>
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
                className="card-surface rounded-[20px] border border-[#75943F]/25 bg-[#FCFBF6]/95 p-6 shadow-[0_12px_30px_-14px_rgba(46,111,64,0.18)] backdrop-blur-[1px] lg:p-7"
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
      <section
        ref={howWorkRef}
        className="about-how-section relative overflow-hidden bg-gradient-to-b from-[#FAF8EF] via-[#F7FAEE] to-[#FAF8F1] py-14 md:py-20"
      >
        {/* Top-left hanging vine & bottom-right tropical leaves */}
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          aria-hidden="true"
          className="about-how-leaf about-how-leaf--tl"
          loading="lazy"
          decoding="async"
        />
        <img
          src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
          alt=""
          aria-hidden="true"
          className="about-how-leaf about-how-leaf--br"
          loading="lazy"
          decoding="async"
        />

        {/* Soft green ambient glow & upper-left floating botanical sprig */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 left-[4%] z-0 hidden h-56 w-80 rounded-full bg-[radial-gradient(circle,rgba(154,196,92,0.22)_0%,transparent_72%)] blur-2xl lg:block"
        />
        <img
          src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
          alt=""
          aria-hidden="true"
          className="about-how-leaf about-how-leaf--upper-mid"
          loading="lazy"
          decoding="async"
        />

        {/* Detailed agricultural landscape line-art beneath left content */}
        <svg
          viewBox="0 0 640 210"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-0 z-[1] hidden w-[46%] max-w-[560px] opacity-45 lg:block"
        >
          {/* Distant rolling hills */}
          <path d="M0 126 Q130 82 275 112 T590 104" stroke="#7EA058" strokeWidth="1.2" />
          <path d="M0 148 Q160 112 320 136 T640 126" stroke="#6E924B" strokeWidth="1.35" />
          {/* Crop furrows */}
          <path d="M0 166 Q175 142 365 162 T640 156" stroke="#7B9D56" strokeWidth="1.1" strokeDasharray="6 4" />
          <path d="M0 182 Q195 162 390 180 T640 174" stroke="#7B9D56" strokeWidth="1.1" />
          <path d="M0 198 Q210 180 420 196 T640 190" stroke="#8CAC68" strokeWidth="1" />
          {/* Farmhouse with pitched roof, chimney, door & windows */}
          <path d="M132 138 L132 104 L184 82 L236 104 L236 138 Z" fill="#F6F9EE" fillOpacity="0.65" stroke="#537538" strokeWidth="1.5" />
          <path d="M120 108 L184 78 L248 108" stroke="#4B6C32" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="206" y="78" width="10" height="16" stroke="#537538" strokeWidth="1.3" />
          <rect x="174" y="114" width="20" height="24" rx="2" stroke="#537538" strokeWidth="1.3" />
          <rect x="146" y="112" width="16" height="14" rx="1.5" stroke="#537538" strokeWidth="1.2" />
          <rect x="206" y="112" width="16" height="14" rx="1.5" stroke="#537538" strokeWidth="1.2" />
          {/* Canopy trees & palm accents */}
          <circle cx="72" cy="96" r="24" stroke="#628644" strokeWidth="1.4" />
          <circle cx="54" cy="104" r="14" stroke="#739754" strokeWidth="1.2" />
          <path d="M72 120 V146" stroke="#537538" strokeWidth="1.7" />
          <circle cx="294" cy="108" r="18" stroke="#628644" strokeWidth="1.3" />
          <path d="M294 126 V146" stroke="#537538" strokeWidth="1.5" />
          <path d="M342 138 Q346 112 352 94" stroke="#537538" strokeWidth="1.4" />
          <path d="M352 94 Q336 86 326 94 M352 94 Q366 84 376 92 M352 94 Q344 78 354 74" stroke="#628644" strokeWidth="1.2" strokeLinecap="round" />
        </svg>

        {/* Layered green waves at bottom blending seamlessly into next section */}
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-16 w-full md:h-24"
        >
          <path
            d="M0 54 C240 18, 480 86, 740 48 C1000 10, 1220 72, 1440 36 V110 H0 Z"
            fill="#DCEBC3"
            opacity="0.55"
          />
          <path
            d="M0 72 C280 42, 540 96, 840 62 C1100 34, 1290 78, 1440 58 V110 H0 Z"
            fill="#C7E09E"
            opacity="0.45"
          />
          <path
            d="M0 88 C340 68, 680 104, 1020 82 C1240 68, 1360 88, 1440 80 V110 H0 Z"
            fill="#FAF8F1"
          />
        </svg>

        <div className="relative z-10 mx-auto w-[88%] max-w-[1320px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Intro, Heading, Description & CTA */}
            <div className="text-center lg:col-span-5 lg:text-left">
              <div className="mb-2 inline-flex justify-center lg:justify-start">
                <Sprout size={22} className="text-[#477A45]" aria-hidden="true" />
              </div>
              <div className="mb-2.5 flex items-center justify-center gap-3 lg:justify-start">
                <span aria-hidden="true" className="inline-block h-[1.5px] w-9 rounded-full bg-[#C9A652]" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#183828]">
                  Our Approach
                </span>
                <span aria-hidden="true" className="inline-block h-[1.5px] w-9 rounded-full bg-[#C9A652]" />
              </div>
              <h2
                className="font-serif font-medium text-[#0E3323]"
                style={{
                  fontSize: 'clamp(2.15rem, 3.4vw, 3rem)',
                  lineHeight: 1.08,
                  margin: 0,
                }}
              >
                How We <em className="italic text-[#477A45]">Work</em>
              </h2>
              <p className="mx-auto mt-3.5 max-w-[430px] text-[0.98rem] leading-[1.6] text-[#3F4E43] lg:mx-0">
                A simple, transparent process that turns your interest into a meaningful farm experience.
              </p>
              <div className="mt-6">
                <Link
                  to="/experiences"
                  className="inline-flex h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#1A5328] to-[#10381A] px-7 text-[13.5px] font-semibold !text-white shadow-[0_12px_24px_-10px_rgba(16,56,26,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Our Process</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Column: 3 Vertically Stacked Horizontal Cream Cards */}
            <div className="relative lg:col-span-7">
              {/* Shared SVG S-curve clipPath for right 35% card images */}
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="aboutHowSCurve" clipPathUnits="objectBoundingBox">
                    <path d="M 0.22 0 C 0.04 0.24, 0.28 0.66, 0.02 1 L 1 1 L 1 0 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Single continuous curved green timeline connecting all three icons */}
              <svg
                viewBox="0 0 80 380"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-10 -left-4 z-0 hidden h-[calc(100%-5rem)] w-20 sm:block"
              >
                <path
                  d="M54 14 Q8 190 54 366"
                  stroke="#6FA044"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  className="js-how-connect-path"
                />
                <circle cx="34" cy="98" r="4" fill="#6FA044" className="about-how-dot" />
                <circle cx="31" cy="190" r="4.5" fill="#6FA044" className="about-how-dot about-how-dot--2" />
                <circle cx="34" cy="282" r="4" fill="#6FA044" className="about-how-dot" />
              </svg>

              <div className="relative z-10 flex flex-col gap-5 sm:pl-8">
                {[
                  {
                    title: '1. Explore',
                    desc: 'Discover farm experiences and options that match your interests.',
                    icon: Binoculars,
                    image: '/assets/farm-map/farm-main-tiruppur.webp',
                    alt: 'Green agricultural fields at sunrise',
                  },
                  {
                    title: '2. Enquire',
                    desc: 'Share your interest and preferred dates with us.',
                    icon: Calendar,
                    image: '/photos/image3.webp',
                    alt: 'Planning farm visit schedule and nursery dates',
                  },
                  {
                    title: '3. Connect & Visit',
                    desc: 'Confirm directly with the host and experience authentic farm life.',
                    icon: Sprout,
                    image: '/assets/testimonials/testimonial-farmer-ramesh.webp',
                    alt: 'Host farmer welcoming visitors on the farm',
                  },
                ].map(({ title, desc, icon: Icon, image, alt }) => (
                  <div
                    key={title}
                    className="js-how-card about-how-card"
                  >
                    <div className="about-how-icon-wrap" aria-hidden="true">
                      <span className="about-how-icon">
                        <Icon size={24} strokeWidth={1.9} />
                      </span>
                    </div>

                    <div className="about-how-copy">
                      <h3 className="about-how-card-title">{title}</h3>
                      <p className="about-how-card-desc">{desc}</p>
                      <Leaf
                        size={42}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[39%] bottom-2 text-[#7BA848]/15"
                      />
                    </div>

                    <div className="about-how-media">
                      <img
                        src={image}
                        alt={alt}
                        className="about-how-media-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                ))}
              </div>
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
