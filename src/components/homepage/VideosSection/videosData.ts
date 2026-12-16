export interface FarmVideo {
  id: string;
  title: string;
  highlightedTitle?: string;
  description?: string;
  thumbnail: string;
  thumbnailAlt?: string;
  videoUrl: string;
  videoType?: 'upload' | 'youtube' | 'external';
  views?: number;
  viewsLabel?: string;
  imagePosition?: string;
  featured?: boolean;
}

export const DEFAULT_FARM_VIDEOS: FarmVideo[] = [
  {
    id: 'video-nursery',
    title: 'Inside Our',
    highlightedTitle: 'Nursery',
    description: 'Walk through our plant nursery and organic sapling rows.',
    thumbnail: '/photos/image1.webp',
    thumbnailAlt: 'Agricultural plant nursery with organized rows of young green plants',
    videoUrl: '/videos/sample-farm.mp4',
    videoType: 'upload',
    viewsLabel: '28.7K Views',
    imagePosition: 'center center',
  },
  {
    id: 'video-grow-naturally',
    title: 'How We Grow',
    highlightedTitle: 'Naturally',
    description: 'Nurturing young seedlings in living, chemical-free soil.',
    thumbnail: '/photos/image3.webp',
    thumbnailAlt: 'Small green seedling nurtured in fertile agricultural soil',
    videoUrl: '/videos/sample-farm.mp4',
    videoType: 'upload',
    viewsLabel: '12.4K Views',
    imagePosition: 'center center',
  },
  {
    id: 'video-farm-to-you',
    title: 'From',
    highlightedTitle: 'Farm to You',
    description: 'Cinematic sunrise journey across our terraced farmland and valleys.',
    thumbnail: '/images/hero-sunrise-forest.webp',
    thumbnailAlt: 'Aerial agricultural landscape with mountain ranges and golden sunrise',
    videoUrl: '/videos/sample-farm.mp4',
    videoType: 'upload',
    viewsLabel: '46.2K Views',
    imagePosition: 'center center',
    featured: true,
  },
  {
    id: 'video-smart-farming',
    title: 'Smart Farming',
    highlightedTitle: 'in Action',
    description: 'Precision field observation and sustainable crop stewardship.',
    thumbnail: '/photos/image4.webp',
    thumbnailAlt: 'Cultivated green agricultural fields with modern farming practices',
    videoUrl: '/videos/sample-farm.mp4',
    videoType: 'upload',
    viewsLabel: '31.9K Views',
    imagePosition: 'center center',
  },
  {
    id: 'video-farmer-story',
    title: 'Farmer',
    highlightedTitle: 'Success Story',
    description: 'Meet the rural stewards welcoming visitors to working farms.',
    thumbnail: '/images/partner-farmer.webp',
    thumbnailAlt: 'Smiling South Indian farmer standing in lush green farmland',
    videoUrl: '/videos/sample-farm.mp4',
    videoType: 'upload',
    viewsLabel: '52.1K Views',
    imagePosition: 'center 25%',
  },
];
