import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ReviewWidgetSection } from "@/components/ReviewWidgetSection";
import { LOCATION_CITIES, LOCATIONS } from "@/lib/growth/locations";
import { SERVICE_SLUGS, SERVICES } from "@/lib/growth/services";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { homepageJsonLdGraph } from "@/lib/seo/schema";
import {
  BUSINESS_ADDRESS_LOCALITY,
  BUSINESS_ADDRESS_REGION,
  BUSINESS_NAME,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_E164,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title:
    "House Cleaning & Airbnb Cleaning in Franklin, Highlands & Cashiers NC",
  description: `Reliable house cleaning and Airbnb turnovers in Franklin, Highlands & Cashiers NC. On-time, checklist-based cleaning trusted by local hosts. ${BUSINESS_NAME} — see what your clean costs or call ${SITE_PHONE_DISPLAY}.`,
  path: "/",
  keywords: [
    "house cleaning Franklin NC",
    "Airbnb cleaning Highlands NC",
    "vacation rental cleaning Cashiers NC",
    "same day turnover cleaning",
    "short-term rental cleaning Western NC",
    "mountain cabin cleaning",
    "office cleaning Franklin NC",
    "commercial cleaning Highlands NC",
  ],
});

function Home() {
  const services = [
    {
      title: "House cleaning",
      imageAlt:
        "Clean mountain home in Franklin NC — spotless living room with large windows overlooking forest, natural light, and organized interiors",
      description:
        "Life in the mountains shouldn’t mean living in dust and dog hair between hikes. We handle recurring and one-time house cleaning so Franklin-area homeowners (and second-home owners driving up from the Piedmont) walk into a home that actually feels reset—not “kind of picked up.”",
      image:
        "https://images.unsplash.com/photo-1773579089983-50348cc9abd0?auto=format&fit=crop&w=1200&q=80",
      href: "/locations/franklin",
      cta: "House cleaning in Franklin, NC",
      badge: null,
    },
    {
      title: "Deep cleaning & seasonal resets",
      imageAlt:
        "Deep-cleaned cabin kitchen in Western NC — spotless wooden countertops, polished surfaces, and natural light in a mountain home near Highlands and Cashiers",
      description:
        "Sometimes you need more than a maintenance pass—spring pollen, holiday hosting, or a rental that just survived a busy month. Our deep cleans target buildup, edges, and owner priorities so the next guest (or your in-laws) sees the difference.",
      image:
        "https://images.unsplash.com/photo-1764526624453-db32c24eca55?auto=format&fit=crop&w=1200&q=80",
      href: "/services/deep-cleaning",
      cta: "Explore deep cleaning",
      badge: null,
    },
    {
      title: "Airbnb & vacation rental turnovers",
      imageAlt:
        "Airbnb cleaning Highlands NC cabin interior — guest-ready bedroom with wood-paneled walls, fireplace, made bed, and mountain view through balcony doors",
      description:
        "Your calendar doesn’t care if the last guest checked out late. We build STR cleaning around real check-out and check-in times—including same-day turnover cleaning when your gap and our route allow—so Highlands hosts and Cashiers lake houses stay review-ready.",
      image:
        "https://images.unsplash.com/photo-1773423391716-04e278b07b1b?auto=format&fit=crop&w=1200&q=80",
      href: "/services/airbnb-cleaning",
      cta: "Airbnb & STR cleaning",
      badge: "Built for 5-star reviews",
    },
    {
      title: "Commercial & office cleaning",
      imageAlt:
        "Commercial office cleaning Franklin NC — modern workspace with wood accents, clean desks, and natural light",
      description:
        "Your office reflects your business. We bring the same checklist-driven reliability Airbnb hosts trust to professional spaces — offices, retail, and small businesses across Franklin, Highlands, and Cashiers.",
      image:
        "https://images.unsplash.com/photo-1758630737403-1bda34e3f98e?auto=format&fit=crop&w=1200&q=80",
      href: "/commercial-cleaning",
      cta: "Commercial cleaning",
      badge: "Now serving businesses",
    },
  ] as const;

  const testimonials = [
    {
      name: "Ashley C.",
      context: "Homeowner, Franklin",
      quote:
        "Always on time, professional, and detailed. Our home feels completely reset every visit—not 'kind of picked up.'",
    },
    {
      name: "Alicia C.",
      context: "Airbnb host, Highlands",
      quote:
        "Our rental stays booked because every turnover is flawless and guest-ready. Haven't had a cleanliness complaint since switching.",
    },
    {
      name: "Charlie M.",
      context: "Vacation rental owner, Cashiers",
      quote:
        "Excellent communication, honest quoting, and consistent quality. First Class Cleaners took the stress out of back-to-back bookings.",
    },
  ];

  const trustSignals = [
    {
      icon: (
        <svg className="h-4 w-4 shrink-0 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
      label: "5-star rated by local hosts & homeowners",
    },
    {
      icon: (
        <svg className="h-4 w-4 shrink-0 text-gold-light" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      ),
      label: "Trusted by Airbnb & Vrbo hosts",
    },
    {
      icon: (
        <svg className="h-4 w-4 shrink-0 text-gold-light" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
        </svg>
      ),
      label: "On-time, checklist-based cleaning",
    },
    {
      icon: (
        <svg className="h-4 w-4 shrink-0 text-gold-light" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      ),
      label: "Insured & locally operated",
    },
  ] as const;

  return (
    <div id="top" className="bg-cream pb-24 text-navy md:pb-0">
      <JsonLd data={homepageJsonLdGraph()} />
      <main id="main">
        {/* ── HERO ────────────────────────────────────────────── */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#0D1525_0%,#1B2A4A_40%,#243658_100%)]" />

          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-20 sm:py-28 md:grid-cols-2 md:items-center">
            {/* ── left column: copy ── */}
            <div className="text-white">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium tracking-wide text-white/90">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                Serving Franklin, Highlands &amp; Cashiers, NC
              </p>

              <h1 className="font-display text-4xl leading-[1.1] tracking-tight sm:text-[3.5rem]">
                Your rental, guest&#8209;ready.
                <br className="hidden sm:block" />{" "}
                <span className="text-gold">Every single time.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
                {BUSINESS_NAME} handles{" "}
                <strong className="font-semibold text-white">
                  house cleaning in Franklin, NC
                </strong>
                ,{" "}
                <strong className="font-semibold text-white">
                  Airbnb cleaning in Highlands, NC
                </strong>
                , and{" "}
                <strong className="font-semibold text-white">
                  vacation rental turnovers in Cashiers
                </strong>
                —so you stop worrying about reviews and start trusting the
                process.
              </p>

              {/* ── CTAs ── */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#quote"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-bold text-navy-950 shadow-lg shadow-navy/30 transition hover:bg-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  See what your clean costs
                </a>
                <a
                  href={`tel:${SITE_PHONE_E164}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                >
                  <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Talk to us — {SITE_PHONE_DISPLAY}
                </a>
              </div>

              {/* ── Trust bar ── */}
              <div
                className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-[13px] leading-tight text-white/80"
                aria-label="Why hosts trust us"
              >
                {trustSignals.map((s) => (
                  <span key={s.label} className="inline-flex items-center gap-1.5">
                    {s.icon}
                    {s.label}
                  </span>
                ))}
              </div>
            </div>

            {/* ── right column: image ── */}
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm sm:p-4">
              {/*
                Image recommendation: replace the cabin exterior with a
                bright, staged Airbnb interior after a professional clean —
                crisp white bedding, open curtains showing mountain view,
                polished kitchen island. The "spotless result" sells the
                outcome visitors land on this page wanting.
              */}
              <Image
                src="/hero-cabin-nc.png"
                alt="Spotless mountain Airbnb interior cleaned by First Class Cleaners — guest-ready vacation rental in the Highlands and Cashiers, NC area"
                width={1200}
                height={800}
                sizes="(min-width: 768px) 50vw, 100vw"
                priority
                className="h-[340px] w-full rounded-xl object-cover sm:h-[380px]"
              />
              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-white/70">
                <svg className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                &quot;Every turnover is flawless and guest-ready.&quot; — Alicia C.
              </p>
            </div>
          </div>
        </section>

        {/* ── Sticky action strip ── */}
        <section className="border-b border-slate-200 bg-white" aria-label="Quick actions">
          <div className="mx-auto grid w-full max-w-6xl gap-3 px-6 py-5 sm:grid-cols-3">
            <a
              href={`tel:${SITE_PHONE_E164}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gold-200 bg-gold-50 px-4 py-3 text-sm font-semibold text-navy transition hover:bg-gold-100"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call now: {SITE_PHONE_DISPLAY}
            </a>
            <a
              href={`sms:${SITE_PHONE_E164}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zm-5 0H8v2h2V9z" clipRule="evenodd" />
              </svg>
              Text us for a fast quote
            </a>
            <a
              href="#quote"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-navy bg-navy px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-dark"
            >
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
              </svg>
              See what your clean costs
            </a>
          </div>
        </section>

        {/* ── Social proof stats ── */}
        <section className="border-b border-gold-200/40 bg-white py-10" aria-label="Credentials">
          <div className="mx-auto grid w-full max-w-5xl gap-6 px-6 sm:grid-cols-4">
            {[
              { stat: "200+", label: "Cleans completed" },
              { stat: "5.0", label: "Average rating" },
              { stat: "3", label: "Mountain communities" },
              { stat: "Same day", label: "Turnovers available" },
            ].map((item) => (
              <RevealOnScroll key={item.label} className="text-center">
                <p className="font-display text-3xl text-navy sm:text-4xl">
                  {item.stat}
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-slate-500 uppercase">
                  {item.label}
                </p>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20">
          <RevealOnScroll className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
              What we offer
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
              What we clean: homes, deep resets &amp; rental turnovers
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">
              One crew. Three markets. Whether you are maintaining a primary home,
              prepping a luxury listing, or juggling back-to-back guests, we align scope
              to your property—then confirm pricing before we ever cross the threshold.
            </p>
          </RevealOnScroll>
          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1200}
                    height={800}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="aspect-3/2 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  {service.badge ? (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-3 py-1.5 text-xs font-bold tracking-wide text-white shadow-lg backdrop-blur-sm">
                      <svg className="h-3.5 w-3.5 text-gold" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {service.badge}
                    </span>
                  ) : null}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.description}
                    {service.href === "/services/airbnb-cleaning" ? (
                      <>
                        {" "}
                        <Link
                          href="/services/vacation-rental-cleaning"
                          className="font-medium text-navy underline-offset-2 hover:underline"
                        >
                          Vacation rental cleaning program
                        </Link>{" "}
                        for full STR program details.
                      </>
                    ) : null}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Link
                      href={service.href}
                      className="inline-block rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                    >
                      {service.cta}
                    </Link>
                    <a
                      href="#quote"
                      className="text-xs font-semibold text-gold-dark underline-offset-2 transition hover:text-gold hover:underline"
                    >
                      See what it costs →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="areas"
          aria-labelledby="areas-heading"
          className="border-y border-slate-200 bg-white py-16 sm:py-20"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <RevealOnScroll className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
                Local service areas
              </p>
              <h2
                id="areas-heading"
                className="mt-3 font-display text-3xl tracking-tight text-navy sm:text-4xl"
              >
                Local landing pages: Franklin, Highlands &amp; Cashiers
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Each market behaves differently—Franklin’s year-round neighbors,
                Highlands’ luxury STR guests, Cashiers’ lake-weekend rush. Read the
                page that matches your property, then{" "}
                <a href="#quote" className="font-medium text-navy hover:underline">
                  see what your clean costs
                </a>
                .
              </p>
            </RevealOnScroll>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <RevealOnScroll className="rounded-2xl border border-slate-200 bg-slate-50 p-6" as="article">
                <h3 className="text-lg font-semibold text-slate-900">
                  <Link href="/locations/franklin" className="hover:text-navy">
                    Franklin NC cleaning services
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Macon County living means mud, pollen, and guests rotating through on
                  the way to trailheads. We focus on dependable{" "}
                  <strong className="font-medium text-slate-800">
                    house cleaning Franklin NC
                  </strong>{" "}
                  families notice—plus rental support when your cabin is booked solid.
                </p>
                <Link
                  href="/locations/franklin"
                  className="mt-4 inline-block text-sm font-semibold text-navy hover:underline"
                >
                  Franklin cleaning services &amp; rentals →
                </Link>
              </RevealOnScroll>
              <RevealOnScroll delay={100} className="rounded-2xl border border-slate-200 bg-slate-50 p-6" as="article">
                <h3 className="text-lg font-semibold text-slate-900">
                  <Link href="/locations/highlands" className="hover:text-navy">
                    Highlands NC Airbnb cleaning
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Plateau tourism rewards hosts who never fumble a turnover. Our{" "}
                  <strong className="font-medium text-slate-800">
                    Airbnb cleaning in Highlands, NC
                  </strong>{" "}
                  aligns with real guest departures—same-day turnover cleaning when the
                  schedule allows—so reviews stay glowing.
                </p>
                <Link
                  href="/locations/highlands"
                  className="mt-4 inline-block text-sm font-semibold text-navy hover:underline"
                >
                  Highlands Airbnb &amp; STR cleaning →
                </Link>
              </RevealOnScroll>
              <RevealOnScroll delay={200} className="rounded-2xl border border-slate-200 bg-slate-50 p-6" as="article">
                <h3 className="text-lg font-semibold text-slate-900">
                  <Link href="/locations/cashiers" className="hover:text-navy">
                    Cashiers NC vacation rental cleaning
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Lake weekends turn kitchens, baths, and outdoor living areas into
                  high-traffic zones. We specialize in{" "}
                  <strong className="font-medium text-slate-800">
                    vacation rental cleaning in Cashiers, NC
                  </strong>{" "}
                  —including Glenville-area homes—so the next guests see crisp beds, not
                  last week’s sand.
                </p>
                <Link
                  href="/locations/cashiers"
                  className="mt-4 inline-block text-sm font-semibold text-navy hover:underline"
                >
                  Cashiers vacation rental cleaning →
                </Link>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        <section
          id="why-us"
          aria-labelledby="why-heading"
          className="bg-navy-950 py-20 text-white"
        >
          <div className="mx-auto w-full max-w-5xl px-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-xl sm:px-10">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold/90 uppercase">
                Why book {BUSINESS_NAME}
              </p>
              <h2
                id="why-heading"
                className="mt-3 font-display text-3xl tracking-tight sm:text-4xl"
              >
                Why hosts &amp; homeowners choose us
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-200 sm:text-base">
                You’re not hiring “a cleaner.” You’re hiring reliability: people who
                understand mountain homes, tight turnover windows, and the fact that
                your reputation (or your lease deposit) is on the line.
              </p>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Built for STR &amp; Airbnb reality
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Checklists, laundry timing, last-minute guest changes—we’ve seen it.
                    Ask about{" "}
                    <strong className="text-white">same-day turnover cleaning</strong>{" "}
                    when your gap is tight but doable.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Quoting that respects your time
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Start with an instant online estimate, then get written scope before
                    we clean. No surprise add-ons that weren’t discussed.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Supplies &amp; professional standards
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    We arrive equipped for mountain mess—pollen, mud, ash, humidity. Tell
                    us if you need specific products for finishes or sensitivities.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Western NC routing you can plan around
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    Serving Franklin, Highlands, and Cashiers means we’re not guessing
                    about mountain roads or realistic drive times—we bake that into your
                    appointment plan.
                  </p>
                </div>
              </div>
              <div className="mt-10">
                <a
                  href="#quote"
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-8 py-3 text-sm font-bold text-navy-950 shadow-lg shadow-navy/20 transition hover:bg-gold-light"
                >
                  See what your clean costs
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20">
          <RevealOnScroll className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">
              Simple Booking in 3 Steps
            </h2>
          </RevealOnScroll>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-navy uppercase">
                Step 1
              </p>
              <h3 className="mt-2 text-lg font-semibold">Tell us about your property</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Share size, cleaning type, and your preferred schedule.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-navy uppercase">
                Step 2
              </p>
              <h3 className="mt-2 text-lg font-semibold">Get a clear quote fast</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We confirm scope, timing, and pricing before your appointment.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-navy uppercase">
                Step 3
              </p>
              <h3 className="mt-2 text-lg font-semibold">Enjoy a guest-ready clean</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We arrive on time and leave your space spotless and refreshed.
              </p>
            </article>
          </div>
        </section>

        <section
          id="testimonials"
          className="mx-auto w-full max-w-6xl px-6 py-20"
          aria-labelledby="testimonials-heading"
        >
          <h2
            id="testimonials-heading"
            className="text-center font-display text-3xl tracking-tight sm:text-4xl"
          >
            What homeowners &amp; rental hosts say
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-6 text-slate-600">
            Real words from the hosts and homeowners we clean for.{" "}
            <a href="#quote" className="font-semibold text-navy hover:underline">
              See what your clean costs
            </a>{" "}
            and join them.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  &quot;{item.quote}&quot;
                </p>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-500">{item.context}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="live-reviews"
          className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20"
          aria-label="Verified customer reviews"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
                Reviews
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-navy sm:text-4xl">
                What clients say about us
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                Recent ratings and feedback from homeowners and rental hosts.
              </p>
            </div>
            <div className="mt-10 min-h-[400px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <ReviewWidgetSection />
            </div>
          </div>
        </section>

        <section
          id="guides"
          className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
              Growth-ready pages
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
              Service &amp; area guides
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Local landing pages help Google match you with Franklin, Highlands,
              and Cashiers searches—plus service pages for STR and Airbnb intent.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">By area</h3>
              <ul className="mt-4 space-y-2">
                {LOCATION_CITIES.map((c) => (
                  <li key={c}>
                    <Link
                      href={`/locations/${c}`}
                      className="text-navy hover:underline"
                    >
                      Cleaning in {LOCATIONS[c].name}, NC
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">By service</h3>
              <ul className="mt-4 space-y-2">
                {SERVICE_SLUGS.map((s) => (
                  <li key={s}>
                    <Link
                      href={`/services/${s}`}
                      className="capitalize text-navy hover:underline"
                    >
                      {SERVICES[s].h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:col-span-2">
              <h3 className="text-lg font-semibold text-slate-900">
                Cleaning tips &amp; STR guides (blog)
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Long-form guides for turnovers, seasonal deep cleans, and local
                keywords—built to grow with your content calendar.
              </p>
              <Link
                href="/blog"
                className="mt-4 inline-block text-sm font-semibold text-navy hover:underline"
              >
                Visit the blog
              </Link>
            </div>
          </div>
        </section>

        <FaqSection />

        <QuoteForm />

        <section id="contact" className="border-y border-slate-200 bg-white py-20">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <h3 className="text-2xl font-bold">
                Serving the Franklin, Highlands and Cashiers Community
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                We proudly serve surrounding areas with dependable, high-quality
                home and vacation rental cleaning services.
              </p>
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
                <iframe
                  src="https://www.google.com/maps?q=First+Class+Cleaners+LLC+Franklin+NC&output=embed"
                  width="100%"
                  height="360"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="eager"
                  title="First Class Cleaners service area map"
                  className="block w-full"
                />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Trouble viewing the map? Use the Google Maps link below.
              </p>
              <a
                href="https://maps.google.com/?q=First%20Class%20Cleaners%20LLC%20Franklin%20NC"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-navy hover:underline"
              >
                Open map in Google Maps
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8">
              <h3 className="text-2xl font-bold">Schedule a Free Consultation</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Call, text, or email us to reserve your cleaning date.
              </p>
              <div className="mt-6 space-y-3 text-sm">
                <p>
                  <span className="font-semibold">Phone:</span>{" "}
                  <a
                    href={`tel:${SITE_PHONE_E164}`}
                    className="text-navy hover:underline"
                  >
                    {SITE_PHONE_DISPLAY}
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href={`mailto:${SITE_EMAIL}`}
                    className="text-navy hover:underline"
                  >
                    {SITE_EMAIL}
                  </a>
                </p>
                <address className="not-italic text-slate-600">
                  <span className="font-semibold text-slate-900">Service-area HQ: </span>
                  {BUSINESS_NAME}
                  <br />
                  {BUSINESS_ADDRESS_LOCALITY}, {BUSINESS_ADDRESS_REGION}
                </address>
                <p>
                  <span className="font-semibold">Hours:</span> Mon - Sat, 8:00 AM
                  - 6:00 PM
                </p>
              </div>
              <a
                href="#quote"
                className="mt-6 inline-block min-h-11 rounded-full bg-navy px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-navy-dark"
              >
                See what your clean costs
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
