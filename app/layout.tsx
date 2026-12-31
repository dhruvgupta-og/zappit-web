import type { Metadata, Viewport } from "next";
import { Figtree, Outfit } from "next/font/google";
import { Motion } from "@/components/Motion";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zappit.shop"),
  manifest: "/manifest.json",
  title: "Zappit: canteen food at your hostel door",
  description:
    "Campus food delivery for students. Order from the canteens on your campus, pay by UPI and follow the rider to your block. Download the Android app at zappit.shop.",
  icons: {
    icon: "/favicon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${figtree.variable} antialiased`}>
      <body className="selection:bg-primary selection:text-background">
        {/* Turns the scroll scenes on before the first paint, unless motion is reduced */}
        <script
          dangerouslySetInnerHTML={{
            __html: "matchMedia('(prefers-reduced-motion:reduce)').matches||document.documentElement.classList.add('live')",
          }}
        />
        {children}
        <Motion />
      </body>
    </html>
  );
}
