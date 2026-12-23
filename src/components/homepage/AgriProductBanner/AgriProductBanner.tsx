import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, Sprout } from 'lucide-react';
import { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import { useFoliageSway } from '../../../hooks/useFoliageSway';
import './AgriProductBanner.css';
import { BannerBackgroundWaves } from './BannerBackgroundWaves';
import { BannerBenefitCards } from './BannerBenefitCards';
import { BannerDecorativeLeaves } from './BannerDecorativeLeaves';
import { BannerLandscapeLeaf } from './BannerLandscapeLeaf';
import { BannerProductComposition } from './BannerProductComposition';
import { BotanicalUnderline } from './BotanicalUnderline';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface AgriProductBannerProps {
  farmLandscape?: string;
  productComposition?: string;
  productFallback?: string;
}

export function AgriProductBanner({
  farmLandscape = '/assets/testimonials/testimonial-card-sunrise.webp',
  productComposition = '/assets/agri-banner/product-composition.webp',
  productFallback = '/assets/experiences/experience-fresh-harvest.webp',
}: AgriProductBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  useFoliageSway(bannerRef);
  const navigate = useNavigate();

  const handleShopProducts = useCallback(() => {
    navigate('/experiences');
  }, [navigate]);

  const handleHowItWorks = useCallback(() => {
    const journeyEl = document.getElementById('farm-experience-journey');
    if (journeyEl) {
      journeyEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/workshops');
    }
  }, [navigate]);

  useGSAP(
    () => {
      if (reducedMotion || !bannerRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      tl.from('.js-agri-fade', {
        y: 12,
        duration: 0.5,
        stagger: 0.08,
        immediateRender: false,
        clearProps: 'transform,opacity',
      })
        .from(
          '.js-agri-landscape',
          {
            scale: 0.97,
            duration: 0.65,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '.js-agri-product',
          {
            scale: 0.97,
            y: 12,
            duration: 0.6,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.js-agri-benefit',
          {
            x: 14,
            duration: 0.45,
            stagger: 0.1,
            immediateRender: false,
            clearProps: 'transform,opacity',
          },
          '-=0.4'
        );
    },
    { scope: bannerRef, dependencies: [reducedMotion] }
  );

  return (
    <section
      ref={bannerRef}
      className="agri-banner-wrapper"
      aria-label="Premium Agri Services for Higher Yield"
    >
      {/* Mobile-only top 16px decorative gap with varied SVG leaves */}
      <div className="agri-mobile-gap agri-mobile-gap--top" aria-hidden="true">
        <svg viewBox="0 0 40 40" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--t1">
          <path d="M8 34 C7 22, 14 10, 32 6 C30 20, 22 30, 8 34 Z" fill="#6BB319" />
          <path d="M8 34 C18 25, 26 15, 32 6 C22 15, 14 24, 8 34 Z" fill="#8CD12D" />
        </svg>
        <svg viewBox="0 0 48 36" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--t2">
          <path d="M6 30 Q22 20 40 8" stroke="#4D910E" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 24 C12 16, 15 8, 22 6 C24 14, 21 20, 16 24 Z" fill="#6BB319" />
          <path d="M26 17 C28 9, 34 5, 41 7 C38 14, 32 18, 26 17 Z" fill="#8CD12D" />
          <path d="M24 20 C31 20, 37 23, 40 29 C32 30, 26 26, 24 20 Z" fill="#5BA314" />
        </svg>
        <svg viewBox="0 0 44 40" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--t3">
          <path d="M8 32 C7 20, 16 10, 32 6 C30 20, 21 28, 8 32 Z" fill="#6BB319" />
          <path d="M14 32 C22 24, 32 21, 40 24 C34 32, 23 35, 14 32 Z" fill="#4D910E" />
        </svg>
      </div>

      <div className="agri-product-banner">
        <div className="agri-banner-glow" aria-hidden="true" />

        <BannerBackgroundWaves />

        <div className="agri-banner-content">
          <div className="agri-season-badge js-agri-fade">
            <Sprout size={16} strokeWidth={2} className="text-[#2D6E1E]" aria-hidden="true" />
            <span>New Season Collection</span>
          </div>

          <h2 className="agri-banner-heading js-agri-fade">
            <span className="heading-premium">Premium</span>
            <span className="heading-products">Agri Services</span>
            <span className="heading-yield">
              for <strong>Higher Yield</strong>
            </span>
          </h2>

          <BotanicalUnderline />

          <p className="agri-banner-description js-agri-fade">
            Expert farm consultation, crop care, and end-to-end management services for healthy and productive farms.
          </p>

          <div className="agri-banner-actions js-agri-fade">
            <button
              type="button"
              onClick={handleShopProducts}
              className="agri-shop-button"
            >
              <Sprout size={17} strokeWidth={2} aria-hidden="true" />
              <span>Explore Agri Services</span>
              <ArrowRight size={16} strokeWidth={2.2} className="agri-shop-arrow" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleHowItWorks}
              className="agri-how-button"
            >
              <span className="agri-play-icon" aria-hidden="true">
                <Play size={13} fill="currentColor" strokeWidth={1.6} className="translate-x-[1px]" />
              </span>
              <span>How It Works</span>
            </button>
          </div>
        </div>

        <div className="agri-visual-stage">
          <BannerDecorativeLeaves />
          <BannerLandscapeLeaf farmLandscape={farmLandscape} />
          <BannerProductComposition
            primarySrc={productComposition}
            fallbackSrc={productFallback}
          />
        </div>

        <BannerBenefitCards />
      </div>

      {/* Mobile-only bottom 16px decorative gap with varied SVG leaves */}
      <div className="agri-mobile-gap agri-mobile-gap--bottom" aria-hidden="true">
        <svg viewBox="0 0 44 40" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--b1">
          <path d="M8 32 C7 20, 16 10, 32 6 C30 20, 21 28, 8 32 Z" fill="#6BB319" />
          <path d="M14 32 C22 24, 32 21, 40 24 C34 32, 23 35, 14 32 Z" fill="#4D910E" />
        </svg>
        <svg viewBox="0 0 40 40" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--b2">
          <path d="M8 34 C7 22, 14 10, 32 6 C30 20, 22 30, 8 34 Z" fill="#6BB319" />
          <path d="M8 34 C18 25, 26 15, 32 6 C22 15, 14 24, 8 34 Z" fill="#8CD12D" />
        </svg>
        <svg viewBox="0 0 48 36" fill="none" className="agri-mobile-outer-leaf agri-mobile-outer-leaf--b3">
          <path d="M6 30 Q22 20 40 8" stroke="#4D910E" strokeWidth="2" strokeLinecap="round" />
          <path d="M16 24 C12 16, 15 8, 22 6 C24 14, 21 20, 16 24 Z" fill="#6BB319" />
          <path d="M26 17 C28 9, 34 5, 41 7 C38 14, 32 18, 26 17 Z" fill="#8CD12D" />
          <path d="M24 20 C31 20, 37 23, 40 29 C32 30, 26 26, 24 20 Z" fill="#5BA314" />
        </svg>
      </div>
    </section>
  );
}
