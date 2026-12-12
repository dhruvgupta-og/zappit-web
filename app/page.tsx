"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { Features } from "@/components/Features";
import { DayOnCampus } from "@/components/DayOnCampus";
import { CravingPicker } from "@/components/CravingPicker";
import { HowItWorks } from "@/components/HowItWorks";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScrollDelivery } from "@/components/ScrollDelivery";

export default function Home() {
  return (
    <ReactLenis root>
      <Navbar />
      {/* The delivery road covers this whole wrapper, top to bottom */}
      <div className="relative">
        <main>
          <HeroSection />
          <Features />
          <DayOnCampus />
          <HowItWorks />
          <CravingPicker />
          <FinalCTA />
        </main>
        <Footer />
        <ScrollDelivery />
      </div>
    </ReactLenis>
  );
}
