import {
  ArrowRight,
  Menu,
  Phone,
  Sprout,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { HERO_NAV_LINKS } from './hero.data';

export function HeroNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const navbarEl = (
    <header ref={navRef} className="hero-navbar-wrap js-hero-nav">
      <nav className="hero-navbar" aria-label="Main navigation">
        {/* Left: Kuku Partner Brand + Divider */}
        <div className="hero-nav-brand-group">
          <Link to="/" className="hero-nav-brand" aria-label="Kuku Partner Home">
            <span className="hero-nav-brand-mark" aria-hidden="true">
              <Sprout size={20} strokeWidth={2} />
            </span>
            <span className="hero-nav-brand-text">
              <strong>KUKU</strong>
              <span>PARTNER</span>
            </span>
          </Link>
          <span className="hero-nav-divider" aria-hidden="true" />
        </div>

        {/* Center: Navigation Links */}
        <ul className="hero-nav-links">
          {HERO_NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                className={`hero-nav-link ${isRouteActive(item.to) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Action Pill & Mobile Toggle */}
        <div className="hero-nav-actions">
          <Link to="/contact" className="hero-consultation-button">
            <Phone size={13} strokeWidth={2} aria-hidden="true" />
            <span>Book a Free Consultation</span>
            <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="hero-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="hero-mobile-drawer">
          {HERO_NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`hero-mobile-link ${isRouteActive(item.to) ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="hero-consultation-button mt-2 w-full justify-center"
            onClick={() => setMobileOpen(false)}
          >
            <Phone size={14} strokeWidth={2} aria-hidden="true" />
            <span>Book a Free Consultation</span>
            <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );

  if (typeof document !== 'undefined') {
    return createPortal(navbarEl, document.body);
  }

  return navbarEl;
}
