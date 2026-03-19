import type { Metadata } from "next";
import {
  BUSINESS_NAME,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  type OgImageConfig,
} from "@/lib/site";

export type BuildPageMetadataInput = {
  /** Page title (layout template adds ` | First Class Cleaners` when configured). */
  title: string;
  description: string;
  /** Path starting with `/` (e.g. `/locations/franklin`). */
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: OgImageConfig;
  twitterCard?: "summary_large_image" | "summary";
  /**
   * Set false to omit canonical (rare); default absolute URL from SITE_URL + path.
   */
  canonical?: boolean;
};

function absoluteUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

/**
 * Reusable Next.js Metadata for App Router pages (title, description, canonical,
 * Open Graph, Twitter, optional keywords).
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogType = "website",
  ogImage = DEFAULT_OG_IMAGE,
  twitterCard = "summary_large_image",
  canonical = true,
}: BuildPageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: ogImage.url,
    width: ogImage.width,
    height: ogImage.height,
    alt: ogImage.alt,
  };

  return {
    title,
    description,
    keywords,
    ...(canonical ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: BUSINESS_NAME,
      locale: "en_US",
      type: ogType,
      images: [image],
    },
    twitter: {
      card: twitterCard,
      title,
      description,
      images: [image.url],
    },
  };
}
