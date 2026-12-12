import type { Metadata, Viewport } from "next";
import { Outfit, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zappit.shop"),
  manifest: "/manifest.json",
  title: "Zappit — Skip the walk. Not the meal.",
  description:
    "Campus food delivery for students. Order from every canteen, café and late-night stall on campus and get it at your hostel, lab or lecture hall. Download the Android app at zappit.shop.",
  icons: {
    icon: "/favicon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B132B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground selection:bg-primary selection:text-background font-sans">
        {children}
      </body>
    </html>
  );
}
