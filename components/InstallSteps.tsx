import { Download, MapPin, ShieldCheck, Store } from "lucide-react";

export function InstallSteps() {
  return (
    <section className="sec inst" id="install">
      <div className="top">
        <h2>Installing it the first time</h2>
        <p>Zappit comes straight from this site, so Android asks you to allow it once. Here is what you will see.</p>
      </div>
      <ol>
        <li>
          <div className="pan">
            <div className="dlg">
              <div className="r">
                <Download className="ic" aria-hidden />
                <span>
                  <b>ZAPPIT.apk</b>Download complete
                </span>
              </div>
              <div className="pb" />
            </div>
          </div>
          <h3>Open the file</h3>
          <p>Tap the download notification, or find it in your browser’s downloads.</p>
        </li>
        <li>
          <div className="pan">
            <div className="dlg">
              <div className="r">
                <span>
                  <b>Allow from this source</b>Install unknown apps
                </span>
                <i className="sw" />
              </div>
            </div>
          </div>
          <h3>Allow your browser</h3>
          <p>If Android stops you, tap Settings, turn this on and go back.</p>
        </li>
        <li>
          <div className="pan">
            <div className="dlg">
              <div className="r">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon.png" width={36} height={36} alt="" />
                <span>
                  <b>Zappit</b>Do you want to install this app?
                </span>
              </div>
              <div className="e">
                <span>Cancel</span>
                <b>Install</b>
              </div>
            </div>
          </div>
          <h3>Tap Install</h3>
          <p>Wait for it to finish, then tap Open.</p>
        </li>
        <li>
          <div className="pan">
            <div className="dlg">
              <div className="r">
                <MapPin className="ic" aria-hidden />
                <span>
                  <b>Hostel A</b>Room 214
                </span>
              </div>
              <div className="pb" style={{ opacity: 0.12 }} />
              <div className="r" style={{ marginTop: 12 }}>
                <Store className="ic" aria-hidden />
                <span>Canteens near you</span>
              </div>
            </div>
          </div>
          <h3>Set your block</h3>
          <p>Sign in, choose where you live and order.</p>
        </li>
      </ol>
      <p className="safe">
        <ShieldCheck className="ic" aria-hidden />
        <span>Only install Zappit from zappit.shop. It never needs your contacts, camera or SMS.</span>
      </p>
    </section>
  );
}
