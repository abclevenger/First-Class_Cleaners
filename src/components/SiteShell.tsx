import Link from "next/link";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SiteHeader } from "@/components/SiteHeader";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only absolute left-4 top-4 z-[100] rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <SiteHeader />
      {children}
      <footer className="bg-slate-800 py-8 text-slate-200 md:py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 pb-2 text-sm sm:flex-row md:pb-0">
          <p>© {new Date().getFullYear()} First Class Cleaners. All rights reserved.</p>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2" aria-label="Footer">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <Link href="/locations" className="hover:text-white">
              Areas
            </Link>
            <Link href="/#faq" className="hover:text-white">
              FAQ
            </Link>
            <Link href="/#quote" className="hover:text-white">
              Quote
            </Link>
            <Link href="/locations/franklin" className="hover:text-white">
              Franklin
            </Link>
            <Link href="/locations/highlands" className="hover:text-white">
              Highlands
            </Link>
            <Link href="/locations/cashiers" className="hover:text-white">
              Cashiers
            </Link>
          </nav>
          <p>Franklin, NC</p>
        </div>
      </footer>
      <MobileActionBar />
    </>
  );
}
