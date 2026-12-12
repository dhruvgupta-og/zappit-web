import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/LegalPage";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

const description = `Terms and conditions for ordering food from campus canteens and deliveries through the ${SITE_NAME} app`;

export const metadata: Metadata = {
  title: `Terms & Conditions — ${SITE_NAME}`,
  description,
  alternates: { canonical: "/terms" },
  openGraph: { title: `Terms & Conditions — ${SITE_NAME}`, description, url: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`Welcome to ${SITE_NAME}. By downloading or using the ${SITE_NAME} app and web service, you agree to these campus terms of service.`}
    >
      <LegalSection n={1} title="Campus service scope">
        {SITE_NAME} coordinates food orders between registered campus outlets and canteens and the students, staff
        and campus visitors within designated delivery zones.
      </LegalSection>
      <LegalSection n={2} title="Orders and delivery drop spots">
        Deliveries are dispatched to designated hostel gates, academic blocks or campus hangout spots. Please collect
        your order when you get the rider arrival notification, so your food does not go cold.
      </LegalSection>
      <LegalSection n={3} title="Payments and pricing">
        Menu prices are set by individual campus outlet partners. Payments are settled upfront through UPI, card or
        wallet.
      </LegalSection>
      <LegalSection n={4} title="Support and disputes">
        For delayed orders, wrong items or other help, reach out through the in-app help desk or email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-primary">
          {CONTACT_EMAIL}
        </a>
        .
      </LegalSection>
      <p className="text-sm text-muted">Last updated: campus academic session {new Date().getFullYear()}</p>
    </LegalPage>
  );
}
