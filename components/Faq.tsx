import { Plus } from "lucide-react";

const items = [
  { q: "Does it work on iPhone?", a: "Not yet. Zappit is an Android app, and the file on this page can’t be installed on an iPhone." },
  { q: "Is it on the Play Store?", a: "No. You download it here and Android installs it like any other app." },
  { q: "What does delivery cost?", a: "It depends on your block. Your cart and checkout list every fee before you pay." },
  { q: "What if the canteen cancels my order?", a: "You get the full amount back. It usually reaches your account in 5 to 7 working days." },
  { q: "Why is there a delivery PIN?", a: "The rider needs it to complete your order. Share it only when the food is in your hands." },
];

export function Faq() {
  return (
    <section className="sec faq">
      <h2>Before you download</h2>
      <div>
        {items.map((it, i) => (
          <details key={it.q} open={i === 0}>
            <summary>
              {it.q}
              <Plus className="ic" aria-hidden />
            </summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
