import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-dark shadow-lg">
        <svg
          className="h-8 w-8 text-white"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </span>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-dark"
        >
          Back to home
        </Link>
        <Link
          href="/#quote"
          className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-light"
        >
          Get a quote
        </Link>
      </div>
    </main>
  );
}
