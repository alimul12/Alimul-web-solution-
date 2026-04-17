export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  demoUrl: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface MethodologyStep {
  step: string;
  title: string;
  description: string;
}

export interface PartnerLogo {
  name: string;
  logo: string;
}
