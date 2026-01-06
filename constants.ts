import { CaseStudy, Service, PricingTier, TeamMember } from './types';

export const CASE_STUDIES_SEED: CaseStudy[] = [
  {
    id: "cs-1",
    client: "TechFlow SaaS",
    industry: "SaaS",
    summary: "Redesigned landing page, improved funnel, A/B testing",
    metrics: { revenue_pct: 48, conversion_pct: 32, load_time_ms_before: 3200, load_time_ms_after: 780 },
    screenshots: ["https://picsum.photos/800/600?random=1", "https://picsum.photos/800/600?random=2"],
    live_link: "https://example.com",
    technologies: ["Next.js", "Tailwind", "Vercel", "Google Analytics"]
  },
  {
    id: "cs-2",
    client: "Luxe Apparel",
    industry: "E-commerce",
    summary: "Headless Shopify migration with localized content strategy",
    metrics: { revenue_pct: 120, conversion_pct: 15, load_time_ms_before: 4500, load_time_ms_after: 950 },
    screenshots: ["https://picsum.photos/800/600?random=3"],
    live_link: "https://example.com",
    technologies: ["Shopify", "React", "Sanity"]
  },
  {
    id: "cs-3",
    client: "HealthPulse",
    industry: "Healthcare",
    summary: "Patient portal web app with HIPAA compliant architecture",
    metrics: { conversion_pct: 65, load_time_ms_before: 5000, load_time_ms_after: 1200 },
    screenshots: ["https://picsum.photos/800/600?random=4"],
    live_link: "https://example.com",
    technologies: ["React", "Node.js", "PostgreSQL"]
  }
];

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Fast, SEO-ready marketing sites with A/B frameworks.",
    icon: "fa-solid fa-code",
    features: ["Next.js / React", "CMS Integration", "SEO Optimization", "Performance Audits"]
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    description: "Frictionless checkouts, higher AOV, Headless Shopify.",
    icon: "fa-solid fa-cart-shopping",
    features: ["Shopify / WooCommerce", "Custom Checkout", "Conversion Rate Optimization", "Inventory Sync"]
  },
  {
    id: "web-apps",
    title: "Web Apps",
    description: "Scalable web apps with clean APIs and analytics.",
    icon: "fa-solid fa-layer-group",
    features: ["Dashboard Development", "SaaS Platforms", "API Integration", "Real-time Data"]
  },
  {
    id: "maintenance",
    title: "Maintenance & DevOps",
    description: "Keep your site secure, fast, and always online.",
    icon: "fa-solid fa-screwdriver-wrench",
    features: ["Security Updates", "Uptime Monitoring", "Performance Tuning", "Content Updates"]
  }
];

export const PRICING_PACKAGES: PricingTier[] = [
  {
    name: "Starter",
    price: "₹30000",
    description: "Perfect for small businesses needing a high-performance marketing site.",
    features: ["Custom Design", "5 Pages", "CMS Integration", "Basic SEO", "1 Month Support"]
  },
  {
    name: "Growth",
    price: "₹100000+",
    description: "For scaling companies needing advanced functionality and integrations.",
    isPopular: true,
    features: ["Custom Design & Strategy", "10+ Pages", "Advanced SEO & Analytics", "CRM Integration", "3 Months Support"]
  },
  {
    name: "Custom",
    price: "Custom",
    description: "Enterprise-grade solutions for complex requirements.",
    features: ["Full Web App Development", "E-commerce Architectures", "Custom APIs", "Dedicated Team", "SLA Support"]
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Cheenus Solanki",
    role: "CTO",
    bio: "Full-stack architect specializing in scalable Next.js applications.",
    image: "https://picsum.photos/200/200?random=11"
  },
  {
    name: "Abhishek Gupta",
    role: "Founder & Lead Strategist",
    bio: "Ex-Software Engineer at Google. B.Tech from NSUT, Dwarka.",
    image: "myProfessionalPhoto2.jpg"
  },
  {
    name: "Om Tyagi",
    role: "Head of Design",
    bio: "Award-winning UI/UX designer who turns complex flows into simple interfaces.",
    image: "https://picsum.photos/200/200?random=12"
  }
];

export const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Process', href: '/process' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];