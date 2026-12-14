import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Footer } from '../Footer/Footer';
import { StaggeredMenu, type StaggeredMenuItem, type StaggeredMenuSocialItem } from '../navigation/StaggeredMenu';

const MENU_ITEMS: StaggeredMenuItem[] = [
  { label: 'Explore', ariaLabel: 'Explore farm experiences', link: '/experiences' },
  { label: 'Farm Visits', ariaLabel: 'Discover farm visits', link: '/farm-visits' },
  { label: 'Stays', ariaLabel: 'Browse countryside farm stays', link: '/farm-stays' },
  { label: 'Workshops', ariaLabel: 'Workshops and learning', link: '/workshops' },
  { label: 'Schools & Groups', ariaLabel: 'Schools and colleges', link: '/schools-colleges' },
  { label: 'CSR Projects', ariaLabel: 'Explore CSR projects', link: '/csr-projects' },
  { label: 'Become a Partner', ariaLabel: 'Become a farm partner', link: '/become-a-partner' },
  { label: 'About', ariaLabel: 'About and how it works', link: '/about' },
];

const QUICK_LINKS: StaggeredMenuSocialItem[] = [
  { label: 'Corporate Retreats', link: '/corporate-groups' },
  { label: 'FAQ', link: '/faq' },
  { label: 'Contact', link: '/contact' },
];

export function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {pathname !== '/' && (
        <StaggeredMenu
          position="right"
          items={MENU_ITEMS}
          socialItems={QUICK_LINKS}
          displaySocials={true}
          displayItemNumbering={true}
          colors={['#DCE8CE', '#183F2D']}
          accentColor="#477A45"
          menuButtonColor="currentColor"
          openMenuButtonColor="#172B20"
          changeMenuColorOnOpen={true}
        />
      )}
      <motion.main
        id="main-content"
        key={pathname}
        initial={reducedMotion ? false : { opacity: 0.4, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
