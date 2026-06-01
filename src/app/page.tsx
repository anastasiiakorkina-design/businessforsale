import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import FeaturedListings from "@/components/FeaturedListings";
import BuySection from "@/components/BuySection";
import SellSection from "@/components/SellSection";
import IndustriesSection from "@/components/IndustriesSection";
import ValuationTool from "@/components/ValuationTool";
import DealProcess from "@/components/DealProcess";
import SuccessStories from "@/components/SuccessStories";
import InvestorNetwork from "@/components/InvestorNetwork";
import InsightsHub from "@/components/InsightsHub";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617]">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <FeaturedListings />
      <BuySection />
      <SellSection />
      <IndustriesSection />
      <ValuationTool />
      <DealProcess />
      <SuccessStories />
      <InvestorNetwork />
      <InsightsHub />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}
