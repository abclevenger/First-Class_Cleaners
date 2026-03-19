/**
 * Injects JSON-LD for schema.org (LocalBusiness, Service, FAQPage, etc.).
 * Safe in Server Components; pass a single object or an array of graph nodes.
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
