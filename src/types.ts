export interface TourPackage {
  id: string;
  title: string;
  duration: string; // e.g. "5 kun, 4 kecha"
  price: number; // in USD
  rating: number;
  reviewsCount: number;
  image: string;
  destination: string;
  tag: string; // e.g. "Tarixiy", "Ekologik", "Klassik", "Ekstremal"
  description: string;
  highlights: string[];
  itinerary: { day: number; title: string; desc: string }[];
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  image: string;
  description: string;
  topAttractions: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  country: string;
  avatar: string;
  content: string;
  rating: number;
  tourName: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  tourName: string;
  peopleCount: number;
  date: string;
  notes?: string;
  createdAt: string;
  crmStatus: 'pending' | 'sent' | 'failed' | 'simulated';
  crmResponse?: string;
  crmPayload?: any;
  responsible?: string;
  budget?: number;
  destination?: string;
  flightDate?: string;
  returnDate?: string;
  hasChildren?: boolean;
  hotelStars?: string;
  birthDate?: string;
  passportNo?: string;
  passportExpiry?: string;
  company?: string;
  workPhone?: string;
  workEmail?: string;
  position?: string;
  language?: string;
}

export interface CRMConfig {
  subdomain: string;
  integrationToken: string;
  webhookUrl: string;
  pipelineId: string;
  statusId: string;
  enabled: boolean;
}
