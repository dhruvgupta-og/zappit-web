const text = "Every campus has its own canteens. Zappit shows you yours, with their own menus and prices.";

// Inks in word by word as you scroll: see wordsScene in lib/motion.ts.
export function Statement() {
  return (
    <section className="words" data-scene="words">
      <div className="stage">
        <p>
          {text.split(" ").map((w, i) => (
            <span key={i} data-word>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
