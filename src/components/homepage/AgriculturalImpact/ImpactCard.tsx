import { UsersRound } from 'lucide-react';
import type { ImpactCardItem } from './impact.data';

interface ImpactCardProps {
  card: ImpactCardItem;
}

function HandPlantIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 27V14" />
      <path d="M24 19C18 19 14 15 14 10C19 10 23 13 24 19Z" />
      <path d="M24 16C30 16 34 12 34 7C29 7 25 10 24 16Z" />
      <path d="M10 31H20C22 31 24 32 26 34H34C36 34 37.5 35.5 37.5 37.2C37.5 39 36 40.5 34 40.5H17L10 37V31Z" />
      <path d="M29 34L39 28.5C40.8 27.5 42.8 28.3 43.3 30C43.8 31.7 42.5 33.4 40.8 34.2L34 38" />
    </svg>
  );
}

function SoilHealthIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 31V13" />
      <path d="M24 19C17 19 12 14 12 8C18 8 23 12 24 19Z" />
      <path d="M24 16C31 16 36 11 36 5C30 5 25 9 24 16Z" />
      <path d="M12 33C15.5 30.5 20 29.5 24 31C28 29.5 32.5 30.5 36 33" />
      <path d="M9 39C14 36.5 19 36.5 24 38C29 36.5 34 36.5 39 39" />
    </svg>
  );
}

function EnvironmentalCareIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 30C24 22 28 17 34 16C34 23 30 29 24 30Z" />
      <path d="M24 30L31 20" />
      <path d="M13 18A13 13 0 0 1 35 13" />
      <polyline points="31 11 36 13 34 18" />
      <path d="M35 30A13 13 0 0 1 13 35" />
      <polyline points="17 37 12 35 14 30" />
    </svg>
  );
}

function CardIcon({ id }: { id: ImpactCardItem['id'] }) {
  switch (id) {
    case 'sustainable':
      return <HandPlantIcon />;
    case 'empowerment':
      return <UsersRound aria-hidden="true" />;
    case 'soil':
      return <SoilHealthIcon />;
    case 'environment':
      return <EnvironmentalCareIcon />;
  }
}

export function ImpactCard({ card }: ImpactCardProps) {
  const animClass =
    card.position.startsWith('left') ? 'js-impact-card-left' : 'js-impact-card-right';

  return (
    <article className={`impact-ref-card impact-ref-card--${card.id} ${animClass}`}>
      {card.id === 'sustainable' && (
        <svg className="impact-ref-card-leaf impact-ref-card-leaf--left" viewBox="0 0 70 60" fill="none" aria-hidden="true">
          <path d="M10 10 C32 10 52 24 58 48 C34 46 16 32 10 10Z" fill="#689822" opacity="0.88" />
          <path d="M6 34 C22 28 38 32 48 46 C32 50 16 46 6 34Z" fill="#477318" opacity="0.82" />
        </svg>
      )}

      {card.id === 'soil' && (
        <svg className="impact-ref-card-leaf impact-ref-card-leaf--right" viewBox="0 0 70 60" fill="none" aria-hidden="true">
          <path d="M60 10 C38 10 18 24 12 48 C36 46 54 32 60 10Z" fill="#689822" opacity="0.88" />
        </svg>
      )}

      <div className="impact-ref-card-icon">
        <CardIcon id={card.id} />
      </div>

      <div className="impact-ref-card-body">
        <h3 className="impact-ref-card-title">{card.title}</h3>
        <p className="impact-ref-card-desc">{card.description}</p>
      </div>
    </article>
  );
}
