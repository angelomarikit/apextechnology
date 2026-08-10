import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/public/contact-form";
import { CONTACT } from "@/lib/constants/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Apex Technology about website, ecommerce, marketing, and support subscription plans for your business.",
};

const contactDetails = [
  { label: "Email", value: CONTACT.email, icon: Mail, href: `mailto:${CONTACT.email}` },
  { label: "Phone", value: CONTACT.phone, icon: Phone, href: `tel:${CONTACT.phone.replace(/\s+/g, "")}` },
  { label: "Location", value: CONTACT.address, icon: MapPin },
];

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            Contact
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s talk about your subscription.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Share a few details about your business and goals. Our team reviews every
            request personally and responds within one business day.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <div className="surface-panel p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Reach us directly
              </h2>
              <ul className="mt-5 space-y-4">
                {contactDetails.map((detail) => (
                  <li key={detail.label} className="flex items-start gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent">
                      <detail.icon className="size-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{detail.label}</p>
                      {detail.href ? (
                        <a href={detail.href} className="text-sm font-medium text-foreground hover:text-accent">
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-foreground">{detail.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-panel p-6">
              <div className="flex items-center gap-3">
                <Clock className="size-5 text-accent" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">Response time</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We reply to new inquiries within one business day. Existing customers get
                faster, tracked responses through the support ticket system in their
                dashboard.
              </p>
            </div>
          </div>

          <div className="surface-panel p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
