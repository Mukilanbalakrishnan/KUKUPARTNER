export type ExperienceCategory =
  | 'farming'
  | 'learning'
  | 'explore'
  | 'family'
  | 'sustainable';

export interface FarmExperience {
  id: string;
  title: string;
  highlightedTitle?: string;
  description: string;
  image: string;
  imageAlt?: string;
  categories: ExperienceCategory[];
  duration?: string;
  ageGroup?: string;
  difficulty?: string;
  featured?: boolean;
  popular?: boolean;
  detailsUrl?: string;
  iconKey: 'sprout' | 'drone' | 'basket' | 'graduation';
}

export const EXPERIENCE_FILTER_ITEMS: readonly {
  id: ExperienceCategory | 'all';
  label: string;
}[] = [
  { id: 'all', label: 'All Experiences' },
  { id: 'farming', label: 'Farming' },
  { id: 'learning', label: 'Learning' },
  { id: 'explore', label: 'Explore' },
  { id: 'family', label: 'Family' },
  { id: 'sustainable', label: 'Sustainable' },
];

export const DEFAULT_FEATURED_EXPERIENCES: FarmExperience[] = [
  {
    id: 'farm-visit-cultivation',
    title: 'Farm Visit &',
    highlightedTitle: 'Hands-on Cultivation',
    description:
      'Experience real farming, from soil preparation to harvesting, guided by our experts.',
    image: '/photos/image1.webp',
    imageAlt: 'Guided hands-on farm cultivation experience among lush green crops',
    categories: ['farming', 'explore', 'family', 'sustainable'],
    duration: '3–4 Hours',
    ageGroup: 'All Age Groups',
    difficulty: 'Beginner Friendly',
    featured: true,
    popular: true,
    detailsUrl: '/farm-visits',
    iconKey: 'sprout',
  },
  {
    id: 'nursery-plant-care',
    title: 'Nursery & Plant Care',
    description: 'Learn plant propagation and care.',
    image: '/assets/farm-map/farm-nursery-coimbatore.webp',
    imageAlt: 'Commercial agricultural nursery with shade nets and organized seedling rows',
    categories: ['farming', 'learning', 'sustainable'],
    detailsUrl: '/workshops',
    iconKey: 'sprout',
  },
  {
    id: 'smart-farming-demo',
    title: 'Smart Farming Demo',
    description: 'See modern and precision farming in action.',
    image: '/assets/experiences/experience-smart-farming.webp',
    imageAlt: 'Agricultural spraying drone flying over lush green Tamil Nadu farmland',
    categories: ['farming', 'learning', 'explore'],
    detailsUrl: '/experiences',
    iconKey: 'drone',
  },
  {
    id: 'farm-fresh-harvest',
    title: 'Farm Fresh Harvest',
    description: 'Pick, experience, and take home fresh produce.',
    image: '/assets/experiences/experience-fresh-harvest.webp',
    imageAlt: 'Woven wicker basket filled with freshly harvested organic vegetables',
    categories: ['farming', 'family', 'sustainable'],
    detailsUrl: '/farm-visits',
    iconKey: 'basket',
  },
  {
    id: 'agri-learning-workshop',
    title: 'Agri Learning Workshop',
    description: 'Engaging sessions on organic, sustainable farming.',
    image: '/photos/image3.webp',
    imageAlt: 'Outdoor agricultural workshop session surrounded by greenery',
    categories: ['learning', 'sustainable', 'family'],
    detailsUrl: '/workshops',
    iconKey: 'graduation',
  },
];
