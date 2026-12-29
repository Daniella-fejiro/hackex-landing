import Hero from "./components/home/Hero";
import Marquee from "./components/home/Marquee";
import Platform from "./components/home/Platform";
import HowItWorks from "./components/home/HowItWorks";
import WhoItsFor from "./components/home/WhoItsFor";
import Pricing from "./components/home/Pricing";
import FinalCTA from "./components/home/FinalCTA";
import Footer from "./components/home/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <Marquee />
      <Platform />
      <HowItWorks />
      <Marquee />
      <WhoItsFor />
      <Pricing />
      <Marquee />
      <FinalCTA />
      <Footer />
    </div>
  );
}