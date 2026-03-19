"use client";

import Link from "next/link";

/**
 * Sticky quick actions on small screens — keeps call, text, and quote one tap away.
 */
export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-center gap-2">
        <a
          href="tel:+17045949977"
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-emerald-700 px-2 text-center text-xs font-semibold text-white"
        >
          Call
        </a>
        <a
          href="sms:+17045949977"
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-2 text-center text-xs font-semibold text-slate-800"
        >
          Text
        </a>
        <Link
          href="/#quote"
          className="flex min-h-11 flex-[1.15] items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 px-2 text-center text-xs font-semibold text-emerald-900"
        >
          Quote
        </Link>
      </div>
    </div>
  );
}
