import Link from "next/link";
import { BUSINESS_NAME } from "@/lib/site";

type LegalLayoutProps = {
  title: string;
  lastUpdated: string;
  lead?: string;
  children: React.ReactNode;
};

/**
 * Shared layout for Terms, Privacy, Accessibility, A2P, and similar documents.
 */
export function LegalLayout({
  title,
  lastUpdated,
  lead,
  children,
}: LegalLayoutProps) {
  return (
    <main id="main" className="bg-slate-50 pb-28 text-slate-900 md:pb-12">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <nav className="text-sm text-slate-600" aria-label="Breadcrumb">
            <Link href="/" className="text-navy hover:underline">
              Home
            </Link>
            <span className="mx-2 text-slate-400" aria-hidden>
              /
            </span>
            <span className="text-slate-900">{title}</span>
          </nav>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {BUSINESS_NAME} · Last updated {lastUpdated}
          </p>
          {lead ? (
            <p className="mt-4 text-base leading-7 text-slate-600">{lead}</p>
          ) : null}
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="space-y-8 text-sm leading-7 text-slate-700">{children}</div>

        <p className="mt-12 border-t border-slate-200 pt-8 text-xs leading-5 text-slate-500">
          These materials are provided for general information and are not legal
          advice. Consult qualified counsel for your situation.
        </p>
      </article>
    </main>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-heading` : undefined}>
      <h2
        id={id ? `${id}-heading` : undefined}
        className="text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
