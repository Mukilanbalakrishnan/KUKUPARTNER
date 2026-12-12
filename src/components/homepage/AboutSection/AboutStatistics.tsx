import { Infinity as InfinityIcon, Leaf, Sprout, Users } from 'lucide-react';

export interface StatItem {
  id: string;
  value?: string;
  label: string;
  icon: 'sprout' | 'users' | 'leaf' | 'infinity';
}

const DEFAULT_ABOUT_STATS: StatItem[] = [
  { id: 'exp', value: '6+', label: 'Experiences', icon: 'sprout' },
  { id: 'visitors', value: '1000+', label: 'Happy Visitors', icon: 'users' },
  { id: 'nature', value: '100%', label: 'Nature Focused', icon: 'leaf' },
  { id: 'community', label: 'Growing Community', icon: 'infinity' },
];

export function AboutStatistics({
  stats = DEFAULT_ABOUT_STATS,
}: {
  stats?: StatItem[];
}) {
  const renderIcon = (type: StatItem['icon']) => {
    switch (type) {
      case 'sprout':
        return <Sprout size={24} strokeWidth={1.6} aria-hidden="true" />;
      case 'users':
        return <Users size={24} strokeWidth={1.6} aria-hidden="true" />;
      case 'leaf':
        return <Leaf size={24} strokeWidth={1.6} aria-hidden="true" />;
      case 'infinity':
        return <InfinityIcon size={34} strokeWidth={1.6} aria-hidden="true" />;
    }
  };

  return (
    <aside className="about-ref-stats" aria-label="Platform highlights">
      {stats.map((stat) => (
        <div key={stat.id} className="about-ref-stat-row js-about-stat">
          {stat.icon === 'infinity' ? (
            <span className="about-ref-stat-infinity" aria-hidden="true">
              {renderIcon(stat.icon)}
            </span>
          ) : (
            <span className="about-ref-stat-icon" aria-hidden="true">
              {renderIcon(stat.icon)}
            </span>
          )}

          <div className="about-ref-stat-text">
            {stat.value ? (
              <div className="about-ref-stat-num tabular-nums">{stat.value}</div>
            ) : null}
            <div className="about-ref-stat-label">{stat.label}</div>
          </div>
        </div>
      ))}
    </aside>
  );
}
