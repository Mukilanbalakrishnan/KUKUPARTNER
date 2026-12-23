import { ArrowRight, Play, Sprout } from 'lucide-react';

interface HeroContentProps {
  onExploreProducts: () => void;
  onWatchVideo: (triggerEl?: HTMLElement | null) => void;
}

export function HeroContent({ onExploreProducts, onWatchVideo }: HeroContentProps) {
  return (
    <div className="hero-content">
      <div className="hero-eyebrow js-hero-fade">
        <span className="eyebrow-line-short" aria-hidden="true" />
        <span>SUSTAINABLE AGRICULTURE</span>
        <span className="eyebrow-line-long" aria-hidden="true" />
      </div>

      <h1 className="hero-heading">
        <span className="hero-heading-white js-hero-line">
          Farming Solutions for a
        </span>
        <span className="hero-heading-green js-hero-line">
          Greener Tomorrow
        </span>
      </h1>

      <svg
        className="hero-botanical-underline js-hero-fade"
        viewBox="0 0 650 70"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="js-hero-underline-stem"
          d="M 4 58 C 135 46, 255 48, 365 53 C 480 60, 550 66, 590 31"
          stroke="#C4F500"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          className="js-hero-underline-leaf"
          d="M 586 34 C 565 15, 575 5, 590 0 C 604 13, 602 25, 586 34 Z"
          fill="#B7F000"
        />
        <path
          className="js-hero-underline-leaf"
          d="M 590 35 C 607 5, 629 3, 648 0 C 638 25, 620 39, 590 35 Z"
          fill="#C4F500"
        />
        <path
          d="M 590 34 Q 617 15 639 5"
          stroke="#79B900"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <p className="hero-description js-hero-fade">
        Quality agri services, expert consultation and end-to-end farm management for higher yield and better profits.
      </p>

      <div className="hero-actions js-hero-fade">
        <button
          type="button"
          onClick={onExploreProducts}
          className="hero-primary-cta"
        >
          <Sprout size={17} strokeWidth={2} aria-hidden="true" />
          <span>Explore Our Services</span>
          <ArrowRight size={16} strokeWidth={2.2} className="hero-cta-arrow" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={(e) => onWatchVideo(e.currentTarget)}
          className="hero-secondary-cta"
        >
          <span className="hero-play-circle" aria-hidden="true">
            <Play size={11} fill="currentColor" strokeWidth={1.5} className="translate-x-[1px]" />
          </span>
          <span>Watch Our Story</span>
        </button>
      </div>
    </div>
  );
}
