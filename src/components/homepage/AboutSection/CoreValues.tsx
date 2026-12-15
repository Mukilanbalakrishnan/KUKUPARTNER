import { BookOpen, Leaf, Recycle, Users } from 'lucide-react';

const CORE_VALUES = [
  {
    icon: Leaf,
    title: 'Nature First',
    desc: 'Experiences that respect and nurture nature.',
  },
  {
    icon: Users,
    title: 'People Centric',
    desc: 'Meaningful and inclusive for all age groups.',
  },
  {
    icon: BookOpen,
    title: 'Learning by Doing',
    desc: 'Hands-on, practical agricultural learning.',
  },
  {
    icon: Recycle,
    title: 'Sustainable Impact',
    desc: 'Supporting communities and a greener tomorrow.',
  },
] as const;

export function CoreValues() {
  return (
    <div className="about-ref-values" aria-label="Core values">
      {/* Mobile-only top-left & bottom-right botanical leaves + bottom green wave */}
      <svg
        className="pointer-events-none absolute -top-1 -left-1 z-[1] h-10 w-10 md:hidden"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <path d="M2 22C8 10 18 4 30 3C24 14 14 20 2 22Z" fill="#77A344" opacity="0.85" />
        <path d="M1 14C4 6 10 2 18 1C14 8 8 12 1 14Z" fill="#95BF60" opacity="0.8" />
      </svg>
      <svg
        className="pointer-events-none absolute -right-1 -bottom-1 z-[1] h-9 w-9 md:hidden"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <path d="M34 14C28 24 18 30 6 31C12 20 22 14 34 14Z" fill="#6E993C" opacity="0.85" />
        <path d="M35 22C32 30 26 34 18 35C22 28 28 24 35 22Z" fill="#92BE5C" opacity="0.8" />
      </svg>
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-4 w-full md:hidden"
        viewBox="0 0 400 16"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 8C70 2 140 14 230 10C310 6 360 12 400 8V16H0V8Z" fill="#97C05C" opacity="0.35" />
      </svg>

      {CORE_VALUES.map((val) => {
        const Icon = val.icon;
        return (
          <div key={val.title} className="about-ref-value-item js-about-value">
            <div className="about-ref-value-icon" aria-hidden="true">
              <Icon size={30} strokeWidth={1.7} />
            </div>
            <h3 className="about-ref-value-title">{val.title}</h3>
            <p className="about-ref-value-desc">{val.desc}</p>
          </div>
        );
      })}
    </div>
  );
}
