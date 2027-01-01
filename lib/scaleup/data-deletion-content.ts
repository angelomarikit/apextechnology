import {
  SCALE_UP_APPLICATION_NAME,
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_ROUTES,
  SCALE_UP_SISTER_BUSINESS,
} from "@/lib/constants/scale-up";
import type { LegalSection } from "@/lib/scaleup/legal-types";

export const dataDeletionSections: LegalSection[] = [
  {
    id: "introduction",
    title: "1. Introduction",
    blocks: [
      {
        type: "p",
        text: `This page explains how to request deletion of personal information processed through ${SCALE_UP_BUSINESS_NAME} services, including ${SCALE_UP_APPLICATION_NAME}, Facebook Messenger conversations, and related automated messaging.`,
      },
      {
        type: "p",
        text: `${SCALE_UP_BUSINESS_NAME} is a sister business of ${SCALE_UP_SISTER_BUSINESS}. You may request deletion of personal information that we control in connection with these services, subject to identity verification and any information that must be retained by law or for legitimate recordkeeping.`,
      },
      {
        type: "p",
        text: "This is a public instructions page. It does not automatically delete records, and it does not provide a public database deletion tool.",
      },
    ],
  },
  {
    id: "information-covered",
    title: "2. Information Covered by Deletion Requests",
    blocks: [
      {
        type: "p",
        text: "A deletion request may cover business-controlled records such as:",
      },
      {
        type: "ul",
        items: [
          "Customer names",
          "Contact numbers",
          "Email addresses",
          "Messenger identifiers",
          "Conversation history",
          "Business inquiries",
          "Stored customer requirements",
          "Lead records",
          "Callback information",
          "AI-generated conversation summaries",
          "Related internal notification records, where applicable",
        ],
      },
    ],
  },
  {
    id: "how-to-request",
    title: "3. How to Request Data Deletion",
    blocks: [
      {
        type: "p",
        text: "Use one of the methods below. Email is the documented method currently available from this website.",
      },
    ],
  },
  {
    id: "identity-verification",
    title: "4. Identity Verification",
    blocks: [
      {
        type: "p",
        text: "We may need to verify that the requester is the person whose information is involved, or is otherwise authorized to make the request. This helps prevent unauthorized deletion.",
      },
      {
        type: "p",
        text: "Verification may include confirming details already present in the conversation, such as the name used, the approximate date of interaction, or a contact detail you previously provided. We will not ask you to submit passwords, OTPs, or unnecessary government identification documents.",
      },
    ],
  },
  {
    id: "processing",
    title: "5. Processing of Deletion Requests",
    blocks: [
      {
        type: "p",
        text: "Deletion requests are reviewed manually. After we receive a request and complete any reasonable identity check, authorized personnel will locate the relevant business-controlled records and delete or de-identify information that can be removed.",
      },
      {
        type: "p",
        text: "We will review and process deletion requests within a reasonable period. This page does not state a fixed number of days.",
      },
      {
        type: "p",
        text: "Certain information may need to be retained when required by applicable law or legitimate recordkeeping obligations, such as records needed to complete an active transaction, resolve a dispute, or meet a legal duty.",
      },
    ],
  },
  {
    id: "third-party-platforms",
    title: "6. Third-Party Platforms",
    blocks: [
      {
        type: "p",
        text: "Deleting records controlled by Scale Up Digital does not necessarily delete messages from your own Facebook account, your WhatsApp account, or records independently controlled by Meta.",
      },
      {
        type: "p",
        text: "To manage copies stored by Meta or on your own device, you may need to use the privacy and deletion tools provided by those platforms.",
      },
    ],
  },
  {
    id: "confirmation",
    title: "7. Confirmation of Deletion",
    blocks: [
      {
        type: "p",
        text: "After a request is processed, we can confirm the outcome using the same contact channel you used to submit the request, unless you ask us to reply through another contact detail you provide.",
      },
      {
        type: "p",
        text: "If some information must be retained, the confirmation can explain that a complete deletion was not possible and identify the general reason, without disclosing another person’s information.",
      },
    ],
  },
  {
    id: "contact",
    title: "8. Contact Information",
    blocks: [
      {
        type: "p",
        text: "For follow-up questions about a deletion request, use the contact details below. Please include the name used in the original request and the approximate date you submitted it.",
      },
      {
        type: "links",
        items: [
          { href: SCALE_UP_ROUTES.privacyPolicy, label: "Privacy Policy" },
          { href: SCALE_UP_ROUTES.terms, label: "Terms and Conditions" },
        ],
      },
    ],
  },
];
