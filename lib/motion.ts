// Scroll-driven motion for the site. No dependencies.
// Only transform, opacity and a few SVG attributes change per frame, and the
// loop sleeps as soon as the values have caught up with the scroll position.
// With "reduce motion" on (or no JavaScript) <html> has no .live class, nothing
// here runs, and the CSS lays everything out as a normal, static page.

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 to 1 as x goes from a to b, eased at both ends. */
const ramp = (x: number, a: number, b: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** Rests on every whole number and moves quickly between them. */
const steps = (x: number, hold = 0.55) => {
  const i = Math.floor(x);
  return i + ramp(x - i, hold, 1);
};

type Scene = { el: HTMLElement; now: number; draw: (p: number) => void };

export function mountMotion(root: ParentNode = document) {
  const live = document.documentElement.classList.contains("live");
  const off: (() => void)[] = [];
  const on = <T extends EventTarget>(t: T, type: string, fn: (e: Event) => void, o?: AddEventListenerOptions) => {
    t.addEventListener(type, fn, o);
    off.push(() => t.removeEventListener(type, fn, o));
  };

  // Taking a download token: the stub tears off, then the install steps come up.
  root.querySelectorAll<HTMLElement>("[data-token]").forEach((el) =>
    on(el, "click", () => {
      el.classList.add("torn");
      setTimeout(
        () => document.getElementById("install")?.scrollIntoView({ behavior: live ? "smooth" : "auto" }),
        live ? 420 : 0,
      );
      setTimeout(() => el.classList.remove("torn"), 1800);
    }),
  );

  if (!live) return () => off.forEach((f) => f());

  // Things that play once when they come into view.
  const seen = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        seen.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -22% 0px" },
  );
  root.querySelectorAll("[data-in]").forEach((el) => seen.observe(el));
  off.push(() => seen.disconnect());

  const scenes: Scene[] = [];
  const add = (sel: string, make: (el: HTMLElement) => (p: number) => void) => {
    const el = root.querySelector<HTMLElement>(sel);
    if (el) scenes.push({ el, now: -1, draw: make(el) });
  };
  add("[data-scene=order]", orderScene);
  add("[data-scene=words]", wordsScene);
  add("[data-scene=clock]", clockScene);
  if (!scenes.length) return () => off.forEach((f) => f());

  let frame = 0;
  let last = 0;
  const tick = (t: number) => {
    const dt = Math.min(50, t - last || 16);
    last = t;
    let moving = false;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect();
      const goal = clamp(-r.top / Math.max(1, r.height - innerHeight));
      if (s.now < 0) s.now = goal;
      const next = s.now + (goal - s.now) * (1 - Math.exp(-dt / 90));
      s.now = Math.abs(goal - next) < 0.0002 ? goal : next;
      if (s.now !== goal) moving = true;
      s.draw(s.now);
    }
    frame = moving ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };
  on(window, "scroll", wake, { passive: true });
  on(window, "resize", wake);
  on(window, "load", wake);
  wake();
  off.push(() => cancelAnimationFrame(frame));
  return () => off.forEach((f) => f());
}

// One order, from craving to PIN. The plate from the hero becomes the Momo icon
// inside the app, and the PIN slip leaves the app as the download button.
// Positions inside the phone are in app pixels: every screen is 390 x 812.
const MOMO = { x: 148, y: 414, d: 69.3 };
const SLIP = { x: 195, y: 518.4, w: 350 };

