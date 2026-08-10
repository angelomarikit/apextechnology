export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Apex Technology";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
export const SITE_TAGLINE = "Affordable Digital Solutions. Built for Business Growth.";
export const SITE_TAGLINE_ALT =
  "Your Website, Marketing, and Technology Team on Subscription.";
export const SITE_DESCRIPTION =
  "Apex Technology helps businesses launch, manage, and grow their digital presence through affordable monthly website, ecommerce, marketing, and support plans.";

export const CONTACT = {
  email: "hello@apextechnology.ph",
  supportEmail: "support@apextechnology.ph",
  phone: "+63 900 000 0000",
  address: "Metro Manila, Philippines",
} as const;

export const CURRENCY = {
  code: "PHP",
  symbol: "₱",
  locale: "en-PH",
} as const;
