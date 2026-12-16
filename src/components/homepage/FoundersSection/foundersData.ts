export interface FounderSocialLinks {
  linkedin?: string;
  instagram?: string;
  x?: string;
}

export interface Founder {
  id: string;
  name: string;
  designation: string;
  bio: string;
  portraitUrl: string;
  portraitAlt: string;
  badgeType: 'leaf' | 'hand-sprout';
  socialLinks?: FounderSocialLinks;
}

export const DEFAULT_FOUNDERS: Founder[] = [
  {
    id: 'muthukumar-s',
    name: 'Muthukumar S',
    designation: 'Co-Founder & CEO',
    bio: 'A nature enthusiast and entrepreneur with a vision to make agriculture more experiential, accessible, and impactful for people of all ages.',
    portraitUrl: '/images/partner-farmer.webp',
    portraitAlt: 'Muthukumar S, Co-Founder and CEO outdoors among green foliage',
    badgeType: 'leaf',
  },
  {
    id: 'priya-r',
    name: 'Priya R',
    designation: 'Co-Founder & COO',
    bio: 'Passionate about community, learning, and sustainability, she leads our operations with a people-first and nature-positive approach.',
    portraitUrl: '/images/tamil-nadu-farm-stay.webp',
    portraitAlt: 'Priya R, Co-Founder and COO in a natural outdoor setting',
    badgeType: 'hand-sprout',
  },
];
