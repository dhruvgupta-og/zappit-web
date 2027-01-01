import { EmailLink, LegalLink, LegalList, LegalPage, LegalSection, legalMetadata } from "@/components/LegalPage";
import { CONTACT_URL, PRIVACY_URL } from "@/lib/site";

export const metadata = legalMetadata(
  "Privacy Policy",
  "What data Zappit collects, why, who sees it and how to have it deleted",
  PRIVACY_URL,
);

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This page says what Zappit knows about you, why we need it, who else sees it, and how to have it corrected or deleted. We don’t sell your data."
    >
      <LegalSection n={1} title="What we collect">
        <LegalList
          items={[
            "Your account: name, email address, phone number and college. If you sign in with Google, your name and email come from Google.",
            "Your orders: what you ordered, the delivery address, any note you add, coupons, amounts, times, and your rating and feedback.",
            "Your payments: the Razorpay order and payment numbers, and whether the payment or refund went through. We never receive your card number, UPI PIN or bank password.",
            "Your phone: a notification token, so that we can send order updates and offers.",
            "App problems: crash reports with your device model, app version, IP address and the steps before the problem. Some sessions also record a replay of the app’s screens, which helps us fix bugs.",
          ]}
        />
        <p>
          The customer app doesn’t ask for your location. Your recent searches and last address are also saved on your own
          phone to save you typing.
        </p>
      </LegalSection>
      <LegalSection n={2} title="What we use it for">
        <LegalList
          items={[
            "to sign you in, take your order and bring it to you",
            "to take payments and send refunds",
            "to send order updates, and sometimes offers or news from Zappit",
            "to answer you when you ask for help",
            "to stop fraud and misuse, fix bugs, and see how the service is doing",
            "to keep the records the law asks for",
          ]}
        />
      </LegalSection>
      <LegalSection n={3} title="Who sees your order">
        <LegalList
          items={[
            "The canteen sees your name, phone number, address, items and note.",
            "Riders on your campus see the same until the order is finished. After that, the app no longer shows them your phone number or full address.",
            "You see the rider’s name, phone number and live location while your order is on the way.",
            "Zappit admins can see orders and accounts, to help you and to run the service.",
          ]}
        />
      </LegalSection>
      <LegalSection n={4} title="Companies that help us run Zappit">
        <LegalList
          items={[
            "Razorpay takes payments and sends refunds. It gets your name, email and phone number for this.",
            "Google Firebase handles sign-in and delivers notifications.",
            "Expo sends notifications and app updates.",
            "Cloudflare hosts our servers and database.",
            "Sentry receives crash reports and replays.",
            "Vercel hosts this website.",
          ]}
        />
        <p>
          Some of these companies store data outside India. We may also share data when the law or a court requires it.
        </p>
      </LegalSection>
      <LegalSection n={5} title="How long we keep it">
        <p>
          We keep your account details while you have an account. If you ask us to delete it, we remove your profile within
          30 days. We keep order and payment records for at least one year, and longer where tax or other law requires it.
        </p>
      </LegalSection>
      <LegalSection n={6} title="Keeping it safe">
        <p>
          Data travels over encrypted connections, and each customer, canteen and rider can open only the orders meant for
          them. No system is perfectly safe. If a leak affects your data, we will tell you and the authorities as the law
          requires.
        </p>
      </LegalSection>
      <LegalSection n={7} title="Your choices">
        <LegalList
          items={[
            "See and edit your name, phone number and college in the app, under Profile.",
            "Turn off notifications in your phone’s settings.",
            <>Ask for a copy of your data, a correction or deletion by emailing <EmailLink /> from the address on your account.</>,
            "Withdraw your consent the same way. We can’t deliver orders without your contact details, so this closes your account.",
          ]}
        />
      </LegalSection>
      <LegalSection n={8} title="People under 18">
        <p>
          Zappit is made for college students. If you are under 18, use it only with the permission of a parent or
          guardian. They can ask us to delete your data.
        </p>
      </LegalSection>
      <LegalSection n={9} title="This website">
        <p>
          zappit.shop has no sign-in and sets no advertising or tracking cookies. Like any website, its host sees
          technical details such as your IP address and browser.
        </p>
      </LegalSection>
      <LegalSection n={10} title="Changes and complaints">
        <p>
          If we change this policy, we update the date below, and we tell you in the app when the change is a big one. For
          a complaint about your data, see <LegalLink href={CONTACT_URL}>contact and grievances</LegalLink>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
