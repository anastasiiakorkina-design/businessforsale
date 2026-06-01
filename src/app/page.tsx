import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Listings from "@/components/Listings";
import Process from "@/components/Process";
import Valuation from "@/components/Valuation";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#080C14" }}>
      <Navigation />
      <Hero />
      <Services />
      <Listings />
      <Process />
      <Valuation />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
