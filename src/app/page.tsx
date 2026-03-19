import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { QuoteForm } from "@/components/QuoteForm";
import { ReviewWidgetSection } from "@/components/ReviewWidgetSection";
import { LOCATION_CITIES, LOCATIONS } from "@/lib/growth/locations";
import { SERVICE_SLUGS, SERVICES } from "@/lib/growth/services";

export default function Home() {
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "First Class Cleaners",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
    telephone: "+1-704-594-9977",
    email: "info@firstclasscleaners.com",
    url: "https://www.firstclasscleanersnc.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Franklin",
      addressRegion: "NC",
      addressCountry: "US",
    },
    areaServed: ["Franklin, NC", "Highlands, NC", "Cashiers, NC"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    services: [
      "Home cleaning",
      "Deep cleaning",
      "Short term rental cleaning",
      "Vacation rental turnover cleaning",
    ],
  };

  const services = [
    {
      title: "Home Cleaning",
      description:
        "Routine, one-time, and custom home cleans with careful attention to kitchens, bathrooms, and living spaces.",
      image:
        "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Deep Cleaning",
      description:
        "A full reset clean for homes that need extra detail, including baseboards, edges, and hard-to-reach areas.",
      image:
        "https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Short Term Rental",
      description:
        "Fast and reliable turnover cleaning for vacation rentals with linen resets, restocking, and guest-ready checks.",
      image:
        "https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  const testimonials = [
    {
      name: "Ashley Clevenger",
      quote:
        "The team is always on time, professional, and detailed. Our home feels spotless every visit.",
    },
    {
      name: "Alicia Cohen",
      quote:
        "Our short-term rental stays booked because every turnover is flawless and guest-ready.",
    },
    {
      name: "Charlie Myers",
      quote:
        "Excellent communication and great quality work. Highly recommend First Class Cleaners.",
    },
  ];

  const quickStats = [
    "Locally owned in Western North Carolina",
    "Short-term rental turnover specialists",
    "Insured, dependable, and detail-focused",
  ];

  return (
    <div id="top" className="bg-slate-50 pb-24 text-slate-900 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <main id="main">
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,#153f37_0%,#245e52_45%,#89a39a_100%)]" />
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-24 md:grid-cols-2 md:items-center">
            <div className="text-white">
              <p className="mb-4 inline-block rounded-full border border-white/30 px-3 py-1 text-xs tracking-widest text-white/90 uppercase">
                Franklin, Highlands, and Cashiers
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Premium Short Term Rental and Home Cleaning
              </h1>
              <p className="mt-5 max-w-xl text-base text-white/90 sm:text-lg">
                First Class Cleaners provides reliable, detail-focused cleaning
                services for homeowners and vacation rental hosts. Keep every
                property spotless, welcoming, and guest-ready.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#quote"
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-slate-100"
                >
                  Get your free estimate
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Services
                </a>
              </div>
              <div className="mt-8 grid gap-2 text-sm text-white/90 sm:grid-cols-2">
                {quickStats.map((item) => (
                  <p key={item} className="rounded-lg bg-white/10 px-3 py-2">
                    {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/30 bg-white/10 p-4 shadow-2xl backdrop-blur-sm">
              <Image
                src="/hero-cabin-nc.png"
                alt="North Carolina riverside A-frame cabin exterior"
                width={1200}
                height={800}
                className="h-[360px] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid w-full max-w-6xl gap-3 px-6 py-6 sm:grid-cols-3">
            <a
              href="tel:+17045949977"
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Call Now: (704) 594-9977
            </a>
            <a
              href="sms:+17045949977"
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Text for Fast Quote
            </a>
            <a
              href="#quote"
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Online quote form
            </a>
          </div>
        </section>

        <section id="services" className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              What we offer
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              See our full list of cleaning services
            </h2>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <Image
                  src={service.image}
                  alt={`${service.title} for mountain cabin and vacation rental properties in North Carolina`}
                  width={1200}
                  height={800}
                  className="h-48 w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {service.description}
                  </p>
                  <a
                    href="#quote"
                    className="mt-5 inline-block rounded-full bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-900"
                  >
                    Request a quote
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="why-us" className="bg-slate-900 py-20 text-white">
          <div className="mx-auto w-full max-w-4xl rounded-3xl border border-white/10 bg-white/5 px-6 py-12 shadow-xl">
            <h2 className="text-3xl font-extrabold tracking-tight">
              Keeping Your Home Together
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
              We take pride in delivering top-notch cleaning services using
              safe, professional-grade products. Whether you need recurring
              cleaning or quick turnovers between guests, our team is trained to
              keep every room polished and ready.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
              <li>• Cleaning supplies included</li>
              <li>• Kitchens, counters, and appliance exteriors</li>
              <li>• Bathroom detail cleaning and fresh linens</li>
              <li>• Guest-ready short term rental turnovers</li>
            </ul>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Simple Booking in 3 Steps
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-emerald-700 uppercase">
                Step 1
              </p>
              <h3 className="mt-2 text-lg font-semibold">Tell us about your property</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Share size, cleaning type, and your preferred schedule.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-emerald-700 uppercase">
                Step 2
              </p>
              <h3 className="mt-2 text-lg font-semibold">Get a clear quote fast</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We confirm scope, timing, and pricing before your appointment.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-xs font-bold tracking-[0.2em] text-emerald-700 uppercase">
                Step 3
              </p>
              <h3 className="mt-2 text-lg font-semibold">Enjoy a guest-ready clean</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We arrive on time and leave your space spotless and refreshed.
              </p>
            </article>
          </div>
        </section>

        <section id="testimonials" className="mx-auto w-full max-w-6xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            Testimonials
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-sm leading-7 text-slate-600">&quot;{item.quote}&quot;</p>
                <p className="mt-5 text-sm font-semibold text-slate-900">
                  {item.name}
                </p>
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
              <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
                Reviews
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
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
            <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
              Growth-ready pages
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Service & area guides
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
                      className="text-emerald-800 hover:underline"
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
                      className="capitalize text-emerald-800 hover:underline"
                    >
                      {SERVICES[s].h1}
                    </Link>
                  </li>
                ))}
              </ul>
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
                className="mt-3 inline-block text-sm font-medium text-emerald-700 hover:underline"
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
                  <a href="tel:+17045949977" className="text-emerald-700 hover:underline">
                    (704) 594-9977
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  <a
                    href="mailto:info@firstclasscleaners.com"
                    className="text-emerald-700 hover:underline"
                  >
                    info@firstclasscleaners.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold">Hours:</span> Mon - Sat, 8:00 AM
                  - 6:00 PM
                </p>
              </div>
              <a
                href="#quote"
                className="mt-6 inline-block min-h-11 rounded-full bg-emerald-700 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                Get a quote online
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
