export type ServiceAddon = {
  name: string;
  price: number | null;
  priceLabel?: string;
};

export type ServicePlan = {
  id: string;
  name: string;
  slug: string;
  summary: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  priceLabel?: string;
  isCustomPricing?: boolean;
  isRecommended?: boolean;
  features: string[];
  limitations: string[];
  category: string;
};

export type Service = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  startingPrice: number | null;
  priceLabel?: string;
  isCustomPricing?: boolean;
  recommendedFor: string;
  onboardingDays: number;
  features: string[];
  addons: ServiceAddon[];
  category: string;
};

export const services: Service[] = [
  {
    id: "1",
    name: "Website Development",
    slug: "website-development",
    category: "Websites",
    shortDescription:
      "Professionally designed business websites with hosting, updates, and support included every month.",
    description:
      "Launch a polished business website without the usual large upfront build cost. Apex Technology designs, hosts, and maintains your site as part of a monthly subscription so your online presence stays current and reliable.",
    startingPrice: 2999,
    recommendedFor: "Local businesses, professional services, and growing teams",
    onboardingDays: 14,
    features: [
      "Custom professional design",
      "Mobile-responsive layout",
      "Contact forms and lead capture",
      "Basic SEO setup",
      "Hosting and SSL included",
      "Monthly content updates",
      "Technical support",
    ],
    addons: [
      { name: "Additional pages", price: 499 },
      { name: "Blog setup", price: 999 },
      { name: "Booking integration", price: 1499 },
    ],
  },
  {
    id: "2",
    name: "Ecommerce",
    slug: "ecommerce",
    category: "Ecommerce",
    shortDescription:
      "Sell online with a managed storefront, product tools, and ongoing technical support.",
    description:
      "Get an ecommerce website built for product browsing, checkout readiness, inventory, and order workflows. We handle the platform so you can focus on selling.",
    startingPrice: 7999,
    recommendedFor: "Retail brands, product sellers, and growing online stores",
    onboardingDays: 21,
    features: [
      "Ecommerce website build",
      "Product and inventory management",
      "Order management tools",
      "Coupon support",
      "Payment integration preparation",
      "Mobile-responsive storefront",
      "Hosting and maintenance",
    ],
    addons: [
      { name: "Marketplace sync prep", price: 2499 },
      { name: "Advanced product filters", price: 1499 },
    ],
  },
  {
    id: "3",
    name: "Landing Page",
    slug: "landing-page",
    category: "Websites",
    shortDescription:
      "A focused single-page site for campaigns, offers, and lead generation.",
    description:
      "Ideal for promotions, product launches, and service offers. One clear page, optimized for conversion, with hosting and monthly updates included.",
    startingPrice: 1999,
    recommendedFor: "Campaigns, startups, and service promotions",
    onboardingDays: 7,
    features: [
      "One high-converting landing page",
      "Mobile-responsive design",
      "Contact or lead form",
      "Basic SEO",
      "Hosting and SSL",
      "Monthly updates",
    ],
    addons: [{ name: "A/B layout variation", price: 799 }],
  },
  {
    id: "4",
    name: "Social Media Management",
    slug: "social-media-management",
    category: "Social Media",
    shortDescription:
      "Consistent posting, captions, graphics, and reporting for your business channels.",
    description:
      "Keep your brand active with a managed content calendar, designed posts, scheduling, and monthly performance summaries.",
    startingPrice: 4999,
    recommendedFor: "Local brands, clinics, restaurants, and service businesses",
    onboardingDays: 10,
    features: [
      "Monthly content calendar",
      "Graphic posts",
      "Caption writing",
      "Scheduling",
      "Basic community management",
      "Monthly report",
    ],
    addons: [
      { name: "Extra platform", price: 1499 },
      { name: "Reels package", price: 1999 },
    ],
  },
  {
    id: "5",
    name: "SEO",
    slug: "seo",
    category: "SEO",
    shortDescription:
      "Ongoing search optimization so customers can find your business online.",
    description:
      "Improve visibility with audits, keyword research, on-page improvements, technical fixes, and clear monthly reporting.",
    startingPrice: 4499,
    recommendedFor: "Businesses competing for local and service-based search traffic",
    onboardingDays: 14,
    features: [
      "Website audit",
      "Keyword research",
      "On-page SEO",
      "Technical SEO",
      "Content recommendations",
      "Monthly reporting",
    ],
    addons: [{ name: "Local citation package", price: 999 }],
  },
  {
    id: "6",
    name: "Digital Marketing",
    slug: "digital-marketing",
    category: "Marketing",
    shortDescription:
      "Campaign planning and execution across paid and organic channels.",
    description:
      "Get a practical marketing system covering channel strategy, creative direction, campaign tracking, and monthly optimization.",
    startingPrice: 5999,
    recommendedFor: "Businesses ready to grow leads and brand awareness",
    onboardingDays: 14,
    features: [
      "Channel strategy",
      "Campaign setup guidance",
      "Creative direction",
      "Performance tracking",
      "Monthly optimization notes",
    ],
    addons: [{ name: "Ad spend management support", price: 2499 }],
  },
  {
    id: "7",
    name: "Email Marketing",
    slug: "email-marketing",
    category: "Marketing",
    shortDescription:
      "Email sequences, newsletters, and campaign creatives that keep customers engaged.",
    description:
      "Build and manage email campaigns that nurture leads, announce offers, and support retention.",
    startingPrice: 2499,
    recommendedFor: "Ecommerce stores and service businesses with an email list",
    onboardingDays: 10,
    features: [
      "Campaign planning",
      "Template design",
      "Copywriting",
      "List segmentation guidance",
      "Monthly send schedule",
    ],
    addons: [{ name: "Automation sequence setup", price: 1999 }],
  },
  {
    id: "8",
    name: "Branding",
    slug: "branding",
    category: "Branding",
    shortDescription:
      "Visual identity and brand guidelines that keep your business consistent.",
    description:
      "Establish a clear brand foundation with logo refinement, color systems, typography, and usage guidance for your team.",
    startingPrice: 4499,
    recommendedFor: "New businesses and brands preparing for a redesign",
    onboardingDays: 14,
    features: [
      "Brand discovery workshop",
      "Logo package",
      "Color and type system",
      "Basic brand guide",
      "Social profile kit",
    ],
    addons: [{ name: "Packaging concepts", price: 2999 }],
  },
  {
    id: "9",
    name: "Website Maintenance",
    slug: "maintenance",
    category: "Maintenance",
    shortDescription:
      "Backups, updates, monitoring, and small content changes for existing sites.",
    description:
      "Keep your current website secure and stable with proactive maintenance, monitoring, and practical support.",
    startingPrice: null,
    isCustomPricing: true,
    priceLabel: "Custom",
    recommendedFor: "Businesses that already have a website and need reliable upkeep",
    onboardingDays: 3,
    features: [
      "Scheduled backups",
      "Security monitoring",
      "Platform updates",
      "Minor content changes",
      "Uptime monitoring",
      "Technical support",
    ],
    addons: [{ name: "Priority same-day fixes", price: null, priceLabel: "Custom" }],
  },
  {
    id: "10",
    name: "Custom Development",
    slug: "custom-development",
    category: "Development",
    shortDescription:
      "Custom features, integrations, and application work billed through a managed plan.",
    description:
      "Need more than a standard website? We build custom features, portals, and integrations under a structured subscription or project retainer.",
    startingPrice: null,
    isCustomPricing: true,
    priceLabel: "Depends on request",
    recommendedFor: "Teams with unique workflows and product requirements",
    onboardingDays: 21,
    features: [
      "Discovery and scoping",
      "Custom feature development",
      "Integration preparation",
      "QA and deployment support",
      "Ongoing iteration hours",
    ],
    addons: [
      {
        name: "Additional development hours",
        price: null,
        priceLabel: "Depends on request",
      },
    ],
  },
];

