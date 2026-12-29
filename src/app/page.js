import Hero from "./components/home/Hero";
import Marquee from "./components/home/Marquee";
import Platform from "./components/home/Platform";
import HowItWorks from "./components/home/HowItWorks";
import WhoItsFor from "./components/home/WhoItsFor";
import Pricing from "./components/home/Pricing";
import FinalCTA from "./components/home/FinalCTA";
import Footer from "./components/home/Footer";
import FAQ from "./components/home/FAQ";
import DesktopApp from "./components/home/DesktopApp";

export default function Home() {
  return (
    <div>
      <Hero />
      <Marquee />
      <Platform />
      <HowItWorks />
      <Marquee />
      <WhoItsFor />
      <DesktopApp />
      <Pricing />
      <Marquee />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}