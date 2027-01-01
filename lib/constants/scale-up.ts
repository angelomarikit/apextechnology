import { CONTACT } from "@/lib/constants/site";

export const SCALE_UP_BUSINESS_NAME = "Scale Up Digital";
export const SCALE_UP_SISTER_BUSINESS = "Apex Technology PH";
export const SCALE_UP_APPLICATION_NAME = "Scale Up Message Automation";
export const SCALE_UP_AI_ASSISTANT_NAME = "Sofia";
export const SCALE_UP_COUNTRY = "Philippines";

export const SCALE_UP_LEGAL_UPDATED_ISO = "2027-01-01";
export const SCALE_UP_LEGAL_UPDATED_LABEL = "January 1, 2027";

export const SCALE_UP_ROUTES = {
  privacyPolicy: "/scaleup/privacy-policy",
  terms: "/scaleup/terms",
  dataDeletion: "/scaleup/data-deletion",
  apexHome: "/",
} as const;

export const SCALE_UP_SERVICES = [
  "Website development",
  "E-commerce development",
  "Custom business management systems",
  "Business process automation",
  "Automated customer responses",
  "Mobile application development",
  "AI-powered customer assistance",
] as const;

export const SCALE_UP_LEGAL_NAV = [
  { href: SCALE_UP_ROUTES.privacyPolicy, label: "Privacy Policy" },
  { href: SCALE_UP_ROUTES.terms, label: "Terms and Conditions" },
  { href: SCALE_UP_ROUTES.dataDeletion, label: "Data Deletion" },
] as const;

export const SCALE_UP_DELETION_EMAIL_SUBJECT =
  "Scale Up Digital - Data Deletion Request";

export const SCALE_UP_DELETION_EMAIL_BODY = `Hello Scale Up Digital,

I would like to request the deletion of my personal information associated with my Facebook Messenger conversation or other interactions with Scale Up Digital.

Name:
Facebook profile name:
Approximate date of interaction:
Additional identifying information, if necessary:

Thank you.`;

/**
 * Dedicated Scale Up Digital contact details are not published in this project.
 * Optional public env vars can be set before publication. Until then, privacy
 * and deletion requests use the Apex Technology PH support email already
 * published on this website, clearly identified as a sister-business contact.
 *
 * Do not invent a Scale Up email, phone number, Facebook Page URL, street
 * address, registration number, or Data Protection Officer name.
 */
export const SCALE_UP_CONTACT = {
  dedicatedPrivacyEmail:
    process.env.NEXT_PUBLIC_SCALEUP_PRIVACY_EMAIL?.trim() || null,
  facebookPageUrl:
    process.env.NEXT_PUBLIC_SCALEUP_FACEBOOK_PAGE_URL?.trim() || null,
  sisterBusinessEmail: CONTACT.supportEmail,
  sisterBusinessGeneralEmail: CONTACT.email,
  country: SCALE_UP_COUNTRY,
} as const;

export function getScaleUpPrivacyEmail() {
  return (
    SCALE_UP_CONTACT.dedicatedPrivacyEmail ??
    SCALE_UP_CONTACT.sisterBusinessEmail
  );
}

export function hasDedicatedScaleUpPrivacyEmail() {
  return Boolean(SCALE_UP_CONTACT.dedicatedPrivacyEmail);
}

export function buildScaleUpDeletionMailto() {
  const email = getScaleUpPrivacyEmail();
  const params = new URLSearchParams({
    subject: SCALE_UP_DELETION_EMAIL_SUBJECT,
    body: SCALE_UP_DELETION_EMAIL_BODY,
  });

  return `mailto:${email}?${params.toString()}`;
}
