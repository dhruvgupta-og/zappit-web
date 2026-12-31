import { DownloadToken } from "./DownloadToken";
import { Phone } from "./Phone";

export function Hero() {
  return (
    <section className="hero">
      <div className="tx">
        <h1>Canteen food at your hostel door</h1>
        <p className="l">Order from the canteens on your campus, pay by UPI and follow the rider to your block.</p>
        <DownloadToken />
        <p className="sm">
          Android only for now. <span className="scan">On a laptop, scan the token with your phone.</span>
        </p>
      </div>
      <div className="art">
        <i className="pl p1 d-momo" />
        <i className="pl p2 d-cheesemaggi" />
        <Phone screen="home" alt="Zappit home screen with food cravings and canteens open now" lazy={false} />
        <i className="pl p3 d-chai" />
      </div>
    </section>
  );
}
