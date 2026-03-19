"use client";

import { useEffect, useState } from "react";

export function ScrollCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-20 right-4 z-30 transition-all duration-300 md:bottom-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href="#quote"
        className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-navy-950 shadow-xl shadow-gold/25 ring-2 ring-gold-200/50 transition hover:bg-gold-light hover:shadow-2xl"
      >
        <svg
          className="h-4 w-4 transition group-hover:scale-110"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z"
            clipRule="evenodd"
          />
        </svg>
        Check my price
      </a>
    </div>
  );
}
