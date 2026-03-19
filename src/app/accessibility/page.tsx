import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { LEGAL_LAST_UPDATED } from "@/lib/legal/last-updated";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import { BUSINESS_NAME, SITE_EMAIL, SITE_PHONE_E164, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Accessibility Statement",
  description: `Accessibility commitment and feedback channels for ${BUSINESS_NAME} in Western North Carolina.`,
  path: "/accessibility",
  keywords: ["accessibility", "WCAG", "inclusive design", BUSINESS_NAME],
  ogType: "website",
});

export default function AccessibilityPage() {
  return (
    <LegalLayout
      title="Accessibility Statement"
      lastUpdated={LEGAL_LAST_UPDATED}
      lead={`${BUSINESS_NAME} is committed to making our website easier to use for everyone, including people with disabilities.`}
    >
      <LegalSection id="standards" title="1. Conformance goal">
        <p>
          We aim to conform to the{" "}
          <a
            href="https://www.w3.org/WAI/WCAG22/quickref/"
            className="font-medium text-navy hover:underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Web Content Accessibility Guidelines (WCAG) 2.2
          </a>{" "}
          at Level AA where reasonably achievable. Because web content and tools
          evolve, full conformance at every moment is not guaranteed.
        </p>
      </LegalSection>

      <LegalSection id="measures" title="2. What we do">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Use semantic HTML (headings, landmarks, labels) to support keyboards
            and assistive technologies.
          </li>
          <li>
            Maintain visible focus styles and a “skip to main” link in the site
            chrome.
          </li>
          <li>
            Prefer readable type, sufficient color contrast, and responsive
            layouts for mobile users.
          </li>
          <li>
            Review third-party widgets (chat, maps, review embeds) for known
            accessibility limitations.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="limitations" title="3. Known limitations">
        <p>
          Some third-party content (maps, chat, scheduling/review iframes) may
          not fully meet WCAG. If something blocks you from completing a quote or
          contacting us, please reach out—we’ll help through phone or email.
        </p>
      </LegalSection>

      <LegalSection id="feedback" title="4. Feedback & assistance">
        <p>
          Tell us about barriers you encounter on {SITE_URL} or if you need
          information in an alternative format:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Email:{" "}
            <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-navy hover:underline">
              {SITE_EMAIL}
            </a>
          </li>
          <li>
            Phone:{" "}
            <a href={`tel:${SITE_PHONE_E164}`} className="font-medium text-navy hover:underline">
              Call us
            </a>{" "}
            during published business hours.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="legal-links" title="5. Related policies">
        <p>
          <Link href="/privacy" className="font-medium text-navy hover:underline">
            Privacy Policy
          </Link>
          {" · "}
          <Link href="/terms" className="font-medium text-navy hover:underline">
            Terms of Service
          </Link>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
