export type PropertyType =
  | 'Apartamento'
  | 'Casa em Condomínio'
  | 'Loteamento Planejado'
  | 'Condomínio Clube'
  | 'Studio e Uso Misto';

export type PropertyStage =
  | 'Lançamento'
  | 'Em construção'
  | 'Pronto para morar'
  | 'Breve lançamento';

export type FloorPlanLayoutKind =
  | 'apartment-large'
  | 'apartment-compact'
  | 'house-contemporary'
  | 'land-lot'
  | 'studio-urban';

export interface FloorPlan {
  id: string;
  label: string;
  privateAreaLabel: string;
  typology: string;
  suitesLabel: string;
  parkingLabel: string;
  layoutKind: FloorPlanLayoutKind;
  imageSrc?: string;
  imageAlt?: string;
  highlights: string[];
}

export interface PropertyGalleryItem {
  src: string;
  alt: string;
  caption: string;
  category: 'Fachada' | 'Interiores' | 'Lazer' | 'Implantação';
  fit?: 'cover' | 'contain';
}

export interface Property {
  id: string;
  slug: string;
  referenceCode: string;
  isDemonstrative: boolean;
  featured: boolean;
  opportunityCategory: 'Lançamentos' | 'Prontos para morar' | 'Alto padrão' | 'Terrenos e lotes';
  name: string;
  subtitle: string;
  developer: string;
  location: {
    region: string;
    addressLine?: string;
    neighborhoodContext: string;
    cityState: string;
    proximityPoints: string[];
  };
  officialReferenceUrl?: string;
  instagramReelUrl?: string;
  projectFacts?: {
    label: string;
    value: string;
  }[];
  propertyType: PropertyType;
  stage: PropertyStage;
  availabilityLabel: string;
  areaRangeLabel: string;
  typologySummary: string;
  commercialConditions: {
    summary: string;
    paymentModalities: string[];
    disclaimer: string;
  };
  shortDescription: string;
  commercialPresentation: string;
  characteristics: string[];
  differentials: {
    title: string;
    description: string;
  }[];
  coverImage: string;
  coverAlt: string;
  coverPosition?: string;
  gallery: PropertyGalleryItem[];
  floorPlans: FloorPlan[];
  seo: {
    title: string;
    description: string;
  };
}

export interface PropertyFilterState {
  search: string;
  region: string;
  propertyType: string;
  stage: string;
  characteristic: string;
}

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  landing_page: string;
  referrer: string;
  captured_at: string;
}

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export interface LeadSubmissionPayload {
  name: string;
  phone: string;
  email: string;
  propertyId?: string;
  propertyName?: string;
  subject?: string;
  preferredChannel: 'WhatsApp' | 'Ligação' | 'E-mail';
  message?: string;
  originPage: string;
  originSection: string;
  lgpdConsent: boolean;
  utm: UtmAttribution;
  website?: string; // Honeypot anti-spam
}

export interface PartnerSubmissionPayload {
  name: string;
  phone: string;
  email: string;
  creciStatus: 'CRECI Ativo' | 'Estagiário TTI' | 'Em processo de registro' | 'Imobiliária / Equipe parceira';
  creciNumber?: string;
  region: string;
  experienceYears?: string;
  specialty?: string;
  lgpdConsent: boolean;
  utm: UtmAttribution;
  website?: string; // Honeypot anti-spam
}
