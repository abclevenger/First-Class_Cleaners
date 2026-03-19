export const SITE_URL = "https://www.firstclasscleanersnc.com" as const;

export const BUSINESS_NAME = "First Class Cleaners" as const;

export const SITE_PHONE_DISPLAY = "(704) 594-9977" as const;
export const SITE_PHONE_E164 = "+17045949977" as const;

/** Primary contact email — keep identical in footer, schema, and on-page NAP. */
export const SITE_EMAIL = "info@firstclasscleaners.com" as const;

/**
 * Principal city for NAP consistency (service-area business; align with Google Business Profile).
 */
export const BUSINESS_ADDRESS_LOCALITY = "Franklin" as const;
export const BUSINESS_ADDRESS_REGION = "NC" as const;

export type OgImageConfig = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

/** Default share image (absolute URL for OG/Twitter). */
export const DEFAULT_OG_IMAGE: OgImageConfig = {
  url: `${SITE_URL}/logo-service-area.png`,
  width: 1200,
  height: 630,
  alt: "First Class Cleaners — professional house cleaning and vacation rental turnovers in Franklin, Highlands, and Cashiers, NC",
};
