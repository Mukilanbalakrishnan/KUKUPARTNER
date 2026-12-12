import { SafeImage } from '../../common/SafeImage';
import { FounderSocialLinks } from './FounderSocialLinks';
import type { Founder } from './foundersData';

interface FounderCardProps {
  founder: Founder;
  className?: string;
}

function BotanicalLeafBadgeIcon() {
  return (
    <svg width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#FFFDF5" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 49C16 28 31 15 51 14C50 34 37 49 16 49Z" />
      <path d="M14 52C24 41 35 29 49 16" />
      <path d="M27 38C25 31 27 25 32 21" />
      <path d="M35 30C41 31 45 29 48 25" />
    </svg>
  );
}

function BotanicalHandSproutIcon() {
  return (
    <svg width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#FFFDF5" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Sprout */}
      <path d="M32 34V18" />
      <path d="M32 23C25 23 20 18 20 12C26 12 31 16 32 23Z" />
      <path d="M32 20C39 20 44 15 44 10C38 10 33 14 32 20Z" />
      {/* Open palm */}
      <path d="M14 42H26C28 42 30 43 32 45H41C43.5 45 45 46.5 45 48.5C45 50.5 43.5 52 41 52H22L14 48V42Z" />
      <path d="M36 45L47 39C49 38 51.5 39 52 41C52.5 43 51 45 49 46L41 50" />
    </svg>
  );
}

export function FounderCard({ founder, className = '' }: FounderCardProps) {
  return (
    <article className={`founders-ref-card js-founders-reveal ${className}`.trim()}>
      <div className="founders-ref-portrait">
        <SafeImage
          src={founder.portraitUrl}
          alt={founder.portraitAlt}
        />
      </div>

      <div className="founders-ref-card-content">
        <svg
          className="founders-ref-card-wave"
          viewBox="0 0 440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 60
               C35 4 95 8 165 20
               C235 33 305 45 365 22
               C400 8 425 10 440 24
               L440 70
               L0 70 Z"
            fill="#F8F2E7"
          />
        </svg>

        <div className="founders-ref-badge" aria-hidden="true">
          {founder.badgeType === 'leaf' ? <BotanicalLeafBadgeIcon /> : <BotanicalHandSproutIcon />}
        </div>

        <div className="founders-ref-card-body">
          <h3 className="founders-ref-name">{founder.name}</h3>
          <p className="founders-ref-role">{founder.designation}</p>
          <div className="founders-ref-role-rule" aria-hidden="true" />
          <p className="founders-ref-bio">{founder.bio}</p>
        </div>

        <div className="founders-ref-card-footer">
          <div className="founders-ref-divider" aria-hidden="true" />
          <FounderSocialLinks founderName={founder.name} socialLinks={founder.socialLinks} />
        </div>
      </div>
    </article>
  );
}
