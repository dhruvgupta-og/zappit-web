const features = [
  {
    n: "01",
    title: "Know where your food is",
    body: "Live tracking from the moment you order to the knock on your door. No more calling the canteen to ask how long.",
  },
  {
    n: "02",
    title: "Made for campus distances",
    body: "Hostel blocks, departments, the library, that one bench behind the sports complex. Short routes mean your fries arrive as fries.",
  },
  {
    n: "03",
    title: "Pay however you pay",
    body: "UPI, cards and wallets, with secure checkout powered by Razorpay. Splitting the bill is the hardest part.",
  },
  {
    n: "04",
    title: "Every spot in one app",
    body: "Your go-to canteen, the café you pretend to study at and the late-night stall. No more switching apps to compare menus.",
  },
];

export function Features() {
  return (
    <section id="why" className="scroll-mt-16 px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
          <p className="text-sm text-muted lg:col-span-3 lg:pt-3">Why Zappit</p>
          <h2 className="font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-5xl lg:col-span-9">
            Built for how campus actually eats: late, hungry and <span className="text-secondary">mildly lazy</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2">
          {features.map((f, i) => (
            <article
              key={f.n}
              className={`border-t border-line py-10 ${i % 2 === 0 ? "md:pr-12" : "md:border-l md:pl-12"}`}
            >
              <span className="text-sm tabular-nums text-muted">{f.n}</span>
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.01em]">{f.title}</h3>
              <p className="mt-3 max-w-md text-base leading-7 text-secondary">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
