import type { MetadataRoute } from "next";
import { BLOG_SLUGS } from "@/lib/blog/posts";
import { LOCATION_CITIES } from "@/lib/growth/locations";
import { SERVICE_SLUGS } from "@/lib/growth/services";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/locations`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/commercial-cleaning`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    ...(["/terms", "/privacy", "/accessibility", "/a2p"] as const).map(
      (path) => ({
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.35,
      }),
    ),
  ];

  const blogRoutes: MetadataRoute.Sitemap = BLOG_SLUGS.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  const locationRoutes: MetadataRoute.Sitemap = LOCATION_CITIES.map((city) => ({
    url: `${SITE_URL}/locations/${city}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...blogRoutes, ...locationRoutes, ...serviceRoutes];
}
