import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  LOCATION_CITIES,
  LOCATIONS,
} from "@/lib/growth/locations";
import {
  isServiceSlug,
  SERVICES,
  SERVICE_SLUGS,
  type ServiceSlug,
} from "@/lib/growth/services";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { servicePageJsonLd } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: raw } = await params;
  if (!isServiceSlug(raw)) return { title: "Service" };
  const slug = raw as ServiceSlug;
  const page = SERVICES[slug];

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: `/services/${slug}`,
    keywords: [
      "Franklin NC cleaning",
      "Highlands NC cleaning",
      "Cashiers NC cleaning",
      page.h1,
    ],
    ogType: "article",
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug: raw } = await params;
  if (!isServiceSlug(raw)) notFound();
  const slug = raw as ServiceSlug;
  const page = SERVICES[slug];

  const canonical = `${SITE_URL}/services/${slug}`;

  return (
    <main id="main" className="pb-24 md:pb-0">
      <JsonLd
        data={servicePageJsonLd({
          name: page.h1,
          description: page.description,
          url: canonical,
        })}
      />
      <article className="bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Services", href: "/#services" },
              { label: page.h1 },
            ]}
          />
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {page.h1}
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">{page.intro}</p>
          <div>
            <Link
              href="/#quote"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark"
            >
              Get Instant Quote
            </Link>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <h2 className="text-xl font-semibold">What you can expect</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
          {page.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-8 text-slate-700">{page.relatedLocations}</p>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <h2 className="text-xl font-semibold">Service areas</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {LOCATION_CITIES.map((c) => (
              <li key={c}>
                <Link
                  href={`/locations/${c}`}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy hover:border-gold-200"
                >
                  {LOCATIONS[c].name}, NC
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">More services</h2>
          <ul className="mt-3 space-y-2">
            {SERVICE_SLUGS.filter((s) => s !== slug).map((s) => (
              <li key={s}>
                <Link
                  href={`/services/${s}`}
                  className="text-navy hover:underline"
                >
                  {SERVICES[s].h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/commercial-cleaning"
                className="text-navy hover:underline"
              >
                Commercial & Office Cleaning
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
    </main>
  );
}
