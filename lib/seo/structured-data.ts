import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, CONTACT } from "@/lib/constants/site";
import type { Service } from "@/lib/constants/services";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Metro Manila",
      addressCountry: "PH",
    },
  };
}

export function serviceSchema(service: Service) {
  const isCustom =
    service.isCustomPricing || service.startingPrice == null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    areaServed: "PH",
    offers: isCustom
      ? {
          "@type": "Offer",
          priceCurrency: "PHP",
          description: service.priceLabel ?? "Custom pricing — depends on request",
        }
      : {
          "@type": "Offer",
          priceCurrency: "PHP",
          price: service.startingPrice,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: service.startingPrice,
            priceCurrency: "PHP",
            billingDuration: "P1M",
          },
        },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function articleSchema(article: {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${article.slug}`,
  };
}

export function breadcrumbSchema(
  items: { name: string; href: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}
