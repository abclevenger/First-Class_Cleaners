import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  BLOG_SLUGS,
  getBlogPostBySlug,
  isBlogSlug,
} from "@/lib/blog/posts";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isBlogSlug(slug)) return { title: "Article" };
  const post = getBlogPostBySlug(slug)!;
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
    keywords: post.keywords,
    ogType: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  if (!isBlogSlug(slug)) notFound();
  const post = getBlogPostBySlug(slug)!;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    author: {
      "@type": "Organization",
      name: "First Class Cleaners",
    },
    publisher: {
      "@type": "Organization",
      name: "First Class Cleaners",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`,
    },
  };

  return (
    <main id="main" className="bg-slate-50 pb-24 text-slate-900 md:pb-0">
      <JsonLd data={articleJsonLd} />
      <article className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <Breadcrumbs
            items={[
              { label: "Blog", href: "/blog" },
              { label: post.title },
            ]}
          />
          <p className="mt-4 text-xs font-semibold tracking-widest text-navy uppercase">
            {new Date(post.published).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            {post.description}
          </p>
        </div>
      </article>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="prose prose-slate max-w-none">
          {post.body.map((paragraph, index) => (
            <p
              key={`${slug}-p-${index}`}
              className="mb-6 text-base leading-7 text-slate-700"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">Related on this site</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/services/vacation-rental-cleaning" className="text-navy hover:underline">
                Short-term rental &amp; vacation rental cleaning
              </Link>
            </li>
            <li>
              <Link href="/services/airbnb-cleaning" className="text-navy hover:underline">
                Airbnb cleaning in Western NC
              </Link>
            </li>
            <li>
              <Link href="/locations/highlands" className="text-navy hover:underline">
                House &amp; STR cleaning in Highlands, NC
              </Link>
            </li>
            <li>
              <Link href="/locations/cashiers" className="text-navy hover:underline">
                Airbnb cleaning near Cashiers, NC
              </Link>
            </li>
            <li>
              <Link href="/locations/franklin" className="text-navy hover:underline">
                House cleaning in Franklin, NC
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
