import type { Metadata } from "next";
import { DM_Serif_Display, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@/components/Analytics";
import { ScrollCta } from "@/components/ScrollCta";
import { SiteShell } from "@/components/SiteShell";
import {
  BUSINESS_ADDRESS_LOCALITY,
  BUSINESS_ADDRESS_REGION,
  BUSINESS_NAME,
  DEFAULT_OG_IMAGE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS_NAME} | House & Airbnb Cleaning in Western NC`,
    template: `%s | ${BUSINESS_NAME}`,
  },
  description:
    "House cleaning & Airbnb / STR turnovers in Franklin, Highlands & Cashiers, NC. Same-day turnover cleaning when scheduling allows. Get an instant quote online.",
  keywords: [
    "house cleaning Franklin NC",
    "Airbnb cleaning Highlands NC",
    "vacation rental cleaning Cashiers NC",
    "same day turnover cleaning",
    "short-term rental cleaning Western NC",
    "first class cleaners",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${BUSINESS_NAME} | House & Airbnb Cleaning — Franklin, Highlands & Cashiers`,
    description:
      "Fast, reliable home cleaning and rental turnovers across Franklin, Highlands & Cashiers. Instant online quotes + same-day STR turnovers when possible.",
    url: "/",
    siteName: BUSINESS_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE.url,
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BUSINESS_NAME,
    description: `House cleaning & short-term rental cleaning near ${BUSINESS_ADDRESS_LOCALITY}, ${BUSINESS_ADDRESS_REGION}.`,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "home services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dmSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
        <ScrollCta />
        <Analytics />
        <Script
          id="leadconnector-chat-widget"
          src="https://widgets.leadconnectorhq.com/loader.js"
          strategy="lazyOnload"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="69bc64f8cf5a8fe96409aaa2"
        />
      </body>
    </html>
  );
}
