import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { servicePageJsonLd } from "@/lib/seo/schema";
import {
  BUSINESS_NAME,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_E164,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title:
    "Commercial & Office Cleaning in Franklin, Highlands & Cashiers NC",
  description: `Reliable commercial cleaning for offices, retail, and professional spaces in Franklin, Highlands & Cashiers NC. Consistent, checklist-based service from ${BUSINESS_NAME}. Get a custom quote.`,
  path: "/commercial-cleaning",
  keywords: [
    "office cleaning Franklin NC",
    "commercial cleaning Highlands NC",
    "business cleaning Cashiers NC",
    "office cleaning Western NC",
    "commercial janitorial Franklin NC",
    "small business cleaning Highlands NC",
  ],
  ogType: "article",
});

const serviceBreakdown = [
  {
    title: "Office cleaning",
    description:
      "Desks, common areas, restrooms, kitchens, and floors — kept consistently clean so your team can focus on work, not messes.",
    icon: (
      <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21" />
      </svg>
    ),
  },
  {
    title: "Small business cleaning",
    description:
      "Retail shops, studios, and professional suites — we work around your hours and your customers so there's zero disruption.",
    icon: (
      <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016A3.001 3.001 0 0021 9.349m-18 0h18" />
      </svg>
    ),
  },
  {
    title: "Recurring cleaning plans",
    description:
      "Weekly, biweekly, or custom schedules — consistent quality on a timeline you define, with the same trusted team every visit.",
    icon: (
      <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
] as const;

const benefits = [
  {
    title: "Reliable scheduling",
    detail: "We show up on time, every time — no chasing, no excuses. Same team, same day, same standard.",
  },
  {
    title: "Consistent quality",
    detail: "Checklist-based cleaning means nothing gets skipped. Every surface, every restroom, every visit.",
  },
  {
    title: "Trusted local team",
    detail: "Insured and locally operated in Western NC. We know this market and we're accountable to it.",
  },
  {
    title: "Flexible timing",
    detail: "After-hours, early mornings, or between shifts — we clean when it works for your business, not ours.",
  },
] as const;

const useCases = [
  { label: "Professional offices", emoji: "🏢" },
  { label: "Retail & boutique shops", emoji: "🛍️" },
  { label: "Medical & dental offices", emoji: "🏥" },
  { label: "Real estate & law offices", emoji: "⚖️" },
  { label: "Salons & studios", emoji: "💈" },
  { label: "Coworking spaces", emoji: "💻" },
] as const;

export default function CommercialCleaningPage() {
  return (
    <main id="main" className="bg-cream pb-24 text-navy md:pb-0">
      <JsonLd
        data={servicePageJsonLd({
          name: "Commercial & Office Cleaning",
          description:
            "Professional commercial cleaning for offices, retail, and small businesses in Franklin, Highlands, and Cashiers NC. Reliable, checklist-based service with flexible scheduling.",
          url: `${SITE_URL}/commercial-cleaning`,
        })}
      />

      {/* ── HERO ── */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#0D1525_0%,#1B2A4A_40%,#243658_100%)]" />
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 sm:py-28 md:grid-cols-2 md:items-center">
          <div className="text-white">
            <Breadcrumbs
              items={[
                { label: "Services", href: "/#services" },
                { label: "Commercial Cleaning" },
              ]}
            />
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
              A workspace your team
              <span className="text-gold"> actually notices</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
              Reliable, detail-focused commercial cleaning for offices and small
              businesses across Franklin, Highlands, and Cashiers, NC. Same
              checklist-driven approach our Airbnb hosts trust — applied to your
              professional space.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold/20 transition hover:bg-gold-light hover:shadow-xl"
              >
                Get a custom quote
              </Link>
              <a
                href={`tel:${SITE_PHONE_E164}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <div className="relative hidden md:block">
            <Image
              src="https://images.unsplash.com/photo-1758630737403-1bda34e3f98e?auto=format&fit=crop&w=1200&q=80"
              alt="Clean modern office with wood accents and natural light — commercial cleaning Franklin NC"
              width={640}
              height={480}
              className="rounded-2xl shadow-2xl shadow-black/30"
              priority
            />
            <div className="absolute -bottom-4 -left-4 rounded-xl bg-gold/95 px-4 py-2.5 text-xs font-bold text-navy-950 shadow-lg backdrop-blur">
              Same reliability. Professional spaces.
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES BREAKDOWN ── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <RevealOnScroll>
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              What we clean
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              From daily office upkeep to deep periodic resets, we tailor every
              plan to your space, your schedule, and your standards.
            </p>
          </div>
        </RevealOnScroll>
        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {serviceBreakdown.map((s, i) => (
            <RevealOnScroll key={s.title} delay={i * 100}>
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-50">
                  {s.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── KEY BENEFITS ── */}
      <section className="border-y border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <RevealOnScroll>
            <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Why businesses choose us
            </h2>
          </RevealOnScroll>
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <RevealOnScroll key={b.title} delay={i * 80}>
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15">
                    <svg className="h-5 w-5 text-gold-dark" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-base font-bold">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {b.detail}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <RevealOnScroll>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Spaces we keep spotless
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base leading-relaxed text-slate-600">
            If your business has a door, we can keep it clean. Here are some of
            the spaces we serve across Western North Carolina.
          </p>
        </RevealOnScroll>
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
          {useCases.map((uc, i) => (
            <RevealOnScroll key={uc.label} delay={i * 60}>
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
                <span className="text-xl" aria-hidden="true">{uc.emoji}</span>
                <span className="text-sm font-medium">{uc.label}</span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── POSITIONING / TRUST ── */}
      <section className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <RevealOnScroll>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Not a janitorial service.
              <br />
              <span className="text-gold">A cleaning standard.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              The same checklist-driven approach that keeps Airbnb hosts rated
              five stars is now available for your office or business. We don't
              cut corners, we don't skip visits, and we don't send a different
              crew every week. {BUSINESS_NAME} delivers the kind of consistency
              your workspace deserves.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/#quote"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-navy-950 shadow-lg shadow-gold/20 transition hover:bg-gold-light hover:shadow-xl"
              >
                Get your custom quote
              </Link>
              <a
                href={`tel:${SITE_PHONE_E164}`}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Talk to us — {SITE_PHONE_DISPLAY}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ── INTERNAL LINKS ── */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <RevealOnScroll>
          <h2 className="font-display text-xl font-bold">
            Explore more services
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "House cleaning", href: "/locations/franklin" },
              { label: "Deep cleaning", href: "/services/deep-cleaning" },
              { label: "Airbnb & STR cleaning", href: "/services/airbnb-cleaning" },
              { label: "Vacation rental cleaning", href: "/services/vacation-rental-cleaning" },
              { label: "Move-out cleaning", href: "/services/move-out-cleaning" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-navy transition hover:border-gold-200 hover:shadow-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </RevealOnScroll>
      </section>
    </main>
  );
}
