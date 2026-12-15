import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { Footer } from '../Footer/Footer';
import { HeroNavbar } from '../homepage/Hero/HeroNavbar';

export function MainLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <HeroNavbar />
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
