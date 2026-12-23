import {
  ArrowRight,
  BedDouble,
  ChevronRight,
  Compass,
  GraduationCap,
  HandHeart,
  Handshake,
  Home,
  Image as ImageIcon,
  Info,
  Menu,
  Phone,
  School,
  Sprout,
  Users,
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
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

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

  const getMobileNavIcon = (to: string) => {
    switch (to) {
      case '/':
        return Home;
      case '/experiences':
        return Compass;
      case '/gallery':
        return ImageIcon;
      case '/about':
        return Info;
      case '/farm-visits':
        return Sprout;
      case '/farm-stays':
        return BedDouble;
      case '/workshops':
        return GraduationCap;
      case '/schools-colleges':
        return School;
      case '/corporate-groups':
        return Users;
      case '/csr-projects':
        return HandHeart;
      case '/become-a-partner':
        return Handshake;
      case '/contact':
        return Phone;
      default:
        return Sprout;
    }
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
                onClick={() => {
                  if (item.to === '/farm-visits') {
                    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                    window.dispatchEvent(new CustomEvent('kuku:farm-visits-reset'));
                  }
                }}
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

      {/* Mobile Drawer & Backdrop */}
      {mobileOpen && (
        <>
          <div
            className="hero-mobile-backdrop"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div className="hero-mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <div className="hero-mobile-drawer-list">
              {HERO_NAV_LINKS.map((item) => {
                const Icon = getMobileNavIcon(item.to);
                const active = isRouteActive(item.to);
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`hero-mobile-link ${active ? 'active' : ''}`}
                    onClick={() => {
                      setMobileOpen(false);
                      if (item.to === '/farm-visits') {
                        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
                        window.dispatchEvent(new CustomEvent('kuku:farm-visits-reset'));
                      }
                    }}
                  >
                    <span className="hero-mobile-link-left">
                      <span className="hero-mobile-link-icon" aria-hidden="true">
                        <Icon size={16} strokeWidth={1.9} />
                      </span>
                      <span className="hero-mobile-link-label">{item.label}</span>
                    </span>
                    <ChevronRight
                      size={16}
                      strokeWidth={2}
                      className="hero-mobile-link-chevron"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Decorative Botanical Leaves & Farmland Landscape */}
            <div className="hero-mobile-drawer-art" aria-hidden="true">
              <svg viewBox="0 0 360 88" preserveAspectRatio="none" fill="none">
                <defs>
                  <linearGradient id="mobileNavHill1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d5e4b8" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#a3c274" stopOpacity="0.78" />
                  </linearGradient>
                  <linearGradient id="mobileNavHill2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8bb355" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#56852e" stopOpacity="0.92" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 54 C 70 32, 145 64, 220 44 C 275 30, 320 18, 360 28 L 360 88 L 0 88 Z"
                  fill="url(#mobileNavHill1)"
                />
                <path
                  d="M0 68 C 95 54, 175 74, 260 54 C 305 44, 338 42, 360 48 L 360 88 L 0 88 Z"
                  fill="url(#mobileNavHill2)"
                />
                {/* Small farmhouse */}
                <rect x="278" y="38" width="24" height="14" rx="1.5" fill="#fffdf5" />
                <path d="M275 39 L290 29 L305 39 Z" fill="#8b5e3c" />
                <rect x="287" y="44" width="5" height="8" fill="#5e432d" />
                {/* Left botanical leaves */}
                <path
                  d="M-2 52 C 16 42, 32 48, 40 60 C 24 64, 8 60, -2 52 Z"
                  fill="#7ca640"
                  opacity="0.85"
                />
                <path
                  d="M8 34 C 22 24, 38 28, 42 40 C 28 44, 14 42, 8 34 Z"
                  fill="#95bc55"
                  opacity="0.8"
                />
              </svg>
            </div>
          </div>
        </>
      )}
    </header>
  );

  if (typeof document !== 'undefined') {
    return createPortal(navbarEl, document.body);
  }

  return navbarEl;
}
