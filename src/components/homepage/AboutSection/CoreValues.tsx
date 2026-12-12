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
