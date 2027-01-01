import {
  SCALE_UP_BUSINESS_NAME,
  SCALE_UP_CONTACT,
  SCALE_UP_SISTER_BUSINESS,
  getScaleUpPrivacyEmail,
  hasDedicatedScaleUpPrivacyEmail,
} from "@/lib/constants/scale-up";

export function PrivacyContactPanel({
  heading = "Privacy contact",
}: {
  heading?: string;
}) {
  const email = getScaleUpPrivacyEmail();
  const dedicated = hasDedicatedScaleUpPrivacyEmail();

  return (
    <section
      aria-labelledby="scaleup-privacy-contact"
      className="mt-10 border border-[#ececec] bg-[#F7F7F7] p-5"
    >
      <h2
        id="scaleup-privacy-contact"
        className="text-lg font-semibold text-[#111111]"
      >
        {heading}
      </h2>
      <div className="mt-3 space-y-3 text-sm leading-6 text-[#333333]">
        <p>
          {SCALE_UP_BUSINESS_NAME} is a sister business of{" "}
          {SCALE_UP_SISTER_BUSINESS}. Country: {SCALE_UP_CONTACT.country}.
        </p>
        {dedicated ? (
          <p>
            Email:{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-[#E10600] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
            >
              {email}
            </a>
          </p>
        ) : (
          <>
            <p>
              Privacy requests may be sent to the {SCALE_UP_SISTER_BUSINESS}{" "}
              support email published on this website:
            </p>
            <p>
              <a
                href={`mailto:${email}`}
                className="font-medium text-[#E10600] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E10600] focus-visible:ring-offset-2"
              >
                {email}
              </a>
            </p>
          </>
        )}
        <p>
          Please include your name, the Facebook profile name used in the
          conversation if applicable, an approximate date of interaction, and a
          clear description of your request. Do not send passwords, one-time
          passwords, banking credentials, or copies of government identification
          unless we later ask for a specific, limited verification detail that is
          necessary to process the request.
        </p>
      </div>
    </section>
  );
}
