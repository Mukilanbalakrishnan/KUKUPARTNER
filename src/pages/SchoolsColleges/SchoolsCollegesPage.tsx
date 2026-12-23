import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, ClipboardList, GraduationCap, MapPin, Play, ShieldCheck, Sprout, Users } from 'lucide-react';
import { useRef, useState } from 'react';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { EnquiryForm } from '../../components/forms/EnquiryForm';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCHOOL_HERO_STATS = [
  { icon: GraduationCap, value: '3,000+', label: 'Students Engaged' },
  { icon: Users, value: '120+', label: 'School & College Visits' },
  { icon: Sprout, value: '15+', label: 'Field Learning Modules' },
  { icon: MapPin, value: '4', label: 'Ecological Regions' },
] as const;

const AGE_GROUPS = [
  {
    band: 'Primary (Grades 3 – 5)',
    image: '/images/farm-visit-family-experience.webp',
    imageAlt: 'Primary school students exploring plants in a lush organic farm garden',
    focus: 'Sensory garden walks, seed germination, composting basics, and farm animal care.',
    outcomes: [
      'Identify common food crops and pollinators in the field',
      'Observe how kitchen scraps turn into living compost',
      'Practice respectful observation around indigenous cattle',
    ],
  },
  {
    band: 'Middle & High School (Grades 6 – 12)',
    image: '/photos/image3.webp',
    imageAlt: 'Middle and high school students studying soil biology with a farm educator',
    focus: 'Soil biodiversity transects, water percolation, pollinator ecology, and food miles.',
    outcomes: [
      'Measure topsoil moisture and compare mulched vs bare plots',
      'Map multi-tier agroforestry shade canopies',
      'Document heirloom paddy & millet resilience in worksheets',
    ],
  },
  {
    band: 'Colleges & Universities',
    image: '/images/farm-dairy-orchard.webp',
    imageAlt: 'College field study across agroforestry and homestead farm landscapes',
    focus: 'Agroforestry economics, heritage seed conservation, and rural watershed field studies.',
    outcomes: [
      'Analyze smallholder crop diversification & ecological economics',
      'Study Cauvery delta community seed bank governance',
      'Engage directly with resident agronomists and growers',
    ],
  },
];

