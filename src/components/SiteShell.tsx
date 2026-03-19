import Link from "next/link";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SiteHeader } from "@/components/SiteHeader";
import {
  BUSINESS_ADDRESS_LOCALITY,
  BUSINESS_ADDRESS_REGION,
  BUSINESS_NAME,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_E164,
} from "@/lib/site";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only absolute left-4 top-4 z-[100] rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <SiteHeader />
      {children}
      <footer className="bg-navy-dark py-10 text-slate-200 md:py-10">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-dark">
                <svg className="h-3.5 w-3.5 text-white" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="text-sm font-bold tracking-tight text-white">
                First Class <span className="text-gold">Cleaners</span>
              </span>
            </div>
            <address className="mt-4 not-italic text-sm leading-6 text-slate-300">
              <span className="block text-slate-400">
                {BUSINESS_ADDRESS_LOCALITY}, {BUSINESS_ADDRESS_REGION}
              </span>
              <a
                href={`tel:${SITE_PHONE_E164}`}
                className="mt-2 inline-block text-gold hover:text-gold-light"
              >
                {SITE_PHONE_DISPLAY}
              </a>
              <br />
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="inline-block text-gold hover:text-gold-light"
              >
                {SITE_EMAIL}
              </a>
            </address>
            <p className="mt-4 text-xs text-slate-500">
              © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
            </p>
          </div>
          <nav
            className="flex flex-col gap-2 text-sm sm:items-end"
            aria-label="Footer"
          >
            <Link href="/" className="text-slate-300 hover:text-gold-light">
              Home
            </Link>
            <Link href="/locations" className="text-slate-300 hover:text-gold-light">
              Service areas
            </Link>
            <Link href="/commercial-cleaning" className="text-slate-300 hover:text-gold-light">
              Commercial cleaning
            </Link>
            <Link href="/blog" className="text-slate-300 hover:text-gold-light">
              Blog
            </Link>
            <Link href="/#faq" className="text-slate-300 hover:text-gold-light">
              FAQ
            </Link>
            <Link href="/#quote" className="text-slate-300 hover:text-gold-light">
              Instant quote
            </Link>
            <Link href="/locations/franklin" className="text-slate-300 hover:text-gold-light">
              House cleaning — Franklin
            </Link>
            <Link href="/locations/highlands" className="text-slate-300 hover:text-gold-light">
              STR cleaning — Highlands
            </Link>
            <Link href="/locations/cashiers" className="text-slate-300 hover:text-gold-light">
              Airbnb cleaning — Cashiers
            </Link>
          </nav>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-white/10 px-6 pt-6">
          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400"
            aria-label="Legal"
          >
            <Link href="/terms" className="hover:text-gold-light">
              Terms of Service
            </Link>
            <Link href="/privacy" className="hover:text-gold-light">
              Privacy Policy
            </Link>
            <Link href="/accessibility" className="hover:text-gold-light">
              Accessibility
            </Link>
            <Link href="/a2p" className="hover:text-gold-light">
              SMS &amp; A2P
            </Link>
          </nav>
        </div>
      </footer>
      <MobileActionBar />
    </>
  );
}
