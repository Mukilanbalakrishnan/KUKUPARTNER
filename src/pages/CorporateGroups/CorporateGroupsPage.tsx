import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CalendarCheck,
  Leaf,
  Play,
  Sprout,
  Users,
  Utensils,
} from 'lucide-react';
import { useRef } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { IMAGES } from '../../data/mockData';
import { useFoliageSway } from '../../hooks/useFoliageSway';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GROUP_FORMATS = [
  {
    id: 'leadership',
    title: 'Leadership & Strategy Offsites',
    description:
      'Shaded bamboo and timber pavilions for focused dialogue, paired with silent morning forest walks.',
    image: '/images/tamil-nadu-farm-stay.webp',
    alt: 'Shaded timber pavilion surrounded by lush farm greenery',
    Icon: Users,
  },
  {
    id: 'stewardship',
    title: 'Hands-On Stewardship Days',
    description:
      'Seasonal sapling potting, rainwater bund maintenance, or kitchen garden building alongside host growers.',
    image: '/assets/experiences/experience-smart-farming.webp',
    alt: 'Hands planting green seedlings into rich organic soil',
    Icon: Sprout,
  },
  {
    id: 'hospitality',
    title: 'Long-Table Farm Hospitality',
    description:
      'Shared regional meals sourced directly from the estate’s kitchen garden and neighbouring growers.',
    image: IMAGES.corporateTable,
    alt: 'Long wooden dining table set under warm outdoor lights in a farm garden',
    Icon: Utensils,
  },
];

