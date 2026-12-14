import { Headset, Package, Sprout } from 'lucide-react';

const PARTNER_BENEFITS = [
  {
    icon: Sprout,
    lines: ['Expand Your', 'Agri Business'],
  },
  {
    icon: Headset,
    lines: ['Get Expert', 'Business Support'],
  },
  {
    icon: Package,
    lines: ['Access Quality', 'Products & Services'],
  },
];

export function PartnerBenefits() {
  return (
    <div className="partner-benefits">
      {PARTNER_BENEFITS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.lines.join(' ')} className="partner-benefit-card js-partner-benefit">
            <Icon className="partner-benefit-icon" aria-hidden="true" />
            <div className="partner-benefit-text">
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
