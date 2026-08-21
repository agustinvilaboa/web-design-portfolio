import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#090a0f] text-neutral-100 selection:bg-blue-600/30 selection:text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Portfolio />
        <Services />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
