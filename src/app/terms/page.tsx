import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { LEGAL_LAST_UPDATED } from "@/lib/legal/last-updated";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { BUSINESS_NAME, SITE_EMAIL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: `Terms and conditions for using ${BUSINESS_NAME} websites, quote tools, and cleaning services. Franklin, Highlands & Cashiers, NC.`,
  path: "/terms",
  keywords: ["terms of service", "terms and conditions", BUSINESS_NAME],
  ogType: "website",
});

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms of Service"
      lastUpdated={LEGAL_LAST_UPDATED}
      lead={`By using the ${BUSINESS_NAME} website (${SITE_URL}) or requesting quotes or services, you agree to these terms.`}
    >
      <LegalSection id="services" title="1. Services & estimates">
        <p>
          {BUSINESS_NAME} provides residential cleaning, short-term rental
          turnover cleaning, and related services as described on our website
          and confirmed through written or electronic estimates. Online or
          preliminary quotes are informational until we confirm scope, timing,
          and pricing with you.
        </p>
      </LegalSection>

      <LegalSection id="booking" title="2. Booking, access & property condition">
        <p>
          You agree to provide safe access instructions (lockbox codes, gate
          information, etc.) and accurate property details. Hazards, aggression,
          or unsafe conditions may result in rescheduling or cancellation. You are
          responsible for securing valuables and notifying us of pets or special
          sensitivities.
        </p>
      </LegalSection>

      <LegalSection id="payment" title="3. Payment & cancellation">
        <p>
          Payment terms, deposits, cancellation windows, and any reschedule fees
          are communicated at or before booking. If no separate agreement exists,
          we follow the policy stated on your confirmation or written quote.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="4. Limitation of liability">
        <p>
          To the fullest extent permitted by law, {BUSINESS_NAME} is not liable
          for indirect, incidental, special, consequential, or punitive
          damages arising from use of our site or services. Our total liability
          for a claim relating to a specific service visit is limited to the fees
          paid for that visit unless otherwise required by applicable law.
        </p>
      </LegalSection>

      <LegalSection id="site" title="5. Website use">
        <p>
          You may not misuse our site (e.g., scraping, attempts to breach
          security, or interference with others’ use). Content on this site is
          owned by {BUSINESS_NAME} or licensors and may not be copied for
          commercial use without permission.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="6. Changes">
        <p>
          We may update these terms from time to time. The “Last updated” date at
          the top reflects the latest revision. Continued use after changes means
          you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="7. Contact">
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-navy hover:underline">
            {SITE_EMAIL}
          </a>
          . See also our{" "}
          <Link href="/privacy" className="font-medium text-navy hover:underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link href="/a2p" className="font-medium text-navy hover:underline">
            SMS (A2P) terms
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
