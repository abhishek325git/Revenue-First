export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  summary: string;
  metrics: {
    revenue_pct?: number;
    conversion_pct?: number;
    load_time_ms_before?: number;
    load_time_ms_after?: number;
  };
  screenshots: string[];
  live_link: string;
  technologies: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // FontAwesome class
  features: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}