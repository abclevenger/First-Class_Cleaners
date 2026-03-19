import type { Metadata } from "next";
import Link from "next/link";
import {
  LOCATIONS,
  LOCATION_CITIES,
} from "@/lib/growth/locations";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Areas | Franklin, Highlands & Cashiers, NC",
  description:
    "First Class Cleaners serves Franklin, Highlands, and Cashiers, North Carolina with home cleaning, vacation rental turnovers, and deep cleaning. Explore each area and get a quote.",
  alternates: { canonical: `${SITE_URL}/locations` },
  openGraph: {
    title: "Cleaning service areas in Western NC",
    description:
      "Local pages for Franklin, Highlands, and Cashiers—house cleaning and STR turnovers.",
    url: `${SITE_URL}/locations`,
    type: "website",
  },
  keywords: [
    "cleaning service Franklin Highlands Cashiers",
    "house cleaning Western North Carolina",
    "vacation rental cleaning NC",
  ],
};

export default function LocationsIndexPage() {
  return (
    <main id="main" className="pb-24 md:pb-0">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <nav className="text-sm text-slate-600">
            <Link href="/" className="text-emerald-700 hover:underline">
              Home
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-slate-900">Locations</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Where we clean in Western North Carolina
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Dedicated SEO pages for each market we serve—Franklin, Highlands, and
            Cashiers—so you can find local home cleaning and short-term rental
            turnover services that match your property.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="grid gap-6 sm:grid-cols-1">
          {LOCATION_CITIES.map((city) => {
            const p = LOCATIONS[city];
            return (
              <li key={city}>
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold text-slate-900">
                    <Link
                      href={`/locations/${city}`}
                      className="text-emerald-800 hover:underline"
                    >
                      {p.name}, NC
                    </Link>
                  </h2>
                  <p className="mt-2 text-slate-600">{p.intro.slice(0, 220)}…</p>
                  <Link
                    href={`/locations/${city}`}
                    className="mt-4 inline-block text-sm font-semibold text-emerald-700 hover:underline"
                  >
                    View {p.name} cleaning page →
                  </Link>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="mt-10 text-center">
          <Link
            href="/#quote"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Get a free estimate
          </Link>
        </p>
      </div>
    </main>
  );
}
