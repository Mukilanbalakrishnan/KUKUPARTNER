import { Flag } from 'lucide-react';

interface JourneyDestinationProps {
  leftPercent: string;
  topPercent: string;
}

export function JourneyDestination({ leftPercent, topPercent }: JourneyDestinationProps) {
  return (
    <div
      className="journey-ref-destination"
      style={{ left: leftPercent, top: topPercent }}
      aria-hidden="true"
    >
      <Flag size={26} strokeWidth={2.1} fill="currentColor" />
      <svg
        className="journey-ref-destination-rays"
        viewBox="0 0 42 42"
        fill="none"
      >
        <path d="M10 14L20 6" stroke="#C5DF53" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M15 22L28 19" stroke="#C5DF53" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M12 30L23 34" stroke="#C5DF53" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
