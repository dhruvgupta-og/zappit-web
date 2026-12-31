import { APP_FILE, APP_URL, APP_VERSION } from "@/lib/site";
import { TokenStub } from "./DownloadToken";

const steps = [
  { title: "Pick a craving", body: "Momo, maggi, coffee. Tap one and see who has it.", screen: "home", alt: "Zappit home screen with a row of cravings" },
  { title: "Choose a canteen", body: "Each one shows its own menu, prices and delivery time.", screen: "canteens", alt: "Canteens on campus with delivery times" },
  { title: "Pay in the app", body: "UPI, Paytm, cards or net banking, with every fee listed first.", screen: "cart", alt: "Cart with the full bill" },
  { title: "Follow the rider", body: "Watch them on the map, from the counter to your block.", screen: "tracking-still", alt: "Map with the rider on the way to the hostel" },
  { title: "Say your PIN", body: "Four digits, only once the food is in your hands.", screen: "", alt: "" },
];

const ROUTE = "M58 150H152V116H258V204H312";

// The hero and "how it works" as one scene: see orderScene in lib/motion.ts.
export function OrderStory() {
  return (
    <section className="story" data-scene="order">
      <span id="how" />
      <div className="stage">
        <div className="intro" data-intro>
          <h1>Canteen food at your hostel door</h1>
          <p>Order from the canteens on your campus, pay by UPI and follow the rider to your block.</p>
          <a className="btn" href={APP_URL} download={APP_FILE} data-token>
            Download for Android
          </a>
        </div>

        <ol className="steps" data-steps>
          {steps.map((s) => (
            <li key={s.title} data-step>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
              {s.screen && (
                /* Shown only on the static page */
                /* eslint-disable-next-line @next/next/no-img-element */
                <img className="still" src={`/screens/${s.screen}.webp`} width={702} height={1462} alt={s.alt} loading="lazy" />
              )}
            </li>
          ))}
        </ol>
        <div className="bars" data-bars aria-hidden>
          {steps.map((s) => (
            <i key={s.title}>
              <b data-bar />
            </i>
          ))}
        </div>

        <div className="phone" data-phone aria-hidden>
          <div className="view" data-view>
            <div className="shot" data-shot>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screens/home.webp" width={702} height={1462} alt="" />
              <i className="hole" data-hole />
              <i className="tap" data-tap />
            </div>
            <div className="shot" data-shot>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screens/canteens.webp" width={702} height={1462} alt="" />
            </div>
            <div className="shot" data-shot>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screens/cart.webp" width={702} height={1462} alt="" />
            </div>
            <div className="shot" data-shot>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/screens/tracking.webp" width={702} height={1462} alt="" />
              <svg viewBox="0 0 390 812">
                <path d={ROUTE} className="todo" />
                <path d={ROUTE} className="done" data-route />
                <circle cx="58" cy="150" r="7" className="from" />
                <circle cx="312" cy="204" r="8" />
                <g data-bike>
                  <circle r="19" className="rider" />
                  <g transform="translate(-11 -11) scale(.92)" className="bk">
                    <circle cx="18.5" cy="17.5" r="3.5" />
                    <circle cx="5.5" cy="17.5" r="3.5" />
                    <circle cx="15" cy="5" r="1" />
                    <path d="M12 17.5V14l-3-3 4-3 2 3h2" />
                  </g>
                </g>
                <text x="20" y="358" data-eta>
                  8 min
                </text>
              </svg>
              <i className="slip-hole" data-slip-hole />
            </div>
          </div>
        </div>

        <i className="pl d-momo big" data-plate aria-hidden />

        <div className="end" data-end>
          <h2>Take your token</h2>
          <p>
            Android only for now. <span className="scan">On a laptop, scan it with your phone.</span>
          </p>
        </div>
        <a className="tk gold slip" href={APP_URL} download={APP_FILE} data-slip data-token>
          <span className="a">
            <span className="face pin" data-pin aria-hidden>
              <b>Delivery PIN</b>
              <span>Tell the rider only when the food reaches you</span>
            </span>
            <span className="face get" data-get>
              <b>Download Zappit</b>
              <span>Free, version {APP_VERSION}</span>
            </span>
          </span>
          <TokenStub pin="4821" />
        </a>
      </div>
    </section>
  );
}
