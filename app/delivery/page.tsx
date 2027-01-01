import { LegalLink, LegalList, LegalPage, LegalSection, WhatsAppLink, legalMetadata } from "@/components/LegalPage";
import { DELIVERY_URL, REFUNDS_URL } from "@/lib/site";

export const metadata = legalMetadata(
  "Delivery Policy",
  "Where Zappit delivers, what it costs, how long it takes and how the delivery PIN works",
  DELIVERY_URL,
);

export default function DeliveryPage() {
  return (
    <LegalPage
      title="Delivery Policy"
      intro="Zappit delivers cooked food inside the campuses we serve. We don’t ship parcels or deliver to other addresses."
    >
      <LegalSection n={1} title="Where we deliver">
        <p>
          We deliver to the hostels, departments and other blocks listed for your campus in the app. Add your room or a
          meeting point to the address. Where campus rules keep riders out, they will meet you at the gate or entrance.
        </p>
      </LegalSection>
      <LegalSection n={2} title="What it costs">
        <p>
          The delivery fee can depend on your block and the size of your order. You see it in the cart and at checkout
          before you pay.
        </p>
      </LegalSection>
      <LegalSection n={3} title="How long it takes">
        <p>
          The canteen sets a cooking time when it accepts your order, and you can follow each step in the app. Times are
          estimates. Rush hours, rain and campus events can slow things down. If your order is very late, message us on{" "}
          <WhatsAppLink />.
        </p>
      </LegalSection>
      <LegalSection n={4} title="Receiving your order">
        <LegalList
          items={[
            "Keep your phone on. The rider may call you.",
            "Check the bag, then give the rider the 4-digit PIN from the app. The PIN marks the order as delivered.",
            "Don’t share the PIN before the food is in your hands.",
            "A friend can collect it for you if you give them the PIN.",
          ]}
        />
      </LegalSection>
      <LegalSection n={5} title="If we can’t reach you">
        <p>
          The rider will try to call you. If nobody answers or comes to collect the order, it may go back to the canteen.
          Food that has been made can’t be resold, so this order isn’t refunded.
        </p>
      </LegalSection>
      <LegalSection n={6} title="Late, missing or damaged orders">
        <p>
          See our <LegalLink href={REFUNDS_URL}>refund and cancellation policy</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
