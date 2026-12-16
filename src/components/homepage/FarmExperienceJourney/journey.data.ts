export interface JourneyStep {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  iconKey: 'search' | 'calendar' | 'headset' | 'sprout';
  offsetDesktop: number;
  hasCalendarCheck?: boolean;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    description: 'Explore our farms, experiences, and activities.',
    image: '/assets/farm-map/farm-main-tiruppur.webp',
    imageAlt: 'Lush green Tiruppur agricultural farm under golden sunrise',
    imagePosition: 'center center',
    iconKey: 'search',
    offsetDesktop: 24,
  },
  {
    id: 'plan',
    number: '02',
    title: 'Plan & Enquire',
    description: 'Choose your preferred farm, date, and activity, then send an enquiry.',
    image: '/assets/farm-map/farm-organic-erode.webp',
    imageAlt: 'Organized organic farm plots and traditional farmhouse in Erode',
    imagePosition: 'center center',
    iconKey: 'calendar',
    offsetDesktop: 54,
    hasCalendarCheck: true,
  },
  {
    id: 'confirmation',
    number: '03',
    title: 'Get Confirmation',
    description: 'Our team will connect with you and confirm your visit.',
    image: '/assets/testimonials/testimonial-landowner-meena.webp',
    imageAlt: 'Friendly agricultural team member confirming farm visit details',
    imagePosition: 'center 20%',
    iconKey: 'headset',
    offsetDesktop: 36,
  },
  {
    id: 'experience',
    number: '04',
    title: 'Experience the Farm',
    description: 'Visit, learn, participate, and enjoy an authentic farm experience.',
    image: '/assets/experiences/experience-fresh-harvest.webp',
    imageAlt: 'Freshly harvested organic farm produce in lush green surroundings',
    imagePosition: 'center center',
    iconKey: 'sprout',
    offsetDesktop: 0,
  },
];
