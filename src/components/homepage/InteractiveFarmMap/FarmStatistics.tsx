import { Sprout, Users, Wheat } from 'lucide-react';

interface FarmStatisticsProps {
  acres?: number;
  cropVarieties?: number;
  experiences?: number;
}

export function FarmStatistics({
  acres,
  cropVarieties,
  experiences,
}: FarmStatisticsProps) {
  const stats = [
    acres !== undefined
      ? {
          key: 'acres',
          value: `${acres}+`,
          label: 'Acres',
          icon: <Wheat size={26} strokeWidth={1.65} aria-hidden="true" />,
        }
      : null,
    cropVarieties !== undefined
      ? {
          key: 'crops',
          value: `${cropVarieties}+`,
          label: 'Crop Varieties',
          icon: <Sprout size={26} strokeWidth={1.65} aria-hidden="true" />,
        }
      : null,
    experiences !== undefined
      ? {
          key: 'experiences',
          value: `${experiences}+`,
          label: 'Experiences',
          icon: <Users size={26} strokeWidth={1.65} aria-hidden="true" />,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    value: string;
    label: string;
    icon: React.ReactNode;
  }>;

  if (stats.length === 0) return null;

  return (
    <div className="farm-map-ref-stats">
      {stats.map((stat) => (
        <div key={stat.key} className="farm-map-ref-stat">
          <span className="farm-map-ref-stat-icon">{stat.icon}</span>
          <span className="farm-map-ref-stat-val">{stat.value}</span>
          <span className="farm-map-ref-stat-lbl">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

