"use client";

import Link from "next/link";
import { SITE_PHONE_E164 } from "@/lib/site";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-200 bg-white/95 px-2 py-2 backdrop-blur-md md:hidden"
      style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}
      role="navigation"
      aria-label="Quick actions"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-center gap-2">
        <a
          href={`tel:${SITE_PHONE_E164}`}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-navy px-2 text-center text-xs font-semibold text-white"
        >
          Call
        </a>
        <a
          href={`sms:${SITE_PHONE_E164}`}
          className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-gold-200 bg-gold-50 px-2 text-center text-xs font-semibold text-navy"
        >
          Text
        </a>
        <Link
          href="/#quote"
          className="flex min-h-11 flex-[1.15] items-center justify-center rounded-xl bg-gold px-2 text-center text-xs font-semibold text-navy-950"
        >
          Instant quote
        </Link>
      </div>
    </div>
  );
}
