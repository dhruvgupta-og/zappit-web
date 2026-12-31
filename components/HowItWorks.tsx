import { Phone } from "./Phone";

const steps = [
  {
    title: "Pick a canteen",
    body: "Zappit shows the canteens on your campus, with their own menus and prices.",
    screen: "canteens",
    alt: "List of canteens on campus with delivery times",
  },
  {
    title: "Pay in the app",
    body: "UPI, Paytm, cards or net banking through Razorpay, with the fees listed before you pay.",
    screen: "cart",
    alt: "Cart with the full bill, 173 rupees to pay",
  },
  {
    title: "Give the rider your PIN",
    body: "Watch them on the map, then say the four digits once the food is with you.",
    screen: "tracking",
    alt: "Live map with the rider four minutes away and the delivery PIN",
  },
];

export function HowItWorks() {
  return (
    <section className="sec how" id="how">
      <h2>From the counter to your room</h2>
      <ol>
        {steps.map((s) => (
          <li key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="crop">
              <Phone screen={s.screen} alt={s.alt} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
