import type { Metadata } from "next";
import Link from "next/link";

import { CONTACT, SITE_NAME } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Apex Technology collects, uses, stores, shares, and protects personal information across our website, customer platform, and subscription services.",
};

type Section = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
};

const sections: Section[] = [
  {
    id: "about",
    title: "1. About Apex Technology",
    paragraphs: [
      "Apex Technology provides subscription-based digital services, including:",
    ],
    bullets: [
      "Website development",
      "Ecommerce development",
      "Custom software development",
      "Mobile application development",
      "Website hosting and maintenance",
      "Search engine optimization",
      "Social media management",
      "Digital marketing",
      "Email marketing",
      "Branding and graphic design",
      "Business automation",
      "Technical support",
    ],
    subsections: [
      {
        title: "Controller and processor roles",
        paragraphs: [
          "For purposes of applicable data protection laws, Apex Technology may act as a personal information controller when determining how and why personal information is processed.",
          "For certain client projects, Apex Technology may also act as a personal information processor when processing personal information according to a client’s documented instructions.",
        ],
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    paragraphs: [
      "The information we collect depends on how you interact with Apex Technology.",
    ],
    subsections: [
      {
        title: "Information You Provide Directly",
        paragraphs: ["We may collect:"],
        bullets: [
          "Full name",
          "Business or company name",
          "Email address",
          "Mobile or telephone number",
          "Billing address",
          "Business address",
          "Job title or position",
          "Account login information",
          "Profile information",
          "Service preferences",
          "Subscription details",
          "Project requirements",
          "Business goals",
          "Website content",
          "Brand assets",
          "Logos, images, videos, and documents",
          "Messages and communications",
          "Support ticket information",
          "Feedback and testimonials",
          "Payment and transaction references",
          "Information submitted through forms, surveys, consultations, or onboarding questionnaires",
        ],
      },
      {
        title: "Account and Subscription Information",
        paragraphs: [
          "When you create an account or subscribe to a service, we may collect:",
        ],
        bullets: [
          "User identification details",
          "Selected subscription plan",
          "Subscription status",
          "Billing cycle",
          "Renewal date",
          "Service add-ons",
          "Project history",
          "Revision requests",
          "Approval records",
          "Uploaded project files",
          "Customer support history",
          "Invoice and payment records",
        ],
      },
      {
        title: "Technical and Usage Information",
        paragraphs: [
          "When you use our website or platform, we may automatically collect:",
        ],
        bullets: [
          "Internet Protocol address",
          "Browser type",
          "Device type",
          "Operating system",
          "Screen resolution",
          "Referring website",
          "Pages visited",
          "Features used",
          "Login activity",
          "Date and time of access",
          "Approximate location based on IP address",
          "Session and interaction information",
          "Website performance and error information",
        ],
      },
      {
        title: "Payment Information",
        paragraphs: [
          "Payments may be processed by third-party payment providers.",
          "Apex Technology may receive limited payment information, such as:",
        ],
        bullets: [
          "Payment status",
          "Transaction reference",
          "Payment method type",
          "Billing name",
          "Billing address",
          "Last four digits of a payment card, where provided by the payment processor",
        ],
      },
    ],
  },
  {
    id: "how-we-collect",
    title: "3. How We Collect Information",
    paragraphs: ["We may collect information when you:"],
    bullets: [
      "Visit our website",
      "Create an account",
      "Subscribe to a service",
      "Request a quotation",
      "Schedule a consultation",
      "Complete an onboarding form",
      "Upload files",
      "Submit project requirements",
      "Communicate through our platform",
      "Send an email or direct message",
      "Open a support ticket",
      "Approve a deliverable",
      "Request a revision",
      "Make a payment",
      "Respond to a survey",
      "Subscribe to marketing communications",
      "Interact with our advertisements or social media pages",
    ],
    subsections: [
      {
        title: "Third-party sources",
        paragraphs: [
          "We may also receive information from authorized third parties, including payment processors, analytics providers, advertising platforms, referral partners, and business clients.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Your Information",
    paragraphs: [
      "Apex Technology may process your information for the following purposes:",
    ],
    subsections: [
      {
        title: "Service Delivery",
        bullets: [
          "Creating and managing your account",
          "Processing subscription requests",
          "Delivering purchased or subscribed services",
          "Managing projects and tasks",
          "Developing websites, software, applications, and digital assets",
          "Hosting and maintaining websites",
          "Providing technical support",
          "Managing files, approvals, and revisions",
          "Communicating project updates",
          "Scheduling meetings and consultations",
        ],
      },
      {
        title: "Billing and Administration",
        bullets: [
          "Processing payments",
          "Preparing invoices",
          "Confirming transactions",
          "Managing renewals",
          "Managing subscription upgrades, downgrades, pauses, or cancellations",
          "Maintaining accounting and business records",
          "Preventing payment disputes and fraud",
        ],
      },
      {
        title: "Customer Communication",
        bullets: [
          "Responding to inquiries",
          "Sending account notices",
          "Sending project notifications",
          "Providing customer support",
          "Informing you about service changes",
          "Sending renewal and billing reminders",
          "Sending security-related notices",
        ],
      },
      {
        title: "Platform Improvement",
        bullets: [
          "Improving our website and customer portal",
          "Measuring platform performance",
          "Identifying technical problems",
          "Developing new services",
          "Understanding how customers use our platform",
          "Improving usability, security, and accessibility",
        ],
      },
      {
        title: "Marketing",
        paragraphs: [
          "Where legally permitted or with your consent, we may use your information to:",
        ],
        bullets: [
          "Send promotional emails",
          "Introduce new services or plans",
          "Share business and technology updates",
          "Provide personalized service recommendations",
          "Measure campaign performance",
          "Display relevant advertisements",
        ],
      },
      {
        title: "Security and Legal Compliance",
        bullets: [
          "Verifying identity",
          "Protecting accounts",
          "Detecting unauthorized access",
          "Preventing fraud or abuse",
          "Enforcing contracts and platform policies",
          "Complying with legal obligations",
          "Responding to lawful requests from government authorities",
          "Establishing, exercising, or defending legal claims",
        ],
      },
    ],
  },
  {
    id: "legal-basis",
    title: "5. Legal Basis for Processing",
    paragraphs: [
      "Depending on the circumstances, Apex Technology may process personal information based on:",
    ],
    bullets: [
      "Your consent",
      "The performance of a contract or subscription agreement",
      "Steps taken at your request before entering into a contract",
      "Compliance with a legal obligation",
      "Protection of lawful rights and interests",
      "Legitimate business purposes that do not override your privacy rights",
      "Other grounds permitted under applicable law",
    ],
    subsections: [
      {
        title: "Withdrawing consent",
        paragraphs: [
          "Where processing is based on consent, you may withdraw your consent subject to legal, contractual, and operational limitations.",
        ],
      },
    ],
  },
  {
    id: "client-data",
    title: "6. Client Data Processed Through Our Services",
    paragraphs: [
      "Clients may provide Apex Technology with access to personal information belonging to their customers, employees, contractors, users, patients, students, or other individuals.",
      "For this information:",
    ],
    bullets: [
      "The client generally determines the purpose and lawful basis for processing.",
      "Apex Technology processes the information only to provide the agreed services.",
      "The client is responsible for obtaining required notices and consents.",
      "Apex Technology applies reasonable security and confidentiality measures.",
      "Access is limited to authorized personnel who need the information to perform their responsibilities.",
      "Apex Technology will not use client-controlled personal data for unrelated marketing purposes.",
    ],
    subsections: [
      {
        title: "Data processing agreements",
        paragraphs: [
          "Where necessary, Apex Technology and the client may enter into a separate data processing agreement.",
        ],
      },
    ],
  },
  {
    id: "sharing",
    title: "7. How We Share Information",
    paragraphs: [
      "We do not sell personal information.",
      "We may share limited information with trusted third parties when necessary to operate our business and provide our services.",
      "These third parties may include:",
    ],
    bullets: [
      "Cloud hosting providers",
      "Database providers",
      "Website hosting providers",
      "Payment processors",
      "Email delivery providers",
      "Analytics providers",
      "Customer support platforms",
      "Project management tools",
      "Communication platforms",
      "File storage providers",
      "Cybersecurity providers",
      "Professional advisers",
      "Contractors and authorized team members",
      "Government authorities when legally required",
    ],
    subsections: [
      {
        title: "Third-party expectations",
        paragraphs: [
          "Third-party providers are expected to process information only for authorized purposes and apply appropriate security measures.",
        ],
      },
    ],
  },
  {
    id: "international-transfers",
    title: "8. International Data Transfers",
    paragraphs: [
      "Some service providers used by Apex Technology may store or process information outside the Philippines.",
      "When personal information is transferred internationally, we take reasonable steps to ensure that the receiving organization provides appropriate privacy and security protections.",
      "These protections may include:",
    ],
    bullets: [
      "Contractual data protection obligations",
      "Data processing agreements",
      "Access restrictions",
      "Encryption",
      "Security assessments",
      "Other measures permitted by applicable law",
    ],
  },
  {
    id: "cookies",
    title: "9. Cookies and Similar Technologies",
    paragraphs: [
      "Our website may use cookies and similar technologies to:",
    ],
    bullets: [
      "Maintain user sessions",
      "Remember preferences",
      "Support authentication",
      "Improve website performance",
      "Understand website usage",
      "Measure marketing campaigns",
      "Prevent fraud",
      "Provide relevant content",
    ],
    subsections: [
      {
        title: "Essential Cookies",
        paragraphs: [
          "These are necessary for account login, security, navigation, and platform functionality.",
        ],
      },
      {
        title: "Analytics Cookies",
        paragraphs: [
          "These help us understand how visitors use our website and identify areas for improvement.",
        ],
      },
      {
        title: "Preference Cookies",
        paragraphs: [
          "These remember settings such as language, appearance, or account preferences.",
        ],
      },
      {
        title: "Marketing Cookies",
        paragraphs: [
          "These may be used to measure campaigns or provide relevant advertisements, subject to applicable consent requirements.",
          "You may manage cookies through your browser settings. Disabling essential cookies may affect website or platform functionality.",
        ],
      },
    ],
  },
  {
    id: "retention",
    title: "10. Data Retention",
    paragraphs: [
      "We retain personal information only for as long as reasonably necessary to:",
    ],
    bullets: [
      "Provide our services",
      "Maintain active accounts and subscriptions",
      "Complete projects",
      "Resolve support requests",
      "Maintain business and financial records",
      "Meet legal and regulatory requirements",
      "Resolve disputes",
      "Enforce agreements",
      "Protect against fraud and security threats",
    ],
    subsections: [
      {
        title: "Retention periods",
        paragraphs: [
          "Retention periods may vary depending on the type of information and the purpose for which it was collected.",
          "When information is no longer required, we may securely delete, anonymize, or archive it according to our retention procedures and legal obligations.",
        ],
      },
    ],
  },
  {
    id: "security",
    title: "11. Data Security",
    paragraphs: [
      "Apex Technology uses reasonable organizational, physical, and technical safeguards designed to protect personal information against:",
    ],
    bullets: [
      "Unauthorized access",
      "Accidental loss",
      "Improper disclosure",
      "Alteration",
      "Destruction",
      "Misuse",
      "Unauthorized processing",
    ],
    subsections: [
      {
        title: "Security measures",
        paragraphs: ["Security measures may include:"],
        bullets: [
          "Encrypted communications",
          "Password protection",
          "Role-based access controls",
          "Database security policies",
          "Secure authentication",
          "Access logging",
          "File access restrictions",
          "Backups",
          "System monitoring",
          "Staff confidentiality requirements",
          "Security reviews and updates",
        ],
      },
      {
        title: "Limitations",
        paragraphs: [
          "No method of electronic transmission or storage is completely secure. Although we take reasonable precautions, we cannot guarantee absolute security.",
          "Users are responsible for protecting their account credentials and immediately informing us of suspected unauthorized access.",
        ],
      },
    ],
  },
  {
    id: "breach-response",
    title: "12. Data Breach Response",
    paragraphs: [
      "If Apex Technology becomes aware of a personal data breach, we will:",
    ],
    bullets: [
      "Investigate the incident",
      "Take reasonable steps to contain it",
      "Assess the nature and possible impact",
      "Preserve relevant records",
      "Implement corrective measures",
      "Notify affected individuals and authorities when required by law",
    ],
  },
  {
    id: "privacy-rights",
    title: "13. Your Privacy Rights",
    paragraphs: [
      "Subject to applicable law, you may have the right to:",
    ],
    bullets: [
      "Be informed about how your personal information is processed",
      "Access personal information held about you",
      "Request correction of inaccurate or incomplete information",
      "Object to certain processing activities",
      "Withdraw consent",
      "Request deletion, blocking, or removal of information where legally permitted",
      "Request a copy of information in a structured or commonly used format where applicable",
      "File a complaint with the appropriate authority",
      "Seek compensation where permitted by law",
      "Challenge decisions based solely on automated processing where applicable",
    ],
    subsections: [
      {
        title: "Request handling",
        paragraphs: [
          "We may request reasonable identity verification before processing a privacy request.",
          "Certain requests may be limited where information must be retained for legal, contractual, security, or legitimate business purposes.",
        ],
      },
    ],
  },
  {
    id: "account-choices",
    title: "14. Account Information and User Choices",
    paragraphs: [
      "You may review or update certain information through your account settings.",
      "You may also contact Apex Technology to:",
    ],
    bullets: [
      "Update your contact details",
      "Correct account information",
      "Close your account",
      "Request deletion of eligible information",
      "Withdraw marketing consent",
      "Request a copy of your information",
      "Raise a privacy concern",
    ],
    subsections: [
      {
        title: "Account closure",
        paragraphs: [
          "Closing an account does not automatically require the immediate deletion of all records. Certain information may remain where retention is required for legal, billing, fraud-prevention, contractual, or dispute-resolution purposes.",
        ],
      },
    ],
  },
  {
    id: "marketing",
    title: "15. Marketing Communications",
    paragraphs: [
      "You may opt out of promotional communications by:",
    ],
    bullets: [
      "Selecting the unsubscribe link in a marketing email",
      "Updating your communication preferences",
      "Contacting Apex Technology directly",
    ],
    subsections: [
      {
        title: "Essential communications",
        paragraphs: [
          "Even after opting out of marketing messages, you may continue to receive essential communications related to:",
        ],
        bullets: [
          "Your account",
          "Active subscriptions",
          "Billing",
          "Security",
          "Projects",
          "Support requests",
          "Changes to our terms or services",
        ],
      },
    ],
  },
  {
    id: "children",
    title: "16. Children’s Privacy",
    paragraphs: [
      "Apex Technology’s services are intended primarily for businesses and individuals who are legally capable of entering into contracts.",
      "We do not knowingly collect personal information directly from children without appropriate authorization from a parent, guardian, school, organization, or other authorized party.",
      "If you believe that a child’s personal information has been submitted without proper authorization, please contact us so that we can review and appropriately address the matter.",
    ],
  },
  {
    id: "third-parties",
    title: "17. Third-Party Websites and Services",
    paragraphs: [
      "Our website may contain links to third-party websites, applications, payment services, or social media platforms.",
      "Apex Technology is not responsible for the privacy, security, availability, or content practices of third-party services.",
      "You should review the privacy policies of third parties before submitting personal information to them.",
    ],
  },
  {
    id: "ai",
    title: "18. Automated Tools and Artificial Intelligence",
    paragraphs: [
      "Apex Technology may use automation or artificial intelligence tools to assist with:",
    ],
    bullets: [
      "Customer support",
      "Content preparation",
      "Project planning",
      "Reporting",
      "Data organization",
      "Business recommendations",
      "Workflow automation",
    ],
    subsections: [
      {
        title: "Responsible use",
        paragraphs: [
          "We will take reasonable steps to limit the disclosure of personal or confidential information to these tools.",
          "Clients should not submit sensitive personal information to an AI-powered feature unless the feature is specifically designed and authorized for that purpose.",
          "Material business decisions will not be made solely through automated processing where human review is legally required or reasonably appropriate.",
        ],
      },
    ],
  },
  {
    id: "changes",
    title: "19. Changes to This Privacy Policy",
    paragraphs: [
      "Apex Technology may update this Privacy Policy to reflect:",
    ],
    bullets: [
      "Changes to our services",
      "New platform features",
      "Changes in our processing activities",
      "Security improvements",
      "Legal or regulatory requirements",
    ],
    subsections: [
      {
        title: "Notice of updates",
        paragraphs: [
          "The updated policy will be posted on our website with a revised “Last Updated” date.",
          "Where a material change affects your rights or how your information is used, we may provide additional notice through email, account notification, or another appropriate communication method.",
        ],
      },
    ],
  },
  {
    id: "contact",
    title: "20. Privacy Contact",
    paragraphs: [
      "For privacy questions, requests, complaints, or concerns, contact:",
      `${SITE_NAME}`,
      "Privacy Contact or Data Protection Officer",
      `Email: ${CONTACT.supportEmail}`,
      "Business Address: Laguna, Philippines",
      "Please include your full name, contact information, relationship with Apex Technology, and a clear description of your request.",
      "We will review and respond within a reasonable period, subject to applicable legal requirements.",
    ],
  },
  {
    id: "complaints",
    title: "21. Complaints",
    paragraphs: [
      "We encourage you to contact Apex Technology first so that we can address your privacy concern directly.",
      "You may also communicate with the National Privacy Commission of the Philippines when you believe your privacy rights have been violated.",
    ],
  },
  {
    id: "consent",
    title: "22. Consent and Acceptance",
    paragraphs: [
      "By using the Apex Technology website, creating an account, submitting personal information, or subscribing to our services, you acknowledge that you have read and understood this Privacy Policy.",
      "Where consent is required by law, Apex Technology will request it through an appropriate consent form, checkbox, agreement, or other clear affirmative action.",
    ],
  },
];

function PolicyBlock({
  paragraphs,
  bullets,
}: {
  paragraphs?: string[];
  bullets?: string[];
}) {
  return (
    <>
      {paragraphs?.map((paragraph) => (
        <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">
          {paragraph}
        </p>
      ))}
      {bullets?.length ? (
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
          {bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Legal
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Effective Date: August 5, 2026
            <span className="mx-2 text-border">·</span>
            Last Updated: August 5, 2026
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {SITE_NAME} respects your privacy and is committed to protecting the
            personal information you provide when using our website, customer
            platform, subscription services, and related digital solutions.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              On this page
            </p>
            <nav className="mt-4 flex max-h-[70vh] flex-col gap-2 overflow-y-auto pr-2">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  {section.title.replace(/^\d+\.\s*/, "")}
                </a>
              ))}
            </nav>
          </aside>

          <article className="flex max-w-3xl flex-col gap-10">
            <div className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                This Privacy Policy explains how Apex Technology collects, uses,
                stores, shares, and protects your personal information. It also
                explains the choices and rights available to you.
              </p>
              <p>
                By accessing our website, creating an account, subscribing to our
                services, submitting an inquiry, or otherwise interacting with
                Apex Technology, you acknowledge the practices described in this
                Privacy Policy.
              </p>
              <p>
                We do not intend to directly store complete credit or debit card
                numbers unless this is specifically required and supported through
                a compliant payment-processing system. You may unsubscribe from
                non-essential marketing communications at any time.
              </p>
            </div>

            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 flex flex-col gap-4 border-t border-border pt-8"
              >
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                  {section.title}
                </h2>
                <PolicyBlock
                  paragraphs={section.paragraphs}
                  bullets={section.bullets}
                />
                {section.subsections?.map((subsection) => (
                  <div key={subsection.title} className="flex flex-col gap-3">
                    <h3 className="text-base font-semibold text-foreground">
                      {subsection.title}
                    </h3>
                    <PolicyBlock
                      paragraphs={subsection.paragraphs}
                      bullets={subsection.bullets}
                    />
                  </div>
                ))}
              </section>
            ))}

            <div className="rounded-lg border border-border bg-muted/40 p-5 text-sm text-muted-foreground">
              Questions about this policy? Email{" "}
              <a
                href={`mailto:${CONTACT.supportEmail}`}
                className="font-medium text-accent hover:underline"
              >
                {CONTACT.supportEmail}
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="font-medium text-accent hover:underline">
                contact page
              </Link>
              .
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
