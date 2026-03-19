"use client";

import dynamic from "next/dynamic";

const ReputationReviewWidget = dynamic(
  () =>
    import("@/components/ReputationReviewWidget").then((m) => ({
      default: m.ReputationReviewWidget,
    })),
  {
    loading: () => (
      <div className="flex min-h-[320px] items-center justify-center bg-slate-50 text-sm text-slate-500">
        Loading reviews…
      </div>
    ),
    ssr: false,
  },
);

/** Client-only wrapper so the reputation iframe + script don’t block LCP on the server. */
export function ReviewWidgetSection() {
  return <ReputationReviewWidget />;
}
