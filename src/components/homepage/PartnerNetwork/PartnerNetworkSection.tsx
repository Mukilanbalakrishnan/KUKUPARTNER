import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CirclePlay, Handshake } from 'lucide-react';
import { useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import { PartnerBackgroundShape } from './PartnerBackgroundShape';
import { PartnerBenefits } from './PartnerBenefits';
import { PartnerBottomWaves } from './PartnerBottomWaves';
import { PartnerDecorativeLeaves } from './PartnerDecorativeLeaves';
import { PartnerFloatingSprout } from './PartnerFloatingSprout';
import { PartnerHandshakeVisual } from './PartnerHandshakeVisual';
import './PartnerNetworkSection.css';
import { PartnerOuterLeafFrame } from './PartnerOuterLeafFrame';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface PartnerNetworkSectionProps {
  handshakeImage?: string;
  handshakeFallback?: string;
  bottomLandscape?: string;
}

export function PartnerNetworkSection({
  handshakeImage = '/assets/partner-network/agricultural-handshake.webp',
  handshakeFallback = '/assets/testimonials/testimonial-farmer-ramesh.webp',
}: PartnerNetworkSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const ambientTlRef = useRef<gsap.core.Timeline | null>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(sectionRef);
  const navigate = useNavigate();

  const handleBecomePartner = useCallback(() => {
    navigate('/become-a-partner');
  }, [navigate]);

  const handleTalkToTeam = useCallback(() => {
    navigate('/contact');
  }, [navigate]);

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.from('.js-partner-fade', {
        y: 12,
        duration: 0.5,
        stagger: 0.08,
        immediateRender: false,
        clearProps: 'transform,opacity',
      })
        .from(
          '.js-partner-benefit',
          {
            y: 10,
            duration: 0.45,
            stagger: 0.1,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.3'
        )
        .from(
          '.js-partner-image',
          {
            scale: 0.97,
            duration: 0.65,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.js-partner-frame, .js-partner-sprout',
          {
            scale: 0.96,
            duration: 0.5,
            stagger: 0.08,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  // Continuous partner network animations (paused offscreen)
  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const tl = gsap.timeline({ repeat: -1, yoyo: true });

      tl.to('.partner-handshake-frame', {
        boxShadow: '0 0 28px rgba(71, 122, 69, 0.35)',
        duration: 2.8,
        ease: 'sine.inOut',
      }, 0)
        .to('.partner-benefit-icon', {
          boxShadow: '0 0 18px rgba(99, 157, 37, 0.45)',
          scale: 1.08,
          duration: 0.7,
          stagger: 0.85,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .fromTo(
          '.js-partner-seedling',
          { scaleY: 0.3, opacity: 0.3, transformOrigin: '50% 100%' },
          {
            scaleY: 1,
            opacity: 0.85,
            duration: 1.6,
            stagger: 0.45,
            ease: 'power2.out',
            force3D: true,
          },
          0
        )
        .to('.js-partner-butterfly', {
          x: 44,
          y: -20,
          rotation: 8,
          duration: 4.4,
          ease: 'sine.inOut',
          force3D: true,
        }, 0)
        .to('.js-partner-wing-l', {
          scaleX: 0.25,
          duration: 0.2,
          repeat: 22,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '100% 50%',
          force3D: true,
        }, 0)
        .to('.js-partner-wing-r', {
          scaleX: 0.25,
          duration: 0.2,
          repeat: 22,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: '0% 50%',
          force3D: true,
        }, 0)
        .to('.js-partner-drift-leaf', {
          y: 26,
          x: 16,
          rotation: 20,
          duration: 4.5,
          stagger: 0.4,
          ease: 'sine.inOut',
          force3D: true,
        }, 0);

      ambientTlRef.current = tl;
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !document.hidden) {
          ambientTlRef.current?.resume();
        } else {
          ambientTlRef.current?.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="partner-network-section"
      aria-labelledby="partner-network-heading"
    >
      <PartnerBottomWaves />

      <div className="partner-content">
        <div className="partner-badge js-partner-fade">
          <Handshake aria-hidden="true" />
          <span>Partner With Us</span>
        </div>

        <h2 id="partner-network-heading" className="partner-heading">
          <span className="partner-heading-first js-partner-fade">
            <span>Join Our</span>
            <svg
              className="partner-heading-leaf"
              viewBox="0 0 64 52"
              fill="none"
              aria-hidden="true"
            >
              <path d="M8 44 C16 16 40 4 60 6 C52 32 32 46 8 44Z" fill="#639D25" />
              <path d="M12 40 C28 28 42 18 56 10" stroke="#E5F3A6" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </span>

          <span className="partner-heading-second js-partner-fade">
            Partner Network
          </span>
        </h2>

        <p className="partner-description js-partner-fade">
          Collaborate with Kuku Partner to bring quality agri inputs, expert services, and modern farming solutions to more farmers.
        </p>

        <PartnerBenefits />

        <div className="partner-actions js-partner-fade">
          <button
            type="button"
            className="partner-primary-button"
            onClick={handleBecomePartner}
          >
            <Handshake size={18} strokeWidth={1.9} aria-hidden="true" />
            <span>Become a Partner</span>
            <ArrowRight size={17} strokeWidth={2.1} className="partner-btn-arrow" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="partner-secondary-button"
            onClick={handleTalkToTeam}
          >
            <CirclePlay size={18} strokeWidth={1.85} aria-hidden="true" />
            <span>Talk to Our Team</span>
          </button>
        </div>
      </div>

      <div className="partner-visual">
        <PartnerBackgroundShape />
        <PartnerHandshakeVisual
          primaryImage={handshakeImage}
          fallbackImage={handshakeFallback}
        />
        <PartnerOuterLeafFrame />
        <PartnerDecorativeLeaves />
        <PartnerFloatingSprout />
      </div>

      {/* Non-obstructive ambient layers: seedlings along bottom waves, drifting leaves & butterfly */}
      <div className="partner-ambient-layer pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
        <svg className="js-partner-butterfly absolute top-[24%] left-[42%] w-8 h-8 opacity-85" viewBox="0 0 36 36" fill="none">
          <path className="js-partner-wing-l" d="M18 18 C11 10 5 11 6 18 C7 23 13 24 18 20 Z" fill="#C9A652" />
          <path className="js-partner-wing-r" d="M18 18 C25 10 31 11 30 18 C29 23 23 24 18 20 Z" fill="#DFBA6A" />
          <line x1="18" y1="13" x2="18" y2="23" stroke="#2B2114" strokeWidth="1.4" strokeLinecap="round" />
        </svg>

        <svg className="js-partner-drift-leaf absolute top-[18%] left-[12%] w-6 h-6 opacity-60" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#6BA347" />
        </svg>
        <svg className="js-partner-drift-leaf absolute top-[32%] right-[14%] w-5 h-5 opacity-55" viewBox="0 0 24 24" fill="none">
          <path d="M4 18 C6 9 12 4 20 5 C19 13 13 18 4 18 Z" fill="#477A45" />
        </svg>

        {/* Enlarged bottom landscape vegetation (44px–108px) distributed across full width */}
        <svg
          className="absolute bottom-0 left-0 w-full h-[112px] opacity-90"
          viewBox="0 0 1440 112"
          preserveAspectRatio="none"
          fill="none"
        >
          {/* Small coconut tree (left) */}
          <g className="js-partner-seedling" transform="translate(54, 6)">
            <path d="M18 106 Q21 62 24 22" stroke="#6B472C" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M24 22 C10 16 0 22 -4 30 C8 27 16 25 24 22 Z" fill="#3D703A" />
            <path d="M24 22 C38 16 48 22 52 30 C40 27 32 25 24 22 Z" fill="#5B8F47" />
            <path d="M24 22 C8 28 2 38 4 46 C10 37 16 30 24 22 Z" fill="#477A45" />
            <path d="M24 22 C40 28 46 38 44 46 C38 37 32 30 24 22 Z" fill="#477A45" />
          </g>

          {/* Tall crop cluster */}
          <g className="js-partner-seedling" transform="translate(185, 32)">
            <path d="M14 80 Q14 42 12 14" stroke="#2E6F40" strokeWidth="3" strokeLinecap="round" />
            <path d="M13 48 C2 42 -2 30 4 22 C11 26 14 36 13 48 Z" fill="#6BA347" />
            <path d="M13 38 C24 32 28 20 22 12 C15 16 12 26 13 38 Z" fill="#477A45" />
            <path d="M28 80 Q30 50 32 26" stroke="#477A45" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M31 46 C40 42 44 32 39 26 C33 29 30 37 31 46 Z" fill="#8DB654" />
          </g>

          {/* Medium seedling */}
          <g className="js-partner-seedling" transform="translate(340, 56)">
            <path d="M12 56 Q12 32 12 14" stroke="#2E6F40" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M12 30 C2 26 -1 16 5 10 C11 13 13 21 12 30 Z" fill="#6BA347" />
            <path d="M12 26 C22 22 25 12 19 6 C13 9 11 17 12 26 Z" fill="#477A45" />
          </g>

          {/* Grass tuft */}
          <g className="js-partner-seedling" transform="translate(495, 64)">
            <path d="M8 48 Q10 24 14 10 Q16 28 14 48 Z" fill="#477A45" />
            <path d="M20 48 Q24 20 30 6 Q30 26 26 48 Z" fill="#6BA347" />
            <path d="M34 48 Q36 26 40 14 Q42 30 38 48 Z" fill="#477A45" />
          </g>

          {/* Lush crop */}
          <g className="js-partner-seedling" transform="translate(650, 42)">
            <path d="M16 70 Q16 36 16 10" stroke="#2E6F40" strokeWidth="3" strokeLinecap="round" />
            <path d="M16 42 C4 36 0 24 6 16 C13 20 16 30 16 42 Z" fill="#477A45" />
            <path d="M16 34 C28 28 32 16 26 8 C19 12 16 22 16 34 Z" fill="#6BA347" />
          </g>

          {/* Young seedling */}
          <g className="js-partner-seedling" transform="translate(815, 60)">
            <path d="M12 52 Q12 30 12 14" stroke="#2E6F40" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M12 28 C3 24 0 15 5 10 C10 13 12 20 12 28 Z" fill="#8DB654" />
            <path d="M12 24 C21 20 24 11 19 6 C14 9 12 16 12 24 Z" fill="#6BA347" />
          </g>

          {/* Grass tuft */}
          <g className="js-partner-seedling" transform="translate(970, 66)">
            <path d="M6 46 Q8 24 12 12 Q14 28 12 46 Z" fill="#477A45" />
            <path d="M18 46 Q22 20 28 8 Q28 26 24 46 Z" fill="#6BA347" />
          </g>

          {/* Tall crop */}
          <g className="js-partner-seedling" transform="translate(1110, 36)">
            <path d="M14 76 Q14 40 14 12" stroke="#2E6F40" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M14 44 C3 38 -1 26 5 18 C12 22 15 32 14 44 Z" fill="#6BA347" />
            <path d="M14 36 C25 30 29 18 23 10 C16 14 13 24 14 36 Z" fill="#477A45" />
          </g>

          {/* Small coconut tree (right) */}
          <g className="js-partner-seedling" transform="translate(1285, 10)">
            <path d="M18 102 Q15 60 12 20" stroke="#6B472C" strokeWidth="4" strokeLinecap="round" />
            <path d="M12 20 C-2 14 -12 20 -16 28 C-4 25 4 23 12 20 Z" fill="#3D703A" />
            <path d="M12 20 C26 14 36 20 40 28 C28 25 20 23 12 20 Z" fill="#5B8F47" />
            <path d="M12 20 C-4 26 -10 36 -8 44 C-2 35 4 28 12 20 Z" fill="#477A45" />
            <path d="M12 20 C28 26 34 36 32 44 C26 35 20 28 12 20 Z" fill="#477A45" />
          </g>
        </svg>
      </div>

      {/* Mobile-only (<=767px) animated farm landscape transition into Footer */}
      <div className="partner-mobile-landscape" aria-hidden="true">
        <svg viewBox="0 0 430 108" fill="none" preserveAspectRatio="none" className="partner-mobile-landscape-svg">
          <defs>
            <linearGradient id="pmHillMain" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#86CA3F" />
              <stop offset="55%" stopColor="#3B8B23" />
              <stop offset="100%" stopColor="#133D1B" />
            </linearGradient>
            <linearGradient id="pmHillRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ED94C" />
              <stop offset="60%" stopColor="#469626" />
              <stop offset="100%" stopColor="#133D1B" />
            </linearGradient>
            <radialGradient id="pmLightDot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDE0" />
              <stop offset="45%" stopColor="#D7FF52" />
              <stop offset="100%" stopColor="#D7FF52" stopOpacity="0" />
            </radialGradient>
            <clipPath id="pmFooterWaveClip" clipPathUnits="objectBoundingBox">
              <path d="M 0 0 H 1 V 0.73 C 0.903 0.64, 0.882 0.88, 0.764 0.77 C 0.660 0.67, 0.597 0.65, 0.500 0.78 C 0.389 0.94, 0.326 1.0, 0.229 0.86 C 0.125 0.72, 0.059 0.73, 0 0.90 Z" />
            </clipPath>
          </defs>

          <g clipPath="url(#pmFooterWaveClip)">

          {/* Soft cream-green back hills */}
          <path d="M0 52 Q95 30 190 54 T430 34 V108 H0 Z" fill="#E6F2CE" opacity="0.8" />
          <path d="M0 64 Q120 44 235 66 T430 46 V108 H0 Z" fill="#C7E594" opacity="0.72" />

          {/* Trees & sprout silhouettes */}
          <g fill="#5C9438" opacity="0.85">
            <rect x="244" y="42" width="2.5" height="12" />
            <circle cx="245" cy="39" r="6" />
            <circle cx="240" cy="41" r="4" />
            <circle cx="250" cy="41" r="4" />
            <rect x="268" y="45" width="2" height="10" />
            <circle cx="269" cy="42" r="5" />
            <rect x="372" y="36" width="2.5" height="14" />
            <circle cx="373" cy="33" r="6.5" />
            <rect x="394" y="39" width="2.2" height="12" />
            <circle cx="395" cy="36" r="5.5" />
          </g>

          {/* Left sprout */}
          <g className="partner-mobile-sprout">
            <path d="M46 66 Q46 56 46 48" stroke="#4D8B26" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M46 55 C38 51 35 45 40 43 C44 45 46 50 46 55 Z" fill="#6BB319" />
            <path d="M46 53 C54 49 57 43 52 41 C48 43 46 48 46 53 Z" fill="#8CD12D" />
          </g>

          {/* Miniature tractor driving slowly along right ridge */}
          <g className="partner-mobile-tractor">
            <rect x="318" y="33" width="13" height="7" rx="1.5" fill="#4D8E26" />
            <rect x="325" y="28" width="6" height="6" rx="1" fill="#69B032" />
            <circle cx="320" cy="41" r="2.8" fill="#234818" />
            <circle cx="329" cy="40.5" r="3.6" fill="#234818" />
            <circle cx="329" cy="40.5" r="1.6" fill="#D5F28B" />
          </g>

          {/* Foreground green hills */}
          <path d="M0 64 C95 48, 175 88, 285 68 C355 56, 395 42, 430 48 V108 H0 Z" fill="url(#pmHillRight)" />
          <path d="M0 72 C105 52, 200 94, 315 74 C370 64, 405 68, 430 74 V108 H0 Z" fill="url(#pmHillMain)" />

          {/* Curved farmland furrow lines */}
          <path d="M235 84 Q325 56 428 62" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
          <path d="M250 92 Q335 66 428 72" stroke="rgba(255,255,255,0.32)" strokeWidth="0.9" />
          <path d="M270 98 Q350 76 428 82" stroke="rgba(255,255,255,0.26)" strokeWidth="0.8" />

          {/* Thin glowing curved lines */}
          <path
            id="pmGlowPathA"
            d="M0 58 C95 44, 185 74, 300 58 C360 50, 400 44, 430 48"
            stroke="rgba(218, 255, 118, 0.72)"
            strokeWidth="1.2"
          />
          <path
            id="pmGlowPathB"
            d="M0 68 C110 54, 210 80, 330 66 C375 60, 405 58, 430 62"
            stroke="rgba(195, 245, 92, 0.55)"
            strokeWidth="1"
          />

          {/* Travelling glowing light particles locked to exact paths */}
          <circle r="4" fill="url(#pmLightDot)">
            <animateMotion dur="6.5s" begin="0s" repeatCount="indefinite" calcMode="linear">
              <mpath href="#pmGlowPathA" />
            </animateMotion>
          </circle>
          <circle r="3.2" fill="url(#pmLightDot)">
            <animateMotion dur="6.5s" begin="-3.25s" repeatCount="indefinite" calcMode="linear">
              <mpath href="#pmGlowPathA" />
            </animateMotion>
          </circle>
          <circle r="3.6" fill="url(#pmLightDot)">
            <animateMotion dur="7.8s" begin="-2.1s" repeatCount="indefinite" calcMode="linear">
              <mpath href="#pmGlowPathB" />
            </animateMotion>
          </circle>

          {/* Floating leaves */}
          <path className="partner-mobile-float-leaf" d="M162 66 C166 58 176 54 184 56 C180 64 170 68 162 66 Z" fill="#6BB319" />
          <path className="partner-mobile-float-leaf partner-mobile-float-leaf--2" d="M386 24 C390 17 398 14 405 16 C401 23 393 26 386 24 Z" fill="#8CD12D" />
          </g>
        </svg>
      </div>
    </section>
  );
}
