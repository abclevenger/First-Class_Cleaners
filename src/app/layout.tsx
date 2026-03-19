import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@/components/Analytics";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.firstclasscleanersnc.com"),
  title: {
    default: "First Class Cleaners | Short Term Rental Cleaning",
    template: "%s | First Class Cleaners",
  },
  description:
    "First Class Cleaners provides premium home and short term rental cleaning in Franklin, Highlands, and Cashiers, NC.",
  keywords: [
    "short term rental cleaning",
    "vacation rental cleaning",
    "airbnb cleaning service",
    "home cleaning franklin nc",
    "house cleaning highlands nc",
    "cleaning service cashiers nc",
    "deep cleaning service",
    "first class cleaners",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "First Class Cleaners | Short Term Rental Cleaning",
    description:
      "Reliable home and vacation rental cleaning services in Franklin, Highlands, and Cashiers, NC.",
    url: "/",
    siteName: "First Class Cleaners",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 800,
        alt: "North Carolina mountain cabin cleaned by First Class Cleaners",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "First Class Cleaners",
    description:
      "Premium home and short term rental cleaning in Franklin, Highlands, and Cashiers, NC.",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
    ],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteShell>{children}</SiteShell>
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
