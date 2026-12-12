const steps = [
  {
    n: "1",
    title: "Tap",
    body: "Pick a spot, fill the cart and pay with UPI. Takes less time than deciding what to eat.",
  },
  {
    n: "2",
    title: "Track",
    body: "Follow your order live from the kitchen to your block. Put your shoes on, or don't.",
  },
  {
    n: "3",
    title: "Eat",
    body: "Hot food at your door. Then go back to pretending to study.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
          <p className="text-sm text-muted lg:col-span-3 lg:pt-3">How it works</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-5xl lg:col-span-9">
            Three steps. One of them is eating.
          </h2>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-line pt-8">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong text-sm tabular-nums text-secondary">
                {s.n}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.01em]">{s.title}</h3>
              <p className="mt-3 max-w-xs text-base leading-7 text-secondary">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
