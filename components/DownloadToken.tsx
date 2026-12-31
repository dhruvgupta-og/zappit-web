import { Download } from "lucide-react";
import { APP_FILE, APP_URL, APP_VERSION } from "@/lib/site";

// The download button: a counter token whose stub tears off when you take it.
// The stub shows a QR code on wide screens and an arrow on phones.
export function DownloadToken() {
  return (
    <a className="tk" href={APP_URL} download={APP_FILE} data-token>
      <span className="a">
        <b>Download Zappit</b>
        <span>Free for Android, version {APP_VERSION}</span>
      </span>
      <TokenStub />
    </a>
  );
}

/** With a pin, the stub starts as the app's PIN slip and turns into the QR code. */
export function TokenStub({ pin }: { pin?: string }) {
  return (
    <span className="b">
      {pin && (
        <span className="num" data-pin aria-hidden>
          {pin}
        </span>
      )}
      <span className="qr" data-get role="img" aria-label="QR code for zappit.shop/download" />
      <Download className="ic" data-get aria-hidden />
    </span>
  );
}
