import { lazy, Suspense, type ReactNode } from 'react';
import { HeroNavbar } from '../homepage/Hero/HeroNavbar';

const Footer = lazy(() =>
  import('../Footer/Footer').then((m) => ({ default: m.Footer }))
);

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <HeroNavbar />
      <main id="main-content">{children}</main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
