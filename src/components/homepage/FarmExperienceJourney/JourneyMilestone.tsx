interface JourneyMilestoneProps {
  leftPercent: string;
  topPercent: string;
}

export function JourneyMilestone({ leftPercent, topPercent }: JourneyMilestoneProps) {
  return (
    <div
      className="journey-ref-milestone"
      style={{ left: leftPercent, top: topPercent }}
      aria-hidden="true"
    />
  );
}
