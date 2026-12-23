import './Footer.css';
import { FooterBottomWave } from './FooterBottomWave';
import { FooterBrandColumn } from './FooterBrandColumn';
import { FooterCopyright } from './FooterCopyright';
import { FooterDecorativeLeaves } from './FooterDecorativeLeaves';
import { FooterLinkColumn, type FooterNavItem } from './FooterLinkColumn';
import { FooterNewsletter } from './FooterNewsletter';
import { FooterPartnerCard } from './FooterPartnerCard';
import { FooterTopWave } from './FooterTopWave';

const QUICK_LINKS: FooterNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Our Services', href: '/experiences' },
  { label: 'Services', href: '/farm-visits' },
  { label: 'Contact Us', href: '/contact' },
];

const SERVICES_LINKS: FooterNavItem[] = [
  { label: 'Agriculture Solutions', href: '/experiences' },
  { label: 'Farm Management', href: '/farm-stays' },
  { label: 'Agri Consultation', href: '/workshops' },
  { label: 'Smart Farming', href: '/csr-projects' },
  { label: 'Support & Help', href: '/contact' },
];

const SUPPORT_LINKS: FooterNavItem[] = [
  { label: 'Help Center', href: '/contact' },
  { label: 'FAQs', href: '/faq' },
  { label: 'Terms & Conditions', href: '/policies/terms' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Safety Policy', href: '/policies/safety' },
];

export function Footer() {
  return (
    <footer className="agriculture-footer">
      <FooterTopWave />

      <div className="footer-landscape-glow" aria-hidden="true" />

      <FooterBottomWave />

      <FooterDecorativeLeaves />

      <div className="footer-main-content">
        <FooterBrandColumn />

        <FooterLinkColumn title="Quick Links" links={QUICK_LINKS} />

        <FooterLinkColumn title="Our Services" links={SERVICES_LINKS} />

        <FooterLinkColumn title="Support" links={SUPPORT_LINKS} hasDivider={false} />

        <div className="footer-engagement-column">
          <FooterPartnerCard />
          <FooterNewsletter />
        </div>
      </div>

      <FooterCopyright />
    </footer>
  );
}
