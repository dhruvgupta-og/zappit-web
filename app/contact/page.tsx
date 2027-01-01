import { EmailLink, LegalList, LegalPage, LegalSection, WhatsAppLink, legalMetadata } from "@/components/LegalPage";
import { BUSINESS_ADDRESS, CONTACT_URL, GRIEVANCE_OFFICER, LEGAL_NAME } from "@/lib/site";

export const metadata = legalMetadata(
  "Contact and Grievances",
  "How to get help with a Zappit order and how to make a formal complaint",
  CONTACT_URL,
);

export default function ContactPage() {
  return (
    <LegalPage
      title="Contact and Grievances"
      intro="For help with an order, WhatsApp is the quickest. In the app, open the order and tap “Get help on WhatsApp”."
    >
      <LegalSection n={1} title="Reach us">
        <LegalList
          items={[
            <WhatsAppLink key="w" />,
            <EmailLink key="e" />,
            ...(LEGAL_NAME ? [`Business name: ${LEGAL_NAME}`] : []),
            ...(BUSINESS_ADDRESS ? [`Address: ${BUSINESS_ADDRESS}`] : []),
          ]}
        />
      </LegalSection>
      <LegalSection n={2} title="What to send">
        <p>
          Your order number, the phone number on your account, and what went wrong. A photo helps if the food is the
          problem. We will never ask for your UPI PIN, card number or a bank OTP.
        </p>
      </LegalSection>
      <LegalSection n={3} title="Make a formal complaint">
        <p>
          If our help didn’t settle it, write to our grievance officer{GRIEVANCE_OFFICER && `, ${GRIEVANCE_OFFICER},`} at{" "}
          <EmailLink /> with “Grievance” in the subject. This covers orders, refunds, other users and your personal data.
        </p>
        <LegalList
          items={["We confirm that we got your complaint within 48 hours.", "We settle it within one month."]}
        />
      </LegalSection>
      <LegalSection n={4} title="Outside Zappit">
        <p>
          You can also contact the National Consumer Helpline by calling 1915. For a complaint about your data, you can go
          to the Data Protection Board of India after you have written to us.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
