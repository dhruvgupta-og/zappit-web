import { EmailLink, LegalLink, LegalList, LegalPage, LegalSection, WhatsAppLink, legalMetadata } from "@/components/LegalPage";
import { CONTACT_URL, DELIVERY_URL, PRIVACY_URL, REFUNDS_URL, TERMS_URL } from "@/lib/site";

export const metadata = legalMetadata(
  "Terms and Conditions",
  "The terms for ordering food from campus canteens with Zappit",
  TERMS_URL,
);

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="These terms apply when you use the Zappit app or zappit.shop. By creating an account or placing an order, you agree to them."
    >
      <LegalSection n={1} title="What Zappit does">
        <p>
          Zappit lets you order food from canteens and food outlets on your campus, pay for it, and have a rider bring it
          to your block. The canteen makes and sells the food. Zappit runs the app, collects the payment and arranges the
          delivery.
        </p>
      </LegalSection>
      <LegalSection n={2} title="Your account">
        <LegalList
          items={[
            "Zappit is for students, staff and visitors at the campuses we serve.",
            "If you are under 18, use Zappit only with the permission of a parent or guardian.",
            "Give your real name and a phone number that works. The rider needs them to reach you.",
            "Keep your sign-in details to yourself. Tell us if you think someone else is using your account.",
          ]}
        />
      </LegalSection>
      <LegalSection n={3} title="Menus and prices">
        <p>
          Each canteen sets its own menu and prices, and both can change. Dish photos and drawings may look different from
          what you receive. An item can sell out or a canteen can close before you pay.
        </p>
        <p>
          On top of the food you may pay a platform fee, a delivery fee and a fee for your block. Fees can depend on the
          size of your order. Checkout lists every fee and the full amount before you pay.
        </p>
      </LegalSection>
      <LegalSection n={4} title="Orders and payment">
        <LegalList
          items={[
            "You pay in full when you order. Razorpay handles the payment, using the methods shown at checkout, such as UPI or a card.",
            "Your order goes to the canteen only after Razorpay confirms the payment.",
            "An order you haven’t paid for is cancelled automatically after about 15 minutes.",
            "The canteen can cancel an order it can’t make. You then get the full amount back.",
          ]}
        />
      </LegalSection>
      <LegalSection n={5} title="Delivery, cancellation and refunds">
        <p>
          Our <LegalLink href={DELIVERY_URL}>delivery policy</LegalLink> and{" "}
          <LegalLink href={REFUNDS_URL}>refund and cancellation policy</LegalLink> are part of these terms.
        </p>
      </LegalSection>
      <LegalSection n={6} title="Food, allergies and diet">
        <p>
          The canteen is responsible for how its food is made, its quality and safety, and for holding the food licence it
          needs. Veg and non-veg labels come from the canteen. If you have an allergy or a strict diet, check with the
          canteen before you order, because kitchens may handle many ingredients.
        </p>
      </LegalSection>
      <LegalSection n={7} title="Coupons">
        <p>
          A coupon can have a minimum order, a campus, a limit on uses, or one use per person. It can’t be exchanged for
          cash, and we can end a coupon at any time. Ending it doesn’t change an order you have already paid for.
        </p>
      </LegalSection>
      <LegalSection n={8} title="Fair use">
        <p>Please don’t:</p>
        <LegalList
          items={[
            "place fake orders or order in someone else’s name without asking them",
            "misuse coupons, refunds or ratings",
            "be abusive to riders, canteen staff or our team",
            "try to break into, copy or overload the app or its servers",
          ]}
        />
        <p>We can block an account that does this. A refund you are already owed is still paid.</p>
      </LegalSection>
      <LegalSection n={9} title="Ratings">
        <p>
          You can rate an order after it is delivered. Your rating counts towards the canteen’s average, which everyone
          using the app can see.
        </p>
      </LegalSection>
      <LegalSection n={10} title="Our responsibility">
        <p>
          We work to keep Zappit running and accurate, but we can’t promise that it will never be down or delayed. To the
          extent the law allows, we aren’t responsible for losses we could not reasonably have expected. Nothing here takes
          away the rights you have under Indian consumer law.
        </p>
      </LegalSection>
      <LegalSection n={11} title="Changes and law">
        <p>
          We may update these terms. The date below shows the latest version, and an order follows the terms in force when
          you placed it. Indian law applies.
        </p>
      </LegalSection>
      <LegalSection n={12} title="Questions">
        <p>
          Message us on <WhatsAppLink /> or email <EmailLink />. To make a formal complaint, see{" "}
          <LegalLink href={CONTACT_URL}>contact and grievances</LegalLink>. To see how we use your data, read the{" "}
          <LegalLink href={PRIVACY_URL}>privacy policy</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
