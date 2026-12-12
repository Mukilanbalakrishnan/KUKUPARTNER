import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

const DARK_HERO_ROUTES = new Set([
  '/',
  '/farm-visits',
  '/farm-stays',
  '/corporate-groups',
  '/csr-projects',
]);

export function Header({ onOpenMenu, isMenuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [homeNavVisible, setHomeNavVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 64);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHeroNav = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setHomeNavVisible(Boolean(custom.detail));
    };
    window.addEventListener('hero-nav-visibility', onHeroNav);
    return () => window.removeEventListener('hero-nav-visibility', onHeroNav);
  }, []);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);
  const isHomeTop = pathname === '/' && !homeNavVisible;
  const classes = [
    'site-header',
    scrolled ? 'site-header--scrolled' : '',
    !hasDarkHero ? 'site-header--light-page' : '',
    isHomeTop ? 'site-header--hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={classes}>
      <Link to="/" className="site-header__brand" aria-label="Return to Nature Home">
        <span className="site-header__brand-dot" aria-hidden="true" />
        <span>RETURN TO NATURE</span>
      </Link>

      <div className="site-header__actions">
        <Link to="/experiences" className="site-header__nav-link">
          Explore
        </Link>
        <Link to="/farm-stays" className="site-header__nav-link">
          Stays
        </Link>
        <button
          type="button"
          className="circular-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="fullscreen-navigation"
        >
          <span>Menu</span>
          <span className="circular-menu-btn__icon" aria-hidden="true">
            <Menu size={15} strokeWidth={2.2} />
          </span>
        </button>
      </div>
    </header>
  );
}
