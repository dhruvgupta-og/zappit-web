const moments = [
  {
    time: "8:52",
    period: "AM",
    situation: "Class at 9. Alarm at 8:50. Breakfast is not happening.",
    order: "Chai and bun maska, waiting at the lecture hall",
  },
  {
    time: "1:15",
    period: "PM",
    situation: "The mess is serving that dal again. You know the one.",
    order: "A proper thali from the canteen across campus",
  },
  {
    time: "4:30",
    period: "PM",
    situation: "Lab ran long. Brain at 3% battery.",
    order: "Cold coffee and a samosa, straight to the lab door",
  },
  {
    time: "9:40",
    period: "PM",
    situation: "Group project meeting. Nobody is working. Everyone is hungry.",
    order: "Rolls for six, split on UPI in two taps",
  },
  {
    time: "2:47",
    period: "AM",
    situation: "Assignment due at 9. You have written the title.",
    order: "Midnight maggi, the only thing keeping you going",
  },
];

export function DayOnCampus() {
  return (
    <section id="day" className="scroll-mt-16 border-y border-line bg-surface px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="text-sm text-muted">A day on Zappit</p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] md:text-5xl">
              Hungry o&apos;clock is every o&apos;clock
            </h2>
            <p className="mt-6 max-w-sm text-lg leading-7 text-secondary">
              Campus life does not keep regular meal times. Neither do we. Here is a fairly normal Tuesday.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {moments.map((m) => (
            <li
              key={m.time + m.period}
              className="group grid grid-cols-1 gap-4 border-t border-line py-10 sm:grid-cols-[192px_1fr] sm:gap-8"
            >
              <p className="font-display font-semibold tabular-nums leading-none tracking-[-0.03em] text-muted transition-colors duration-150 group-hover:text-foreground">
                <span className="text-5xl md:text-6xl">{m.time}</span>
                <span className="ml-2 text-lg">{m.period}</span>
              </p>
              <div>
                <p className="font-display text-2xl font-medium leading-snug tracking-[-0.01em]">{m.situation}</p>
                <p className="mt-3 text-base text-secondary">{m.order}</p>
              </div>
            </li>
          ))}
          <li className="border-t border-line" aria-hidden />
        </ol>
      </div>
    </section>
  );
}
