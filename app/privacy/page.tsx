import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const description = `Learn how ${SITE_NAME} handles student account data, delivery addresses and privacy`;

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: `Privacy Policy — ${SITE_NAME}`, description, url: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`At ${SITE_NAME}, student privacy and data security are our top priorities. This page explains how campus account, order and location details are handled to keep deliveries safe.`}
    >
      <LegalSection n={1} title="Information we collect">
        We collect basic contact details (name, and phone number for delivery coordination), hostel or campus drop
        locations, and past order history to make re-ordering quicker.
      </LegalSection>
      <LegalSection n={2} title="How we use information">
        Your data is only used to route meals from partner canteens to your hostel or campus drop zone, process
        transactions securely through verified payment gateways, and send live order updates.
      </LegalSection>
      <LegalSection n={3} title="Payment security">
        {SITE_NAME} does not store sensitive debit card or UPI PIN information. All transactions are encrypted and
        processed through RBI-authorised payment providers.
      </LegalSection>
      <LegalSection n={4} title="Contact and enquiries">
        For privacy requests or account data deletion, reach our campus team at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-primary">
          {CONTACT_EMAIL}
        </a>
        .
      </LegalSection>
      <p className="text-sm text-muted">Last updated: campus academic session {new Date().getFullYear()}</p>
    </LegalPage>
  );
}
