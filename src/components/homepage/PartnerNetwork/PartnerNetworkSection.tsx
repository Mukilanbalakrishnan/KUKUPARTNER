import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CirclePlay, Handshake } from 'lucide-react';
import { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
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
  const reducedMotion = useReducedMotion();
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
    </section>
  );
}
