export type GalleryCategory =
  | 'farm-life'
  | 'visitors'
  | 'cultivation'
  | 'harvest'
  | 'videos';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  alt: string;
  type: 'image' | 'video';
  videoUrl?: string;
  featured?: boolean;
  objectPosition?: string;
}
