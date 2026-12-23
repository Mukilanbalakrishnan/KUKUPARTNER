export interface HeroNavLink {
  label: string;
  to: string;
  active?: boolean;
}

export const HERO_NAV_LINKS: HeroNavLink[] = [
  { label: 'Home', to: '/', active: true },
  { label: 'Explore', to: '/experiences' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About Us', to: '/about' },
  { label: 'Farm Visit', to: '/farm-visits' },
  { label: 'Farm Stay', to: '/farm-stays' },
  { label: 'Workshop & College', to: '/workshops' },
  { label: 'Schools & Colleges', to: '/schools-colleges' },
  { label: 'Corporate Groups', to: '/corporate-groups' },
  { label: 'CSR Project', to: '/csr-projects' },
  { label: 'Become a Partner', to: '/become-a-partner' },
  { label: 'Contact Us', to: '/contact' },
];

export const HERO_MEDIA_DEFAULTS = {
  desktopBackground: '/assets/testimonials/testimonials-farmland-panorama.webp',
  mobileBackground: '/assets/testimonials/testimonial-card-sunrise.webp',
  videoUrl: '/videos/sample-farm.mp4',
};
