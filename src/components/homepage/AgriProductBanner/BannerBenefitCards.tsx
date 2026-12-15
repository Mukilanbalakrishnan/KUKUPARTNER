import { ChartNoAxesCombined, ShieldCheck, Sprout } from 'lucide-react';

const BENEFITS = [
  {
    icon: Sprout,
    lines: ['High', 'Quality Inputs'],
    brightIcon: true,
  },
  {
    icon: ShieldCheck,
    lines: ['Crop', 'Protection'],
    brightIcon: false,
  },
  {
    icon: ChartNoAxesCombined,
    lines: ['Better', 'Yield & Profit'],
    brightIcon: false,
  },
];

export function BannerBenefitCards() {
  return (
    <div className="agri-benefits">
      {BENEFITS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.lines.join(' ')} className="agri-benefit-card js-agri-benefit">
            <Icon
              className={`agri-benefit-icon ${item.brightIcon ? 'is-bright' : ''}`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <div className="agri-benefit-text">
              {item.lines[0]}
              <br />
              {item.lines[1]}
            </div>
          </div>
        );
      })}
    </div>
  );
}
