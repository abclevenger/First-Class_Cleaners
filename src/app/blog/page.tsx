import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getAllBlogPosts } from "@/lib/blog/posts";
import { buildPageMetadata } from "@/lib/seo/build-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Cleaning Tips & STR Guides | First Class Cleaners Blog",
  description:
    "Practical guides for homeowners and hosts: vacation rental turnovers, deep cleaning, and local cleaning insights for Franklin, Highlands, and Cashiers, NC.",
  path: "/blog",
  keywords: [
    "vacation rental cleaning tips",
    "house cleaning advice",
    "short-term rental turnover",
    "Western North Carolina cleaning",
  ],
  ogType: "website",
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <main id="main" className="bg-slate-50 pb-24 text-slate-900 md:pb-0">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <Breadcrumbs items={[{ label: "Blog" }]} />
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Cleaning tips &amp; short-term rental guides
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Fresh, helpful articles for hosts and homeowners in Franklin, Highlands,
            Cashiers, and surrounding Western NC—written to support your next clean or
            turnover.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="space-y-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold tracking-widest text-navy uppercase">
                  {new Date(post.published).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
                <h2 className="mt-2 text-xl font-bold tracking-tight">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-slate-900 hover:text-navy"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-block text-sm font-semibold text-navy hover:underline"
                >
                  Read article
                </Link>
              </article>
            </li>
          ))}
        </ul>

        <section className="mt-12 rounded-2xl border border-gold-200 bg-gold-50/60 p-6">
          <h2 className="text-lg font-semibold text-navy-950">Need a quote?</h2>
          <p className="mt-2 text-sm text-navy/90">
            Book house cleaning, deep cleaning, or short-term rental turnovers across our
            service area.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/#quote"
              className="inline-flex min-h-11 items-center rounded-full bg-navy px-5 py-2 text-sm font-semibold text-white hover:bg-navy-dark"
            >
              Get a quote
            </Link>
            <Link
              href="/locations"
              className="inline-flex min-h-11 items-center rounded-full border border-navy px-5 py-2 text-sm font-semibold text-navy hover:bg-white"
            >
              View service areas
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