function orderScene(el: HTMLElement) {
  const q = <T extends Element = HTMLElement>(s: string) => el.querySelector<T>(s)!;
  const intro = q("[data-intro]");
  const plate = q("[data-plate]");
  const phone = q("[data-phone]");
  const view = q("[data-view]");
  const shots = [...el.querySelectorAll<HTMLElement>("[data-shot]")];
  const texts = [...el.querySelectorAll<HTMLElement>("[data-step]")];
  const bars = [...el.querySelectorAll<HTMLElement>("[data-bar]")];
  const list = q("[data-steps]");
  const hole = q("[data-hole]");
  const tap = q("[data-tap]");
  const slip = q("[data-slip]");
  const slipHole = q("[data-slip-hole]");
  const pin = [...el.querySelectorAll<HTMLElement>("[data-pin]")];
  const get = [...el.querySelectorAll<HTMLElement>("[data-get]")];
  const track = q("[data-bars]");
  const end = q("[data-end]");
  const route = q<SVGPathElement>("[data-route]");
  const bike = q<SVGGElement>("[data-bike]");
  const eta = q<SVGTextElement>("[data-eta]");
  const len = route.getTotalLength();
  route.style.strokeDasharray = `${len}`;

  const TOTAL = 7.6;
  // When each step's text takes over, on the 0 to TOTAL timeline.
  const at = [0.75, 1.9, 2.95, 4.0, 5.35, 6.3];

  return (p: number) => {
    const u = p * TOTAL;
    const k = view.clientWidth / 390;
    const ox = phone.offsetLeft + phone.clientLeft;
    const oy = phone.offsetTop + phone.clientTop;

    const gone = ramp(u, 0.05, 0.5);
    intro.style.opacity = `${1 - gone}`;
    intro.style.transform = `translateY(${-48 * gone}px)`;
    intro.style.visibility = gone === 1 ? "hidden" : "";

    // The plate rolls, shrinks and lands on the Momo icon.
    const fly = ramp(u, 0, 1);
    const d = plate.offsetWidth;
    const dx = ox + MOMO.x * k - (plate.offsetLeft + d / 2);
    const dy = oy + MOMO.y * k - (plate.offsetTop + d / 2);
    plate.style.transform = `translate(${dx * fly}px, ${dy * fly}px) scale(${mix(1, (MOMO.d * k) / d, fly)}) rotate(${-150 * (1 - fly)}deg)`;
    plate.style.visibility = fly === 1 ? "hidden" : "";
    hole.style.opacity = fly === 1 ? "0" : "1";

    // The phone rises, turns to face you, and sinks once the slip is out.
    const rise = 1 - ramp(u, 0.1, 0.95);
    const sink = ramp(u, 6.1, 6.9);
    phone.style.transform = `translateY(${rise * 90 + sink * 60}vh) rotateX(${rise * 24}deg) rotateY(${rise * -28}deg) scale(${1 - sink * 0.08})`;
    phone.style.opacity = `${1 - ramp(u, 6.4, 6.9)}`;

    const press = clamp((u - 1.45) / 0.35);
    tap.style.opacity = `${press > 0 && press < 1 ? 1 - press : 0}`;
    tap.style.transform = `scale(${mix(0.5, 1.5, press)})`;

    // App screens push in from the right, the way they do in the app.
    const s = ramp(u, 1.75, 2.1) + ramp(u, 2.8, 3.15) + ramp(u, 3.85, 4.2);
    shots.forEach((shot, i) => {
      const o = i - s;
      shot.style.transform = `translateX(${o > 0 ? Math.min(o, 1) * 100 : Math.max(o, -1) * 28}%)`;
      shot.style.visibility = Math.abs(o) < 1 ? "" : "hidden";
    });

    // The rider covers the route while the minutes count down.
    const ride = clamp((u - 4.2) / 1.1);
    route.style.strokeDashoffset = `${len * (1 - ride)}`;
    const b = route.getPointAtLength(len * ride);
    bike.setAttribute("transform", `translate(${b.x} ${b.y})`);
    const minutes = Math.ceil(8 * (1 - ride));
    const label = minutes ? `${minutes} min` : "At your door";
    if (eta.textContent !== label) eta.textContent = label;

    let step = -1;
    at.forEach((t, i) => {
      if (u >= t) step = i;
    });
    texts.forEach((t, i) => {
      const o = Math.min(ramp(u, at[i], at[i] + 0.22), 1 - ramp(u, at[i + 1] - 0.18, at[i + 1]));
      t.style.opacity = `${o}`;
      t.style.transform = `translateY(${(u > at[i] + 0.3 ? -1 : 1) * 20 * (1 - o)}px)`;
      t.style.visibility = o ? "" : "hidden";
    });
    bars.forEach((x, i) => (x.style.transform = `scaleX(${clamp((u - at[i]) / (at[i + 1] - at[i]))})`));
    list.style.opacity = track.style.opacity = `${Math.min(ramp(u, 0.6, 0.9), 1 - ramp(u, 6.1, 6.3))}`;
    list.classList.toggle("is-on", step >= 0);

    // The slip leaves the screen and turns into the download button.
    const lift = ramp(u, 5.35, 5.6);
    const out = ramp(u, 6.05, 7);
    const w = slip.offsetWidth;
    const sx = ox + SLIP.x * k - (slip.offsetLeft + w / 2);
    const sy = oy + SLIP.y * k - (slip.offsetTop + slip.offsetHeight / 2);
    const free = u > 5.3;
    slip.style.visibility = free ? "visible" : "hidden";
    slipHole.style.opacity = free ? "1" : "0";
    slip.style.transform = `translate(${sx * (1 - out)}px, ${sy * (1 - out)}px) scale(${mix(((SLIP.w * k) / w) * (1 + lift * 0.07), 1, out)}) rotate(${Math.sin(out * Math.PI) * -5}deg)`;
    pin.forEach((e) => (e.style.opacity = `${1 - ramp(out, 0.4, 0.6)}`));
    get.forEach((e) => (e.style.opacity = `${ramp(out, 0.55, 0.8)}`));
    slip.style.pointerEvents = out > 0.9 ? "auto" : "none";
    slip.tabIndex = out > 0.9 ? 0 : -1;

    const fin = ramp(u, 6.6, 7.05);
    end.style.opacity = `${fin}`;
    end.style.transform = `translateY(${24 * (1 - fin)}px)`;
    end.style.visibility = fin ? "" : "hidden";
  };
}

