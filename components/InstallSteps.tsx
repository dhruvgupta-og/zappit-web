import { Download, MapPin } from "lucide-react";
import { APP_FILE } from "@/lib/site";

// Each row plays the thing it describes once, when it scrolls into view.
export function InstallSteps() {
  return (
    <section className="sec inst" id="install">
      <div className="top">
        <h2>Installing it the first time</h2>
        <p>Zappit comes straight from this site, so Android asks you to allow it once.</p>
      </div>
      <ol>
        <li data-in>
          <div>
            <h3>Open the file</h3>
            <p>Tap the download notification, or find it in your browser’s downloads.</p>
          </div>
          <div className="dlg">
            <div className="r">
              <Download className="ic" aria-hidden />
              <span>
                <b>{APP_FILE}</b>Download complete
              </span>
            </div>
            <div className="pb">
              <i />
            </div>
          </div>
        </li>
        <li data-in>
          <div>
            <h3>Allow your browser</h3>
            <p>If Android stops you, tap Settings, turn this on and go back.</p>
          </div>
          <div className="dlg">
            <div className="r">
              <span>
                <b>Allow from this source</b>Install unknown apps
              </span>
              <i className="sw" />
            </div>
          </div>
        </li>
        <li data-in>
          <div>
            <h3>Tap Install</h3>
            <p>Wait for it to finish, then tap Open.</p>
          </div>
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
        </li>
        <li data-in>
          <div>
            <h3>Set your block</h3>
            <p>Sign in, choose where you live and order.</p>
          </div>
          <div className="dlg">
            <div className="r">
              <MapPin className="ic pinic" aria-hidden />
              <span>
                <b>Hostel A</b>Room 214
              </span>
            </div>
          </div>
        </li>
      </ol>
      <p className="safe">Only install Zappit from zappit.shop. It never needs your contacts, camera or SMS.</p>
    </section>
  );
}
