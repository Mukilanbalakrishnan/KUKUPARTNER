import {
  ArrowRight,
  Bell,
  ChevronDown,
  Menu,
  Package,
  Phone,
  Search,
  ShoppingCart,
  Sprout,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HERO_NAV_LINKS, HERO_SERVICE_DROPDOWN_ITEMS } from './hero.data';

export function HeroNavbar() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="hero-navbar-wrap js-hero-nav">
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
          {HERO_NAV_LINKS.map((item) =>
            item.dropdownItems ? (
              <li
                key={item.label}
                className="hero-nav-dropdown-wrap"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="hero-nav-link hero-nav-dropdown-trigger"
                  aria-expanded={openDropdown === item.label}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                  }
                >
                  <span>{item.label}</span>
                  <ChevronDown size={13} strokeWidth={2.2} aria-hidden="true" />
                </button>

                {openDropdown === item.label && (
                  <div className="hero-nav-dropdown-menu" role="menu">
                    {item.dropdownItems.map((sub) => (
                      <Link
                        key={`${item.label}-${sub.label}`}
                        to={sub.to}
                        role="menuitem"
                        className="hero-nav-dropdown-item"
                        onClick={() => setOpenDropdown(null)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ) : (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className={`hero-nav-link ${item.active ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Right: Utility Icons & Action Pills */}
        <div className="hero-nav-actions">
          <Link to="/experiences" className="hero-nav-icon-btn" aria-label="Search products and experiences">
            <Search size={17} strokeWidth={1.9} aria-hidden="true" />
          </Link>

          <Link to="/experiences" className="hero-nav-icon-btn" aria-label="Products & cart">
            <ShoppingCart size={17} strokeWidth={1.9} aria-hidden="true" />
          </Link>

          <Link to="/faq" className="hero-nav-icon-btn" aria-label="Updates and FAQs">
            <Bell size={17} strokeWidth={1.9} aria-hidden="true" />
          </Link>

          <Link to="/contact" className="hero-track-button">
            <Package size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>Track Order</span>
          </Link>

          <Link to="/become-a-partner" className="hero-account-button" aria-label="Partner account">
            <User size={15} strokeWidth={1.9} aria-hidden="true" />
          </Link>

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
              className="hero-mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="hero-mobile-sub">
            {HERO_SERVICE_DROPDOWN_ITEMS.map((sub) => (
              <Link
                key={sub.to}
                to={sub.to}
                className="hero-mobile-sublink"
                onClick={() => setMobileOpen(false)}
              >
                {sub.label}
              </Link>
            ))}
          </div>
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
}
