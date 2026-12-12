import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

const NAV_GROUPS = [
  {
    heading: 'Experiences',
    links: [
      { label: 'Explore All', to: '/experiences' },
      { label: 'Farm Visits', to: '/farm-visits' },
      { label: 'Farm Stays', to: '/farm-stays' },
      { label: 'Workshops & Learning', to: '/workshops' },
    ],
  },
  {
    heading: 'Groups & Impact',
    links: [
      { label: 'Schools & Colleges', to: '/schools-colleges' },
      { label: 'Corporate Groups', to: '/corporate-groups' },
      { label: 'CSR Projects', to: '/csr-projects' },
      { label: 'Become a Partner', to: '/become-a-partner' },
    ],
  },
  {
    heading: 'Platform & Policies',
    links: [
      { label: 'About & How It Works', to: '/about' },
      { label: 'Frequently Asked Questions', to: '/faq' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Safety Policy', to: '/policies/safety' },
    ],
  },
] as const;

const POLICY_LINKS = [
  { label: 'Privacy', to: '/policies/privacy' },
  { label: 'Terms', to: '/policies/terms' },
  { label: 'Cancellation & Refund', to: '/policies/cancellation' },
  { label: 'Safety', to: '/policies/safety' },
] as const;

const CONTACT_ITEMS = [
  { label: 'Enquiries', value: 'hello@returntonature.in', href: 'mailto:hello@returntonature.in' },
  { label: 'Phone', value: '+91 80 4567 8900', href: 'tel:+918045678900' },
  { label: 'Office', value: 'Bengaluru, Karnataka, India' },
] as const;

export function PremiumFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !footerRef.current) return;

      gsap.from('.js-pf-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    },
    { scope: footerRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <footer ref={footerRef} className="premium-footer" aria-label="Footer">
      <div className="premium-footer__content">
        <div className="premium-footer__top">
          {/* Left: Brand & Contact */}
          <div className="premium-footer__brand js-pf-reveal">
            <div className="premium-footer__brand-mark">
              <span className="premium-footer__brand-dot" aria-hidden="true" />
              <span>RETURN TO NATURE</span>
            </div>

            <p className="premium-footer__brand-desc">
              An enquiry-led farm experiences and agricultural impact platform
              connecting families, learners, and institutions with verified
              rural stewards.
            </p>

            <div className="premium-footer__contact">
              {CONTACT_ITEMS.map((item) => (
                <div key={item.label} className="premium-footer__contact-item">
                  <span className="premium-footer__contact-label">
                    {item.label}
                  </span>
                  {'href' in item && item.href ? (
                    <a href={item.href} className="premium-footer__contact-link">
                      {item.value}
                    </a>
                  ) : (
                    <span className="premium-footer__contact-value">
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="premium-footer__social">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="premium-footer__social-link"
                aria-label="Instagram"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.071 3.252.144 4.771 1.691 4.919 4.919.06 1.266.071 3.645.071 4.859s-.012 3.593-.072 4.859c-.148 3.227-1.695 4.774-4.92 4.919-1.265.06-2.644.072-4.859.072s-3.594-.012-4.86-.072c-3.225-.145-4.773-1.692-4.919-4.919-.06-1.266-.072-3.645-.072-4.859s.012-3.593.072-4.859c.146-3.227 1.693-4.774 4.919-4.919 1.265-.06 2.644-.071 4.859-.071m0-2.163c-3.259 0-3.667.012-4.949.071-3.18.145-4.66 1.594-4.877 4.727-.058 1.436-.07 3.569-.07 4.871s.012 3.436.07 4.871c.217 3.133 1.696 4.582 4.877 4.727 1.282.06 2.69.072 4.949.072s3.667-.012 4.949-.072c3.182-.145 4.66-1.594 4.877-4.727.058-1.436.07-3.569.07-4.871s-.012-3.436-.07-4.871c-.217-3.133-1.695-4.582-4.877-4.727-1.282-.059-2.69-.071-4.949-.071m0 5.838c-1.903 0-3.439 1.527-3.439 3.414s1.536 3.414 3.439 3.414 3.439-1.527 3.439-3.414-1.536-3.414-3.439-3.414m0 4.83c-.774 0-1.401-.627-1.401-1.416s.627-1.416 1.401-1.416 1.401.627 1.401 1.416-.627 1.416-1.401 1.416m5.838-4.83c-1.903 0-3.439 1.527-3.439 3.414s1.536 3.414 3.439 3.414 3.439-1.527 3.439-3.414-1.536-3.414-3.439-3.414" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="premium-footer__social-link"
                aria-label="Twitter"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right: 3-Column Navigation */}
          <nav className="premium-footer__nav js-pf-reveal" aria-label="Footer navigation">
            {NAV_GROUPS.map((group) => (
              <div key={group.heading} className="premium-footer__nav-group">
                <h4 className="premium-footer__nav-heading">{group.heading}</h4>
                <ul className="premium-footer__nav-list">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="premium-footer__nav-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Legal Bar */}
        <div className="premium-footer__bottom js-pf-reveal">
          <p className="premium-footer__copyright">
            &copy; {CURRENT_YEAR} Farm Experiences &amp; Agriculture Impact Platform.
          </p>
          <ul className="premium-footer__policies">
            {POLICY_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="premium-footer__policy-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}