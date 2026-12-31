import { ClosingDownload } from "@/components/ClosingDownload";
import { DayOnCampus } from "@/components/DayOnCampus";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { InstallSteps } from "@/components/InstallSteps";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <DayOnCampus />
        <InstallSteps />
        <Faq />
        <ClosingDownload />
      </main>
      <Footer />
    </>
  );
}
