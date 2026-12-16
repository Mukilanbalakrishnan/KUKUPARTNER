import { useId } from 'react';

const FILMSTRIP_FRAMES = [
  { href: '/photos/image3.webp', x: 12, y: 42, w: 94, h: 68, rot: -10 },
  { href: '/images/partner-farmer.webp', x: 118, y: 60, w: 94, h: 68, rot: 14 },
  { href: '/photos/image1.webp', x: 224, y: 94, w: 94, h: 68, rot: 10 },
  { href: '/photos/image4.webp', x: 332, y: 106, w: 94, h: 68, rot: -8 },
  { href: '/images/hero-sunrise-forest.webp', x: 440, y: 80, w: 96, h: 68, rot: -16 },
];

const SPROCKET_TOP = [
  { x: 10, y: 31, rot: -14 },
  { x: 44, y: 34, rot: -6 },
  { x: 78, y: 40, rot: 6 },
  { x: 112, y: 50, rot: 14 },
  { x: 146, y: 63, rot: 18 },
  { x: 180, y: 77, rot: 18 },
  { x: 214, y: 90, rot: 14 },
  { x: 248, y: 101, rot: 8 },
  { x: 282, y: 108, rot: 2 },
  { x: 316, y: 111, rot: -4 },
  { x: 350, y: 109, rot: -10 },
  { x: 384, y: 103, rot: -14 },
  { x: 418, y: 95, rot: -16 },
  { x: 452, y: 84, rot: -18 },
  { x: 486, y: 72, rot: -18 },
  { x: 520, y: 60, rot: -18 },
];

const SPROCKET_BOTTOM = [
  { x: 6, y: 112, rot: -10 },
  { x: 40, y: 114, rot: 0 },
  { x: 74, y: 121, rot: 12 },
  { x: 108, y: 132, rot: 18 },
  { x: 142, y: 145, rot: 20 },
  { x: 176, y: 159, rot: 18 },
  { x: 210, y: 172, rot: 14 },
  { x: 244, y: 183, rot: 8 },
  { x: 278, y: 190, rot: 2 },
  { x: 312, y: 193, rot: -4 },
  { x: 346, y: 190, rot: -10 },
  { x: 380, y: 184, rot: -14 },
  { x: 414, y: 175, rot: -16 },
  { x: 448, y: 164, rot: -18 },
  { x: 482, y: 152, rot: -18 },
  { x: 516, y: 140, rot: -18 },
];

export function DecorativeFilmstrip() {
  const uid = useId().replace(/:/g, '');
  const fadeGradId = `filmFadeGrad-${uid}`;
  const fadeMaskId = `filmFadeMask-${uid}`;
  const stripClipId = `filmStripClip-${uid}`;

  return (
    <div className="videos-ref-filmstrip" aria-hidden="true">
      <svg viewBox="0 0 620 240" preserveAspectRatio="xMinYMid meet">
        <defs>
          <linearGradient id={fadeGradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <mask id={fadeMaskId}>
            <rect x="0" y="0" width="620" height="240" fill={`url(#${fadeGradId})`} />
          </mask>

          <clipPath id={stripClipId}>
            <path
              d="M-20 45
                 C80 5 150 65 250 105
                 C350 145 430 120 560 70
                 L590 145
                 C450 200 350 215 240 175
                 C140 135 70 85 -20 120 Z"
            />
          </clipPath>
        </defs>

        <g mask={`url(#${fadeMaskId})`}>
          {/* Curved dark olive-green filmstrip body */}
          <path
            d="M-20 45
               C80 5 150 65 250 105
               C350 145 430 120 560 70
               L590 145
               C450 200 350 215 240 175
               C140 135 70 85 -20 120 Z"
            fill="#35482A"
          />

          {/* Photographic frames clipped inside the filmstrip curve */}
          <g clipPath={`url(#${stripClipId})`}>
            {FILMSTRIP_FRAMES.map((frame, i) => (
              <g
                key={i}
                transform={`rotate(${frame.rot} ${frame.x + frame.w / 2} ${frame.y + frame.h / 2})`}
              >
                <image
                  href={frame.href}
                  x={frame.x}
                  y={frame.y}
                  width={frame.w}
                  height={frame.h}
                  preserveAspectRatio="xMidYMid slice"
                  opacity="0.88"
                />
                <rect
                  x={frame.x}
                  y={frame.y}
                  width={frame.w}
                  height={frame.h}
                  fill="none"
                  stroke="#22301A"
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </g>

          {/* Cream sprocket perforation holes along upper & lower edges */}
          {SPROCKET_TOP.map((hole, i) => (
            <rect
              key={`top-${i}`}
              x={hole.x}
              y={hole.y}
              width="12"
              height="8"
              rx="1.5"
              fill="#F8F4E8"
              opacity="0.82"
              transform={`rotate(${hole.rot} ${hole.x + 6} ${hole.y + 4})`}
            />
          ))}

          {SPROCKET_BOTTOM.map((hole, i) => (
            <rect
              key={`bot-${i}`}
              x={hole.x}
              y={hole.y}
              width="12"
              height="8"
              rx="1.5"
              fill="#F8F4E8"
              opacity="0.82"
              transform={`rotate(${hole.rot} ${hole.x + 6} ${hole.y + 4})`}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
