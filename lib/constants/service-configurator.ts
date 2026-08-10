/**
 * Per-service configurator options priced for the Philippine SME market (PHP).
 * Totals are monthly subscription amounts unless billingLabel is "project".
 */

export type ConfigOption = {
  id: string;
  label: string;
  description?: string;
  /** Add-on amount in PHP */
  price: number;
  defaultSelected?: boolean;
  group?: string;
};

export type ServiceConfiguratorDef = {
  serviceSlug: string;
  serviceName: string;
  /** Matches services[].name or plans[].name */
  aliases?: string[];
  basePrice: number;
  billingLabel: "mo" | "project";
  intro: string;
  options: ConfigOption[];
};

export const serviceConfigurators: ServiceConfiguratorDef[] = [
  {
    serviceSlug: "website-development",
    serviceName: "Website Development",
    aliases: ["Business Website", "Professional Website"],
    basePrice: 2999,
    billingLabel: "mo",
    intro:
      "Select the pages and features your business website needs. Your total updates as you choose.",
    options: [
      {
        id: "home",
        label: "Home / landing sections",
        price: 0,
        defaultSelected: true,
        group: "Pages",
        description: "Included in base plan",
      },
      {
        id: "about",
        label: "About page",
        price: 499,
        defaultSelected: true,
        group: "Pages",
      },
      {
        id: "services-page",
        label: "Services / offerings page",
        price: 699,
        defaultSelected: true,
        group: "Pages",
      },
      {
        id: "contact",
        label: "Contact page + form",
        price: 599,
        defaultSelected: true,
        group: "Pages",
      },
      {
        id: "login",
        label: "Login page",
        price: 899,
        group: "Accounts",
      },
      {
        id: "registration",
        label: "Registration page",
        price: 799,
        group: "Accounts",
      },
      {
        id: "dashboard",
        label: "Client / member dashboard",
        price: 2499,
        group: "Accounts",
      },
      {
        id: "blog",
        label: "Blog / news section",
        price: 999,
        group: "Content",
      },
      {
        id: "cms",
        label: "Easy content editor (CMS)",
        price: 1499,
        group: "Content",
      },
      {
        id: "booking",
        label: "Booking / appointment system",
        price: 1799,
        group: "Features",
      },
      {
        id: "maps",
        label: "Google Maps + location block",
        price: 399,
        group: "Features",
      },
      {
        id: "gallery",
        label: "Photo / portfolio gallery",
        price: 699,
        group: "Features",
      },
      {
        id: "multilang",
        label: "Multi-language (EN + Filipino)",
        price: 1999,
        group: "Features",
      },
      {
        id: "chat-widget",
        label: "Live chat / messenger widget",
        price: 499,
        group: "Features",
      },
      {
        id: "seo-setup",
        label: "On-page SEO setup",
        price: 799,
        defaultSelected: true,
        group: "Launch",
      },
      {
        id: "analytics",
        label: "Analytics + Meta Pixel setup",
        price: 499,
        group: "Launch",
      },
    ],
  },
  {
    serviceSlug: "landing-page",
    serviceName: "Landing Page",
    basePrice: 1999,
    billingLabel: "mo",
    intro:
      "Build a focused campaign page. Add conversion tools your offer needs.",
    options: [
      {
        id: "hero-offer",
        label: "Hero + offer section",
        price: 0,
        defaultSelected: true,
        group: "Core",
      },
      {
        id: "lead-form",
        label: "Lead capture form",
        price: 499,
        defaultSelected: true,
        group: "Core",
      },
      {
        id: "testimonials",
        label: "Testimonials block",
        price: 399,
        group: "Conversion",
      },
      {
        id: "pricing-table",
        label: "Pricing table",
        price: 499,
        group: "Conversion",
      },
      {
        id: "faq-block",
        label: "FAQ accordion",
        price: 349,
        group: "Conversion",
      },
      {
        id: "countdown",
        label: "Promo countdown timer",
        price: 399,
        group: "Conversion",
      },
      {
        id: "ab-variant",
        label: "A/B layout variation",
        price: 799,
        group: "Growth",
      },
      {
        id: "pixel",
        label: "Ads pixel + conversion events",
        price: 449,
        group: "Growth",
      },
      {
        id: "whatsapp-cta",
        label: "WhatsApp / Viber CTA",
        price: 299,
        defaultSelected: true,
        group: "Growth",
      },
    ],
  },
  {
    serviceSlug: "ecommerce",
    serviceName: "Ecommerce",
    aliases: ["Ecommerce Website"],
    basePrice: 7999,
    billingLabel: "mo",
    intro:
      "Configure your online store. Totals reflect typical PH SME ecommerce needs.",
    options: [
      {
        id: "catalog",
        label: "Product catalog (up to 50 SKUs)",
        price: 0,
        defaultSelected: true,
        group: "Store",
      },
      {
        id: "extra-skus",
        label: "Extra catalog capacity (+100 SKUs)",
        price: 1499,
        group: "Store",
      },
      {
        id: "cart-checkout",
        label: "Cart + checkout flow",
        price: 0,
        defaultSelected: true,
        group: "Store",
      },
      {
        id: "paymongo",
        label: "PayMongo / GCash / card payments",
        price: 1499,
        defaultSelected: true,
        group: "Payments",
      },
      {
        id: "cod",
        label: "Cash on delivery option",
        price: 499,
        group: "Payments",
      },
      {
        id: "inventory",
        label: "Inventory tracking",
        price: 999,
        defaultSelected: true,
        group: "Ops",
      },
      {
        id: "orders",
        label: "Order management dashboard",
        price: 1299,
        defaultSelected: true,
        group: "Ops",
      },
      {
        id: "coupons",
        label: "Coupons & promos",
        price: 699,
        group: "Growth",
      },
      {
        id: "shipping",
        label: "Shipping zones (NCR / provincial)",
        price: 899,
        group: "Ops",
      },
      {
        id: "customer-accounts",
        label: "Customer login / order history",
        price: 1199,
        group: "Accounts",
      },
      {
        id: "product-filters",
        label: "Advanced product filters",
        price: 1499,
        group: "Store",
      },
      {
        id: "marketplace-prep",
        label: "Marketplace sync prep",
        price: 2499,
        group: "Growth",
      },
    ],
  },
  {
    serviceSlug: "social-media-management",
    serviceName: "Social Media Management",
    aliases: ["Social Media"],
    basePrice: 4999,
    billingLabel: "mo",
    intro: "Choose platforms and content volume for your monthly social plan.",
    options: [
      {
        id: "fb-ig",
        label: "Facebook + Instagram (2 platforms)",
        price: 0,
        defaultSelected: true,
        group: "Platforms",
      },
      {
        id: "tiktok",
        label: "Add TikTok",
        price: 1499,
        group: "Platforms",
      },
      {
        id: "linkedin",
        label: "Add LinkedIn",
        price: 1299,
        group: "Platforms",
      },
      {
        id: "posts-12",
        label: "12 graphic posts / month",
        price: 0,
        defaultSelected: true,
        group: "Content",
      },
      {
        id: "posts-20",
        label: "Upgrade to 20 posts / month",
        price: 1999,
        group: "Content",
      },
      {
        id: "reels",
        label: "Reels / short-form package (4/mo)",
        price: 1999,
        group: "Content",
      },
      {
        id: "community",
        label: "Community reply management",
        price: 999,
        group: "Engagement",
      },
      {
        id: "stories",
        label: "Stories design pack",
        price: 799,
        group: "Content",
      },
      {
        id: "report",
        label: "Monthly performance report",
        price: 0,
        defaultSelected: true,
        group: "Reporting",
      },
    ],
  },
  {
    serviceSlug: "seo",
    serviceName: "SEO",
    aliases: ["SEO Optimization"],
    basePrice: 4499,
    billingLabel: "mo",
    intro: "Pick the SEO workstreams that match your growth goals.",
    options: [
      {
        id: "audit",
        label: "Full website audit",
        price: 0,
        defaultSelected: true,
        group: "Foundation",
      },
      {
        id: "keywords",
        label: "Keyword research (PH market)",
        price: 0,
        defaultSelected: true,
        group: "Foundation",
      },
      {
        id: "onpage",
        label: "On-page optimization",
        price: 0,
        defaultSelected: true,
        group: "Foundation",
      },
      {
        id: "technical",
        label: "Technical SEO fixes",
        price: 1299,
        group: "Technical",
      },
      {
        id: "local",
        label: "Google Business Profile optimization",
        price: 999,
        group: "Local",
      },
      {
        id: "citations",
        label: "Local citation package",
        price: 999,
        group: "Local",
      },
      {
        id: "content-briefs",
        label: "Monthly content briefs (4)",
        price: 1499,
        group: "Content",
      },
      {
        id: "backlink-outreach",
        label: "Basic link outreach support",
        price: 1999,
        group: "Growth",
      },
      {
        id: "reporting",
        label: "Monthly ranking report",
        price: 0,
        defaultSelected: true,
        group: "Reporting",
      },
    ],
  },
  {
    serviceSlug: "digital-marketing",
    serviceName: "Digital Marketing",
    basePrice: 5999,
    billingLabel: "mo",
    intro: "Select channels and campaign support for your marketing retainer.",
    options: [
      {
        id: "strategy",
        label: "Channel strategy",
        price: 0,
        defaultSelected: true,
        group: "Core",
      },
      {
        id: "meta-ads",
        label: "Meta Ads setup & optimization",
        price: 2499,
        defaultSelected: true,
        group: "Paid",
      },
      {
        id: "google-ads",
        label: "Google Ads setup & optimization",
        price: 2499,
        group: "Paid",
      },
      {
        id: "creative-dir",
        label: "Creative direction",
        price: 0,
        defaultSelected: true,
        group: "Creative",
      },
      {
        id: "landing-support",
        label: "Landing page conversion support",
        price: 1499,
        group: "Conversion",
      },
      {
        id: "ad-spend-mgmt",
        label: "Ad spend management support",
        price: 2499,
        group: "Paid",
      },
      {
        id: "tracking",
        label: "Performance tracking dashboard",
        price: 999,
        defaultSelected: true,
        group: "Reporting",
      },
    ],
  },
  {
    serviceSlug: "email-marketing",
    serviceName: "Email Marketing",
    basePrice: 2499,
    billingLabel: "mo",
    intro: "Choose the email programs you want us to run each month.",
    options: [
      {
        id: "newsletter",
        label: "Monthly newsletter (2 sends)",
        price: 0,
        defaultSelected: true,
        group: "Campaigns",
      },
      {
        id: "extra-sends",
        label: "Extra campaign sends (+2)",
        price: 799,
        group: "Campaigns",
      },
      {
        id: "templates",
        label: "Custom email templates",
        price: 999,
        defaultSelected: true,
        group: "Design",
      },
      {
        id: "copy",
        label: "Copywriting included",
        price: 0,
        defaultSelected: true,
        group: "Content",
      },
      {
        id: "segmentation",
        label: "List segmentation setup",
        price: 899,
        group: "CRM",
      },
      {
        id: "automation",
        label: "Welcome / nurture automation",
        price: 1999,
        group: "Automation",
      },
      {
        id: "abandoned",
        label: "Abandoned cart sequence",
        price: 1499,
        group: "Automation",
      },
    ],
  },
  {
    serviceSlug: "branding",
    serviceName: "Branding",
    basePrice: 4499,
    billingLabel: "project",
    intro: "Select brand deliverables. Pricing reflects PH creative market rates.",
    options: [
      {
        id: "discovery",
        label: "Brand discovery workshop",
        price: 0,
        defaultSelected: true,
        group: "Foundation",
      },
      {
        id: "logo",
        label: "Logo package (primary + marks)",
        price: 0,
        defaultSelected: true,
        group: "Identity",
      },
      {
        id: "logo-refresh",
        label: "Logo refresh / redesign depth",
        price: 2499,
        group: "Identity",
      },
      {
        id: "colors-type",
        label: "Color + typography system",
        price: 0,
        defaultSelected: true,
        group: "Identity",
      },
      {
        id: "brand-guide",
        label: "Brand guidelines PDF",
        price: 1499,
        defaultSelected: true,
        group: "Delivery",
      },
      {
        id: "social-kit",
        label: "Social profile kit",
        price: 999,
        group: "Delivery",
      },
      {
        id: "stationery",
        label: "Business card + letterhead",
        price: 1299,
        group: "Delivery",
      },
      {
        id: "packaging",
        label: "Packaging concepts",
        price: 2999,
        group: "Extended",
      },
    ],
  },
  {
    serviceSlug: "maintenance",
    serviceName: "Website Maintenance",
    aliases: ["Maintenance & Support", "Maintenance"],
    basePrice: 1499,
    billingLabel: "mo",
    intro:
      "Maintenance is scoped from your site’s needs. Select what you want covered monthly.",
    options: [
      {
        id: "backups",
        label: "Scheduled backups",
        price: 0,
        defaultSelected: true,
        group: "Core",
      },
      {
        id: "updates",
        label: "Platform & plugin updates",
        price: 0,
        defaultSelected: true,
        group: "Core",
      },
      {
        id: "security",
        label: "Security monitoring",
        price: 699,
        defaultSelected: true,
        group: "Security",
      },
      {
        id: "uptime",
        label: "Uptime monitoring",
        price: 499,
        group: "Security",
      },
      {
        id: "content-hours-2",
        label: "2 hrs minor content changes / mo",
        price: 799,
        defaultSelected: true,
        group: "Support",
      },
      {
        id: "content-hours-5",
        label: "Upgrade to 5 hrs content changes",
        price: 1499,
        group: "Support",
      },
      {
        id: "priority",
        label: "Priority same-day fixes",
        price: 1299,
        group: "Support",
      },
      {
        id: "performance",
        label: "Monthly performance check",
        price: 699,
        group: "Optimization",
      },
    ],
  },
  {
    serviceSlug: "custom-development",
    serviceName: "Custom Development",
    basePrice: 9999,
    billingLabel: "project",
    intro:
      "Estimate custom work from common Philippine project scopes. Final SOW may adjust after discovery.",
    options: [
      {
        id: "discovery",
        label: "Discovery & scoping workshop",
        price: 0,
        defaultSelected: true,
        group: "Start",
      },
      {
        id: "auth-system",
        label: "Custom auth / roles",
        price: 4999,
        group: "App",
      },
      {
        id: "admin-portal",
        label: "Admin portal modules",
        price: 7999,
        group: "App",
      },
      {
        id: "customer-portal",
        label: "Customer portal modules",
        price: 6999,
        group: "App",
      },
      {
        id: "api-integration",
        label: "3rd-party API integration",
        price: 4499,
        group: "Integrations",
      },
      {
        id: "payments-api",
        label: "Payments API integration",
        price: 3999,
        group: "Integrations",
      },
      {
        id: "automation",
        label: "Workflow automation",
        price: 3499,
        group: "Integrations",
      },
      {
        id: "hours-20",
        label: "20 iteration hours pack",
        price: 19999,
        group: "Capacity",
      },
      {
        id: "hours-40",
        label: "40 iteration hours pack",
        price: 35999,
        group: "Capacity",
      },
      {
        id: "qa-deploy",
        label: "QA + deployment support",
        price: 2499,
        defaultSelected: true,
        group: "Delivery",
      },
    ],
  },
];

export function getConfiguratorForService(
  serviceNameOrSlug: string
): ServiceConfiguratorDef | null {
  const key = serviceNameOrSlug.trim().toLowerCase();
  if (!key) return null;

  return (
    serviceConfigurators.find((item) => {
      if (item.serviceSlug === key) return true;
      if (item.serviceName.toLowerCase() === key) return true;
      if (item.aliases?.some((alias) => alias.toLowerCase() === key)) return true;
      if (key.includes(item.serviceName.toLowerCase())) return true;
      if (item.serviceName.toLowerCase().includes(key)) return true;
      return false;
    }) ?? null
  );
}

export function defaultSelectedOptionIds(def: ServiceConfiguratorDef): string[] {
  return def.options.filter((option) => option.defaultSelected).map((o) => o.id);
}

export function groupConfiguratorOptions(def: ServiceConfiguratorDef) {
  const groups = new Map<string, ConfigOption[]>();
  for (const option of def.options) {
    const group = option.group ?? "Options";
    const list = groups.get(group) ?? [];
    list.push(option);
    groups.set(group, list);
  }
  return Array.from(groups.entries()).map(([group, options]) => ({
    group,
    options,
  }));
}