// A sentence that inks in word by word.
function wordsScene(el: HTMLElement) {
  const words = [...el.querySelectorAll<HTMLElement>("[data-word]")];
  return (p: number) => words.forEach((w, i) => (w.style.opacity = `${mix(0.16, 1, clamp(p * 1.25 * words.length - i))}`));
}

// The clock turns to the next meal while the plates roll past like wheels.
function clockScene(el: HTMLElement) {
  const stage = el.querySelector<HTMLElement>("[data-stage]")!;
  const cols = [...el.querySelectorAll<HTMLElement>("[data-digits]")];
  const lines = [...el.querySelectorAll<HTMLElement>("[data-line]")];
  const plates = [...el.querySelectorAll<HTMLElement>("[data-roll]")];
  const night = el.querySelector<HTMLElement>("[data-night]")!;
  return (p: number) => {
    const n = lines.length - 1;
    const x = Math.min(n, steps(p * (n + 0.45)));
    cols.forEach((c, i) => {
      // Later digits lag a little, so the clock turns over instead of jumping.
      const y = Math.floor(x) + ramp(x % 1, i * 0.08, 0.76 + i * 0.08);
      c.style.transform = `translateY(${-y}em)`;
    });
    lines.forEach((l, i) => {
      const o = 1 - ramp(Math.abs(x - i), 0.12, 0.42);
      l.style.opacity = `${o}`;
      l.style.transform = `translateY(${(i - x) * 40}px)`;
      l.style.visibility = o ? "" : "hidden";
    });
    plates.forEach((pl, i) => {
      const far = stage.clientWidth * 0.5 + pl.offsetWidth;
      const move = (i - x) * far;
      pl.style.transform = `translateX(${move}px) rotate(${(move / (pl.offsetWidth / 2)) * 57.3}deg)`;
      pl.style.visibility = Math.abs(i - x) < 1 ? "" : "hidden";
    });
    const dark = ramp(x, n - 0.7, n - 0.2);
    night.style.opacity = `${dark}`;
    stage.classList.toggle("dark", dark > 0.5);
  };
}
