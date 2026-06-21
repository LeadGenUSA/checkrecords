import { type Service } from "@/lib/data";

interface OrganizationSchemaProps {
  baseUrl: string;
}

export function OrganizationSchema({ baseUrl }: OrganizationSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CheckRecords",
    url: baseUrl,
    logo: `${baseUrl}/checkrecords-logo.jpg`,
    description:
      "CheckRecords helps you compare and find the best background check, people search, and tenant screening services with unbiased reviews and side-by-side comparisons.",
    foundingDate: "2024",
    sameAs: [],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "info@checkrecords.com",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface WebSiteSchemaProps {
  baseUrl: string;
}

export function WebSiteSchema({ baseUrl }: WebSiteSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CheckRecords",
    url: baseUrl,
    description:
      "Compare top-rated background check, people search, and tenant screening services.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/#services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ServiceSchemaProps {
  service: Service;
  baseUrl: string;
}

export function ServiceSchema({ service, baseUrl }: ServiceSchemaProps) {
  const categoryLabels = service.category.map((c) =>
    c === "background-check"
      ? "Background Check Service"
      : c === "people-search"
      ? "People Search Service"
      : "Tenant Screening Service"
  );

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: service.name,
    description: service.description,
    image: service.logo,
    url: `${baseUrl}/services/${service.id}`,
    category: categoryLabels.join(", "),
    brand: {
      "@type": "Brand",
      name: service.name,
    },
    offers: {
      "@type": "Offer",
      price: service.pricing.startingPrice,
      priceCurrency: "USD",
      priceValidUntil: new Date(
        new Date().setFullYear(new Date().getFullYear() + 1)
      )
        .toISOString()
        .split("T")[0],
      availability: "https://schema.org/InStock",
      url: service.affiliateUrl,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: service.rating,
      bestRating: 5,
      worstRating: 1,
      ratingCount: service.reviewCount,
      reviewCount: service.reviewCount,
    },
    review: {
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: service.rating,
        bestRating: 5,
        worstRating: 1,
      },
      author: {
        "@type": "Organization",
        name: "CheckRecords Editorial Team",
      },
      reviewBody: service.description,
      datePublished: "2024-01-01",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ServiceListSchemaProps {
  services: Service[];
  baseUrl: string;
}

export function ServiceListSchema({ services, baseUrl }: ServiceListSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Top Background Check Services",
    description:
      "Compare the best background check, people search, and tenant screening services",
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: `${baseUrl}/services/${service.id}`,
      item: {
        "@type": "Product",
        name: service.name,
        description: service.description,
        image: service.logo,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: service.rating,
          reviewCount: service.reviewCount,
        },
        offers: {
          "@type": "Offer",
          price: service.pricing.startingPrice,
          priceCurrency: "USD",
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface FAQSchemaProps {
  faqs: Array<{ question: string; answer: string }>;
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface BreadcrumbSchemaProps {
  items: Array<{ name: string; url: string }>;
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ComparisonTableSchemaProps {
  services: Service[];
  baseUrl: string;
}

export function ComparisonTableSchema({
  services,
  baseUrl,
}: ComparisonTableSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Table",
    about: "Background Check Service Comparison",
    mainEntity: {
      "@type": "ItemList",
      name: "Background Check Services Comparison Table",
      itemListElement: services.slice(0, 4).map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: service.name,
          offers: {
            "@type": "Offer",
            price: service.pricing.startingPrice,
            priceCurrency: "USD",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: service.rating,
            reviewCount: service.reviewCount,
          },
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface LocalBusinessSchemaProps {
  baseUrl: string;
}

export function LocalBusinessSchema({ baseUrl }: LocalBusinessSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "CheckRecords",
    description:
      "Expert comparison and reviews of background check, people search, and tenant screening services.",
    url: baseUrl,
    priceRange: "$$",
    serviceType: [
      "Background Check Comparison",
      "People Search Reviews",
      "Tenant Screening Guidance",
    ],
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Background Check Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Background Checks",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Background Check Service Comparison",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "People Search",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "People Search Service Reviews",
              },
            },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Tenant Screening",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Tenant Screening Service Guide",
              },
            },
          ],
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
