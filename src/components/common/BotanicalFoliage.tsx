import { useId } from 'react';

export interface BotanicalFoliageProps {
  variant: 'top-canopy' | 'foreground-blur' | 'corner-sprig';
  className?: string;
}

export function BotanicalFoliage({ variant, className = '' }: BotanicalFoliageProps) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'top-canopy') {
    return (
      <svg
        viewBox="0 0 640 160"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={`${uid}-sun`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9dc245" />
            <stop offset="48%" stopColor="#5c8724" />
            <stop offset="100%" stopColor="#2c4812" />
          </linearGradient>
          <linearGradient id={`${uid}-mid`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#7fa832" />
            <stop offset="55%" stopColor="#466b1b" />
            <stop offset="100%" stopColor="#21380d" />
          </linearGradient>
          <linearGradient id={`${uid}-deep`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#598223" />
            <stop offset="100%" stopColor="#1b300a" />
          </linearGradient>
          <filter id={`${uid}-soft`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#182b0c" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Soft out-of-focus background leaves for depth */}
        <g filter={`url(#${uid}-soft)`} opacity="0.45">
          <path d="M90 0 C65 28, 56 64, 70 96 C98 74, 110 38, 90 0 Z" fill={`url(#${uid}-mid)`} />
          <path d="M430 0 C406 32, 404 72, 424 104 C452 80, 456 38, 430 0 Z" fill={`url(#${uid}-mid)`} />
          <path d="M520 6 C490 36, 488 78, 512 112 C542 84, 546 42, 520 6 Z" fill={`url(#${uid}-deep)`} />
        </g>

        {/* Left arching branch */}
        <g filter={`url(#${uid}-shadow)`}>
          <path d="M18 -4 C78 30, 148 36, 224 16" stroke="#395718" strokeWidth="2.4" strokeLinecap="round" />
          {/* Leaf 1 */}
          <path d="M48 12 C22 32, 12 66, 26 96 C52 78, 66 44, 48 12 Z" fill={`url(#${uid}-sun)`} />
          <path d="M46 16 C39 42, 34 66, 27 91" stroke="#cde280" strokeWidth="0.9" strokeOpacity="0.5" />
          {/* Leaf 2 */}
          <path d="M84 26 C58 46, 52 80, 70 108 C94 86, 102 52, 84 26 Z" fill={`url(#${uid}-mid)`} />
          <path d="M82 30 C77 56, 74 78, 70 102" stroke="#bed66c" strokeWidth="0.9" strokeOpacity="0.42" />
          {/* Leaf 3 */}
          <path d="M124 30 C108 54, 114 84, 136 100 C152 74, 146 44, 124 30 Z" fill={`url(#${uid}-sun)`} />
          <path d="M125 34 C128 56, 132 76, 136 95" stroke="#d5e88b" strokeWidth="0.85" strokeOpacity="0.48" />
          {/* Leaf 4 */}
          <path d="M164 26 C158 50, 170 72, 192 80 C198 54, 186 32, 164 26 Z" fill={`url(#${uid}-deep)`} />
          {/* Leaf 5 */}
          <path d="M198 18 C202 38, 218 50, 236 48 C232 28, 218 16, 198 18 Z" fill={`url(#${uid}-sun)`} />
        </g>

        {/* Right fuller canopy branch */}
        <g filter={`url(#${uid}-shadow)`}>
          <path d="M350 -4 C418 32, 496 42, 620 12" stroke="#2f4a14" strokeWidth="2.8" strokeLinecap="round" />
          {/* Leaf 1 */}
          <path d="M382 14 C354 38, 350 74, 370 102 C394 80, 402 44, 382 14 Z" fill={`url(#${uid}-mid)`} />
          <path d="M380 19 C375 46, 373 72, 370 97" stroke="#c0d96f" strokeWidth="0.9" strokeOpacity="0.45" />
          {/* Leaf 2 */}
          <path d="M430 28 C406 54, 412 88, 438 110 C456 82, 454 48, 430 28 Z" fill={`url(#${uid}-sun)`} />
          <path d="M430 33 C431 58, 434 82, 438 104" stroke="#d6ea8e" strokeWidth="0.95" strokeOpacity="0.5" />
          {/* Leaf 3 */}
          <path d="M484 32 C464 62, 476 98, 508 114 C522 82, 512 46, 484 32 Z" fill={`url(#${uid}-deep)`} />
          <path d="M486 38 C492 64, 498 86, 506 108" stroke="#9ec055" strokeWidth="0.9" strokeOpacity="0.35" />
          {/* Leaf 4 */}
          <path d="M542 26 C510 42, 492 74, 494 108 C532 102, 558 70, 542 26 Z" fill={`url(#${uid}-sun)`} />
          <path d="M538 32 C522 58, 508 82, 497 103" stroke="#d9ed92" strokeWidth="1" strokeOpacity="0.52" />
          {/* Leaf 5 */}
          <path d="M594 18 C556 32, 534 66, 540 104 C582 96, 610 62, 594 18 Z" fill={`url(#${uid}-mid)`} />
          <path d="M589 24 C570 52, 554 76, 543 99" stroke="#b9d468" strokeWidth="1" strokeOpacity="0.4" />
          {/* Leaf 6 edge */}
          <path d="M636 10 C606 30, 596 66, 614 96 C640 78, 650 42, 636 10 Z" fill={`url(#${uid}-deep)`} />
        </g>
      </svg>
    );
  }

  if (variant === 'foreground-blur') {
    return (
      <svg
        viewBox="0 0 240 260"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id={`${uid}-fg1`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9ec442" />
            <stop offset="55%" stopColor="#588222" />
            <stop offset="100%" stopColor="#264010" />
          </linearGradient>
          <linearGradient id={`${uid}-fg2`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2b4812" />
            <stop offset="50%" stopColor="#659229" />
            <stop offset="100%" stopColor="#a7cd4c" />
          </linearGradient>
          <filter id={`${uid}-dof`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        <g filter={`url(#${uid}-dof)`}>
          <path d="M-10 42 C36 28, 86 38, 128 68" stroke="#395717" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 36 C28 4, 62 -6, 94 14 C72 44, 42 52, 18 36 Z" fill={`url(#${uid}-fg1)`} />
          <path d="M64 46 C86 18, 126 16, 154 44 C122 68, 88 68, 64 46 Z" fill={`url(#${uid}-fg2)`} />
          <path d="M40 52 C14 78, 12 118, 36 146 C64 120, 68 80, 40 52 Z" fill={`url(#${uid}-fg1)`} />
          <path d="M98 62 C92 98, 114 134, 150 148 C158 110, 134 74, 98 62 Z" fill={`url(#${uid}-fg2)`} />
          <path d="M-8 168 C22 146, 62 152, 86 182 C54 204, 14 198, -8 168 Z" fill={`url(#${uid}-fg1)`} />
          <path d="M22 232 C50 198, 96 188, 134 210 C102 244, 58 254, 22 232 Z" fill={`url(#${uid}-fg2)`} />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 150"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id={`${uid}-sp1`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2b4812" />
          <stop offset="55%" stopColor="#5a8524" />
          <stop offset="100%" stopColor="#99bf42" />
        </linearGradient>
        <linearGradient id={`${uid}-sp2`} x1="100%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#243e0e" />
          <stop offset="100%" stopColor="#729d2e" />
        </linearGradient>
      </defs>
      <path d="M196 146 C154 110, 118 88, 76 78" stroke="#355216" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M138 102 C100 84, 68 90, 44 114 C78 128, 114 122, 138 102 Z" fill={`url(#${uid}-sp1)`} />
      <path d="M130 105 C102 106, 76 110, 50 113" stroke="#cce07e" strokeWidth="0.85" strokeOpacity="0.45" />
      <path d="M160 118 C142 78, 148 44, 172 22 C186 54, 180 90, 160 118 Z" fill={`url(#${uid}-sp2)`} />
      <path d="M161 112 C162 84, 166 56, 171 28" stroke="#bed66c" strokeWidth="0.85" strokeOpacity="0.4" />
      <path d="M110 86 C92 54, 98 24, 120 8 C132 36, 128 66, 110 86 Z" fill={`url(#${uid}-sp1)`} />
    </svg>
  );
}