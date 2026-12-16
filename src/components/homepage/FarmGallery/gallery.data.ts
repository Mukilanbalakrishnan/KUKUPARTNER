import type { GalleryCategory, GalleryItem } from './gallery.types';

export const GALLERY_FILTERS: readonly {
  id: GalleryCategory | 'all';
  label: string;
}[] = [
  { id: 'all', label: 'All' },
  { id: 'farm-life', label: 'Farm Life' },
  { id: 'visitors', label: 'Visitors' },
  { id: 'cultivation', label: 'Cultivation' },
  { id: 'harvest', label: 'Harvest' },
  { id: 'videos', label: 'Videos' },
];

export const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'seedling',
    title: 'New Life on the Farm',
    category: 'cultivation',
    image: '/images/hero-sunrise-forest.webp',
    alt: 'Fresh green growth and sunlit agricultural vegetation',
    type: 'image',
  },
  {
    id: 'cattle',
    title: 'Life on the Farm',
    category: 'farm-life',
    image: '/images/farm-dairy-orchard.webp',
    alt: 'Grazing livestock and green pasture on the farm',
    type: 'image',
  },
  {
    id: 'banana',
    title: 'Banana & Plantation Harvest',
    category: 'harvest',
    image: '/assets/testimonials/testimonial-farmer-ramesh.webp',
    alt: 'Farmer in traditional attire amidst lush green crops',
    type: 'image',
    objectPosition: 'center 22%',
  },
  {
    id: 'drone',
    title: 'Smart Agriculture',
    category: 'cultivation',
    image: '/assets/experiences/experience-smart-farming.webp',
    alt: 'Agricultural spraying drone flying above green crop fields',
    type: 'image',
  },
  {
    id: 'landscape',
    title: 'Morning at Our Farm',
    category: 'farm-life',
    image: '/assets/farm-map/farm-main-tiruppur.webp',
    alt: 'Agricultural fields and farmhouse during golden sunrise in Tamil Nadu',
    type: 'image',
    featured: true,
  },
  {
    id: 'tomatoes',
    title: 'Fresh Farm Produce',
    category: 'harvest',
    image: '/assets/experiences/experience-fresh-harvest.webp',
    alt: 'Freshly harvested organic vegetables and ripe red tomatoes',
    type: 'image',
  },
  {
    id: 'greenhouse',
    title: 'Inside Our Nursery',
    category: 'cultivation',
    image: '/assets/farm-map/farm-nursery-coimbatore.webp',
    alt: 'Symmetrical rows of young plants inside a green shade-net nursery',
    type: 'image',
  },
  {
    id: 'visitors',
    title: 'Farm Experiences',
    category: 'visitors',
    image: '/photos/image1.webp',
    alt: 'Visitors enjoying a guided farm walk through green fields',
    type: 'image',
  },
  {
    id: 'chickens',
    title: 'Countryside Homestead',
    category: 'farm-life',
    image: '/images/tamil-nadu-farm-stay.webp',
    alt: 'Traditional Tamil Nadu farmstead surrounded by greenery',
    type: 'image',
  },
  {
    id: 'video-sunrise-tour',
    title: 'Morning Fields Tour',
    category: 'videos',
    image: '/assets/farm-map/farm-organic-erode.webp',
    alt: 'Video preview of morning organic farm walk in Erode',
    type: 'video',
    videoUrl: '/videos/sample-farm.mp4',
  },
  {
    id: 'video-nursery-walk',
    title: 'Nursery & Seedlings Clip',
    category: 'videos',
    image: '/assets/farm-map/farm-research-dindigul.webp',
    alt: 'Video preview of agricultural research and nursery beds',
    type: 'video',
    videoUrl: '/videos/sample-farm.mp4',
  },
];
