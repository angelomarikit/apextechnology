import {
  SCALE_UP_CONTACT,
  SCALE_UP_DELETION_EMAIL_BODY,
  SCALE_UP_DELETION_EMAIL_SUBJECT,
  buildScaleUpDeletionMailto,
  getScaleUpPrivacyEmail,
  hasDedicatedScaleUpPrivacyEmail,
} from "@/lib/constants/scale-up";

export function DeletionRequestActions() {
  const email = getScaleUpPrivacyEmail();
  const mailto = buildScaleUpDeletionMailto();
  const dedicated = hasDedicatedScaleUpPrivacyEmail();

  return (
    <div className="space-y-6">
      <div className="border border-[#ececec] bg-white p-5">
        <h3 className="text-lg font-semibold text-[#111111]">
          Method A — Email request
        </h3>
        <p className="mt-3 text-base leading-7 text-[#333333]">
          Send a deletion request to{" "}
          <a
            href={`mailto:${email}`}
            className="font-medium text-[#E10600] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
          >
            {email}
          </a>
          {dedicated
            ? "."
            : ", the Apex Technology PH support email published on this website."}
        </p>
        <p className="mt-3 text-sm text-[#555555]">
          Suggested subject: {SCALE_UP_DELETION_EMAIL_SUBJECT}
        </p>
        <a
          href={mailto}
          className="mt-4 inline-flex items-center justify-center rounded-md bg-[#E10600] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#c10500] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
        >
          Email a data deletion request
        </a>
        <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md bg-[#F7F7F7] p-4 text-sm leading-6 text-[#333333]">
          {SCALE_UP_DELETION_EMAIL_BODY}
        </pre>
      </div>

      <div className="border border-[#ececec] bg-white p-5">
        <h3 className="text-lg font-semibold text-[#111111]">
          Method B — Facebook Messenger
        </h3>
        {SCALE_UP_CONTACT.facebookPageUrl ? (
          <div className="mt-3 space-y-3 text-base leading-7 text-[#333333]">
            <p>
              You may send a message through the Scale Up Digital Facebook Page
              asking for deletion of your personal data. A staff member will
              review the request. Sofia does not automatically delete personal
              information.
            </p>
            <p>
              Suggested message: “I would like to request the deletion of my
              personal data.”
            </p>
            <a
              href={SCALE_UP_CONTACT.facebookPageUrl}
              className="font-medium text-[#E10600] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              Open the Scale Up Digital Facebook Page
            </a>
          </div>
        ) : (
          <div className="mt-3 space-y-3 text-base leading-7 text-[#333333]">
            <p>
              If you already have an open conversation with Scale Up Digital, you
              may ask a human representative for help with a deletion request.
              Sofia does not automatically delete personal information.
            </p>
            <p>
              Email is the documented method for submitting a deletion request.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
