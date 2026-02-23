import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InvestmentGuide } from "@/components/InvestmentGuide";
import { InvestmentPortal } from "@/components/InvestmentPortal";

export default function Home() {
  return (
    <div className="min-h-screen font-body selection:bg-primary/10 selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <InvestmentPortal />
        <InvestmentGuide />
      </main>
      <Footer />
    </div>
  );
}
