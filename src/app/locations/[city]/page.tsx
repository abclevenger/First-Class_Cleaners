import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  LOCATIONS,
  LOCATION_CITIES,
  type LocationCity,
} from "@/lib/growth/locations";
import { SERVICE_SLUGS, SERVICES } from "@/lib/growth/services";
import { SITE_PHONE_E164, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return LOCATION_CITIES.map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: raw } = await params;
  if (!LOCATION_CITIES.includes(raw as LocationCity)) {
    return { title: "Location" };
  }
  const city = raw as LocationCity;
  const page = LOCATIONS[city];
  const canonical = `${SITE_URL}/locations/${city}`;

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonical,
      type: "article",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city: raw } = await params;
  if (!LOCATION_CITIES.includes(raw as LocationCity)) notFound();
  const city = raw as LocationCity;
  const page = LOCATIONS[city];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Do you offer short-term rental cleaning in ${page.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Yes. We provide vacation rental and Airbnb-style turnover cleaning in ${page.name} and nearby areas, with optional add-ons scoped in your quote.`,
        },
      },
      {
        "@type": "Question",
        name: "How do I get a quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use our online quote form with bedrooms, bathrooms, square footage, and add-ons—or call or text us directly from the website.",
        },
      },
    ],
  };

  const canonical = `${SITE_URL}/locations/${city}`;
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "First Class Cleaners",
    url: SITE_URL,
    telephone: SITE_PHONE_E164,
    areaServed: {
      "@type": "City",
      name: `${page.name}, NC`,
      containedInPlace: {
        "@type": "State",
        name: "North Carolina",
      },
    },
    priceRange: "$$",
    description: page.description,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Locations",
        item: `${SITE_URL}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${page.name}, NC`,
        item: canonical,
      },
    ],
  };

  const structuredData = [faqJsonLd, localBusinessJsonLd, breadcrumbJsonLd];

  return (
    <main id="main" className="pb-24 md:pb-0">
      <article className="bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8 sm:px-6">
          <nav className="text-sm text-slate-600">
            <Link href="/" className="text-emerald-700 hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <Link href="/locations" className="text-emerald-700 hover:underline">
              Locations
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span>{page.name}</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {page.h1}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">{page.intro}</p>
          <div>
            <Link
              href="/#quote"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Get a free estimate
            </Link>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-xl font-semibold">Why hosts & homeowners choose us</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          {page.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-8 text-slate-700">{page.neighborhoods}</p>

        <section className="mt-10" aria-labelledby="local-seo-heading">
          <h2 id="local-seo-heading" className="text-xl font-semibold">
            {page.name}, NC cleaning — local service
          </h2>
          <p className="mt-4 leading-7 text-slate-700">{page.seoBody}</p>
        </section>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-semibold">Popular services</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {SERVICE_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="text-emerald-800 hover:underline"
                >
                  {SERVICES[slug].h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Other areas</h2>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {LOCATION_CITIES.filter((c) => c !== city).map((c) => (
              <li key={c}>
                <Link
                  href={`/locations/${c}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-emerald-800 hover:border-emerald-300"
                >
                  {LOCATIONS[c].name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
    </main>
  );
}
