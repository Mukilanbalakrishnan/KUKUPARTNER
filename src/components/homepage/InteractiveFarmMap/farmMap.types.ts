export type FarmCategory = 'farms' | 'nursery' | 'facilities' | 'farm-stays';

export interface FarmLocation {
  id: string;
  name: string;
  city: string;
  category: FarmCategory;
  description: string;
  thumbnail: string;
  videoUrl?: string;
  acres?: number;
  cropVarieties?: number;
  experiences?: number;
  position: {
    x: number;
    y: number;
  };
  featured?: boolean;
  detailsUrl?: string;
}

export const FARM_CATEGORIES: readonly {
  id: FarmCategory;
  label: string;
}[] = [
  { id: 'farms', label: 'Farms' },
  { id: 'nursery', label: 'Nursery' },
  { id: 'facilities', label: 'Facilities' },
  { id: 'farm-stays', label: 'Farm Stays' },
];

export const DEFAULT_FARM_LOCATIONS: FarmLocation[] = [
  {
    id: 'nursery-coimbatore',
    name: 'Nursery Farm',
    city: 'Coimbatore',
    category: 'nursery',
    description:
      'High-yield organic plant nursery raising heirloom saplings, shade-net seedlings, and native agroforestry stock.',
    thumbnail: '/assets/farm-map/farm-nursery-coimbatore.webp',
    videoUrl: '/videos/sample-farm.mp4',
    acres: 45,
    cropVarieties: 40,
    experiences: 3,
    position: { x: 41, y: 21 },
    detailsUrl: '/workshops',
  },
  {
    id: 'organic-erode',
    name: 'Organic Farm',
    city: 'Erode',
    category: 'farm-stays',
    description:
      'Regenerative vegetable plots, traditional red-tiled homesteads, and serene countryside farm-stay immersions.',
    thumbnail: '/assets/farm-map/farm-organic-erode.webp',
    videoUrl: '/videos/sample-farm.mp4',
    acres: 85,
    cropVarieties: 18,
    experiences: 4,
    position: { x: 73, y: 31 },
    detailsUrl: '/farm-stays',
  },
  {
    id: 'main-tiruppur',
    name: 'Main Farm',
    city: 'Tiruppur',
    category: 'farms',
    description:
      'Our largest farm with diverse crop cultivation, modern facilities, and hands-on farm experiences.',
    thumbnail: '/assets/farm-map/farm-main-tiruppur.webp',
    videoUrl: '/videos/sample-farm.mp4',
    acres: 120,
    cropVarieties: 25,
    experiences: 5,
    position: { x: 35, y: 54 },
    featured: true,
    detailsUrl: '/farm-visits',
  },
  {
    id: 'research-dindigul',
    name: 'R&D Farm',
    city: 'Dindigul',
    category: 'facilities',
    description:
      'Agricultural research center testing living-soil amendments, water-harvesting ponds, and climate-resilient crops.',
    thumbnail: '/assets/farm-map/farm-research-dindigul.webp',
    videoUrl: '/videos/sample-farm.mp4',
    acres: 65,
    cropVarieties: 32,
    experiences: 4,
    position: { x: 70, y: 63 },
    detailsUrl: '/csr-projects',
  },
];

