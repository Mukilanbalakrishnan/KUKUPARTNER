export interface HeroNavSubItem {
  label: string;
  to: string;
}

export interface HeroNavLink {
  label: string;
  to: string;
  active?: boolean;
  dropdownItems?: HeroNavSubItem[];
}

export const HERO_SERVICE_DROPDOWN_ITEMS: HeroNavSubItem[] = [
  { label: 'Farm Visits', to: '/farm-visits' },
  { label: 'Farm Stays', to: '/farm-stays' },
  { label: 'Workshops & Learning', to: '/workshops' },
  { label: 'Schools & Colleges', to: '/schools-colleges' },
  { label: 'Corporate Groups', to: '/corporate-groups' },
  { label: 'CSR Projects', to: '/csr-projects' },
  { label: 'Become a Partner', to: '/become-a-partner' },
];

export const HERO_PRODUCT_DROPDOWN_ITEMS: HeroNavSubItem[] = [
  { label: 'All Experiences & Products', to: '/experiences' },
  { label: 'Farm Visits', to: '/farm-visits' },
  { label: 'Farm Stays', to: '/farm-stays' },
];

export const HERO_RESOURCE_DROPDOWN_ITEMS: HeroNavSubItem[] = [
  { label: 'Workshops & Learning', to: '/workshops' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Policies', to: '/policies' },
];

export const HERO_NAV_LINKS: HeroNavLink[] = [
  { label: 'Home', to: '/', active: true },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/experiences', dropdownItems: HERO_SERVICE_DROPDOWN_ITEMS },
  { label: 'Our Products', to: '/experiences', dropdownItems: HERO_PRODUCT_DROPDOWN_ITEMS },
  { label: 'Resources', to: '/workshops', dropdownItems: HERO_RESOURCE_DROPDOWN_ITEMS },
  { label: 'Machinery', to: '/csr-projects' },
  { label: 'Contact Us', to: '/contact' },
];

export const HERO_MEDIA_DEFAULTS = {
  desktopBackground: '/assets/testimonials/testimonials-farmland-panorama.jpg',
  mobileBackground: '/assets/testimonials/testimonial-card-sunrise.jpg',
  videoUrl: '/videos/sample-farm.mp4',
};
