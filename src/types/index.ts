export type VehicleCondition = "new" | "used";

export interface NavLink {
  label: string;
  href: string;
}

export interface VehicleCategory {
  slug: string;
  title: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TrustPoint {
  label: string;
}

export interface VehicleRequestInput {
  name: string;
  phone: string;
  email: string;
  brand: string;
  model: string;
  year: string;
  budget: string;
  location: string;
  condition: VehicleCondition;
  notes?: string;
  referenceImage?: FileList;
}
