import Link from "next/link";
import { HOMEPAGE_FAQS, faqItemsToJsonLd } from "@/lib/faqs";

export function FaqSection() {
  const jsonLd = faqItemsToJsonLd(HOMEPAGE_FAQS);

  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-emerald-700 uppercase">
            FAQ
          </p>
          <h2 id="faq-heading" className="mt-2 text-3xl font-bold tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Straight answers about areas we serve, booking, estimates, rentals, and
            how we work.
          </p>
        </div>
        <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/50">
          {HOMEPAGE_FAQS.map((item) => (
            <details
              key={item.id}
              className="group border-slate-200 bg-white px-5 py-1 first:rounded-t-2xl last:rounded-b-2xl open:pb-4 open:shadow-sm"
            >
              <summary className="cursor-pointer list-none py-4 font-medium text-slate-900 outline-none marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span className="text-left">{item.question}</span>
                  <span
                    className="mt-0.5 shrink-0 text-emerald-700 transition group-open:rotate-180"
                    aria-hidden
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </span>
              </summary>
              <p className="pb-2 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-slate-600">
          Still have questions?{" "}
          <Link href="/#contact" className="font-semibold text-emerald-700 hover:underline">
            Contact us
          </Link>{" "}
          or{" "}
          <Link href="/#quote" className="font-semibold text-emerald-700 hover:underline">
            get a quote
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
