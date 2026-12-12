export type ExperienceCategory =
  | 'farm-visits'
  | 'farm-stays'
  | 'workshops'
  | 'education'
  | 'group-experiences';

export type AudienceType =
  | 'Families'
  | 'Solo & Couples'
  | 'Schools & Colleges'
  | 'Corporate Groups'
  | 'CSR Teams';

export type VerificationLevel =
  | 'Field-Verified Partner'
  | 'Reviewed Host Farm'
  | 'Documented Impact Partner';

export interface Farm {
  slug: string;
  name: string;
  district: string;
  region: string;
  farmType: string;
  verificationLevel: VerificationLevel;
  summary: string;
  introduction: string;
  coverImage: string;
  gallery: string[];
  activities: string[];
  facilities: string[];
  suitability: AudienceType[];
  policies: string[];
  seasonality: string;
  indicativeRange: string;
}

export interface Experience {
  slug: string;
  title: string;
  farmSlug: string;
  farmName: string;
  district: string;
  region: string;
  category: ExperienceCategory;
  farmType: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  duration: string;
  pricingBasis: string;
  indicativePrice: number | null;
  groupSize: string;
  capacity: string;
  seasonality: string;
  suitableAudience: AudienceType[];
  foodAndFacilities: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: { time: string; activity: string; detail: string }[];
  policies: string[];
  enquiryStatus: string;
  verificationLevel: VerificationLevel;
  recentlyChecked: string;
}

export interface FarmStay {
  slug: string;
  title: string;
  farmSlug: string;
  farmName: string;
  district: string;
  region: string;
  unitType: string;
  occupancy: string;
  indicativeTariff: string;
  summary: string;
  coverImage: string;
  gallery: string[];
  amenities: string[];
  meals: string;
  checkIn: string;
  checkOut: string;
  rules: string[];
  cancellationSummary: string;
  verificationLevel: VerificationLevel;
}

export interface Workshop {
  slug: string;
  title: string;
  topic: string;
  farmSlug: string;
  farmName: string;
  district: string;
  facilitator: string;
  facilitatorBio: string;
  duration: string;
  language: string;
  materialsIncluded: string[];
  capacity: string;
  indicativeFee: string;
  summary: string;
  coverImage: string;
  learningOutcomes: string[];
  verificationLevel: VerificationLevel;
}

export interface CSRProject {
  slug: string;
  title: string;
  category: 'Watershed & Soil' | 'Agroforestry' | 'Rural Livelihoods' | 'Seed Sovereignty';
  district: string;
  state: string;
  implementingOrganisation: string;
  summary: string;
  coverImage: string;
  objectives: string[];
  reviewedInfo: { label: string; value: string }[];
  verificationNote: string;
}

export type EnquiryType =
  | 'farm-visit'
  | 'farm-stay'
  | 'workshop'
  | 'school-college'
  | 'corporate-group'
  | 'csr-project'
  | 'general-contact';

export interface EnquiryPayload {
  enquiryType: EnquiryType;
  referenceTitle?: string;
  referenceSlug?: string;
  fullName: string;
  email: string;
  phone: string;
  organisationName?: string;
  preferredDate?: string;
  checkOutDate?: string;
  groupSize?: string;
  ageGroup?: string;
  districtPreference?: string;
  message: string;
}

export interface EnquiryResponse {
  id: string;
  status: 'received';
  submittedAt: string;
  acknowledgement: string;
}

export interface PartnerApplicationPayload {
  farmName: string;
  ownerName: string;
  email: string;
  phone: string;
  district: string;
  state: string;
  farmType: string;
  acreage: string;
  offerings: string[];
  description: string;
}

export interface FilterState {
  query: string;
  district: string;
  category: ExperienceCategory | 'all';
  audience: AudienceType | 'all';
  farmType: string;
  duration: string;
  budgetMax: string;
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'recently-checked';
}
