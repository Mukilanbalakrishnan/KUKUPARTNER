import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';
import { SERVICE_SCENES } from './immersive/serviceScenes';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SERVICE_LABELS = [
  'FARM VISITS',
  'FARM STAYS',
  'WORKSHOPS & LEARNING',
  'SCHOOLS & GROUPS',
  'CSR PROJECTS',
  'BECOME A PARTNER',
];

function LeafSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none h-24 w-24 text-[#2c4a34]/22 ${className}`}
      aria-hidden="true"
    >
      {/* Main stem */}
      <path
        d="M18 104C38 78 60 52 96 22"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Top-right leaf */}
      <path
        d="M64 50C66 30 82 18 102 18C98 38 84 50 64 50Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Left leaf */}
      <path
        d="M46 68C28 62 18 46 22 28C40 34 50 48 46 68Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      {/* Bottom-right leaf */}
      <path
        d="M52 72C70 68 88 74 98 90C80 94 62 88 52 72Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const header = sectionRef.current.querySelector<HTMLElement>('[data-services-header]');
      if (header) {
        gsap.fromTo(
          header,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 90%',
              end: 'top 50%',
              scrub: 0.6,
              refreshPriority: -1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      const rows = sectionRef.current.querySelectorAll<HTMLElement>('[data-service-row]');
      rows.forEach((row) => {
        const leftEl = row.querySelector<HTMLElement>('[data-slide="left"]');
        const rightEl = row.querySelector<HTMLElement>('[data-slide="right"]');

        if (leftEl) {
          gsap.fromTo(
            leftEl,
            { x: -140, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                end: 'top 38%',
                scrub: 0.7,
                refreshPriority: -1,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (rightEl) {
          gsap.fromTo(
            rightEl,
            { x: 140, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 92%',
                end: 'top 38%',
                scrub: 0.7,
                refreshPriority: -1,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#f7f5ef] py-16 text-[#1b241d] sm:py-24"
    >
      {/* Hidden SVG ClipPaths for exact sweeping S-curve photo frames */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          {/* Image on Right: sweeping top-left S-curve */}
          <clipPath id="service-curve-right" clipPathUnits="objectBoundingBox">
            <path d="M 0.24,0 L 0.97,0 Q 1,0 1,0.06 L 1,0.94 Q 1,1 0.97,1 L 0.02,1 Q 0,1 0.02,0.94 C 0.11,0.68 0.12,0.06 0.24,0 Z" />
          </clipPath>
          {/* Image on Left: sweeping bottom-right S-curve */}
          <clipPath id="service-curve-left" clipPathUnits="objectBoundingBox">
            <path d="M 0.03,0 L 0.98,0 Q 1,0 0.98,0.06 C 0.89,0.32 0.88,0.94 0.76,1 L 0.03,1 Q 0,1 0,0.94 L 0,0.06 Q 0,0 0.03,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle misty sage wash at top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#e6ece3]/75 via-[#f7f5ef]/60 to-transparent"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <div data-services-header className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-[#2c4a34] uppercase">
            <span className="h-px w-8 bg-[#2c4a34]/35" aria-hidden="true" />
            <span>Our Services</span>
            <span className="h-px w-8 bg-[#2c4a34]/35" aria-hidden="true" />
          </div>

          <h2
            id="services-heading"
            className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-tight text-[#16241a] sm:text-5xl lg:text-[3.25rem]"
          >
            Six Ways to
            <br />
            Experience <em className="italic text-[#2c4a34]">Nature.</em>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#525e54] sm:text-base">
            Meaningful farm-based experiences that bring people closer to nature, learning, and
            sustainable living.
          </p>
        </div>

        {/* Alternating 6-Row Editorial Showcase */}
        <div className="mt-14 flex flex-col gap-10 sm:mt-16 sm:gap-12">
          {SERVICE_SCENES.map((scene, index) => {
            const isEven = index % 2 === 1;
            const numberTag = String(index + 1).padStart(2, '0');
            const cleanTitle = scene.heading.replace(/\n+/g, ' ');
            const label = SERVICE_LABELS[index] ?? scene.eyebrow;

            return (
              <article
                key={scene.id}
                data-service-row
                className="group relative grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-6 lg:gap-8"
              >
                {/* Text Column (4 cols) */}
                <div
                  data-slide={isEven ? 'right' : 'left'}
                  className={`relative flex flex-col justify-center md:col-span-4 ${
                    isEven ? 'md:order-2 md:pl-4 md:pr-10' : 'md:order-1 md:pr-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-2xl italic text-[#2c4a34] sm:text-[1.7rem]">
                      {numberTag}
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#525e54] uppercase">
                      {label}
                    </span>
                    <span className="h-px flex-1 max-w-14 bg-[#1b241d]/15" aria-hidden="true" />
                  </div>

                  <h3 className="mt-2.5 whitespace-pre-line font-serif text-3xl leading-[1.1] font-normal tracking-tight text-[#16241a] lg:text-[2.25rem]">
                    {scene.heading}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#525e54] sm:text-[15px]">
                    {scene.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      to={scene.cta.to}
                      className="inline-flex items-center gap-2 rounded-full !bg-[#16241a] px-5 py-2.5 text-xs font-medium tracking-wide !text-[#f7f5ef] no-underline shadow-sm transition hover:!bg-[#2c4a34] hover:!text-[#f7f5ef]"
                    >
                      <span>{scene.cta.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {scene.secondaryCta && (
                      <Link
                        to={scene.secondaryCta.to}
                        className="inline-flex items-center gap-2 rounded-full border border-[#1b241d]/25 bg-white/75 px-5 py-2.5 text-xs font-medium tracking-wide !text-[#16241a] no-underline transition hover:border-[#2c4a34] hover:bg-[#efeadd] hover:!text-[#16241a]"
                      >
                        <span>{scene.secondaryCta.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>

                  {/* Botanical 3-leaf sprig */}
                  <LeafSprig
                    className={`hidden md:block ${
                      isEven
                        ? 'absolute -right-2 top-1/2 -translate-y-1/2 rotate-12'
                        : 'absolute -right-8 -bottom-5 -rotate-12'
                    }`}
                  />
                </div>

                {/* Wide Panoramic Curved Image Column (8 cols) */}
                <div
                  data-slide={isEven ? 'left' : 'right'}
                  className={`md:col-span-8 ${isEven ? 'md:order-1' : 'md:order-2'}`}
                >
                  <div
                    style={{
                      clipPath: isEven
                        ? 'url(#service-curve-left)'
                        : 'url(#service-curve-right)',
                    }}
                    className="relative h-[230px] w-full overflow-hidden rounded-3xl bg-[#16241a] shadow-md transition-shadow duration-300 group-hover:shadow-xl sm:h-[265px] lg:h-[295px]"
                  >
                    <SafeImage
                      src={scene.midImage}
                      alt={cleanTitle}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}