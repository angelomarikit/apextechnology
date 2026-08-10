import type { Metadata } from "next";
import Link from "next/link";

import { SITE_NAME } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to and use of the Apex Technology website, customer portal, subscription platform, and related services.",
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
      "Apex Technology is a subscription-based digital solutions company providing services including, but not limited to:",
    ],
    bullets: [
      "Website Development",
      "Ecommerce Development",
      "Custom Software Development",
      "Mobile Application Development",
      "Website Maintenance",
      "Website Hosting",
      "Search Engine Optimization (SEO)",
      "Digital Marketing",
      "Social Media Management",
      "Branding",
      "Graphic Design",
      "Email Marketing",
      "Business Automation",
      "Technical Support",
      "Consulting Services",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    paragraphs: ["To use our Services, you must:"],
    bullets: [
      "Be at least 18 years old or the legal age to enter into contracts in your jurisdiction.",
      "Provide accurate and complete information.",
      "Maintain the confidentiality of your account credentials.",
      "Accept responsibility for all activities occurring under your account.",
    ],
  },
  {
    id: "subscription-services",
    title: "3. Subscription Services",
    paragraphs: [
      "Apex Technology operates primarily on a subscription model.",
      "Subscriptions may include:",
    ],
    bullets: [
      "Monthly plans",
      "Annual plans",
      "Custom business subscriptions",
    ],
    subsections: [
      {
        title: "Plan coverage",
        paragraphs: [
          "Your subscription includes only the features specifically stated in your selected plan.",
          "Features or services not included may require an additional fee.",
        ],
      },
    ],
  },
  {
    id: "service-scope",
    title: "4. Service Scope",
    paragraphs: [
      "Each subscription includes a defined scope of work.",
      "Examples include:",
    ],
    bullets: [
      "Website development",
      "Monthly website updates",
      "Maintenance",
      "Technical support",
      "Hosting",
      "Marketing services",
      "SEO",
      "Design work",
    ],
    subsections: [
      {
        title: "Out-of-scope requests",
        paragraphs: [
          "Requests outside the agreed scope may require:",
        ],
        bullets: [
          "A subscription upgrade",
          "Additional service fees",
          "A separate project agreement",
        ],
      },
    ],
  },
  {
    id: "project-timeline",
    title: "5. Project Timeline",
    paragraphs: ["Estimated project timelines depend on:"],
    bullets: [
      "Timely submission of client requirements",
      "Availability of content and assets",
      "Client approvals",
      "Scope changes",
      "Third-party integrations",
      "Technical complexity",
    ],
    subsections: [
      {
        title: "Delays",
        paragraphs: [
          "Project timelines may be extended if required information or approvals are delayed.",
        ],
      },
    ],
  },
  {
    id: "client-responsibilities",
    title: "6. Client Responsibilities",
    paragraphs: ["Clients agree to:"],
    bullets: [
      "Provide accurate project information.",
      "Submit required content promptly.",
      "Respond to approval requests within a reasonable timeframe.",
      "Review deliverables carefully.",
      "Maintain the confidentiality of account credentials.",
      "Use the Services lawfully.",
    ],
    subsections: [
      {
        title: "Impact of delays",
        paragraphs: [
          "Delays caused by the client may affect project schedules.",
        ],
      },
    ],
  },
  {
    id: "payments",
    title: "7. Payments",
    paragraphs: [
      "Subscription fees are billed according to the selected billing cycle.",
      "Unless otherwise agreed:",
    ],
    bullets: [
      "Payments are due in advance.",
      "Late payments may result in suspension of services.",
      "Outstanding balances must be settled before services resume.",
    ],
    subsections: [
      {
        title: "Taxes and charges",
        paragraphs: [
          "Applicable taxes, government fees, or third-party charges may apply where required.",
        ],
      },
    ],
  },
  {
    id: "renewals",
    title: "8. Renewals",
    paragraphs: ["Subscriptions automatically renew unless:"],
    bullets: [
      "Cancelled before the renewal date, or",
      "Otherwise agreed in writing.",
    ],
    subsections: [
      {
        title: "Pricing changes",
        paragraphs: [
          "Renewal pricing may change with prior notice where applicable.",
        ],
      },
    ],
  },
  {
    id: "cancellation",
    title: "9. Cancellation",
    paragraphs: [
      "Clients may request cancellation subject to the applicable subscription terms.",
      "Cancellation generally:",
    ],
    bullets: [
      "Stops future billing after the current billing period.",
      "Does not automatically refund payments already made.",
      "Does not cancel unpaid balances.",
    ],
    subsections: [
      {
        title: "Minimum commitments",
        paragraphs: [
          "Certain services may require a minimum subscription commitment.",
        ],
      },
    ],
  },
  {
    id: "refund-policy",
    title: "10. Refund Policy",
    paragraphs: [
      "Payments are generally non-refundable.",
      "Refunds may be considered only where required by law or where Apex Technology determines that a refund is appropriate under the circumstances.",
      "Refund eligibility may depend on:",
    ],
    bullets: [
      "Services already performed",
      "Project progress",
      "Third-party expenses",
      "Contract terms",
    ],
  },
  {
    id: "website-ownership",
    title: "11. Website Ownership",
    paragraphs: [
      "Ownership of the completed website or software depends on the applicable agreement and payment status.",
      "Unless otherwise stated:",
    ],
    bullets: [
      "Clients own their original content and branding.",
      "Apex Technology retains ownership of proprietary development frameworks, reusable components, internal tools, templates, methodologies, and intellectual property used to deliver the Services.",
      "Third-party software remains subject to the applicable third-party license.",
    ],
    subsections: [
      {
        title: "Transfer of deliverables",
        paragraphs: [
          "Where applicable, ownership of project deliverables transfers only after all outstanding fees have been paid in full.",
        ],
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "12. Intellectual Property",
    paragraphs: [
      "All website content, software, designs, branding, graphics, documentation, source code, and materials created by Apex Technology remain protected under applicable intellectual property laws.",
      "Nothing in these Terms transfers ownership of Apex Technology's proprietary technology unless expressly stated in a separate written agreement.",
    ],
  },
  {
    id: "third-party-services",
    title: "13. Third-Party Services",
    paragraphs: ["Some projects may use third-party services including:"],
    bullets: [
      "Payment gateways",
      "Hosting providers",
      "Domain registrars",
      "Analytics platforms",
      "Email providers",
      "Cloud services",
      "APIs",
      "AI services",
    ],
    subsections: [
      {
        title: "Client responsibility",
        paragraphs: ["Clients remain responsible for:"],
        bullets: [
          "Third-party subscription costs",
          "License fees",
          "Usage charges",
          "Compliance with third-party terms",
        ],
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "14. Acceptable Use",
    paragraphs: ["You agree not to use the Services for:"],
    bullets: [
      "Illegal activities",
      "Fraud",
      "Copyright infringement",
      "Distribution of malware",
      "Unauthorized access",
      "Spamming",
      "Harassment",
      "Hate speech",
      "Defamation",
      "Distribution of harmful or malicious content",
      "Activities that interfere with platform security or stability",
    ],
    subsections: [
      {
        title: "Enforcement",
        paragraphs: [
          "Apex Technology may suspend or terminate accounts engaging in prohibited activities.",
        ],
      },
    ],
  },
  {
    id: "support-services",
    title: "15. Support Services",
    paragraphs: [
      "Support is provided according to the subscribed plan.",
      "Support may include:",
    ],
    bullets: [
      "Technical assistance",
      "Bug fixes",
      "Minor content updates",
      "Maintenance",
      "Troubleshooting",
    ],
    subsections: [
      {
        title: "Support limitations",
        paragraphs: [
          "Support does not include major redesigns, new features, or work outside the agreed scope unless otherwise specified.",
        ],
      },
    ],
  },
  {
    id: "maintenance",
    title: "16. Maintenance",
    paragraphs: [
      "Where maintenance is included, Apex Technology may provide:",
    ],
    bullets: [
      "Security updates",
      "Performance monitoring",
      "Backups",
      "Bug fixes",
      "Minor content changes",
      "Software updates",
    ],
    subsections: [
      {
        title: "Maintenance limitations",
        paragraphs: [
          "Maintenance does not include major redevelopment unless covered by the subscription.",
        ],
      },
    ],
  },
  {
    id: "client-content",
    title: "17. Client Content",
    paragraphs: [
      "Clients are responsible for ensuring they have the legal right to provide all submitted content, including:",
    ],
    bullets: [
      "Text",
      "Images",
      "Videos",
      "Logos",
      "Trademarks",
      "Documents",
      "Product information",
    ],
    subsections: [
      {
        title: "Non-infringement",
        paragraphs: [
          "Clients agree not to submit content that infringes the rights of others.",
        ],
      },
    ],
  },
  {
    id: "confidentiality",
    title: "18. Confidentiality",
    paragraphs: [
      "Both parties agree to keep confidential information private unless disclosure is required by law or authorized in writing.",
      "Confidential information includes business information, project details, pricing, credentials, and other non-public materials shared during the engagement.",
    ],
  },
  {
    id: "data-protection",
    title: "19. Data Protection",
    paragraphs: [
      "Personal information is handled in accordance with the Apex Technology Privacy Policy.",
      "By using the Services, you acknowledge that your information may be processed as described in the Privacy Policy.",
    ],
  },
  {
    id: "service-availability",
    title: "20. Service Availability",
    paragraphs: [
      "While we strive for high availability, Apex Technology does not guarantee uninterrupted or error-free access.",
      "Services may be temporarily unavailable due to:",
    ],
    bullets: [
      "Maintenance",
      "Updates",
      "Technical issues",
      "Third-party service interruptions",
      "Internet connectivity problems",
      "Events beyond our reasonable control",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "21. Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by law, Apex Technology shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from the use of the Services.",
      "This includes, but is not limited to:",
    ],
    bullets: [
      "Loss of profits",
      "Loss of business",
      "Loss of revenue",
      "Loss of data",
      "Business interruption",
      "Third-party service failures",
    ],
    subsections: [
      {
        title: "Mandatory liability",
        paragraphs: [
          "Nothing in these Terms limits liability where such limitation is prohibited by applicable law.",
        ],
      },
    ],
  },
  {
    id: "indemnification",
    title: "22. Indemnification",
    paragraphs: [
      "You agree to indemnify and hold harmless Apex Technology, its owners, employees, contractors, and affiliates from claims, losses, damages, liabilities, costs, and expenses arising from:",
    ],
    bullets: [
      "Your misuse of the Services",
      "Violation of these Terms",
      "Infringement of third-party rights",
      "Content you provide",
      "Illegal or unauthorized activities conducted through your account",
    ],
  },
  {
    id: "force-majeure",
    title: "23. Force Majeure",
    paragraphs: [
      "Apex Technology shall not be liable for delays or failure to perform resulting from circumstances beyond its reasonable control, including:",
    ],
    bullets: [
      "Natural disasters",
      "Power outages",
      "Internet disruptions",
      "Government actions",
      "Labor disputes",
      "Cyberattacks",
      "Epidemics or pandemics",
      "Other force majeure events",
    ],
  },
  {
    id: "suspension-termination",
    title: "24. Suspension and Termination",
    paragraphs: ["Apex Technology may suspend or terminate access where:"],
    bullets: [
      "Payments remain overdue.",
      "Fraudulent activity is suspected.",
      "The Services are used unlawfully.",
      "Security is compromised.",
      "These Terms are materially violated.",
    ],
    subsections: [
      {
        title: "Outstanding balances",
        paragraphs: [
          "Termination does not remove the obligation to pay outstanding balances.",
        ],
      },
    ],
  },
  {
    id: "changes-to-services",
    title: "25. Changes to Services",
    paragraphs: [
      "Apex Technology may improve, modify, replace, or discontinue features to enhance the platform.",
      "Where practical, significant changes affecting active subscriptions will be communicated in advance.",
    ],
  },
  {
    id: "changes-to-terms",
    title: "26. Changes to These Terms",
    paragraphs: [
      "We may update these Terms periodically.",
      "Updated Terms become effective upon publication unless otherwise stated.",
      "Continued use of the Services after updates constitutes acceptance of the revised Terms.",
    ],
  },
  {
    id: "governing-law",
    title: "27. Governing Law",
    paragraphs: [
      "These Terms shall be governed by and interpreted in accordance with the laws of the Republic of the Philippines, without regard to conflict of law principles.",
    ],
  },
  {
    id: "dispute-resolution",
    title: "28. Dispute Resolution",
    paragraphs: [
      "The parties agree to first attempt to resolve disputes through good-faith negotiations.",
      "If a dispute cannot be resolved informally, either party may pursue remedies available under applicable law.",
    ],
  },
  {
    id: "severability",
    title: "29. Severability",
    paragraphs: [
      "If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.",
    ],
  },
  {
    id: "entire-agreement",
    title: "30. Entire Agreement",
    paragraphs: [
      "These Terms, together with the Privacy Policy and any applicable subscription agreement, proposal, quotation, or service order, constitute the entire agreement between Apex Technology and the client regarding the use of the Services.",
    ],
  },
  {
    id: "contact",
    title: "31. Contact Information",
    paragraphs: [
      "For questions regarding these Terms, please contact:",
      SITE_NAME,
      "Email: admin@apextechnology.ph",
      "Business Address: Laguna, Philippines",
      "Business Hours: Monday to Friday, 9:00 AM – 6:00 PM (Philippine Time)",
    ],
  },
  {
    id: "acceptance",
    title: "32. Acceptance",
    paragraphs: [
      "By creating an account, subscribing to a service, or using any Apex Technology website or platform, you acknowledge that you have read, understood, and agreed to these Terms and Conditions.",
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

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="container-page">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Legal
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Terms and Conditions
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            Effective Date: August 5, 2026
            <span className="mx-2 text-border">·</span>
            Last Updated: August 5, 2026
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Welcome to {SITE_NAME}. These Terms and Conditions (“Terms”) govern
            your access to and use of the Apex Technology website, customer
            portal, subscription platform, applications, and all related products
            and services (collectively, the “Services”).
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
                By accessing our website, creating an account, subscribing to any
                service, or using any part of the Services, you agree to be bound
                by these Terms. If you do not agree, you should not use our
                Services.
              </p>
              <p>
                Personal information is handled under our{" "}
                <Link href="/privacy" className="font-medium text-accent hover:underline">
                  Privacy Policy
                </Link>
                .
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
              Questions about these Terms? Email{" "}
              <a
                href="mailto:admin@apextechnology.ph"
                className="font-medium text-accent hover:underline"
              >
                admin@apextechnology.ph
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
