import { useId } from 'react';
import { JourneyDestination } from './JourneyDestination';
import { JourneyMilestone } from './JourneyMilestone';

const DESKTOP_JOURNEY_PATH = `
  M 15 112
  C 45 148, 120 148, 185 135
  C 265 118, 345 178, 458 175
  C 565 172, 645 96, 762 128
  C 865 156, 975 178, 1065 142
`;

export function JourneyPathway() {
  const uid = useId().replace(/:/g, '');
  const roadGradId = `journeyRoadGrad-${uid}`;
  const roadGlowId = `journeyRoadGlow-${uid}`;

  return (
    <div className="journey-ref-road-layer" aria-hidden="true">
      <svg
        className="journey-ref-road js-journey-road"
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={roadGradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8BA74C" />
            <stop offset="50%" stopColor="#75943F" />
            <stop offset="100%" stopColor="#56782E" />
          </linearGradient>

          <filter id={roadGlowId} x="-20%" y="-50%" width="140%" height="200%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="5"
              floodColor="#B8C77A"
              floodOpacity="0.38"
            />
          </filter>
        </defs>

        {/* Cream outer border */}
        <path
          d={DESKTOP_JOURNEY_PATH}
          fill="none"
          stroke="#F9F5D9"
          strokeWidth="37"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${roadGlowId})`}
        />

        {/* Olive-green agricultural road */}
        <path
          d={DESKTOP_JOURNEY_PATH}
          fill="none"
          stroke={`url(#${roadGradId})`}
          strokeWidth="31"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Permanent white dashed centerline */}
        <path
          d={DESKTOP_JOURNEY_PATH}
          fill="none"
          stroke="#F8F5DC"
          strokeWidth="1.9"
          strokeDasharray="11 8"
          strokeLinecap="round"
          opacity="0.92"
        />
      </svg>

      {/* Three circular milestones aligned directly onto the road curve */}
      <JourneyMilestone leftPercent="11.5%" topPercent="64%" />
      <JourneyMilestone leftPercent="38.2%" topPercent="79.5%" />
      <JourneyMilestone leftPercent="63.5%" topPercent="58%" />

      {/* Large destination flag marker right at the endpoint */}
      <JourneyDestination leftPercent="88.8%" topPercent="64.5%" />
    </div>
  );
}
