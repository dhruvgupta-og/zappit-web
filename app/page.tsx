import { ClosingDownload } from "@/components/ClosingDownload";
import { DayOnCampus } from "@/components/DayOnCampus";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { InstallSteps } from "@/components/InstallSteps";
import { Navbar } from "@/components/Navbar";
import { OrderStory } from "@/components/OrderStory";
import { Statement } from "@/components/Statement";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <OrderStory />
        <Statement />
        <DayOnCampus />
        <InstallSteps />
        <Faq />
        <ClosingDownload />
      </main>
      <Footer />
    </>
  );
}
