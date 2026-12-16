import { SafeImage } from '../../common/SafeImage';
import { ImpactBotanicalRibbons } from './ImpactBotanicalRibbons';

interface ImpactPortraitProps {
  portraitUrl?: string;
}

export function ImpactPortrait({
  portraitUrl = '/assets/testimonials/testimonial-farmer-ramesh.webp',
}: ImpactPortraitProps) {
  return (
    <div className="impact-ref-portrait-stage js-impact-portrait">
      <div className="impact-ref-portrait-frame">
        <SafeImage
          src={portraitUrl}
          alt="Elderly South Indian farmer smiling proudly in a lush green agricultural field"
          className="impact-ref-farmer-image"
        />
      </div>

      {/* Upper-right portrait overlapping leaves */}
      <svg
        className="impact-ref-portrait-leaves"
        viewBox="0 0 120 110"
        fill="none"
        aria-hidden="true"
      >
        <path d="M12 96 C18 46 58 14 112 10 C102 62 66 94 12 96Z" fill="#6D9E24" opacity="0.94" />
        <path d="M18 90 C48 62 76 36 106 14" stroke="#E0EE94" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        <path d="M46 102 C62 74 88 60 114 64 C100 90 74 104 46 102Z" fill="#4D791A" opacity="0.9" />
      </svg>

      <ImpactBotanicalRibbons />

      {/* Lower-right foreground agricultural crop leaves */}
      <svg
        className="impact-ref-portrait-crops"
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
      >
        <path d="M24 112 C46 56 96 26 158 34 C132 82 82 112 24 112Z" fill="#5D8C1F" opacity="0.92" />
        <path d="M78 116 C106 78 142 64 176 74 C152 104 116 118 78 116Z" fill="#79A72A" opacity="0.9" />
      </svg>
    </div>
  );
}
