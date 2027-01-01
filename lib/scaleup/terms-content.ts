import {
  SCALE_UP_AI_ASSISTANT_NAME,
  SCALE_UP_APPLICATION_NAME,
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_COUNTRY,
  SCALE_UP_ROUTES,
  SCALE_UP_SERVICES,
  SCALE_UP_SISTER_BUSINESS,
} from "@/lib/constants/scale-up";
import type { LegalSection } from "@/lib/scaleup/legal-types";

export const termsSections: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    blocks: [
      {
        type: "p",
        text: `These Terms and Conditions apply to automated messaging and preliminary business inquiries involving ${SCALE_UP_BUSINESS_NAME}, a sister business of ${SCALE_UP_SISTER_BUSINESS}.`,
      },
      {
        type: "p",
        text: `They cover conversations through ${SCALE_UP_APPLICATION_NAME}, including Facebook Messenger, WhatsApp where applicable, and related inquiry channels. They also describe how preliminary discussions about ${SCALE_UP_BUSINESS_NAME} services are handled before a quotation or agreement is confirmed.`,
      },
    ],
  },
  {
    id: "acceptance",
    title: "2. Acceptance of Terms",
    blocks: [
      {
        type: "p",
        text: "By starting or continuing a conversation with our automated messaging service, submitting an inquiry, or otherwise using these communication channels, you acknowledge these Terms. If you do not agree, you should stop using the automated messaging service and contact a human representative through an available channel.",
      },
      {
        type: "p",
        text: "A signed quotation, proposal, or service agreement may contain additional terms. If a signed agreement conflicts with these preliminary Terms on a project-specific point, the signed agreement controls for that project.",
      },
    ],
  },
  {
    id: "description-of-services",
    title: "3. Description of Services",
    blocks: [
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} provides services that may include:`,
      },
      {
        type: "ul",
        items: [...SCALE_UP_SERVICES],
      },
      {
        type: "p",
        text: "The messaging service is used to communicate with potential customers, answer inquiries, recommend services, collect requirements, and facilitate human sales assistance. Availability of a particular service depends on the inquiry and any later quotation or agreement.",
      },
    ],
  },
  {
    id: "automated-messaging-and-ai",
    title: "4. Automated Messaging and AI Assistance",
    blocks: [
      {
        type: "p",
        text: `${SCALE_UP_AI_ASSISTANT_NAME} is an automated AI assistant. You may receive automated replies, service information, package suggestions, and follow-up questions.`,
      },
      {
        type: "ul",
        items: [
          "Automated responses do not independently constitute signed contracts.",
          "Automated responses may be incomplete or inaccurate.",
          "You may ask to speak with a human representative.",
          "You may decline an optional callback request.",
          "Final scope, pricing, and project terms are confirmed through the appropriate quotation or agreement.",
        ],
      },
    ],
  },
  {
    id: "customer-responsibilities",
    title: "5. Customer Responsibilities",
    blocks: [
      {
        type: "p",
        text: "When you use the messaging service or submit an inquiry, you agree to:",
      },
      {
        type: "ul",
        items: [
          "Provide information that is accurate to the best of your knowledge",
          "Use the service only for lawful inquiries",
          "Avoid sending passwords, OTPs, banking credentials, or other sensitive financial information",
          "Review any quotation or agreement carefully before accepting it",
          "Tell us if you want a human representative to continue the conversation",
        ],
      },
    ],
  },
  {
    id: "accuracy-of-information",
    title: "6. Accuracy of Information",
    blocks: [
      {
        type: "p",
        text: "Service descriptions, package suggestions, timelines, and budget discussions in chat are preliminary. They may change after a human review of your requirements.",
      },
      {
        type: "p",
        text: "You are responsible for checking the accuracy of information you submit, including business details, contact information, and project requirements.",
      },
    ],
  },
  {
    id: "inquiries-and-quotations",
    title: "7. Service Inquiries and Quotations",
    blocks: [
      {
        type: "p",
        text: "An inquiry, chatbot conversation, or request for a callback is a request for information or a quotation. It is not an order and does not create a project commitment by itself.",
      },
      {
        type: "p",
        text: "If we prepare a quotation, the quotation or later agreement will identify the proposed scope, price, and commercial terms. Work begins only according to the applicable confirmed arrangement.",
      },
    ],
  },
  {
    id: "pricing-and-payment",
    title: "8. Pricing and Payment Terms",
    blocks: [
      {
        type: "p",
        text: "Monthly and one-time payment packages are available. The package that applies to you will be identified in the relevant quotation or agreement.",
      },
      {
        type: "ul",
        items: [
          "Subscription packages may have minimum contract periods.",
          "Custom systems are subject to quotation.",
          "Prices discussed by the automated assistant are indicative until confirmed by a human representative in a quotation or agreement.",
        ],
      },
      {
        type: "p",
        text: "Refund rules, cancellation penalties, payment deadlines, and additional charges are not set by a chatbot conversation. If those matters apply, they will be stated in the applicable quotation, invoice, or signed agreement, subject to applicable consumer rights.",
      },
    ],
  },
  {
    id: "website-development",
    title: "9. Website Development Services",
    blocks: [
      {
        type: "p",
        text: "Website development may include design and build work for a business website or related online presence, according to the confirmed package or quotation.",
      },
      {
        type: "p",
        text: "Website packages include free lifetime hosting according to the applicable service agreement. Hosting coverage, if included, is defined by that agreement and not by a chatbot conversation alone.",
      },
    ],
  },
  {
    id: "project-scope",
    title: "10. Project Scope and Additional Requirements",
    blocks: [
      {
        type: "p",
        text: "The project scope is the scope confirmed in the applicable quotation or agreement. Features, pages, integrations, or revisions that fall outside that scope may require a separate quotation.",
      },
      {
        type: "p",
        text: "Custom business management systems and other custom development are subject to quotation after requirements are reviewed.",
      },
    ],
  },
  {
    id: "domain-registration",
    title: "11. Domain Registration and Renewal",
    blocks: [
      {
        type: "p",
        text: "Domain registration is included for the first year under eligible packages. Eligibility is determined by the applicable package or agreement.",
      },
      {
        type: "p",
        text: "Domain renewal is estimated at ₱600–₱700 annually, subject to applicable provider pricing. The actual renewal amount may differ if the registrar or registry changes its fees.",
      },
    ],
  },
  {
    id: "hosting-and-third-party-services",
    title: "12. Hosting and Third-Party Services",
    blocks: [
      {
        type: "p",
        text: "Where hosting is included, it is provided according to the applicable service agreement. Some projects also depend on third-party services such as domain registrars, email providers, payment tools, or platform APIs.",
      },
      {
        type: "p",
        text: "Third-party services remain subject to the provider’s own terms, availability, and pricing. We do not control those third-party services.",
      },
    ],
  },
  {
    id: "maintenance-and-support",
    title: "13. Maintenance and Technical Support",
    blocks: [
      {
        type: "p",
        text: "Three months of free maintenance are included under eligible packages. The start date, coverage, and any later paid maintenance are determined by the applicable agreement.",
      },
      {
        type: "p",
        text: "Website tutorials are included under applicable agreements. Support outside the included maintenance period or outside the agreed scope may require a separate arrangement.",
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "14. Intellectual Property and Source Code",
    blocks: [
      {
        type: "p",
        text: "Source code transfer is included under applicable agreements. Transfer, if included, occurs according to that agreement.",
      },
      {
        type: "p",
        text: "Ownership of third-party libraries, fonts, plugins, stock assets, and other licensed materials remains subject to their respective licenses. A source code transfer does not replace those third-party license terms.",
      },
    ],
  },
  {
    id: "customer-content",
    title: "15. Customer-Provided Content",
    blocks: [
      {
        type: "p",
        text: "If you provide text, images, logos, product information, or other materials, you confirm that you have the right to provide them for the requested work. You remain responsible for the accuracy and legality of content you supply.",
      },
    ],
  },
  {
    id: "prohibited-activities",
    title: "16. Prohibited Activities",
    blocks: [
      {
        type: "p",
        text: "You may not use the messaging service or related inquiry channels to:",
      },
      {
        type: "ul",
        items: [
          "Break applicable law",
          "Harass, threaten, or impersonate another person",
          "Attempt to disrupt, overload, or misuse the messaging system",
          "Submit malware or harmful code",
          "Collect personal information about other people without authority",
          "Send passwords, OTPs, or financial credentials",
        ],
      },
    ],
  },
  {
    id: "third-party-integrations",
    title: "17. Third-Party Integrations",
    blocks: [
      {
        type: "p",
        text: "The messaging service may use Meta Platforms for Facebook Messenger and WhatsApp, n8n for workflow automation, Supabase and PostgreSQL for data storage, OpenAI for AI-powered message processing, and Vercel for website hosting.",
      },
      {
        type: "p",
        text: "Your use of Facebook, WhatsApp, or another third-party platform is also subject to that platform’s terms. We are not responsible for a third-party platform’s independent operation.",
      },
    ],
  },
  {
    id: "service-availability",
    title: "18. Service Availability",
    blocks: [
      {
        type: "p",
        text: "We aim to keep the messaging service and website available, but we do not guarantee uninterrupted or error-free operation. Availability may be affected by maintenance, provider outages, network issues, or events outside our reasonable control.",
      },
    ],
  },
  {
    id: "limitations-of-liability",
    title: "19. Limitations of Liability",
    blocks: [
      {
        type: "p",
        text: "To the extent permitted by applicable law, Scale Up Digital is not liable for losses that arise solely from reliance on an automated reply, from a third-party platform outage, or from information you chose to send through chat.",
      },
      {
        type: "p",
        text: "Nothing in these Terms limits liability where a limitation is prohibited by applicable law, including applicable consumer rights in the Philippines.",
      },
      {
        type: "p",
        text: "Any warranty terms that apply to a project will be those stated in the applicable agreement, subject to rights that cannot be limited under applicable law.",
      },
    ],
  },
  {
    id: "cancellation-and-termination",
    title: "20. Cancellation and Termination",
    blocks: [
      {
        type: "p",
        text: "You may stop using the automated messaging service at any time. You may also ask a human representative to end a sales conversation.",
      },
      {
        type: "p",
        text: "If a project or subscription has already been confirmed, cancellation or termination follows the applicable quotation or agreement and applicable law.",
      },
      {
        type: "p",
        text: "We may stop automated replies or decline to continue a conversation if the service is misused, if the inquiry is unlawful, or if continuing would create a security or legal risk.",
      },
    ],
  },
  {
    id: "privacy",
    title: "21. Privacy and Data Protection",
    blocks: [
      {
        type: "p",
        text: "Personal information collected through the messaging service is handled as described in the Scale Up Digital Privacy Policy. Deletion requests are explained on the data deletion page.",
      },
      {
        type: "links",
        items: [
          { href: SCALE_UP_ROUTES.privacyPolicy, label: "Privacy Policy" },
          {
            href: SCALE_UP_ROUTES.dataDeletion,
            label: "User Data Deletion Instructions",
          },
        ],
      },
    ],
  },
  {
    id: "governing-law",
    title: "22. Governing Law of the Philippines",
    blocks: [
      {
        type: "p",
        text: `These Terms are governed by the laws of the ${SCALE_UP_COUNTRY}. If a dispute arises, the parties should first try to resolve it in good faith. If it cannot be resolved informally, either party may pursue remedies available under Philippine law.`,
      },
    ],
  },
  {
    id: "changes-to-terms",
    title: "23. Changes to Terms",
    blocks: [
      {
        type: "p",
        text: "We may update these Terms to reflect changes in the messaging service, business practices, or legal requirements. The updated Terms will be posted on this page with a revised last updated date.",
      },
    ],
  },
  {
    id: "contact",
    title: "24. Contact Information",
    blocks: [
      {
        type: "p",
        text: "Questions about these Terms may be sent using the contact details below. For privacy requests, please use the Privacy Policy or data deletion page so the request can be identified clearly.",
      },
      {
        type: "links",
        items: [
          { href: SCALE_UP_ROUTES.privacyPolicy, label: "Privacy Policy" },
          {
            href: SCALE_UP_ROUTES.dataDeletion,
            label: "User Data Deletion Instructions",
          },
        ],
      },
    ],
  },
];