export function CorporateGroupsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const formatsRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useFoliageSway(pageRef);

  useGSAP(
    () => {
      if (reducedMotion || !formatsRef.current) return;
      gsap.from('.corp-format-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: formatsRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: formatsRef, dependencies: [reducedMotion] }
  );

  return (
    <div ref={pageRef} className="bg-[#FAF8EF] text-[#183F2D] overflow-x-clip">
      {/* 1. Hero Section */}
      <section className="relative overflow-x-clip bg-gradient-to-br from-[#FAF8EF] via-[#F2F5E8] to-[#DCE8CE] pt-24 pb-20 lg:pt-28 lg:pb-24">
        <img
          src="/assets/testimonials/testimonials-farmland-panorama.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15"
        />

        {/* Decorative botanical leaves */}
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 left-[42%] z-[2] hidden w-28 opacity-85 lg:block"
        />
        <img
          src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 -left-4 z-[2] hidden w-36 opacity-80 sm:block"
        />

        <div className="relative z-[3] mx-auto grid w-[90%] max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Corporate Groups' }]} />

            <div className="mt-4 inline-flex items-center gap-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2E6F40]">
                Outdoor Corporate Retreats
              </span>
              <span className="h-[1.5px] w-10 bg-[#75943F]/50" aria-hidden="true" />
            </div>

            <h1 className="mt-3 font-serif text-[38px] leading-[1.08] font-medium text-[#102B20] sm:text-[48px] lg:text-[54px]">
              Step out of conference
              <br />
              rooms into <em className="italic text-[#477A45]">living canopies</em>
            </h1>

            <p className="mt-4 max-w-[490px] text-[15.5px] leading-relaxed text-[#3E4C42]">
              Unhurried off-grid team days combining guided nature walks, collaborative farm
              stewardship, and long-table seasonal dining.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#corporate-quote"
                className="inline-flex h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#183F2D] to-[#2E6F40] px-6 text-[13px] font-semibold text-white shadow-md transition hover:brightness-110"
              >
                <span>Request Custom Quotation</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#group-formats"
                className="inline-flex h-[46px] items-center gap-2 rounded-full border border-[#183F2D]/25 bg-white/80 px-5 text-[13px] font-semibold text-[#183F2D] transition hover:bg-white"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#183F2D] text-white">
                  <Play size={9} fill="currentColor" aria-hidden="true" />
                </span>
                <span>Watch Overview (2 min)</span>
              </a>
            </div>

            {/* Three Benefit Icons */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              {[
                { Icon: Users, label: 'Team Bonding\nin Nature' },
                { Icon: Leaf, label: 'Sustainable\nExperiences' },
                { Icon: CalendarCheck, label: 'Custom\nGroup Plans' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E4F0D0] text-[#2E6F40]">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="whitespace-pre-line text-[12px] font-semibold leading-tight text-[#183F2D]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Organic Leaf-Shaped Corporate Teamwork Image */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] rounded-[48%_52%_44%_56%/54%_42%_58%_46%] bg-[#75943F]/25 p-3 shadow-2xl">
              <div className="overflow-hidden rounded-[48%_52%_44%_56%/54%_42%_58%_46%] border-4 border-white">
                <img
                  src={IMAGES.corporateTable}
                  alt="Corporate team gathered together in a lush outdoor farm retreat"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Seamless Bottom Wave */}
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 h-[44px] w-full overflow-visible sm:h-[64px]"
          aria-hidden="true"
        >
          <path
            d="M0,28 C320,68 720,4 1120,44 C1280,60 1380,48 1440,36 L1440,76 L0,76 Z"
            fill="#FAF8EF"
          />
        </svg>
      </section>

      {/* 2. Group Formats */}
      <section id="group-formats" ref={formatsRef} className="relative py-16 lg:py-20">
        <img
          src="/leaf/Watercolor%20Green%20Leaf%20Branch-3.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-6 left-0 hidden w-24 opacity-75 sm:block"
        />

        <div className="mx-auto w-[90%] max-w-[1220px]">
          <div className="mx-auto max-w-[680px] text-center">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#477A45]">
              <Leaf size={14} aria-hidden="true" />
              <span>Group Formats</span>
            </div>
            <h2 className="mt-2 font-serif text-[32px] leading-tight font-medium text-[#102B20] sm:text-[42px]">
              Designed for genuine connection, not trust-fall clichés
            </h2>
            <p className="mt-3 text-[15px] text-[#3E4C42]">
              Choose from curated formats or let us build a custom plan for your team.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GROUP_FORMATS.map(({ id, title, description, image, alt, Icon }) => (
              <article
                key={id}
                className="corp-format-card group relative flex flex-col justify-between overflow-hidden rounded-[34px_20px_36px_22px] border-2 border-[#E4F0D0] ring-1 ring-[#75943F]/20 bg-gradient-to-b from-[#FCFBF6] to-[#F6F8EE] p-5 shadow-[0_14px_34px_-16px_rgba(16,43,32,0.16)] transition duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <img
                  src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-3 w-16 opacity-35"
                />
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#E4F0D0] text-[#2E6F40]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3.5 font-serif text-[23px] leading-snug font-semibold text-[#102B20]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#3E4C42]">
                    {description}
                  </p>
                </div>

                <div className="mt-3.5 overflow-hidden rounded-[22px] rounded-tl-[46px] border border-[#183F2D]/10">
                  <img
                    src={image}
                    alt={alt}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Quotation Section */}
      <section id="corporate-quote" className="relative pb-16 pt-2 page-footer-blend">
        <div className="mx-auto w-[90%] max-w-[1140px]">
          <div className="relative grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[36px_24px_36px_24px] border-2 border-[#E4F0D0] ring-1 ring-[#75943F]/20 bg-gradient-to-br from-[#FCFBF6] via-[#F7F9EF] to-[#EEF4E0] p-5 shadow-[0_20px_50px_-20px_rgba(16,43,32,0.18)] sm:p-8 lg:grid-cols-12">
            <img
              src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 -left-4 w-24 opacity-45"
            />
            <img
              src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 w-24 opacity-45"
            />

            {/* Left: Asymmetric leaf-shaped farmland image with layered green curve */}
            <div className="relative lg:col-span-5">
              <div className="mx-auto max-w-[380px] rounded-[62%_38%_58%_42%/44%_60%_40%_56%] bg-[#75943F]/22 p-2.5 shadow-lg">
                <div className="overflow-hidden rounded-[62%_38%_58%_42%/44%_60%_40%_56%] border-4 border-white">
                  <img
                    src="/images/farm-dairy-orchard.webp"
                    alt="Aerial view of lush green farmland and estate cottages"
                    className="aspect-[4/4.5] w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            {/* Right: Existing Quotation Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                enquiryType="corporate-group"
                heading="Request a Corporate Group Quotation"
                subtitle="Share your team size, preferred region, and objectives. We prepare custom itineraries within 48 hours."
                submitLabel="Request Quotation"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
