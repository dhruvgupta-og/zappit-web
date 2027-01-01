import { EmailLink, LegalLink, LegalList, LegalPage, LegalSection, WhatsAppLink, legalMetadata } from "@/components/LegalPage";
import { CONTACT_URL, REFUNDS_URL } from "@/lib/site";

export const metadata = legalMetadata(
  "Refund and Cancellation Policy",
  "When you can cancel a Zappit order, when you get your money back and how long it takes",
  REFUNDS_URL,
);

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds and Cancellation"
      intro="If the canteen cancels your order, you get the full amount back. Here is what happens in every other case."
    >
      <LegalSection n={1} title="If you want to cancel">
        <LegalList
          items={[
            "Before you pay, just leave the checkout. Nothing is charged.",
            <>After you pay, message us on <WhatsAppLink /> straight away. If the canteen hasn’t started your order, we cancel it and refund the full amount.</>,
            "Once the canteen has started making your food, we can’t cancel it because you changed your mind.",
          ]}
        />
        <p>We don’t charge a cancellation fee.</p>
      </LegalSection>
      <LegalSection n={2} title="If the canteen or Zappit cancels">
        <p>
          You get back everything you paid, fees included. The refund starts when the order is cancelled, and you don’t
          have to ask for it.
        </p>
      </LegalSection>
      <LegalSection n={3} title="If something is wrong with your order">
        <p>
          Tell us within 24 hours if an item is missing, wrong, spilled or not fit to eat, or if the order never arrived.
          Message us on <WhatsAppLink /> with your order number and a photo if you can. We check with the canteen and the
          rider, then refund the affected items or the whole order, depending on what went wrong.
        </p>
      </LegalSection>
      <LegalSection n={4} title="When there is no refund">
        <LegalList
          items={[
            "The food was made, but nobody could be reached at the address or phone number you gave.",
            "The address or phone number was wrong.",
            "You didn’t like the taste, but the food was as described and fit to eat.",
          ]}
        />
      </LegalSection>
      <LegalSection n={5} title="If you were charged but see no order">
        <p>
          Wait a few minutes and check Orders in the app. We ask Razorpay about unconfirmed payments automatically. If your
          payment arrives after the order has expired, it is refunded in full. If neither happens within an hour, send us
          the payment number.
        </p>
      </LegalSection>
      <LegalSection n={6} title="How and when the money arrives">
        <p>
          Refunds go back to the account or card you paid with, through Razorpay. They usually take 5 to 7 working days,
          depending on your bank. A one-time coupon used on a cancelled order doesn’t come back by itself. Message us and we
          will sort it out.
        </p>
      </LegalSection>
      <LegalSection n={7} title="Still not settled?">
        <p>
          Email <EmailLink /> or see <LegalLink href={CONTACT_URL}>contact and grievances</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
