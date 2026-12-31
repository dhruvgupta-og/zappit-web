"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

// Menus differ on every campus, so this shows food ideas only: no prices or canteen names.
const moments = [
  { time: "8:52 AM", line: "Class at 9. Alarm at 8:50. Breakfast is not happening.", dish: "Chai, waiting at the lecture hall", art: "chai", bg: "#4b2b1c" },
  { time: "1:15 PM", line: "The mess is serving that dal again. You know the one.", dish: "Veg biryani, sent to your hostel", art: "biryani", bg: "#d99a1c", ink: "#12203f" },
  { time: "4:30 PM", line: "Lab ran long. Brain at 3% battery.", dish: "Cold coffee, straight to the lab door", art: "cold", bg: "#a52f1b" },
  { time: "9:40 PM", line: "Group project meeting. Nobody is working. Everyone is hungry.", dish: "Cheese maggi for the whole room", art: "cheesemaggi", bg: "#12203f" },
];

export function DayOnCampus() {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function show(i: number) {
    const el = rail.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const to = Math.max(0, Math.min(moments.length - 1, i));
    el.scrollTo({ left: to * el.clientWidth, behavior: calm ? "auto" : "smooth" });
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    show(active + (e.key === "ArrowRight" ? 1 : -1));
  }

  return (
    <section className="day" id="day">
      <div className="dh">
        <h2>
          Hungry o’clock is
          <br />
          every o’clock
        </h2>
        <div className="tabs" role="group" aria-label="Time of day">
          {moments.map((m, i) => (
            <button key={m.time} type="button" aria-pressed={i === active} onClick={() => show(i)}>
              {m.time}
            </button>
          ))}
        </div>
      </div>
      <div
        className="rail"
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label="Meals through the day"
        onKeyDown={onKeyDown}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {moments.map((m) => (
          <article key={m.time} style={{ "--c": m.bg, "--t": m.ink ?? "#fff" } as CSSProperties}>
            <time>{m.time}</time>
            <h3>{m.line}</h3>
            <p className="dish">{m.dish}</p>
            <i className={`pl d-${m.art}`} />
          </article>
        ))}
      </div>
    </section>
  );
}
