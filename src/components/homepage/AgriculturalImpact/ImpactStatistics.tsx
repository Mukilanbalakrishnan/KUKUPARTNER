import { ChartNoAxesCombined, Leaf, Sprout, UsersRound } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../../hooks/useReducedMotion';
import type { ImpactStatisticItem } from './impact.data';

interface ImpactStatisticsProps {
  statistics: ImpactStatisticItem[];
}

function StatIcon({ id }: { id: ImpactStatisticItem['id'] }) {
  switch (id) {
    case 'farmers':
      return <UsersRound className="impact-ref-stat-icon" aria-hidden="true" />;
    case 'acres':
      return <Sprout className="impact-ref-stat-icon" aria-hidden="true" />;
    case 'projects':
      return <Leaf className="impact-ref-stat-icon" aria-hidden="true" />;
    case 'satisfaction':
      return <ChartNoAxesCombined className="impact-ref-stat-icon" aria-hidden="true" />;
  }
}

export function ImpactStatistics({ statistics }: ImpactStatisticsProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [counts, setCounts] = useState<number[] | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || !barRef.current || hasAnimatedRef.current) return;

    const el = barRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const duration = 900;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCounts(statistics.map((s) => Math.round(s.numericTarget * eased)));
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setCounts(null);
          }
        };

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, statistics]);

  return (
    <div ref={barRef} className="impact-ref-statistics js-impact-stats">
      {statistics.map((stat, idx) => {
        const displayValue =
          counts && counts[idx] !== undefined
            ? `${counts[idx].toLocaleString()}${stat.suffix}`
            : stat.value;

        return (
          <div key={stat.id} className="impact-ref-statistic" aria-label={`${stat.value} ${stat.label}`}>
            <StatIcon id={stat.id} />
            <div className="impact-ref-stat-text" aria-hidden="true">
              <span className="impact-ref-stat-value">{displayValue}</span>
              <span className="impact-ref-stat-label">{stat.label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
