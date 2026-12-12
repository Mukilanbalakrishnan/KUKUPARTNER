import {
  CSR_PROJECTS,
  EXPERIENCES,
  FARM_STAYS,
  FARMS,
  WORKSHOPS,
} from '../data/mockData';
import type {
  CSRProject,
  EnquiryPayload,
  EnquiryResponse,
  Experience,
  Farm,
  FarmStay,
  PartnerApplicationPayload,
  Workshop,
} from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL as string | undefined;

async function fetchWithFallback<T>(endpoint: string, fallback: T): Promise<T> {
  if (!API_BASE) {
    return fallback;
  }
  try {
    const response = await fetch(`${API_BASE}${endpoint}`);
    if (!response.ok) {
      return fallback;
    }
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getFarms(): Promise<Farm[]> {
  return fetchWithFallback('/api/farms', FARMS);
}

export async function getFarmBySlug(slug: string): Promise<Farm | undefined> {
  const farms = await getFarms();
  return farms.find((f) => f.slug === slug);
}

export async function getExperiences(): Promise<Experience[]> {
  return fetchWithFallback('/api/experiences', EXPERIENCES);
}

export async function getExperienceBySlug(slug: string): Promise<Experience | undefined> {
  const experiences = await getExperiences();
  return experiences.find((e) => e.slug === slug);
}

export async function getFarmStays(): Promise<FarmStay[]> {
  return fetchWithFallback('/api/stays', FARM_STAYS);
}

export async function getFarmStayBySlug(slug: string): Promise<FarmStay | undefined> {
  const stays = await getFarmStays();
  return stays.find((s) => s.slug === slug);
}

export async function getWorkshops(): Promise<Workshop[]> {
  return fetchWithFallback('/api/workshops', WORKSHOPS);
}

export async function getWorkshopBySlug(slug: string): Promise<Workshop | undefined> {
  const workshops = await getWorkshops();
  return workshops.find((w) => w.slug === slug);
}

export async function getCSRProjects(): Promise<CSRProject[]> {
  return fetchWithFallback('/api/csr-projects', CSR_PROJECTS);
}

export async function getCSRProjectBySlug(slug: string): Promise<CSRProject | undefined> {
  const projects = await getCSRProjects();
  return projects.find((p) => p.slug === slug);
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  if (API_BASE) {
    const response = await fetch(`${API_BASE}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error('Unable to submit enquiry at this moment. Please try again.');
    }
    return (await response.json()) as EnquiryResponse;
  }

  // Simulated coordination delay when running frontend-only
  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    status: 'received',
    submittedAt: new Date().toISOString(),
    acknowledgement:
      'Your enquiry has been received. Our coordination team will check availability with the farm partner and share a response within 24–48 hours.',
  };
}

export async function submitPartnerApplication(
  payload: PartnerApplicationPayload
): Promise<EnquiryResponse> {
  if (API_BASE) {
    const response = await fetch(`${API_BASE}/api/partners/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error('Unable to submit partner application. Please try again.');
    }
    return (await response.json()) as EnquiryResponse;
  }

  await new Promise((resolve) => setTimeout(resolve, 650));

  return {
    id: `PRT-${Date.now().toString(36).toUpperCase()}`,
    status: 'received',
    submittedAt: new Date().toISOString(),
    acknowledgement:
      'Thank you for applying to host on our platform. Our field onboarding team will review your farm profile and reach out to schedule an introductory call.',
  };
}
