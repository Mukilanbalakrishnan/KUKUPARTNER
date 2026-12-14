import { ChevronRight, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface FooterNavItem {
  label: string;
  href: string;
}

interface FooterLinkColumnProps {
  title: string;
  links: FooterNavItem[];
  hasDivider?: boolean;
}

export function FooterLinkColumn({
  title,
  links,
  hasDivider = true,
}: FooterLinkColumnProps) {
  return (
    <nav
      className={`footer-link-column ${hasDivider ? 'has-divider' : ''}`}
      aria-label={title}
    >
      <div className="footer-column-heading">
        <div className="footer-heading-row">
          <Leaf aria-hidden="true" />
          <h3>{title}</h3>
        </div>
        <div className="footer-heading-accent" aria-hidden="true">
          <span />
          <span />
        </div>
      </div>

      <ul className="footer-navigation-list">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.href}>
              <ChevronRight aria-hidden="true" />
              <span>{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
