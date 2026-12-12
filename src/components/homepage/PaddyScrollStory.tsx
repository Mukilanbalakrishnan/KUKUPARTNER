import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STAGES = [
  { num: '01', label: 'Seed Sown', desc: 'Living Landscapes' },
  { num: '02', label: 'Sprouting', desc: 'Ways to Experience' },
  { num: '03', label: 'Tillering', desc: 'Partner Farms & Trust' },
  { num: '04', label: 'Panicle', desc: 'Journey & Farm Stays' },
  { num: '05', label: 'Harvest', desc: 'Workshops & Stories' },
] as const;

function PaddyPlant3D({ stage }: { stage: number }) {
  return (
    <svg
      viewBox="0 0 160 200"
      className="paddy-traveler__svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="paddySoilGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(44, 74, 52, 0.22)" />
          <stop offset="100%" stopColor="rgba(44, 74, 52, 0)" />
        </radialGradient>
        <linearGradient id="paddyGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f6dc92" />
          <stop offset="100%" stopColor="#c99a3b" />
        </linearGradient>
        <linearGradient id="paddyGreen" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#2c4a34" />
          <stop offset="100%" stopColor="#7ec97a" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="80" cy="176" rx="52" ry="12" fill="url(#paddySoilGlow)" />

      {/* Soil mound */}
      <path
        d="M36 174 Q80 156 124 174"
        fill="none"
        stroke="#4f6b53"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* STAGE 0: Seed thrown into soil */}
      {stage === 0 && (
        <g className="paddy-traveler__stage">
          {/* Throw trajectory arc */}
          <path
            d="M128 38 Q92 64 80 156"
            fill="none"
            stroke="rgba(201, 154, 59, 0.45)"
            strokeWidth="2"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          {/* Falling golden paddy seed */}
          <g className="paddy-traveler__seed-drop">
            <ellipse
              cx="80"
              cy="148"
              rx="8"
              ry="13"
              transform="rotate(-24 80 148)"
              fill="url(#paddyGold)"
            />
            <path
              d="M84 158 Q90 166 85 172"
              fill="none"
              stroke="#9dc49e"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
        </g>
      )}

      {/* STAGE 1: Sprouting shoots */}
      {stage === 1 && (
        <g className="paddy-traveler__stage">
          <ellipse cx="80" cy="166" rx="7" ry="4" fill="#c99a3b" />
          <path
            d="M80 166 Q76 132 58 106"
            fill="none"
            stroke="url(#paddyGreen)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M80 166 Q86 126 104 102"
            fill="none"
            stroke="#6bb868"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M80 166 Q80 138 80 118"
            fill="none"
            stroke="#9ee09a"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* STAGE 2: Lush Tillering Stalks */}
      {stage === 2 && (
        <g className="paddy-traveler__stage">
          <path
            d="M78 168 Q64 114 38 74"
            fill="none"
            stroke="#3d6b47"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M80 168 Q75 104 64 56"
            fill="none"
            stroke="url(#paddyGreen)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M80 168 Q82 98 86 48"
            fill="none"
            stroke="#8fd18b"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M82 168 Q94 112 118 72"
            fill="none"
            stroke="#5ea660"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* STAGE 3: Flowering & Arching Panicles */}
      {stage === 3 && (
        <g className="paddy-traveler__stage">
          <path
            d="M76 168 Q68 96 42 52"
            fill="none"
            stroke="#4c7d55"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M80 168 Q78 88 72 36"
            fill="none"
            stroke="url(#paddyGreen)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M84 168 Q92 94 116 54"
            fill="none"
            stroke="#5ea660"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Arching grain panicles */}
          <path
            d="M72 36 Q52 34 38 56"
            fill="none"
            stroke="url(#paddyGold)"
            strokeWidth="4"
            strokeDasharray="3 6"
            strokeLinecap="round"
          />
          <path
            d="M86 46 Q106 42 122 66"
            fill="none"
            stroke="url(#paddyGold)"
            strokeWidth="4"
            strokeDasharray="3 6"
            strokeLinecap="round"
          />
          <path
            d="M52 60 Q36 58 26 78"
            fill="none"
            stroke="#e3c574"
            strokeWidth="3.5"
            strokeDasharray="2 5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* STAGE 4: Full Golden Harvest Sheaf */}
      {stage === 4 && (
        <g className="paddy-traveler__stage">
          {/* Golden stalks */}
          <path
            d="M70 168 Q68 104 42 48"
            fill="none"
            stroke="#c99a3b"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M76 168 Q75 94 64 32"
            fill="none"
            stroke="#e3bc62"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M82 168 Q84 92 94 30"
            fill="none"
            stroke="url(#paddyGold)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M88 168 Q92 104 118 48"
            fill="none"
            stroke="#c99a3b"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Heavy golden grain heads */}
          <ellipse cx="40" cy="48" rx="5.5" ry="12" transform="rotate(-32 40 48)" fill="url(#paddyGold)" />
          <ellipse cx="62" cy="32" rx="6" ry="13" transform="rotate(-14 62 32)" fill="#f7dc94" />
          <ellipse cx="96" cy="30" rx="6" ry="13" transform="rotate(14 96 30)" fill="#f7dc94" />
          <ellipse cx="120" cy="48" rx="5.5" ry="12" transform="rotate(32 120 48)" fill="url(#paddyGold)" />

          {/* Harvest tie band */}
          <path
            d="M64 134 Q80 142 96 134"
            fill="none"
            stroke="#2c4a34"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}

export function PaddyScrollStory() {
  const laneRef = useRef<HTMLDivElement>(null);
  const object3dRef = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !laneRef.current || !object3dRef.current) return;

      const target = laneRef.current.parentElement;
      if (!target) return;

      ScrollTrigger.create({
        trigger: target,
        start: 'top 25%',
        end: 'bottom 80%',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          const nextStage = Math.min(
            STAGES.length - 1,
            Math.floor(p * STAGES.length)
          );
          setStageIndex((prev) => (prev !== nextStage ? nextStage : prev));

          // 3D weaving motion across sections as user scrolls
          if (object3dRef.current) {
            gsap.set(object3dRef.current, {
              x: Math.sin(p * Math.PI * 3) * -45,
              rotateY: Math.sin(p * Math.PI * 4) * 18,
              rotateX: Math.cos(p * Math.PI * 2) * 10,
              scale: 0.92 + p * 0.18,
            });
          }
        },
      });
    },
    { scope: laneRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  if (reducedMotion) return null;

  const current = STAGES[stageIndex] ?? STAGES[0];

  return (
    <div ref={laneRef} className="paddy-journey-lane" aria-hidden="true">
      <div className="paddy-traveler">
        <div ref={object3dRef} className="paddy-traveler__3d">
          <PaddyPlant3D stage={stageIndex} />
          <div className="paddy-traveler__tag">
            <span className="paddy-traveler__num">{current.num}</span>
            <span className="paddy-traveler__label">{current.label}</span>
          </div>
        </div>
      </div>
    </div>
  );
}