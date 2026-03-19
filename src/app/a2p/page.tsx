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
  title: "SMS & A2P Messaging Policy",
  description: `How ${BUSINESS_NAME} uses SMS/text messages, opt-in, opt-out (STOP), and A2P compliance for customer communications.`,
  path: "/a2p",
  keywords: [
    "A2P 10DLC",
    "SMS terms",
    "text message consent",
    "STOP opt out",
    BUSINESS_NAME,
  ],
  ogType: "website",
});

export default function A2pPage() {
  return (
    <LegalLayout title="SMS & A2P Messaging Policy" lastUpdated={LEGAL_LAST_UPDATED}>
      <p className="text-sm leading-7 text-slate-700">
        This page describes how {BUSINESS_NAME} uses SMS/text messaging in line
        with carrier and A2P (Application-to-Person) expectations. It
        supplements our{" "}
        <Link href="/privacy" className="font-medium text-navy hover:underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="font-medium text-navy hover:underline">
          Terms of Service
        </Link>
        .
      </p>

      <LegalSection id="program" title="1. Program description">
        <p>
          When you provide your mobile number and agree to receive texts—or when
          you initiate a text conversation with us—we may send SMS or MMS
          messages related to {BUSINESS_NAME} services, such as:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Quote follow-ups, scheduling, and appointment reminders</li>
          <li>Service-day communication (access, timing, completion notices)</li>
          <li>Account or transactional messages tied to your request</li>
        </ul>
        <p>
          We do not use SMS as a substitute for emergency services. For urgent
          safety issues, call 911.
        </p>
      </LegalSection>

      <LegalSection id="opt-in" title="2. Consent (opt-in)">
        <p>
          By giving us your mobile number on {SITE_URL}, through a lead form or
          chat, or by texting us first at{" "}
          <a href={`tel:${SITE_PHONE_E164}`} className="font-medium text-navy hover:underline">
            {SITE_PHONE_DISPLAY}
          </a>
          , you confirm that you are the owner or authorized user of the number
          and that you agree to receive text messages from {BUSINESS_NAME} at
          that number. Consent is not a condition of purchasing services where
          prohibited by law.
        </p>
      </LegalSection>

      <LegalSection id="frequency" title="3. Message frequency & rates">
        <p>
          Message frequency varies based on your requests and active jobs.{" "}
          <strong>Carriers are not liable for delayed or undelivered messages.</strong>{" "}
          Message and data rates may apply—check your mobile plan with your
          carrier.
        </p>
      </LegalSection>

      <LegalSection id="opt-out" title="4. Opt-out & help">
        <p>
          <strong>STOP:</strong> Reply STOP to any marketing or non-essential
          message to opt out of further promotional texts (where applicable). You
          may still receive a final confirmation.{" "}
          <strong>HELP:</strong> Reply HELP for assistance or email{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-navy hover:underline">
            {SITE_EMAIL}
          </a>
          .
        </p>
        <p className="text-slate-600">
          For purely transactional messages tied to an existing agreement, some
          carrier rules may differ; contact us if you believe you received text in
          error.
        </p>
      </LegalSection>

      <LegalSection id="data" title="5. How we use mobile numbers">
        <p>
          We use your number to deliver the messages you expect and as described
          in our Privacy Policy. We do not sell your phone number. We may use
          vetted providers to transmit SMS on our behalf under written terms.
        </p>
      </LegalSection>

      <LegalSection id="contact-a2p" title="6. Contact">
        <p>
          {BUSINESS_NAME} — SMS program questions:{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-medium text-navy hover:underline">
            {SITE_EMAIL}
          </a>
          {" · "}
          <a href={`tel:${SITE_PHONE_E164}`} className="font-medium text-navy hover:underline">
            {SITE_PHONE_DISPLAY}
          </a>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
