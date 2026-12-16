export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  location?: string;
  testimonial: string;
  rating: number;
  image: string;
  imageAlt?: string;
  featured?: boolean;
}

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-ramesh-k',
    name: 'Ramesh K',
    designation: 'Farmer, Erode',
    location: 'Erode',
    testimonial:
      'The farm development support from Kuku Partner helped us set up a productive and sustainable farm with the right planning.',
    rating: 5,
    image: '/assets/testimonials/testimonial-farmer-ramesh.webp',
    imageAlt: 'Portrait of Ramesh K, farmer from Erode',
    featured: false,
  },
  {
    id: 'testimonial-meena-s',
    name: 'Meena S',
    designation: 'Landowner, Coimbatore',
    location: 'Coimbatore',
    testimonial:
      'Excellent consultancy and hands-on guidance. Their team is knowledgeable, responsive, and truly farmer-friendly.',
    rating: 5,
    image: '/assets/testimonials/testimonial-landowner-meena.webp',
    imageAlt: 'Portrait of Meena S, landowner from Coimbatore',
    featured: true,
  },
  {
    id: 'testimonial-karthik-r',
    name: 'Karthik R',
    designation: 'Agri Entrepreneur, Madurai',
    location: 'Madurai',
    testimonial:
      'With their crop planning and field setup support, our yield has improved significantly. A reliable and professional team!',
    rating: 5,
    image: '/assets/testimonials/testimonial-entrepreneur-karthik.webp',
    imageAlt: 'Portrait of Karthik R, agri entrepreneur from Madurai',
    featured: false,
  },
];
