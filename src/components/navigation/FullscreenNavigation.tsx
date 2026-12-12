import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IMAGES } from '../../data/mockData';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { SafeImage } from '../common/SafeImage';

interface FullscreenNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRIMARY_NAV = [
  { label: 'Explore', to: '/experiences', image: IMAGES.farmOrchard, caption: 'Curated farm visits & trails' },
  { label: 'Stays', to: '/farm-stays', image: IMAGES.farmStayCottage, caption: 'Countryside farm hospitality' },
  { label: 'Workshops & Learning', to: '/workshops', image: IMAGES.soilHands, caption: 'Hands-on regenerative craft' },
  { label: 'Schools & Groups', to: '/schools-colleges', image: IMAGES.schoolGarden, caption: 'Educational & corporate immersions' },
  { label: 'CSR Projects', to: '/csr-projects', image: IMAGES.watershedHills, caption: 'Documented rural impact routing' },
  { label: 'Become a Partner', to: '/become-a-partner', image: IMAGES.partnerFarmer, caption: 'Host visitors on your farm' },
  { label: 'About', to: '/about', image: IMAGES.forestMist, caption: 'Our principles & verification' },
];

export function FullscreenNavigation({ isOpen, onClose }: FullscreenNavigationProps) {
  const { pathname } = useLocation();
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const activePreview = PRIMARY_NAV[hoveredIdx] ?? PRIMARY_NAV[0];

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.nav
          id="fullscreen-navigation"
          aria-label="Primary site navigation"
          className="nav-overlay"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="nav-overlay__top">
            <Link to="/" onClick={onClose} className="site-header__brand">
              <span className="site-header__brand-dot" aria-hidden="true" />
              <span>RETURN TO NATURE</span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="circular-menu-btn"
              onClick={onClose}
              aria-label="Close navigation menu"
            >
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="nav-overlay__body">
            <ul className="nav-overlay__list">
              {PRIMARY_NAV.map((item, index) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    onMouseEnter={() => setHoveredIdx(index)}
                    onFocus={() => setHoveredIdx(index)}
                    className="nav-overlay__link"
                    aria-current={pathname === item.to ? 'page' : undefined}
                  >
                    <span className="nav-overlay__num">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="nav-overlay__preview">
              <div className="nav-overlay__preview-frame">
                <SafeImage src={activePreview.image} alt={activePreview.caption} />
              </div>
              <p style={{ margin: 0, color: 'var(--color-sage)', fontSize: '0.95rem' }}>
                {activePreview.caption}
              </p>
              <div className="nav-overlay__sublinks">
                <Link to="/farm-visits" onClick={onClose}>
                  Farm Visits
                </Link>
                <Link to="/corporate-groups" onClick={onClose}>
                  Corporate Groups
                </Link>
                <Link to="/faq" onClick={onClose}>
                  FAQ
                </Link>
                <Link to="/contact" onClick={onClose}>
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}
