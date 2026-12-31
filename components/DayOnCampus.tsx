// Menus differ on every campus, so this shows food ideas only: no prices or canteen names.
const moments = [
  { h: "8", m: "52", p: "AM", line: "Class at 9. Alarm at 8:50. Breakfast is not happening.", dish: "Chai, waiting at the lecture hall", art: "chai" },
  { h: "1", m: "15", p: "PM", line: "The mess is serving that dal again. You know the one.", dish: "Veg biryani, sent to your hostel", art: "biryani" },
  { h: "4", m: "30", p: "PM", line: "Lab ran long. Brain at 3% battery.", dish: "Cold coffee, straight to the lab door", art: "cold" },
  { h: "9", m: "40", p: "PM", line: "Group project meeting. Nobody is working. Everyone is hungry.", dish: "Cheese maggi for the whole room", art: "cheesemaggi" },
];

function Digits({ values }: { values: string[] }) {
  return (
    <span className="col">
      <span data-digits>
        {values.map((v, i) => (
          <i key={i}>{v}</i>
        ))}
      </span>
    </span>
  );
}

// One clock, four meals: see clockScene in lib/motion.ts.
export function DayOnCampus() {
  return (
    <section className="day" id="day" data-scene="clock">
      <div className="stage" data-stage>
        <i className="night" data-night />
        <h2 className="sr-only">Meals through the day</h2>
        <div className="clock" aria-hidden>
          <Digits values={moments.map((m) => m.h)} />
          <span>:</span>
          <Digits values={moments.map((m) => m.m[0])} />
          <Digits values={moments.map((m) => m.m[1])} />
          <small>
            <Digits values={moments.map((m) => m.p)} />
          </small>
        </div>
        <ul className="lines">
          {moments.map((m) => (
            <li key={m.h} data-line>
              <time>{`${m.h}:${m.m} ${m.p}`}</time>
              <h3>{m.line}</h3>
              <p>{m.dish}</p>
            </li>
          ))}
        </ul>
        <div className="wheels" aria-hidden>
          {moments.map((m) => (
            <i key={m.art} className={`pl d-${m.art}`} data-roll />
          ))}
        </div>
      </div>
    </section>
  );
}
