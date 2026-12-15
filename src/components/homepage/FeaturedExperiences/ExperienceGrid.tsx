import { FeaturedExperienceCard } from './FeaturedExperienceCard';
import { SecondaryExperienceCard } from './SecondaryExperienceCard';
import type { FarmExperience } from './experience.types';

interface ExperienceGridProps {
  experiences: FarmExperience[];
  isFiltered: boolean;
  onSelectExperience?: (experience: FarmExperience) => void;
}

const SECONDARY_SLOTS = [
  'exp-ref-card--nursery',
  'exp-ref-card--smart-farming',
  'exp-ref-card--harvest',
  'exp-ref-card--workshop',
];

export function ExperienceGrid({
  experiences,
  isFiltered,
  onSelectExperience,
}: ExperienceGridProps) {
  if (experiences.length === 0) {
    return (
      <div className="exp-ref-empty" role="status">
        No featured experiences match this category yet. Select &ldquo;All Experiences&rdquo; to view everything.
      </div>
    );
  }

  const featuredItem =
    experiences.find((exp) => exp.featured) ?? (isFiltered ? undefined : experiences[0]);

  if (!isFiltered && featuredItem) {
    const secondaries = experiences.filter((exp) => exp.id !== featuredItem.id).slice(0, 4);
    return (
      <div className="exp-ref-grid exp-ref-grid--bento">
        <FeaturedExperienceCard
          experience={featuredItem}
          onSelect={onSelectExperience}
        />

        {secondaries.map((exp, idx) => (
          <SecondaryExperienceCard
            key={exp.id}
            experience={exp}
            slotClass={SECONDARY_SLOTS[idx] ?? ''}
            onSelect={onSelectExperience}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="exp-ref-grid exp-ref-grid--filtered">
      {experiences.map((exp) =>
        exp.featured ? (
          <FeaturedExperienceCard
            key={exp.id}
            experience={exp}
            onSelect={onSelectExperience}
          />
        ) : (
          <SecondaryExperienceCard
            key={exp.id}
            experience={exp}
            onSelect={onSelectExperience}
          />
        )
      )}
    </div>
  );
}