export const plans: ServicePlan[] = [
  {
    id: "p1",
    name: "Landing Page",
    slug: "landing-page",
    category: "Websites",
    summary: "One focused page for campaigns and lead capture.",
    monthlyPrice: 1999,
    annualPrice: 19990,
    features: [
      "One landing page",
      "Mobile responsive design",
      "Contact form",
      "Basic SEO",
      "Hosting and SSL",
      "Monthly updates",
      "Technical support",
    ],
    limitations: ["One page only", "Limited monthly content changes"],
  },
  {
    id: "p2",
    name: "Business Website",
    slug: "business-website",
    category: "Websites",
    summary: "A complete multi-page website for growing businesses.",
    monthlyPrice: 2999,
    annualPrice: 29990,
    isRecommended: true,
    features: [
      "Up to five pages",
      "Custom professional design",
      "Mobile responsive layout",
      "Contact forms",
      "Basic SEO",
      "Hosting and SSL",
      "Security updates",
      "Monthly content updates",
      "Support",
    ],
    limitations: ["Up to five pages included"],
  },
  {
    id: "p3",
    name: "Professional Website",
    slug: "professional-website",
    category: "Websites",
    summary: "Expanded website with CMS, blog, and priority support.",
    monthlyPrice: 4999,
    annualPrice: 49990,
    features: [
      "Up to ten pages",
      "CMS",
      "Blog",
      "Analytics setup",
      "Lead forms",
      "Advanced design",
      "Monthly updates",
      "Priority support",
    ],
    limitations: ["Custom app features billed separately"],
  },
  {
    id: "p4",
    name: "Ecommerce",
    slug: "ecommerce",
    category: "Ecommerce",
    summary: "Managed online store with products, orders, and maintenance.",
    monthlyPrice: 7999,
    annualPrice: 79990,
    features: [
      "Ecommerce website",
      "Product management",
      "Payment integration preparation",
      "Inventory management",
      "Order management",
      "Coupons",
      "Hosting and maintenance",
      "Technical support",
    ],
    limitations: ["Payment gateway fees billed by provider"],
  },
  {
    id: "p5",
    name: "Social Media Management",
    slug: "social-media",
    category: "Social Media",
    summary: "Content, scheduling, and monthly reporting for your channels.",
    monthlyPrice: 4999,
    annualPrice: 49990,
    features: [
      "Content calendar",
      "Graphic posts",
      "Caption writing",
      "Scheduling",
      "Monthly report",
      "Basic community management",
    ],
    limitations: ["Two platforms included"],
  },
  {
    id: "p6",
    name: "SEO",
    slug: "seo",
    category: "SEO",
    summary: "Monthly search optimization with clear reporting.",
    monthlyPrice: 4499,
    annualPrice: 44990,
    features: [
      "Website audit",
      "Keyword research",
      "On-page SEO",
      "Technical SEO",
      "Monthly reporting",
      "Content recommendations",
    ],
    limitations: ["Paid ads not included"],
  },
  {
    id: "p7",
    name: "Website Maintenance",
    slug: "maintenance",
    category: "Maintenance",
    summary: "Keep an existing site secure, backed up, and updated.",
    monthlyPrice: null,
    annualPrice: null,
    isCustomPricing: true,
    priceLabel: "Custom",
    features: [
      "Backups",
      "Security monitoring",
      "Updates",
      "Minor content changes",
      "Uptime monitoring",
      "Technical support",
    ],
    limitations: ["Major redesigns not included", "Quote depends on request scope"],
  },
  {
    id: "p8",
    name: "Custom Development",
    slug: "custom-development",
    category: "Development",
    summary: "Custom features, integrations, and application work scoped to your needs.",
    monthlyPrice: null,
    annualPrice: null,
    isCustomPricing: true,
    priceLabel: "Depends on request",
    features: [
      "Discovery and scoping",
      "Custom feature development",
      "Integration preparation",
      "QA and deployment support",
      "Ongoing iteration hours",
    ],
    limitations: ["Scoped after consultation"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getPlanBySlug(slug: string) {
  return plans.find((plan) => plan.slug === slug);
}

export function getPricedServices() {
  return services.filter(
    (service): service is Service & { startingPrice: number } =>
      typeof service.startingPrice === "number"
  );
}

export function getPricedPlans() {
  return plans.filter(
    (plan): plan is ServicePlan & { monthlyPrice: number; annualPrice: number } =>
      typeof plan.monthlyPrice === "number" && typeof plan.annualPrice === "number"
  );
}
