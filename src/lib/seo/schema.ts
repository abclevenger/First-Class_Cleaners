import { HOMEPAGE_FAQS } from "@/lib/faqs";
import {
  BUSINESS_ADDRESS_LOCALITY,
  BUSINESS_NAME,
  DEFAULT_OG_IMAGE,
  SITE_EMAIL,
  SITE_PHONE_E164,
  SITE_URL,
} from "@/lib/site";

const BUSINESS_ID = `${SITE_URL}/#localbusiness`;

export function localBusinessBaseSchema() {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    description:
      "House cleaning, Airbnb cleaning, vacation rental turnovers, and commercial office cleaning in Franklin, Highlands, Cashiers, and nearby Western North Carolina.",
    image: DEFAULT_OG_IMAGE.url,
    telephone: SITE_PHONE_E164,
    email: SITE_EMAIL,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: BUSINESS_ADDRESS_LOCALITY,
      addressRegion: "NC",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Franklin", containedInPlace: { "@type": "State", name: "North Carolina" } },
      { "@type": "City", name: "Highlands", containedInPlace: { "@type": "State", name: "North Carolina" } },
      { "@type": "City", name: "Cashiers", containedInPlace: { "@type": "State", name: "North Carolina" } },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
  } as const;
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS_NAME,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-US",
  } as const;
}

/** Core services for homepage Service entities + SEO clarity */
export function homepageServiceSchemas() {
  const provider = { "@id": BUSINESS_ID };
  return [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-house-cleaning`,
      name: "House cleaning & residential cleaning",
      serviceType: "House cleaning",
      description:
        "Recurring and one-time home cleaning for primary residences in Franklin, Highlands, Cashiers, and nearby Western NC communities.",
      provider,
      areaServed: localBusinessBaseSchema().areaServed,
      url: `${SITE_URL}/#services`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-str-cleaning`,
      name: "Short-term rental & vacation rental turnover cleaning",
      serviceType: "Vacation rental cleaning",
      description:
        "Fast, checklist-driven turnover cleaning for STRs—including same-day turnover cleaning when the schedule allows—plus linens, restocking, and guest-ready details.",
      provider,
      areaServed: localBusinessBaseSchema().areaServed,
      url: `${SITE_URL}/services/vacation-rental-cleaning`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-airbnb-cleaning`,
      name: "Airbnb cleaning & host turnovers",
      serviceType: "Airbnb cleaning",
      description:
        "Airbnb-focused turnover cleaning for mountain hosts near Highlands, Cashiers, and Franklin—timed around guest departures and arrivals.",
      provider,
      areaServed: localBusinessBaseSchema().areaServed,
      url: `${SITE_URL}/services/airbnb-cleaning`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-deep-cleaning`,
      name: "Deep cleaning",
      serviceType: "Deep cleaning",
      description:
        "Top-to-bottom deep cleaning for seasonal resets, owner stays, and homes that need more than a standard clean.",
      provider,
      areaServed: localBusinessBaseSchema().areaServed,
      url: `${SITE_URL}/services/deep-cleaning`,
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service-commercial-cleaning`,
      name: "Commercial & office cleaning",
      serviceType: "Commercial cleaning",
      description:
        "Reliable commercial cleaning for offices, retail, and small businesses in Franklin, Highlands, and Cashiers NC. Recurring plans, after-hours scheduling, and checklist-based consistency.",
      provider,
      areaServed: localBusinessBaseSchema().areaServed,
      url: `${SITE_URL}/commercial-cleaning`,
    },
  ] as const;
}

function faqPageSchemaNode() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faqpage`,
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  } as const;
}

/** LocalBusiness + WebSite + Service list + FAQPage for homepage (single graph). */
export function homepageJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      localBusinessBaseSchema(),
      websiteSchema(),
      ...homepageServiceSchemas(),
      faqPageSchemaNode(),
    ],
  };
}

export function servicePageJsonLd(input: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: input.name,
        description: input.description,
        url: input.url,
        provider: { "@id": BUSINESS_ID },
        areaServed: localBusinessBaseSchema().areaServed,
      },
      {
        ...localBusinessBaseSchema(),
        "@id": BUSINESS_ID,
      },
    ],
  };
}
