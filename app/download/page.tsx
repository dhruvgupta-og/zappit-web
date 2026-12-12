import type { Metadata } from "next";
import { ArrowLeft, Download, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { APP_URL, APP_VERSION_LABEL, SITE_NAME } from "@/lib/site";

const description = `Get the official ${SITE_NAME} Android app directly, without the Play Store. Order from campus canteens and track your delivery live.`;

export const metadata: Metadata = {
  title: `Download ${SITE_NAME} — Android APK`,
  description,
  alternates: { canonical: "/download" },
  openGraph: { title: `Download ${SITE_NAME} — Android APK`, description, url: "/download", images: ["/icon.png"] },
};

const steps = [
  "Tap Download APK to get the latest Zappit Android package",
  "Open the downloaded file from your browser downloads or the notification shade",
  "If Android asks about installing unknown apps, tap Settings and turn on Allow from this source",
  "Tap Install and wait a few seconds for setup to finish",
  "Open Zappit, pick your hostel or department and start ordering",
];

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <main className="px-6 pb-24 pt-32 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <a href="/" className="inline-flex items-center gap-2 text-sm text-secondary transition-colors duration-150 hover:text-foreground">
            <ArrowLeft size={16} strokeWidth={1.5} />
            Back to Zappit
          </a>

          <p className="mt-8 text-sm text-muted">Official Android release</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.02em] md:text-5xl">Download {SITE_NAME}</h1>
          <p className="mt-6 text-lg leading-7 text-secondary">
            Get the official {SITE_NAME} Android app directly. Lightweight, easy on battery and built for quick campus
            food orders.
          </p>

          {/* Download card */}
          <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.png" alt={`${SITE_NAME} app icon`} className="h-16 w-16 rounded-xl" />
            <div className="flex-1">
              <p className="text-lg font-medium">{SITE_NAME} for Android</p>
              <p className="mt-1 text-sm tabular-nums text-muted">{APP_VERSION_LABEL} · APK · about 93 MB</p>
            </div>
            <a
              href={APP_URL}
              download="ZAPPIT.apk"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-medium text-background transition-colors duration-150 hover:bg-primary-hover active:scale-[0.98]"
            >
              <Download size={18} strokeWidth={1.5} />
              Download APK
            </a>
          </div>

          {/* Install steps */}
          <h2 className="mt-16 text-xl font-medium">How to install</h2>
          <ol className="mt-6 border-t border-line">
            {steps.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-line py-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line-strong text-sm tabular-nums text-secondary">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-base leading-6 text-secondary">{s}</p>
              </li>
            ))}
          </ol>

          {/* Safety note */}
          <div className="mt-12 flex gap-3 rounded-2xl border border-line bg-surface p-5 text-sm leading-6 text-secondary">
            <ShieldCheck size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-muted" />
            <p>
              <span className="text-foreground">Download only from this site.</span> Zappit never asks for unnecessary
              permissions like contacts, camera or SMS.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
