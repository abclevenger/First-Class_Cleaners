import Link from "next/link";
import { HOMEPAGE_FAQS } from "@/lib/faqs";

/** Visible FAQ; JSON-LD is included in `homepageJsonLdGraph()` on the homepage. */
export function FaqSection() {
  return (
    <section
      id="faq"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.2em] text-navy uppercase">
            FAQ
          </p>
          <h2 id="faq-heading" className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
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
                    className="mt-0.5 shrink-0 text-navy transition group-open:rotate-180"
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
          <Link href="/#contact" className="font-semibold text-navy hover:underline">
            Contact us
          </Link>{" "}
          or{" "}
          <Link href="/#quote" className="font-semibold text-navy hover:underline">
            get an instant quote
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
