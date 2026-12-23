import gsap from 'gsap';
import { Sprout } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import './SeedToLifePreloader.css';

function shouldShowPreloader(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function SeedToLifePreloader() {
  const [visible, setVisible] = useState<boolean>(() => shouldShowPreloader());
  const [revealing, setRevealing] = useState(false);
  const [progress, setProgress] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const ringGradId = useId();
  const soilGradId = useId();
  const seedGradId = useId();
  const stemGradId = useId();
  const leafGradLId = useId();
  const leafGradRId = useId();

  useEffect(() => {
    if (!visible || revealing) {
      document.body.style.overflow = '';
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, revealing]);

  useEffect(() => {
    if (!visible || !rootRef.current) return;

    const ctx = gsap.context(() => {
      const root = rootRef.current;
      if (!root) return;

      const ringPath = root.querySelector<SVGCircleElement>('.js-pre-ring-progress');
      if (ringPath) {
        const len = ringPath.getTotalLength();
        gsap.set(ringPath, { strokeDasharray: len, strokeDashoffset: len });
      }

      const rootPaths = root.querySelectorAll<SVGPathElement>('.js-pre-root');
      rootPaths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const stemPath = root.querySelector<SVGPathElement>('.js-pre-stem');
      if (stemPath) {
        const len = stemPath.getTotalLength();
        gsap.set(stemPath, { strokeDasharray: len, strokeDashoffset: len });
      }

      gsap.set('.js-pre-seed', { y: -88, rotation: -18, opacity: 0, transformOrigin: '50% 50%', force3D: true });
      gsap.set('.js-pre-particle', { scale: 0.3, opacity: 0, force3D: true });
      gsap.set('.js-pre-leaf-l', { scale: 0, rotation: 22, opacity: 0, transformOrigin: '100% 100%', force3D: true });
      gsap.set('.js-pre-leaf-r', { scale: 0, rotation: -22, opacity: 0, transformOrigin: '0% 100%', force3D: true });

      const tl = gsap.timeline({
        onUpdate: () => {
          setProgress(Math.min(100, Math.round(tl.progress() * 100)));
        },
        onComplete: () => {
          setVisible(false);
        },
      });

      // Continuous corner foliage sway
      tl.to('.js-pre-corner-l', { rotation: 5, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: '0% 0%', force3D: true }, 0)
        .to('.js-pre-corner-r', { rotation: -5, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: '100% 0%', force3D: true }, 0.1);

      // 1. Seed drops into soil island (0 - 0.55s)
      tl.to('.js-pre-seed', { y: 0, rotation: 0, opacity: 1, duration: 0.5, ease: 'power2.in', force3D: true }, 0)
        .to('.js-pre-particle-l', { x: -14, y: -7, scale: 1.1, opacity: 0.8, duration: 0.16, ease: 'power2.out', force3D: true }, 0.46)
        .to('.js-pre-particle-r', { x: 14, y: -7, scale: 1.1, opacity: 0.8, duration: 0.16, ease: 'power2.out', force3D: true }, 0.46)
        .to('.js-pre-particle', { y: 4, opacity: 0, duration: 0.18, ease: 'power1.in', force3D: true }, 0.6);

      // 2. Roots grow beneath soil & stem emerges (0.55 - 1.2s)
      tl.to('.js-pre-root', { strokeDashoffset: 0, duration: 0.42, stagger: 0.06, ease: 'power1.inOut' }, 0.55)
        .to('.js-pre-stem', { strokeDashoffset: 0, duration: 0.55, ease: 'sine.inOut' }, 0.72);

      // 3. Leaves unfold (1.2 - 1.85s)
      tl.to('.js-pre-leaf-l', { scale: 1, rotation: 0, opacity: 1, duration: 0.48, ease: 'back.out(1.4)', force3D: true }, 1.2)
        .to('.js-pre-leaf-r', { scale: 1, rotation: 0, opacity: 1, duration: 0.48, ease: 'back.out(1.4)', force3D: true }, 1.35);

      // 4. Circular progress ring & progress bar fill smoothly (0 - 2.4s)
      if (ringPath) {
        tl.to(ringPath, { strokeDashoffset: 0, duration: 2.35, ease: 'power1.inOut' }, 0.05);
      }
      tl.to('.js-pre-bar-fill', { scaleX: 1, duration: 2.35, ease: 'power1.inOut', force3D: true }, 0.05);

      // 5. Logo, tagline & bar reveal (0.4 - 1.0s)
      tl.to('.js-pre-brand', { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', force3D: true }, 0.4);

      // 6. Smooth 400ms exit transition into loaded page (2.6 - 3.0s)
      tl.call(() => setRevealing(true), undefined, 2.6)
        .to(rootRef.current, { opacity: 0, duration: 0.4, ease: 'power2.inOut', force3D: true }, 2.6);
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className={`kuku-preloader ${revealing ? 'kuku-preloader--revealing' : ''}`}
      aria-hidden="true"
    >
      {/* Isolated vegetation sway layers (only trees/palms sway; farmhouse, mountains, sky stay stationary) */}
      <div className="kuku-preloader__sway-tree" aria-hidden="true" />
      <div className="kuku-preloader__sway-palm" aria-hidden="true" />

      {/* Layered agricultural hills & farmland at bottom */}
      <div className="kuku-preloader__landscape">
        <img
          src="/assets/testimonials/testimonials-farmland-panorama.webp"
          alt=""
          loading="eager"
          decoding="sync"
        />
      </div>

      {/* Corner botanical leaves */}
      <img
        src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
        alt=""
        className="kuku-preloader__corner-leaf kuku-preloader__corner-leaf--tl js-pre-corner-l"
      />
      <img
        src="/leaf/Watercolor%20Leafy%20Branch%20with%20Buds-4.webp"
        alt=""
        className="kuku-preloader__corner-leaf kuku-preloader__corner-leaf--tr js-pre-corner-r"
      />
      <img
        src="/leaf/Monstera%20and%20Palm%20Leaf%20Arrangement-2.webp"
        alt=""
        className="kuku-preloader__corner-leaf kuku-preloader__corner-leaf--bl js-pre-corner-l"
      />
      <img
        src="/leaf/Tropical%20Monstera%20and%20Palm%20Foliage%20Cluster-5.webp"
        alt=""
        className="kuku-preloader__corner-leaf kuku-preloader__corner-leaf--br js-pre-corner-r"
      />

      {/* Centered translucent ivory glass card */}
      <div className="kuku-preloader__center">
        <img
          src="/leaf/Realistic%20Cascading%20Green%20Vine%20Garland-1.webp"
          alt=""
          className="kuku-preloader__card-leaf"
        />
        <div className="kuku-preloader__ring-wrap">
          <svg className="kuku-preloader__ring-svg" viewBox="0 0 240 240" fill="none">
            <defs>
              <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8DB654" />
                <stop offset="100%" stopColor="#2E6F40" />
              </linearGradient>
              <linearGradient id={soilGradId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#B88B58" />
                <stop offset="40%" stopColor="#7A522E" />
                <stop offset="100%" stopColor="#422813" />
              </linearGradient>
              <linearGradient id={seedGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFBA6A" />
                <stop offset="100%" stopColor="#5C3D1A" />
              </linearGradient>
              <linearGradient id={stemGradId} x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#214E2D" />
                <stop offset="100%" stopColor="#4F8A42" />
              </linearGradient>
              <linearGradient id={leafGradLId} x1="100%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#2B5B34" />
                <stop offset="100%" stopColor="#6BA347" />
              </linearGradient>
              <linearGradient id={leafGradRId} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2F6639" />
                <stop offset="100%" stopColor="#7AB351" />
              </linearGradient>
            </defs>

            {/* Outer circular track & progress ring */}
            <circle cx="120" cy="120" r="106" stroke="rgba(255,255,255,0.65)" strokeWidth="10" />
            <circle
              className="js-pre-ring-progress"
              cx="120"
              cy="120"
              r="106"
              stroke={`url(#${ringGradId})`}
              strokeWidth="7"
              strokeLinecap="round"
              transform="rotate(-90 120 120)"
            />

            {/* Soil island */}
            <path d="M52 146 Q120 140 188 146 A68 42 0 0 1 52 146 Z" fill={`url(#${soilGradId})`} />

            {/* Roots */}
            <path className="js-pre-root" d="M120 146 C119 158 114 166 108 174" stroke="#B88B58" strokeWidth="2.2" strokeLinecap="round" />
            <path className="js-pre-root" d="M120 146 C122 159 128 168 134 175" stroke="#B88B58" strokeWidth="2" strokeLinecap="round" />

            {/* Soil particles */}
            <circle className="js-pre-particle js-pre-particle-l" cx="113" cy="144" r="2" fill="#7A522E" />
            <circle className="js-pre-particle js-pre-particle-r" cx="127" cy="144" r="2" fill="#5C3D1A" />

            {/* Seed */}
            <path className="js-pre-seed" d="M120 132 C125 135.5 125.5 143 120 146.5 C114.5 143 115 135.5 120 132 Z" fill={`url(#${seedGradId})`} />

            {/* Stem */}
            <path className="js-pre-stem" d="M120 144 C120 124 119 102 120 80" stroke={`url(#${stemGradId})`} strokeWidth="4" strokeLinecap="round" />

            {/* Unfolding leaves */}
            <path className="js-pre-leaf-l" d="M119 98 C99 93 86 78 90 66 C104 67 116 79 119 98 Z" fill={`url(#${leafGradLId})`} />
            <path className="js-pre-leaf-r" d="M121 90 C141 85 154 70 150 58 C136 59 124 71 121 90 Z" fill={`url(#${leafGradRId})`} />
          </svg>
        </div>

        {/* KUKU PARTNER Logo & Tagline */}
        <div className="kuku-preloader__brand js-pre-brand">
          <div className="kuku-preloader__logo-row">
            <span className="kuku-preloader__logo-mark">
              <Sprout size={19} strokeWidth={2} />
            </span>
            <span className="kuku-preloader__logo-text">
              <strong>KUKU</strong>
              <span>PARTNER</span>
            </span>
          </div>
          <p className="kuku-preloader__tagline">Growing a Greener Tomorrow</p>

          <div className="kuku-preloader__bar-wrap">
            <div className="kuku-preloader__bar-track">
              <div className="kuku-preloader__bar-fill js-pre-bar-fill" />
            </div>
            <span className="kuku-preloader__percent">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