export function SchoolsCollegesPage() {
  const [activeCohort, setActiveCohort] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !timelineRef.current) return;
      gsap.from('.cohort-card-anim', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    },
    { scope: timelineRef, dependencies: [reducedMotion] }
  );

  const selected = AGE_GROUPS[activeCohort] ?? AGE_GROUPS[0];

  return (
    <div>
      {/* Schools & Colleges Hero */}
      <section className="relative flex min-h-[500px] flex-col justify-between overflow-x-clip bg-[#052D1E] text-white">
        {/* Left lush forest backdrop */}
        <img
          src="/images/hero-sunrise-forest.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#052D1E]/95 via-[#052D1E]/80 to-[#052D1E]/30"
          aria-hidden="true"
        />

        {/* Right-side edge-to-edge photograph with flowing S-shaped left boundary */}
        <div className="pointer-events-none relative inset-y-0 right-0 z-[2] hidden h-full w-[58%] lg:absolute lg:block">
          <svg
            viewBox="0 0 840 520"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="schoolsHeroCurve">
                <path d="M135,0 L840,0 L840,520 L55,520 C12,440 28,335 76,255 C120,180 65,92 135,0 Z" />
              </clipPath>
            </defs>

            <image
              href="/photos/image3.webp"
              x="-340"
              y="0"
              width="1180"
              height="520"
              preserveAspectRatio="xMaxYMid slice"
              clipPath="url(#schoolsHeroCurve)"
            />

            {/* Thin crisp ivory outline along the flowing S-shaped curve */}
            <path
              d="M135,0 C65,92 120,180 76,255 C28,335 12,440 55,520"
              fill="none"
              stroke="#F8F7EF"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Botanical decorations */}
        <img
          src="/images/botanical/climbing-vine.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 z-[3] hidden h-[185px] w-[125px] select-none object-contain object-top opacity-80 sm:block"
        />
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -left-4 z-[3] hidden h-[185px] w-[125px] rotate-12 select-none object-contain opacity-90 sm:block"
        />
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 left-[44%] z-[4] hidden h-[115px] w-[120px] rotate-45 select-none object-contain opacity-90 lg:block"
        />
        <img
          src="/images/botanical/monstera-palm-right.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-8 z-[4] hidden h-[165px] w-[165px] select-none object-contain opacity-95 lg:block"
        />

        {/* Left Content */}
        <div className="relative z-[4] mx-auto w-full max-w-[1240px] px-5 pt-24 pb-20 sm:px-8 lg:pt-28 lg:pb-24">
          <div className="max-w-[520px]">
            <div className="text-[#F8F7EF]/85 [&_a]:text-[#F8F7EF]/85 [&_a:hover]:text-white [&_span]:text-[#F8F7EF]">
              <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Schools & Colleges' }]} />
            </div>

            <p className="mt-4 text-[11px] font-bold tracking-[0.16em] text-[#E4F3B8] uppercase">
              LEARNING BEYOND CLASSROOMS
            </p>

            <h1 className="mt-3 font-serif text-[40px] leading-[1.06] font-medium tracking-tight text-white sm:text-[52px] lg:text-[56px]">
              Living farms as outdoor
              <br />
              <em className="font-normal italic text-[#F4F8E6]">ecology laboratories</em>
            </h1>

            <p className="mt-4 max-w-[440px] text-[15px] leading-relaxed text-[#EDF3EE]/92">
              Structured, curriculum-aligned field days where students observe
              soil biology, water cycles, and seed diversity first-hand with
              trained farm educators.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#institution-enquiry"
                style={{ backgroundColor: '#E4F3B8', color: '#103D28' }}
                className="inline-flex h-[46px] items-center gap-2 rounded-full px-6 text-xs font-bold tracking-wide uppercase shadow-lg transition hover:brightness-95"
              >
                <span>Request Institutional Itinerary</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <a
                href="#institution-enquiry"
                style={{ color: '#FFFFFF' }}
                className="inline-flex h-[46px] items-center gap-2.5 rounded-full border border-white/60 bg-black/15 px-5 text-xs font-semibold backdrop-blur-sm transition hover:bg-white/15"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#052D1E]">
                  <Play size={9} fill="currentColor" aria-hidden="true" />
                </span>
                <span>Watch Overview (2 min)</span>
              </a>
            </div>
          </div>

          {/* Mobile / Tablet fallback photograph */}
          <div className="mt-8 overflow-hidden rounded-[22px] border-2 border-[#F8F7EF]/85 shadow-xl lg:hidden">
            <img
              src="/photos/image3.webp"
              alt="Students examining crops with a farm educator in an organic garden"
              className="aspect-[16/10] w-full object-cover"
              style={{ objectPosition: '85% 32%' }}
            />
          </div>
        </div>

        {/* Floating Centered Ivory Pill Statistics Bar */}
        <div className="relative z-[5] mx-auto -mt-12 w-full max-w-[960px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-[28px] border border-[#1B241D]/8 bg-[#F8F7EF] px-5 py-3.5 shadow-[0_14px_34px_-12px_rgba(5,45,30,0.28)] sm:grid-cols-4 sm:gap-0 sm:rounded-full sm:px-6">
            {SCHOOL_HERO_STATS.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`flex items-center gap-3 sm:justify-center sm:px-4 ${
                    idx > 0 ? 'sm:border-l sm:border-[#1B241D]/12' : ''
                  }`}
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCF2CE] text-[#103D28]">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[16px] font-bold text-[#052D1E] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[11px] font-medium text-[#525e54]">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Warm Ivory Bottom Wave */}
        <div
          className="pointer-events-none relative z-[2] -mt-8 -mb-px w-full overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="block h-[62px] w-full overflow-visible sm:h-[82px]"
          >
            <path
              d="M0,34 C220,4 460,72 780,52 C1080,34 1280,10 1440,38 L1440,100 L0,100 Z"
              fill="#1E4A36"
              fillOpacity="0.85"
            />
            <path
              d="M0,56 C240,16 500,84 820,66 C1120,48 1300,24 1440,56 L1440,100 L0,100 Z"
              fill="#F8F7EF"
            />
          </svg>
        </div>
      </section>

      {/* Classroom-to-Farm Journey & Institutional Safety (Continuous #F8F7EF canvas) */}
      <div className="relative overflow-x-clip bg-[#F8F7EF]">
        {/* Botanical decorations */}
        <img
          src="/images/botanical/small-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-14 -right-4 z-0 hidden h-[145px] w-[145px] -rotate-12 select-none object-contain opacity-90 mix-blend-multiply sm:block"
        />
        <img
          src="/images/botanical/vertical-leaf-branch.webp"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-[46%] -left-5 z-0 hidden h-[185px] w-[125px] rotate-45 select-none object-contain opacity-90 mix-blend-multiply sm:block"
        />

        {/* 1. Classroom-to-Farm Journey */}
        <section className="relative z-[1] px-5 pt-9 pb-7 sm:px-8 lg:pt-10 lg:pb-8" ref={timelineRef}>
          <div className="mx-auto max-w-[1240px]">
            <ScrollReveal>
              <div>
                <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                  <span>CLASSROOM-TO-FARM JOURNEY</span>
                </div>
                <h2 className="font-serif text-[32px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
                  Tailored for every stage of learning
                </h2>
                <p className="mt-2 text-[14.5px] text-[#525e54]">
                  Select an age group to explore field modules and learning outcomes.
                </p>
              </div>
            </ScrollReveal>

            {/* Responsive Age-Group Tabs (2-row wrapped on mobile, horizontal on md+) */}
            <div className="mt-5 mb-6 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 md:flex md:overflow-x-auto md:pb-1">
              {AGE_GROUPS.map((grp, idx) => {
                const active = idx === activeCohort;
                return (
                  <button
                    key={grp.band}
                    type="button"
                    onClick={() => setActiveCohort(idx)}
                    className={`cursor-pointer rounded-full border px-4 py-2.5 text-center text-[12.5px] leading-snug font-semibold whitespace-normal transition md:shrink-0 md:px-5 md:py-2 md:text-[13px] ${
                      idx === 2 ? 'min-[360px]:col-span-2 md:col-span-1' : ''
                    } ${
                      active
                        ? 'border-[#103D28] bg-[#103D28] !text-white shadow-sm'
                        : 'border-[#1B241D]/16 bg-[#FCFBF7] text-[#1B241D] hover:border-[#103D28]/45 hover:bg-[#EAF0D8]'
                    }`}
                  >
                    {grp.band}
                  </button>
                );
              })}
            </div>

            {/* Wide 3-Column Elevated Learning Module Card */}
            <div className="cohort-card-anim rounded-[20px] border border-[#1B241D]/8 bg-[#FCFBF7] p-5 shadow-[0_12px_32px_-14px_rgba(16,61,40,0.12)] sm:p-6">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[0.38fr_0.30fr_0.32fr] lg:gap-7">
                {/* Left Photograph (38%) */}
                <div className="h-[220px] overflow-hidden rounded-[16px] bg-[#103D28] sm:h-[235px]">
                  <img
                    src={selected.image}
                    alt={selected.imageAlt}
                    className="h-full w-full object-cover"
                    style={{
                      objectPosition: activeCohort === 1 ? '84% 32%' : 'center',
                    }}
                  />
                </div>

                {/* Middle Programme Info (30%) */}
                <div>
                  <GraduationCap
                    size={28}
                    strokeWidth={1.7}
                    className="mb-2.5 text-[#3A7D3B]"
                    aria-hidden="true"
                  />
                  <h3 className="font-serif text-[26px] leading-tight font-semibold text-[#103D28]">
                    {selected.band}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#525e54]">
                    {selected.focus}
                  </p>
                </div>

                {/* Right Learning Outcomes (32%) */}
                <div className="lg:border-l lg:border-[#1B241D]/12 lg:pl-7">
                  <h4 className="mb-3 text-[15px] font-bold text-[#1B241D]">
                    Field Learning Outcomes
                  </h4>
                  <ul className="m-0 grid list-none gap-2.5 p-0">
                    {selected.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-[13px] leading-snug text-[#3B473E]">
                        <Check
                          size={16}
                          className="mt-0.5 shrink-0 text-[#3A7D3B]"
                          aria-hidden="true"
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Institutional Safety */}
        <section className="relative z-[1] px-5 pt-5 pb-32 sm:px-8 lg:pt-6 lg:pb-40">
          <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-8 lg:grid-cols-[0.52fr_0.48fr] lg:gap-12">
            {/* Left Content */}
            <div>
              <div className="mb-1.5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#103D28] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A7D3B]" aria-hidden="true" />
                <span>INSTITUTIONAL SAFETY</span>
              </div>
              <h2 className="font-serif text-[32px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
                Clear field protocols
                <br />
                for schools &amp; colleges
              </h2>

              <ul className="mt-5 grid list-none gap-3 p-0">
                {[
                  'Pre-visit risk & accessibility brief shared with faculty.',
                  'Dedicated bus parking, clean restrooms, and filtered drinking water.',
                  'On-site first-aid kits and clear livestock boundary guidelines.',
                  '1 complimentary educator pass per 15 students.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] leading-snug text-[#2B372E]">
                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-[#3A7D3B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Pale Sage-Green Information Card */}
            <div className="rounded-[18px] bg-[#EAF0D8] p-6 shadow-[0_6px_20px_-10px_rgba(16,61,40,0.12)] lg:mt-4">
              <div className="mb-2.5 flex items-center gap-2.5">
                <ShieldCheck size={22} className="shrink-0 text-[#2C5E2E]" aria-hidden="true" />
                <h3 className="text-[17px] font-bold text-[#103D28]">
                  Advance Coordination Required
                </h3>
              </div>
              <p className="m-0 text-[13.5px] leading-relaxed text-[#3B473E]">
                School and college visits require at least 10 days notice so our
                partner farms can prepare field worksheets, shaded seating, and
                fresh student meals.
              </p>
            </div>
          </div>
        </section>

        {/* Panoramic Watercolor Agricultural Landscape & Layered Bottom Rolling Hills */}
        <div
          className="pointer-events-none absolute right-0 bottom-0 left-0 z-0 w-full overflow-hidden select-none leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 220"
            preserveAspectRatio="xMidYMax slice"
            className="block h-[155px] w-full sm:h-[210px]"
          >
            {/* Distant misty Western Ghats mountains (right-weighted) */}
            <path
              d="M520,220 L580,145 C680,110 760,125 850,92 C945,58 1030,98 1135,56 C1225,20 1320,76 1440,58 L1440,220 Z"
              fill="#DCE5C7"
              fillOpacity="0.65"
            />
            {/* Mid agricultural fields on right */}
            <path
              d="M460,220 C610,165 760,132 940,148 C1100,162 1260,112 1440,138 L1440,220 Z"
              fill="#B6C792"
              fillOpacity="0.62"
            />
            {/* Traditional terracotta-roof farmhouse on right */}
            <g transform="translate(1155, 118)">
              <rect x="10" y="24" width="66" height="34" rx="1.5" fill="#E8E1CC" stroke="#857B66" strokeWidth="1.2" />
              <polygon points="0,26 43,2 86,26" fill="#A65E38" />
              <rect x="36" y="38" width="14" height="20" fill="#6E5239" />
              <rect x="18" y="34" width="10" height="10" fill="#6E5239" fillOpacity="0.65" />
              <rect x="58" y="34" width="10" height="10" fill="#6E5239" fillOpacity="0.65" />
            </g>
            {/* Coconut palms & grove */}
            <g fill="#5B8049" fillOpacity="0.72">
              <path d="M890,162 Q896,125 905,102" stroke="#5E6E46" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <ellipse cx="890" cy="100" rx="18" ry="5" transform="rotate(-22 890 100)" />
              <ellipse cx="920" cy="100" rx="18" ry="5" transform="rotate(24 920 100)" />
              <path d="M1265,166 Q1272,126 1280,98" stroke="#5E6E46" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <ellipse cx="1264" cy="96" rx="20" ry="5.5" transform="rotate(-20 1264 96)" />
              <ellipse cx="1296" cy="96" rx="20" ry="5.5" transform="rotate(22 1296 96)" />
              <circle cx="1090" cy="148" r="18" />
              <circle cx="1116" cy="144" r="22" />
              <circle cx="1352" cy="150" r="20" />
              <circle cx="1378" cy="145" r="16" />
            </g>

            {/* Overlapping asymmetric foreground rolling hills across full width */}
            <path
              d="M0,126 C120,92 260,152 440,168 C640,186 840,174 1060,166 C1240,158 1360,148 1440,156 L1440,220 L0,220 Z"
              fill="#DCE5C7"
            />
            <path
              d="M0,148 C150,118 290,174 510,184 C740,194 940,170 1170,162 C1310,158 1385,152 1440,164 L1440,220 L0,220 Z"
              fill="#A8BA83"
              stroke="#F8F7EF"
              strokeWidth="1.5"
            />
            <path
              d="M0,170 C175,142 360,196 610,194 C860,192 1060,168 1280,168 C1365,168 1410,174 1440,178 L1440,220 L0,220 Z"
              fill="#628D59"
              stroke="#F8F7EF"
              strokeWidth="1.2"
            />
            <path
              d="M0,192 C210,168 420,208 720,206 C980,204 1180,178 1440,188 L1440,220 L0,220 Z"
              fill="#103D28"
            />
          </svg>
        </div>
      </div>

      {/* Institutional Enquiry Form */}
      <section
        id="institution-enquiry"
        className="relative overflow-hidden bg-[#F8F4E8] px-5 pt-12 pb-14 sm:px-8 sm:pb-16 page-footer-blend"
      >
        {/* Centered Elevated Form Wrapper */}
        <div className="relative z-[1] mx-auto max-w-[1040px]">
          {/* Upper-left upward-growing leafy branch behind card */}
          <img
            src="/images/botanical/vertical-leaf-branch.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -left-16 z-0 hidden h-[210px] w-[140px] -rotate-12 select-none object-contain opacity-95 mix-blend-multiply lg:block"
          />

          <div className="relative z-[1] rounded-[32px] bg-[#FCFAF5] p-7 shadow-[0_22px_54px_-18px_rgba(16,61,40,0.14)] sm:p-11">
            {/* Upper-right hanging olive-green branch overlapping card corner */}
            <img
              src="/images/botanical/small-leaf-branch.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -right-8 z-[3] hidden h-[145px] w-[170px] -rotate-12 select-none object-contain opacity-95 mix-blend-multiply sm:block"
            />

            {/* Header with circular ClipboardList icon */}
            <div className="relative z-[2] mb-7 flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E3EFB9] text-[#103D28]">
                <ClipboardList size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-[30px] leading-[1.12] font-medium tracking-tight text-[#103D28] sm:text-[38px]">
                  School &amp; College Field Visit Enquiry
                </h2>
                <p className="mt-1.5 text-[14.5px] text-[#525e54]">
                  Share your institution name, student age group, preferred region, and tentative dates.
                </p>
              </div>
            </div>

            {/* Existing EnquiryForm preserving validation, API, loading & error states */}
            <div className="relative z-[2] [&_button[type=submit]]:!rounded-full [&_button[type=submit]]:!bg-[#073D25] [&_button[type=submit]]:!px-7 [&_button[type=submit]]:!py-3.5 [&_button[type=submit]]:!text-xs [&_button[type=submit]]:!font-bold [&_button[type=submit]]:!tracking-wider [&_button[type=submit]]:!uppercase [&_h3]:hidden [&_input]:!h-[48px] [&_input]:!rounded-[10px] [&_input]:!border-[#D5DAD0] [&_input]:!bg-white [&_label]:!text-[13px] [&_label]:!font-semibold [&_label]:!text-[#1B241D] [&_textarea]:!min-h-[128px] [&_textarea]:!rounded-[10px] [&_textarea]:!border-[#D5DAD0] [&_textarea]:!bg-white">
              <EnquiryForm
                enquiryType="school-college"
                heading=""
                subtitle=""
                submitLabel="REQUEST SCHOOL ITINERARY →"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
