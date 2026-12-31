import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { DownloadToken } from "@/components/DownloadToken";
import { Footer } from "@/components/Footer";
import { InstallSteps } from "@/components/InstallSteps";
import { APP_SIZE_MB, SITE_NAME } from "@/lib/site";

const description = `Get the official ${SITE_NAME} Android app directly, without the Play Store. Order from campus canteens and track your delivery live.`;

export const metadata: Metadata = {
  title: `Download ${SITE_NAME} — Android APK`,
  description,
  alternates: { canonical: "/download" },
  openGraph: { title: `Download ${SITE_NAME} — Android APK`, description, url: "/download", images: ["/icon.png"] },
};

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="get-app">
          <h1>Download Zappit for Android</h1>
          <p>Tap the token to get the app file. It is about {APP_SIZE_MB} MB.</p>
          <DownloadToken />
        </section>
        <InstallSteps />
      </main>
      <Footer />
    </>
  );
}
