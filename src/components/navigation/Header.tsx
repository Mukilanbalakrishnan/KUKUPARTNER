import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

const PRIMARY_NAV = [
  { label: 'Home', to: '/experiences' },
  { label: 'Farm Visits', to: '/farm-visits' },
  { label: 'Stays', to: '/farm-stays' },
  { label: 'Workshops', to: '/workshops' },
  { label: 'Schools & Groups', to: '/schools-colleges' },
  { label: 'CSR Projects', to: '/csr-projects' },
  { label: 'About', to: '/about' },
] as const;

const SECONDARY_NAV = [
  { label: 'Corporate Retreats', to: '/corporate-groups' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
] as const;

export function Header({ onOpenMenu: _onOpenMenu, isMenuOpen: _isMenuOpen }: HeaderProps) {
  const [homeNavVisible, setHomeNavVisible] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMoreOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onHeroNav = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setHomeNavVisible(Boolean(custom.detail));
    };
    window.addEventListener('hero-nav-visibility', onHeroNav);
    return () => window.removeEventListener('hero-nav-visibility', onHeroNav);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
        setDrawerOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isHomeTop = pathname === '/' && !homeNavVisible;
  if (isHomeTop) return null;

  const isActive = (to: string) =>
    pathname === to || (to !== '/experiences' && pathname.startsWith(`${to}/`));
  const isSecondaryActive = SECONDARY_NAV.some((item) => isActive(item.to));

  const headerEl = (
    <header
      className="fixed top-3 right-3 left-3 z-[999] mx-auto max-w-[1380px]"
      style={{ top: 'calc(12px + env(safe-area-inset-top, 0px))' }}
    >
      <div className="flex items-center justify-between gap-3 rounded-full border border-[#103D28]/12 bg-[#FAF8F0]/95 px-4 py-2 text-[#103D28] shadow-[0_10px_28px_-12px_rgba(16,61,43,0.18)] backdrop-blur-md lg:px-5">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 text-[11.5px] font-bold tracking-[0.16em] text-[#103D28] uppercase"
          aria-label="Return to Nature Home"
        >
          <span className="h-2 w-2 rounded-full bg-[#3E7A2B]" aria-hidden="true" />
          <span>RETURN TO NATURE</span>
        </Link>

        {/* Desktop horizontal navigation */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-5" aria-label="Service navigation">
          {PRIMARY_NAV.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative py-1 text-[12.5px] font-medium whitespace-nowrap transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:rounded-full after:bg-[#3E7A2B] after:transition-transform after:duration-200 ${
                  active
                    ? 'font-semibold text-[#103D28] after:scale-x-100'
                    : 'text-[#2C3A30] hover:text-[#103D28] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* More dropdown */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`relative inline-flex cursor-pointer items-center gap-1 py-1 text-[12.5px] font-medium whitespace-nowrap transition-colors after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:rounded-full after:bg-[#3E7A2B] after:transition-transform after:duration-200 ${
                isSecondaryActive || moreOpen
                  ? 'font-semibold text-[#103D28] after:scale-x-100'
                  : 'text-[#2C3A30] hover:text-[#103D28] after:scale-x-0 hover:after:scale-x-100'
              }`}
            >
              <span>More</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                role="menu"
                className="absolute top-full right-0 mt-3 w-48 rounded-2xl border border-[#103D28]/12 bg-[#FAF8F0] p-1.5 shadow-[0_14px_32px_-12px_rgba(16,61,43,0.22)]"
              >
                {SECONDARY_NAV.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setMoreOpen(false)}
                      className={`block rounded-xl px-3 py-2 text-[12.5px] font-medium transition-colors ${
                        active
                          ? 'bg-[#EDF4DF] font-semibold text-[#103D28]'
                          : 'text-[#2C3A30] hover:bg-[#EDF4DF]/70 hover:text-[#103D28]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Partner CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/become-a-partner"
            className="hidden shrink-0 rounded-full bg-[#103D28] px-4 py-1.5 text-[12px] font-semibold whitespace-nowrap !text-white shadow-xs transition-colors hover:bg-[#195338] lg:inline-flex"
          >
            Become a Partner
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={drawerOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#103D28]/18 bg-white/80 text-[#103D28] transition-colors hover:bg-[#EDF4DF] lg:hidden"
          >
            {drawerOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile compact navigation drawer */}
      {drawerOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mt-2 max-h-[75vh] overflow-y-auto rounded-2xl border border-[#103D28]/12 bg-[#FAF8F0]/98 p-3 shadow-[0_18px_40px_-14px_rgba(16,61,43,0.28)] backdrop-blur-md lg:hidden"
        >
          <div className="divide-y divide-[#103D28]/10">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={`block rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#EDF4DF] font-semibold text-[#103D28]'
                      : 'text-[#2C3A30] hover:bg-[#EDF4DF]/60'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-2 border-t border-[#103D28]/15 pt-2">
            <div className="divide-y divide-[#103D28]/10">
              {SECONDARY_NAV.map((item) => {
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`block rounded-xl px-3 py-2 text-[13px] font-medium transition-colors ${
                      active
                        ? 'bg-[#EDF4DF] font-semibold text-[#103D28]'
                        : 'text-[#49574D] hover:bg-[#EDF4DF]/60'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="mt-3 pt-1">
            <Link
              to="/become-a-partner"
              onClick={() => setDrawerOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#103D28] px-4 py-2.5 text-[13px] font-semibold !text-white shadow-sm"
            >
              Become a Partner
            </Link>
          </div>
        </nav>
      )}
    </header>
  );

  if (typeof document !== 'undefined') {
    return createPortal(headerEl, document.body);
  }

  return headerEl;
}
