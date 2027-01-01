import {
  SCALE_UP_AI_ASSISTANT_NAME,
  SCALE_UP_APPLICATION_NAME,
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_COUNTRY,
  SCALE_UP_ROUTES,
  SCALE_UP_SISTER_BUSINESS,
} from "@/lib/constants/scale-up";
import type { LegalSection } from "@/lib/scaleup/legal-types";

export const privacyPolicySections: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    blocks: [
      {
        type: "p",
        text: `This Privacy Policy explains how ${SCALE_UP_BUSINESS_NAME} collects, uses, stores, shares, and otherwise processes personal information in connection with its digital services and automated customer communication.`,
      },
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} is a sister business of ${SCALE_UP_SISTER_BUSINESS}. ${SCALE_UP_BUSINESS_NAME} provides website development, e-commerce development, custom business management systems, business process automation, automated customer responses, mobile application development, and AI-powered customer assistance.`,
      },
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} uses automated messaging technology, including the application ${SCALE_UP_APPLICATION_NAME} and an AI-powered customer service assistant named ${SCALE_UP_AI_ASSISTANT_NAME}, to communicate with potential customers, answer inquiries, recommend services, collect customer requirements, and facilitate human sales assistance.`,
      },
      {
        type: "p",
        text: `This policy covers personal information processed through Facebook Messenger, WhatsApp where applicable, related advertising conversations, website inquiry forms where applicable, and other communications connected with ${SCALE_UP_APPLICATION_NAME}. It applies to people in the ${SCALE_UP_COUNTRY} and to others who interact with these services.`,
      },
      {
        type: "p",
        text: `This page is provided for transparency. It is not a claim of Meta approval, certification, or guaranteed legal compliance.`,
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    blocks: [
      {
        type: "p",
        text: "The information we collect depends on how you interact with us. Depending on the conversation or inquiry, we may collect:",
      },
      {
        type: "ul",
        items: [
          "Customer name",
          "Facebook Messenger Page-scoped user ID",
          "Public profile information made available through authorized Meta integrations",
          "Email address, when you voluntarily provide it",
          "Mobile phone number, when you voluntarily provide it",
          "Business name",
          "Business type",
          "Business location",
          "Website and application requirements",
          "Requested features",
          "Estimated project budget",
          "Target project timeline",
          "Preferred callback schedule",
          "Customer inquiries",
          "Conversation history",
          "Communication preferences",
          "Relevant technical identifiers and timestamps",
        ],
      },
      {
        type: "p",
        text: "You should never provide passwords, one-time passwords (OTPs), banking credentials, or other sensitive financial information through the chatbot or messaging conversation.",
      },
    ],
  },
  {
    id: "how-we-collect",
    title: "3. How We Collect Information",
    blocks: [
      {
        type: "p",
        text: "We may collect information through:",
      },
      {
        type: "ul",
        items: [
          "Facebook Messenger conversations with our Page",
          "Facebook advertisements that initiate a conversation",
          "WhatsApp communications, where that channel is used",
          "Information you submit during a conversation or inquiry",
          "Website inquiry forms, where applicable",
          "Automated messaging workflows that receive, organize, and route customer messages",
        ],
      },
      {
        type: "p",
        text: "If you start a conversation from an advertisement, Meta may make certain conversation and referral details available to the Page so that we can respond.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Information",
    blocks: [
      {
        type: "p",
        text: "We use personal information to operate the messaging service and respond to business inquiries. Uses may include:",
      },
      {
        type: "ul",
        items: [
          "Responding to customer inquiries",
          "Providing service information",
          "Recommending appropriate development packages",
          "Understanding customer requirements",
          "Preparing quotations",
          "Facilitating requested callbacks",
          "Connecting customers with human representatives",
          "Maintaining conversation continuity",
          "Managing sales inquiries",
          "Providing customer support",
          "Improving service quality",
          "Preventing misuse and unauthorized activity",
        ],
      },
      {
        type: "p",
        text: "Sending an inquiry does not, by itself, mean that you have consented to marketing messages. We use inquiry information to respond to the request and to manage the related sales or support conversation. Any separate marketing use would require an appropriate legal basis, including consent where the law requires it.",
      },
    ],
  },
  {
    id: "ai-and-automated-messaging",
    title: "5. Artificial Intelligence and Automated Messaging",
    blocks: [
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} uses an AI-powered assistant named ${SCALE_UP_AI_ASSISTANT_NAME} as part of ${SCALE_UP_APPLICATION_NAME}.`,
      },
      {
        type: "ul",
        items: [
          "You may interact with automated responses.",
          `${SCALE_UP_AI_ASSISTANT_NAME} may process customer messages to understand inquiries.`,
          `${SCALE_UP_AI_ASSISTANT_NAME} may recommend services and packages.`,
          `${SCALE_UP_AI_ASSISTANT_NAME} may summarize customer requirements for human representatives.`,
          "Automated responses may contain inaccuracies.",
          "You may request human assistance.",
          "Final quotations, agreements, and project commitments require appropriate human confirmation.",
          "You may decline optional callback requests.",
        ],
      },
      {
        type: "p",
        text: `Automated replies are a communication aid. They do not replace a human review of a quotation, contract, or project commitment.`,
      },
    ],
  },
  {
    id: "facebook-messenger-and-meta",
    title: "6. Facebook Messenger and Meta Platform Data",
    blocks: [
      {
        type: "p",
        text: `${SCALE_UP_APPLICATION_NAME} uses authorized Meta APIs and webhooks to receive messages and send replies through Facebook Messenger. WhatsApp may be used where that integration is applicable.`,
      },
      {
        type: "p",
        text: "In connection with those integrations, we may handle:",
      },
      {
        type: "ul",
        items: [
          "Messenger user identifiers, including Page-scoped user IDs",
          "Incoming messages",
          "Customer responses",
          "Conversation timestamps",
          "Authorized profile information made available by Meta",
          "Messaging interactions needed to continue the conversation",
        ],
      },
      {
        type: "p",
        text: "The application does not require you to provide your Facebook password. You should never send a Facebook password, OTP, or similar credential in a chat.",
      },
      {
        type: "p",
        text: "You may request deletion of personal information associated with these messaging interactions. Instructions are available on our data deletion page.",
      },
      {
        type: "links",
        items: [
          {
            href: SCALE_UP_ROUTES.dataDeletion,
            label: "User Data Deletion Instructions",
          },
        ],
      },
    ],
  },
  {
    id: "third-party-providers",
    title: "7. Third-Party Service Providers",
    blocks: [
      {
        type: "p",
        text: "We use technology providers to operate the website and messaging infrastructure. Each provider has a specific role. Not every provider receives every item of customer information.",
      },
      {
        type: "h3",
        text: "Meta Platforms",
      },
      {
        type: "p",
        text: "Meta Platforms provides Facebook Messenger and, where applicable, WhatsApp. Meta transmits messages, identifiers, and related messaging data between you and our Page or business account according to Meta’s own terms and privacy practices.",
      },
      {
        type: "h3",
        text: "n8n",
      },
      {
        type: "p",
        text: "n8n is used for workflow automation. It can receive messaging events, route conversations, and pass relevant inquiry details between connected systems.",
      },
      {
        type: "h3",
        text: "Supabase and PostgreSQL",
      },
      {
        type: "p",
        text: "Supabase and PostgreSQL are used for data storage, including records needed to manage inquiries, conversation-related information, and related operational data.",
      },
      {
        type: "h3",
        text: "OpenAI",
      },
      {
        type: "p",
        text: "OpenAI is used for AI-powered message processing so that Sofia can interpret inquiries and prepare automated responses or summaries.",
      },
      {
        type: "h3",
        text: "Vercel",
      },
      {
        type: "p",
        text: "Vercel hosts this website, including these legal pages.",
      },
      {
        type: "p",
        text: "Information may be processed by these service providers as necessary to deliver the requested communication or related services. Relevant customer inquiry details may also be forwarded to authorized sales representatives through internal WhatsApp notifications.",
      },
      {
        type: "p",
        text: "We do not make unsupported promises in this policy about third-party retention periods, AI training practices, certifications, or data residency. Those providers process information under their own terms.",
      },
    ],
  },
  {
    id: "information-sharing",
    title: "8. Information Sharing",
    blocks: [
      {
        type: "p",
        text: "We may share personal information when needed to respond to an inquiry or operate the service, including with:",
      },
      {
        type: "ul",
        items: [
          "Authorized customer service representatives",
          "Authorized sales personnel",
          "Technical service providers that help deliver the messaging, storage, AI, or hosting functions described in this policy",
          "Authorities when disclosure is legally required",
        ],
      },
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} is responsible for the automated messaging service described in this policy. ${SCALE_UP_SISTER_BUSINESS} is identified here as a sister business. Inquiry details may be shared with authorized personnel who need them to respond, prepare a quotation, or continue a sales conversation.`,
      },
    ],
  },
  {
    id: "data-storage-and-security",
    title: "9. Data Storage and Security",
    blocks: [
      {
        type: "p",
        text: "Personal information connected with these services is stored using the systems used to operate the website and messaging workflows, including hosted application and database services.",
      },
      {
        type: "p",
        text: "Safeguards used for this website and related systems include restricting administrative access to authorized personnel, keeping server credentials off public pages, and using the access controls of the hosting and database platforms. This policy does not claim specific encryption methods or security certifications.",
      },
      {
        type: "p",
        text: "No electronic storage or transmission method can guarantee absolute security. You should avoid sending sensitive credentials or financial information through chat.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "10. Data Retention",
    blocks: [
      {
        type: "p",
        text: "We retain customer information according to its business purpose, applicable obligations, and legitimate operational requirements. Retention may differ for an unanswered inquiry, an active sales conversation, a quotation, a customer project, and records that must be kept for legal or accounting reasons.",
      },
      {
        type: "p",
        text: "This policy does not state a fixed retention period. Information is kept for as long as needed for the purpose for which it was collected, for legitimate operational requirements, and for any applicable legal obligation.",
      },
    ],
  },
  {
    id: "customer-rights",
    title: "11. Customer Rights",
    blocks: [
      {
        type: "p",
        text: "If the Philippine Data Privacy Act of 2012, Republic Act No. 10173, applies to the processing, you may have rights that include the right to:",
      },
      {
        type: "ul",
        items: [
          "Be informed",
          "Access personal information",
          "Request correction",
          "Object to processing",
          "Request deletion or blocking",
          "Withdraw consent, where processing is based on consent",
          "Data portability, where applicable",
          "Lodge a complaint with the National Privacy Commission",
        ],
      },
      {
        type: "p",
        text: "These rights are subject to the conditions, exceptions, and limitations in applicable law. A request may be limited where information must be retained for a legal obligation, the establishment or defense of legal claims, or another ground permitted by law. We may need to verify identity before acting on a request.",
      },
    ],
  },
  {
    id: "customer-data-deletion",
    title: "12. Customer Data Deletion",
    blocks: [
      {
        type: "p",
        text: "You may request deletion of personal information processed through Scale Up Digital’s messaging and inquiry services. The dedicated instructions explain what a request can cover, how to submit it, and what deletion of business-controlled records does not change on Meta’s platforms.",
      },
      {
        type: "links",
        items: [
          {
            href: SCALE_UP_ROUTES.dataDeletion,
            label: "Go to the data deletion instructions",
          },
        ],
      },
    ],
  },
  {
    id: "childrens-privacy",
    title: "13. Children’s Privacy",
    blocks: [
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} offers business and technology services. The messaging assistant is intended for people seeking information about those services for themselves or for a business.`,
      },
      {
        type: "p",
        text: "We do not knowingly seek personal information from children through this messaging service. If you believe a minor has submitted personal information, contact us so we can review the matter and take appropriate action.",
      },
    ],
  },
  {
    id: "international-processing",
    title: "14. International Data Processing",
    blocks: [
      {
        type: "p",
        text: `Some third-party technology providers used for messaging, automation, AI processing, data storage, or website hosting may process information outside the ${SCALE_UP_COUNTRY}.`,
      },
      {
        type: "p",
        text: "Where that occurs, the information is processed as needed to provide the relevant service. This policy does not promise that all processing remains in the Philippines.",
      },
    ],
  },
  {
    id: "changes",
    title: "15. Changes to This Privacy Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this Privacy Policy to reflect changes in our services, messaging practices, providers, or legal requirements. The updated version will be posted on this page with a revised last updated date.",
      },
    ],
  },
  {
    id: "contact",
    title: "16. Contact Information",
    blocks: [
      {
        type: "p",
        text: "To ask a privacy question or submit a privacy request, use the contact details below. Please describe your request clearly and include enough information for us to locate the relevant conversation or inquiry.",
      },
      {
        type: "links",
        items: [
          { href: SCALE_UP_ROUTES.terms, label: "Terms and Conditions" },
          {
            href: SCALE_UP_ROUTES.dataDeletion,
            label: "User Data Deletion Instructions",
          },
        ],
      },
    ],
  },
];
