export type Industry = {
  slug: string;
  name: string;
  description: string;
  challenge: string;
  approach: string;
  outcomes: string[];
  recommendedServices: string[];
  focusAreas: string[];
};

export const industries: Industry[] = [
  {
    slug: "retail",
    name: "Retail",
    description:
      "Storefronts, product showcases, and local discovery tools that help shoppers find and choose your brand.",
    challenge:
      "Retail buyers often discover stores online first — then bounce if product info, hours, or offers are unclear.",
    approach:
      "We build clean storefront sites with product highlights, location clarity, and monthly content that keeps promotions current.",
    outcomes: [
      "Clearer product discovery",
      "Faster inquiry paths",
      "Consistent promo updates",
    ],
    recommendedServices: ["Website Development", "Social Media", "SEO"],
    focusAreas: ["Store pages", "Product showcases", "Local visibility"],
  },
  {
    slug: "ecommerce",
    name: "Ecommerce",
    description:
      "Managed online stores with product workflows, promotions, and ongoing platform support.",
    challenge:
      "Stores stall when product updates, checkout readiness, and marketing are handled by separate people with no shared process.",
    approach:
      "We set up and maintain an ecommerce foundation — catalog structure, order workflows, and growth support under one plan.",
    outcomes: [
      "Organized product management",
      "Promotion-ready storefront",
      "Ongoing technical support",
    ],
    recommendedServices: ["Ecommerce", "Email Marketing", "Digital Marketing"],
    focusAreas: ["Catalog UX", "Checkout prep", "Campaign support"],
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    description:
      "Menus, reservations, delivery links, and social content that keep tables and orders moving.",
    challenge:
      "Menus change, offers expire, and social posts slip — guests end up calling or choosing a competitor.",
    approach:
      "We keep menus, booking links, and social content updated on a predictable monthly cadence.",
    outcomes: [
      "Always-current menus",
      "Easier reservations",
      "Steady social presence",
    ],
    recommendedServices: ["Website Development", "Social Media", "Maintenance"],
    focusAreas: ["Menus", "Reservations", "Weekly offers"],
  },
  {
    slug: "clinics",
    name: "Clinics",
    description:
      "Trust-building websites, appointment pathways, and patient-friendly service pages.",
    challenge:
      "Patients need clear services, doctor credibility, and an easy way to inquire — without cluttered medical websites.",
    approach:
      "We design calm, trustworthy clinic sites with service pages, practitioner profiles, and appointment-ready contact flows.",
    outcomes: [
      "Stronger first impression",
      "Clearer service pages",
      "Higher inquiry completion",
    ],
    recommendedServices: ["Website Development", "SEO", "Maintenance"],
    focusAreas: ["Trust design", "Service clarity", "Appointments"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    description:
      "Listing-ready pages, inquiry forms, and marketing systems for agents and developers.",
    challenge:
      "Agents lose leads when property details, inquiry forms, and follow-up channels are scattered.",
    approach:
      "We build listing-ready pages, lead capture, and ongoing SEO/content support for property teams.",
    outcomes: [
      "Faster lead capture",
      "Clearer property presentation",
      "Search-ready service pages",
    ],
    recommendedServices: ["Website Development", "SEO", "Digital Marketing"],
    focusAreas: ["Listings", "Lead forms", "Agent branding"],
  },
  {
    slug: "education",
    name: "Education",
    description:
      "Program pages, enrollment funnels, and content systems for schools and training brands.",
    challenge:
      "Programs are hard to compare, enrollment steps are unclear, and content gets outdated every term.",
    approach:
      "We structure program pages, inquiry pathways, and content systems that stay current through the school year.",
    outcomes: [
      "Clearer program choices",
      "Better enrollment inquiries",
      "Repeatable content updates",
    ],
    recommendedServices: ["Website Development", "SEO", "Email Marketing"],
    focusAreas: ["Programs", "Enrollment", "Parent trust"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    description:
      "Clear service positioning, lead capture, and credibility assets for consulting firms.",
    challenge:
      "Expertise is strong, but websites under-explain services and fail to convert visitors into conversations.",
    approach:
      "We position services clearly, showcase proof, and build lead pathways that match a consultative sales process.",
    outcomes: [
      "Sharper service messaging",
      "Credibility-first design",
      "Qualified lead forms",
    ],
    recommendedServices: ["Website Development", "Branding", "SEO"],
    focusAreas: ["Positioning", "Case proof", "Lead capture"],
  },
  {
    slug: "local-businesses",
    name: "Local Businesses",
    description:
      "Practical websites and marketing plans designed for neighborhood and city-level growth.",
    challenge:
      "Local operators need visibility without enterprise budgets or complicated marketing stacks.",
    approach:
      "We deliver practical websites, local SEO basics, and social support sized for neighborhood growth.",
    outcomes: [
      "Local search presence",
      "Mobile-ready site",
      "Affordable monthly upkeep",
    ],
    recommendedServices: ["Landing Page", "SEO", "Social Media"],
    focusAreas: ["Local SEO", "Offers", "Google-ready pages"],
  },
  {
    slug: "startups",
    name: "Startups",
    description:
      "Launch-ready brand and web foundations without locking capital into a one-time build.",
    challenge:
      "Early teams need credibility fast, but large website projects drain runway.",
    approach:
      "We launch lean brand and web foundations through subscription plans that can evolve with product milestones.",
    outcomes: [
      "Faster market presence",
      "Flexible iteration",
      "Lower upfront cost",
    ],
    recommendedServices: ["Landing Page", "Branding", "Custom Development"],
    focusAreas: ["Launch sites", "Pitch clarity", "Iteration speed"],
  },
  {
    slug: "hospitality",
    name: "Hospitality",
    description:
      "Booking-focused pages and content systems for hotels, stays, and guest experiences.",
    challenge:
      "Guests decide quickly — unclear amenities, rates, or booking paths lose reservations.",
    approach:
      "We design booking-focused pages and content systems that highlight stays, offers, and guest experience.",
    outcomes: [
      "Clearer stay presentation",
      "Booking-ready CTAs",
      "Seasonal offer updates",
    ],
    recommendedServices: ["Website Development", "Social Media", "Digital Marketing"],
    focusAreas: ["Rooms & amenities", "Booking paths", "Guest stories"],
  },
  {
    slug: "construction",
    name: "Construction",
    description:
      "Project showcases, inquiry flows, and service pages for contractors and builders.",
    challenge:
      "Contractors win work through trust and proof — but many sites bury past projects and contact options.",
    approach:
      "We highlight completed work, services, and inquiry flows built for homeowners and commercial buyers.",
    outcomes: [
      "Stronger project proof",
      "Clearer service scope",
      "Better inquiry quality",
    ],
    recommendedServices: ["Website Development", "SEO", "Portfolio support"],
    focusAreas: ["Project galleries", "Service pages", "Quote requests"],
  },
  {
    slug: "personal-brands",
    name: "Personal Brands",
    description:
      "Personal sites, content systems, and offer pages for coaches, creators, and experts.",
    challenge:
      "Personal brands need a credible home for offers, content, and bookings — not just social profiles.",
    approach:
      "We build personal sites and content systems that turn attention into inquiries and booked calls.",
    outcomes: [
      "Clear offer pages",
      "Content-ready structure",
      "Booking-friendly CTAs",
    ],
    recommendedServices: ["Website Development", "Branding", "Social Media"],
    focusAreas: ["Personal sites", "Offers", "Content cadence"],
  },
];

export const portfolio = [
  {
    slug: "northline-clinic",
    title: "Northline Clinic Website",
    industry: "Clinics",
    serviceType: "Website Development",
    summary:
      "A calm, appointment-focused website that made services and doctor profiles easy to browse on mobile.",
    results: "Inquiry form completions increased within the first quarter after launch.",
    technologies: ["Next.js", "Supabase", "Vercel"],
    testimonial:
      "The subscription model let us launch quickly and keep improving without another large project fee.",
  },
  {
    slug: "harbor-goods",
    title: "Harbor Goods Storefront",
    industry: "Ecommerce",
    serviceType: "Ecommerce",
    summary:
      "A clean product catalog and checkout-ready store for a growing retail brand.",
    results: "Product pages and promotions became easier for the team to manage monthly.",
    technologies: ["Next.js", "Stripe prep", "Supabase Storage"],
    testimonial:
      "We finally have a store that looks premium and stays maintained without hiring an in-house developer.",
  },
  {
    slug: "mesa-kitchen",
    title: "Mesa Kitchen Social Program",
    industry: "Restaurants",
    serviceType: "Social Media Management",
    summary:
      "A consistent posting system covering weekly menus, offers, and community updates.",
    results: "Engagement stabilized with a predictable content calendar and clearer offers.",
    technologies: ["Canva workflows", "Meta scheduling", "Monthly reporting"],
    testimonial:
      "We stopped scrambling for posts every week. The calendar alone changed how we market.",
  },
  {
    slug: "civic-property",
    title: "Civic Property Group",
    industry: "Real Estate",
    serviceType: "SEO",
    summary:
      "Service-page restructuring and local SEO improvements for a property consultancy.",
    results: "Priority service pages gained stronger visibility for core search terms.",
    technologies: ["Technical SEO", "Content briefs", "Search Console"],
    testimonial:
      "Clear reporting and practical fixes — not vanity metrics.",
  },
];

export const testimonials = [
  {
    clientName: "Angela Reyes",
    businessName: "Reyes Dental Care",
    quote:
      "Apex Technology gave us a professional website, hosting, and support in one monthly plan. The process was clear from day one.",
    rating: 5,
  },
  {
    clientName: "Marco Villanueva",
    businessName: "Harbor Goods",
    quote:
      "We needed an ecommerce foundation without pausing operations. The team delivered a clean store and stayed available for updates.",
    rating: 5,
  },
  {
    clientName: "Liza Santos",
    businessName: "Mesa Kitchen",
    quote:
      "Social media used to be inconsistent. Now we have a calendar, designed posts, and a monthly report we actually use.",
    rating: 5,
  },
];

export const faqs = [
  {
    category: "Subscription",
    question: "How does the Apex Technology subscription work?",
    answer:
      "You choose a service plan, complete onboarding, and we deliver ongoing website, marketing, or support work as part of your monthly or annual subscription.",
  },
  {
    category: "Billing",
    question: "Do you require a large upfront payment?",
    answer:
      "Most plans are designed around affordable monthly pricing. Setup timelines and inclusions are listed on each plan so you know what is covered before you subscribe.",
  },
  {
    category: "Websites",
    question: "Who owns the website?",
    answer:
      "Ownership terms depend on the plan and agreement. We clearly document what is included, what remains licensed, and how transitions are handled if you cancel.",
  },
  {
    category: "Revisions",
    question: "How do revisions work?",
    answer:
      "Clients can request revisions through the dashboard. Each request is tracked with status, priority, and resolution notes so nothing gets lost in chat.",
  },
  {
    category: "Hosting",
    question: "Is hosting included?",
    answer:
      "Hosting and SSL are included in website and ecommerce subscription plans unless otherwise noted on the plan details.",
  },
  {
    category: "Maintenance",
    question: "What is covered by website maintenance?",
    answer:
      "Maintenance is custom-priced depending on your request. Coverage typically includes backups, security monitoring, platform updates, uptime checks, minor content changes, and technical support.",
  },
  {
    category: "Marketing",
    question: "Can I subscribe to multiple services?",
    answer:
      "Yes. Many clients combine a website plan with SEO, social media, or maintenance depending on their growth goals.",
  },
  {
    category: "Cancellation",
    question: "Can I pause or cancel my subscription?",
    answer:
      "You can request a pause, downgrade, or cancellation from your dashboard. Our team reviews the request and confirms the effective date and any transition steps.",
  },
  {
    category: "Support",
    question: "How do I contact support?",
    answer:
      "Use the support ticket system in your customer dashboard for tracked help, or message your project team for active project work.",
  },
  {
    category: "Ownership",
    question: "What happens to my files and deliverables?",
    answer:
      "Approved deliverables and project files remain accessible in your client portal. Export and transition options are available when a subscription ends.",
  },
];

export const blogPosts = [
  {
    slug: "why-subscription-websites-work-for-smes",
    title: "Why Subscription Websites Work for Growing SMEs",
    excerpt:
      "A practical look at monthly website plans versus large one-time builds for Philippine small businesses.",
    category: "Websites",
    tags: ["subscription", "websites", "SME"],
    publishedAt: "2026-06-12",
  },
  {
    slug: "ecommerce-checklist-before-you-launch",
    title: "Ecommerce Checklist Before You Launch",
    excerpt:
      "Product pages, payments preparation, shipping clarity, and the operational pieces most stores forget.",
    category: "Ecommerce",
    tags: ["ecommerce", "launch", "checklist"],
    publishedAt: "2026-05-28",
  },
  {
    slug: "local-seo-basics-for-service-businesses",
    title: "Local SEO Basics for Service Businesses",
    excerpt:
      "How clinics, contractors, and professional services can improve visibility without chasing shortcuts.",
    category: "SEO",
    tags: ["seo", "local", "services"],
    publishedAt: "2026-05-03",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Choose your plan",
    description:
      "Pick the website, ecommerce, marketing, or support subscription that matches your current stage.",
  },
  {
    step: "02",
    title: "Complete onboarding",
    description:
      "Share business details, goals, brand assets, and requirements through a guided form in your portal.",
  },
  {
    step: "03",
    title: "We build and manage",
    description:
      "Your Apex Technology team delivers the work, tracks progress, and keeps communication in one place.",
  },
  {
    step: "04",
    title: "Review and grow",
    description:
      "Approve deliverables, request revisions, and expand services as your business needs change.",
  },
];

export const benefits = [
  {
    title: "Predictable monthly cost",
    description:
      "Avoid large one-time project invoices. Budget for digital work the same way you budget for other operations.",
  },
  {
    title: "A real team, not a one-off freelancer",
    description:
      "Design, development, marketing, and support stay coordinated through one account and one portal.",
  },
  {
    title: "Built-in maintenance",
    description:
      "Hosting, updates, backups, and support are part of the plan — not optional afterthoughts.",
  },
  {
    title: "Transparent project tracking",
    description:
      "See progress, files, approvals, invoices, and messages without chasing updates across email threads.",
  },
];
