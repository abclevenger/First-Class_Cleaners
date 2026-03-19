"use client";

import Script from "next/script";

const IFRAME_SRC =
  "https://reputationhub.site/reputation/widgets/review_widget/SV76AdgLnYm6ImWBVrOi";

export function ReputationReviewWidget() {
  return (
    <div className="w-full">
      <Script
        id="reputationhub-review-widget"
        src="https://reputationhub.site/reputation/assets/review-widget.js"
        strategy="lazyOnload"
      />
      <iframe
        className="lc_reviews_widget min-w-full w-full border-0"
        src={IFRAME_SRC}
        title="First Class Cleaners — customer reviews"
        scrolling="no"
        loading="lazy"
      />
    </div>
  );
}
