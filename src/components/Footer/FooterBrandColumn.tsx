import { Sprout } from 'lucide-react';
import { Link } from 'react-router-dom';

const SOCIAL_LINKS = [
  {
    name: 'YouTube',
    href: 'https://www.youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23 12s0-3.7-.5-5.4a2.9 2.9 0 0 0-2-2C18.8 4 12 4 12 4s-6.8 0-8.5.5a2.9 2.9 0 0 0-2 2C1 8.3 1 12 1 12s0 3.7.5 5.4a2.9 2.9 0 0 0 2 2C5.2 20 12 20 12 20s6.8 0 8.5-.5a2.9 2.9 0 0 0 2-2c.5-1.7.5-5.5.5-5.5ZM9.8 15.4V8.6L15.7 12l-5.9 3.4Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.9 8.5H3.6V19h3.3V8.5ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 12.8c0-3.1-1.6-4.6-3.9-4.6-1.8 0-2.6 1-3 1.7V8.5h-3.3V19h3.3v-5.7c0-1.5.3-2.9 2.1-2.9s1.8 1.6 1.8 3V19h3.3l-.3-6.2Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.3 3H21l-6 6.8L22 21h-5.5l-4.3-5.6L7.3 21H4.6l6.4-7.3L4.3 3H10l3.9 5.1L18.3 3Zm-1 16.2h1.5L9.1 4.7H7.5l9.8 14.5Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1 .5-2 2-2h1.5V2.1c-.4-.1-1.7-.1-3-.1-3 0-4.5 1.8-4.5 5v2.5H7.5v4H10V22h4v-8.5Z" />
      </svg>
    ),
  },
];

export function FooterBrandColumn() {
  return (
    <div className="footer-brand-column">
      <Link to="/" className="footer-brand-logo-link" aria-label="Kuku Partner Home">
        <span className="footer-brand-mark" aria-hidden="true">
          <Sprout size={24} strokeWidth={2} />
        </span>
        <span className="footer-brand-wordmark">
          <strong>KUKU</strong>
          <span>PARTNER</span>
        </span>
      </Link>

      <p className="footer-brand-description">
        Innovative technology solutions to empower agriculture and build a smarter tomorrow.
      </p>

      <div className="footer-social-links" aria-label="Social media">
        {SOCIAL_LINKS.map((item) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label={item.name}
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
