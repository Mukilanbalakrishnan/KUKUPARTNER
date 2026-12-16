import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play, ShoppingCart, Sprout } from 'lucide-react';
import { useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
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
      aria-label="Premium Agri Products for Higher Yield"
    >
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
            <span className="heading-products">Agri Products</span>
            <span className="heading-yield">
              for <strong>Higher Yield</strong>
            </span>
          </h2>

          <BotanicalUnderline />

          <p className="agri-banner-description js-agri-fade">
            High-quality seeds, fertilizers, and crop care solutions for healthy and productive farms.
          </p>

          <div className="agri-banner-actions js-agri-fade">
            <button
              type="button"
              onClick={handleShopProducts}
              className="agri-shop-button"
            >
              <ShoppingCart size={17} strokeWidth={2} aria-hidden="true" />
              <span>Shop Agri Products</span>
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
    </section>
  );
}
