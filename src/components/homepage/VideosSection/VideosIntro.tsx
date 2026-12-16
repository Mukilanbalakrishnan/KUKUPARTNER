import { ArrowRight, Clapperboard, Leaf, Play, Video } from 'lucide-react';
import { Link } from 'react-router-dom';

interface VideosIntroProps {
  watchAllHref?: string;
  onWatchAll?: () => void;
}

export function VideosIntro({
  watchAllHref,
  onWatchAll,
}: VideosIntroProps) {
  return (
    <>
      {/* Mobile-only redesigned Our Videos introductory section (<= 767px) */}
      <div className="relative overflow-x-clip bg-transparent px-1 pt-2 pb-4 md:hidden">
        {/* Floating corner leaf */}
        <svg className="pointer-events-none absolute top-0 left-0 z-[1] h-8 w-8 opacity-85" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M4 22C10 10 20 4 32 3C26 14 16 20 4 22Z" fill="#77A344" />
        </svg>

        {/* Balanced 2-column layout: 48% left content / 52% right visual */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          {/* Left 48% Content */}
          <div className="w-[48%] shrink-0">
            <div className="mb-2 flex items-center gap-1.5">
              <Clapperboard className="shrink-0 text-[#103D2B]" size={16} strokeWidth={1.7} aria-hidden="true" />
              <span className="rounded-full border border-[#103D2B]/25 bg-white/90 px-2 py-0.5 text-[9px] font-bold tracking-[0.12em] text-[#103D2B] uppercase">
                OUR VIDEOS
              </span>
              <Leaf className="shrink-0 text-[#5B8C2A]" size={13} strokeWidth={1.7} aria-hidden="true" />
            </div>

            <h2
              className="m-0 font-serif font-medium text-[#103D2B]"
              style={{ fontSize: 'clamp(1.35rem, 5.8vw, 1.75rem)', lineHeight: 1.06 }}
            >
              <span>Stories from</span>
              <br />
              <em className="italic text-[#3B7A28]">Our Fields</em>
            </h2>

            <div className="mt-1.5 mb-2.5 flex items-center" aria-hidden="true">
              <svg className="h-3 w-28" viewBox="0 0 112 12" fill="none">
                <path d="M2 9 C36 2, 74 2, 104 7" stroke="#6F9A3D" strokeWidth="2" strokeLinecap="round" />
                <path d="M104 7 C107 3, 111 4, 110 8 C107 10, 104 9, 104 7 Z" fill="#6F9A3D" />
              </svg>
            </div>

            <p className="m-0 mb-3.5 text-[11px] leading-[1.48] text-[#2B372D]">
              Watch real stories, field updates, farming tips, and success journeys from Kuku Partner.
            </p>

            {watchAllHref ? (
              <Link
                to={watchAllHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A3D65C] bg-[#103D2B] px-3 py-1.5 text-[10.5px] font-semibold whitespace-nowrap !text-white shadow-[0_6px_16px_rgba(16,61,43,0.3),0_0_12px_rgba(163,214,92,0.35)]"
              >
                <Play size={10} fill="currentColor" aria-hidden="true" />
                <span>Watch All Videos</span>
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={onWatchAll}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#A3D65C] bg-[#103D2B] px-3 py-1.5 text-[10.5px] font-semibold whitespace-nowrap !text-white shadow-[0_6px_16px_rgba(16,61,43,0.3),0_0_12px_rgba(163,214,92,0.35)]"
              >
                <Play size={10} fill="currentColor" aria-hidden="true" />
                <span>Watch All Videos</span>
                <ArrowRight size={12} aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Right 52% Visual Composition */}
          <div className="relative h-[220px] w-[52%] shrink-0" aria-hidden="true">
            <div className="pointer-events-none absolute top-4 right-2 h-36 w-36 rounded-full bg-[#87C94A]/25 blur-2xl" />

            <svg
              className="pointer-events-none absolute inset-0 z-[4] h-full w-full overflow-visible"
              viewBox="0 0 200 220"
              fill="none"
            >
              <ellipse
                cx="108"
                cy="118"
                rx="96"
                ry="34"
                transform="rotate(-14 108 118)"
                stroke="#C9E88E"
                strokeWidth="1.2"
                strokeOpacity="0.8"
              />
            </svg>

            <span className="absolute top-1 left-[48%] z-[5] flex h-8 w-8 items-center justify-center rounded-full border border-[#C9E88E] bg-[#1F5624] text-white shadow-[0_0_16px_rgba(163,214,92,0.65)]">
              <Video size={14} strokeWidth={2} />
            </span>

            {/* Rear Panel: Agricultural greenhouse */}
            <div
              className="absolute top-10 right-0 z-[1] h-[116px] w-[62px] overflow-hidden rounded-xl border border-[#FAF8F0]/80 shadow-lg"
              style={{ transform: 'perspective(500px) rotateY(-12deg) rotate(3deg)' }}
            >
              <img
                src="/assets/farm-map/farm-research-dindigul.webp"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            {/* Middle Panel: Farmer portrait */}
            <div
              className="absolute top-7 right-[34px] z-[2] h-[126px] w-[72px] overflow-hidden rounded-xl border border-[#FAF8F0]/90 shadow-xl"
              style={{ transform: 'perspective(500px) rotateY(-10deg) rotate(1deg)' }}
            >
              <img
                src="/assets/testimonials/testimonial-farmer-ramesh.webp"
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            {/* Front Panel: Sunrise agricultural field with centered play icon */}
            <div
              className="absolute top-4 right-[74px] z-[3] h-[140px] w-[96px] overflow-hidden rounded-2xl border-2 border-[#FAF8F0] shadow-[0_14px_28px_rgba(8,36,22,0.45),0_0_18px_rgba(163,214,92,0.3)]"
              style={{ transform: 'perspective(520px) rotateY(-8deg) rotate(-2deg)' }}
            >
              <img
                src="/assets/testimonials/testimonial-card-sunrise.webp"
                alt=""
                className="h-full w-full object-cover"
              />
              <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/90 bg-white/25 text-white backdrop-blur-[2px]">
                <Play size={14} fill="currentColor" className="translate-x-[1px]" />
              </span>
            </div>

            {/* Curved cinematic filmstrip across lower foreground */}
            <div
              className="absolute right-1 bottom-2 z-[5] flex flex-col gap-1 rounded-xl bg-gradient-to-r from-[#1A4D2A]/95 via-[#133D22]/95 to-[#0B2615]/95 p-1.5 shadow-[0_10px_22px_rgba(6,24,14,0.55),0_0_16px_rgba(163,214,92,0.28)] ring-1 ring-[#A3D65C]/45"
              style={{ transform: 'perspective(460px) rotateY(-12deg) rotate(-7deg)' }}
            >
              <div className="flex justify-between px-0.5">
                {Array.from({ length: 7 }).map((_, idx) => (
                  <span key={idx} className="h-1 w-2 rounded-[1px] bg-[#DCEEB8]/75" />
                ))}
              </div>
              <div className="flex gap-1">
                <img
                  src="/assets/farm-map/farm-organic-erode.webp"
                  alt=""
                  className="h-9 w-11 rounded-[4px] object-cover ring-1 ring-white/25"
                />
                <img
                  src="/assets/experiences/experience-fresh-harvest.webp"
                  alt=""
                  className="h-9 w-11 rounded-[4px] object-cover ring-1 ring-white/25"
                />
                <img
                  src="/assets/testimonials/testimonial-card-sunrise.webp"
                  alt=""
                  className="h-9 w-11 rounded-[4px] object-cover ring-1 ring-white/25"
                />
              </div>
              <div className="flex justify-between px-0.5">
                {Array.from({ length: 7 }).map((_, idx) => (
                  <span key={idx} className="h-1 w-2 rounded-[1px] bg-[#DCEEB8]/75" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Layout (100% preserved) */}
      <div className="videos-ref-intro js-videos-intro hidden md:block">
        <div className="videos-ref-eyebrow-row">
          <Clapperboard className="videos-ref-eyebrow-icon" size={32} strokeWidth={1.5} aria-hidden="true" />
          <span className="videos-ref-eyebrow">OUR VIDEOS</span>
          <span className="videos-ref-eyebrow-line" aria-hidden="true" />
          <Leaf className="videos-ref-eyebrow-leaf" size={34} strokeWidth={1.45} aria-hidden="true" />
        </div>

        <h2 className="videos-ref-heading">
          <span>Stories from</span>
          <em>Our Fields</em>
        </h2>

        <svg
          className="videos-ref-gold-underline"
          viewBox="0 0 280 25"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M2 22 C70 2 160 2 278 10"
            fill="none"
            stroke="#D0CA69"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <p className="videos-ref-desc">
          Watch real stories, field updates, farming tips, and success journeys from Kuku Partner.
        </p>

        {watchAllHref ? (
          <Link to={watchAllHref} className="videos-ref-watch-btn">
            <Play size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
            <span>Watch All Videos</span>
            <ArrowRight size={17} strokeWidth={1.85} className="videos-ref-watch-arrow" aria-hidden="true" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={onWatchAll}
            className="videos-ref-watch-btn"
          >
            <Play size={15} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
            <span>Watch All Videos</span>
            <ArrowRight size={17} strokeWidth={1.85} className="videos-ref-watch-arrow" aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
}
