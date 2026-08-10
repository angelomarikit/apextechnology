/**
 * Email delivery stub (Resend / SendGrid).
 */

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY || process.env.SENDGRID_API_KEY);
}

export async function sendEmail(_input: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  if (!isEmailConfigured()) {
    return {
      ok: false as const,
      error: "Email provider is not configured. Set RESEND_API_KEY or SENDGRID_API_KEY.",
    };
  }

  // Future: call Resend or SendGrid API using EMAIL_FROM.
  return {
    ok: false as const,
    error: "Email sending is prepared but not yet connected.",
  };
}
