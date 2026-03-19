import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout, LegalSection } from "@/components/LegalLayout";
import { LEGAL_LAST_UPDATED } from "@/lib/legal/last-updated";
import { buildPageMetadata } from "@/lib/seo/build-metadata";
import {
  BUSINESS_NAME,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_E164,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `How ${BUSINESS_NAME} collects, uses, and protects information when you use our website, quote form, or services.`,
  path: "/privacy",
  keywords: ["privacy policy", "data protection", BUSINESS_NAME],
  ogType: "website",
});

export default function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated={LEGAL_LAST_UPDATED}
      lead={`This policy explains how ${BUSINESS_NAME} (“we,” “us”) handles information when you visit ${SITE_URL}, use our quote tools, or communicate with us.`}
    >
      <LegalSection id="collect" title="1. Information we collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Contact & quote details:</strong> name, email, phone, service
            area, property details, and other information you submit through forms
            or chat.
          </li>
          <li>
            <strong>Communications:</strong> messages you send by email, SMS,
            phone, or embedded widgets (e.g., scheduling or CRM tools).
          </li>
          <li>
            <strong>Technical data:</strong> IP address, device/browser type,
            pages viewed, and approximate location derived from IP—often
            collected automatically via analytics or hosting.
          </li>
          <li>
            <strong>Property photos:</strong> if you upload images with a quote
            request, we use them only to scope work and communicate with our team,
            subject to our retention practices.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="use" title="2. How we use information">
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to quote requests and schedule or perform services.</li>
          <li>Send transactional messages (confirmations, scheduling updates).</li>
          <li>Improve our website, marketing (where permitted), and customer support.</li>
          <li>Comply with law, prevent fraud, and protect our rights.</li>
        </ul>
      </LegalSection>

      <LegalSection id="sharing" title="3. Sharing">
        <p>
          We may share information with service providers who help us operate
          (e.g., hosting, email/SMS delivery, CRM, analytics) under contractual
          safeguards. We may disclose information if required by law or to
          protect safety and rights. We do not sell your personal information for
          money.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="4. Cookies & analytics">
        <p>
          We may use cookies and similar technologies for essential site
          function, performance, and analytics (for example, Google Analytics if
          enabled). You can control cookies through your browser settings where
          supported.
        </p>
      </LegalSection>

      <LegalSection id="retention" title="5. Retention">
        <p>
          We keep information only as long as needed for the purposes above,
          unless a longer period is required by law or legitimate business needs
          (e.g., accounting, dispute resolution).
        </p>
      </LegalSection>

      <LegalSection id="rights" title="6. Your choices & rights">
        <p>
          Depending on where you live, you may have rights to access, correct, or
          delete certain information, or to opt out of certain processing. Contact
          us to make a request. We may need to verify your identity before
          responding.
        </p>
      </LegalSection>

      <LegalSection id="children" title="7. Children’s privacy">
        <p>
          Our services are not directed to children under 13, and we do not
          knowingly collect their personal information.
        </p>
      </LegalSection>

      <LegalSection id="changes-privacy" title="8. Changes">
        <p>
          We may update this policy from time to time. The revision date appears
          under the page title.
        </p>
      </LegalSection>

      <LegalSection id="contact-privacy" title="9. Contact">
        <p>
          {BUSINESS_NAME} — questions about privacy:{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-navy hover:underline">
            {SITE_EMAIL}
          </a>
          {" · "}
          <a
            href={`tel:${SITE_PHONE_E164}`}
            className="font-medium text-navy hover:underline"
          >
            {SITE_PHONE_DISPLAY}
          </a>
          . Related:{" "}
          <Link href="/terms" className="font-medium text-navy hover:underline">
            Terms of Service
          </Link>
          ,{" "}
          <Link href="/a2p" className="font-medium text-navy hover:underline">
            SMS (A2P) policy
          </Link>
          .
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
