"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { APP_URL, APP_VERSION } from "@/lib/site";

// The main download button: a counter token whose stub tears off when you take it.
// The stub shows a QR code on wide screens and an arrow on phones.
export function DownloadToken() {
  const [torn, setTorn] = useState(false);

  function tear() {
    setTorn(true);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The link itself starts the download. Then show what Android will ask.
    setTimeout(() => document.getElementById("install")?.scrollIntoView({ behavior: calm ? "auto" : "smooth" }), calm ? 0 : 420);
    setTimeout(() => setTorn(false), 1800);
  }

  return (
    <a className={`tk${torn ? " torn" : ""}`} href={APP_URL} download="ZAPPIT.apk" onClick={tear}>
      <span className="a">
        <b>
          <Download className="ic" aria-hidden />
          Download Zappit
        </b>
        <span>Free, version {APP_VERSION}</span>
      </span>
      <span className="b">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/qr-download.svg" width={92} height={92} alt="QR code for zappit.shop/download" />
        <Download className="ic" aria-hidden />
      </span>
    </a>
  );
}
