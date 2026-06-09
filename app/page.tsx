import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { Products } from "@/components/Products";
import { TileMatching } from "@/components/TileMatching";
import { WhyUs } from "@/components/WhyUs";
import { Delivery } from "@/components/Delivery";
import { Reviews } from "@/components/Reviews";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Products />
        <TileMatching />
        <WhyUs />
        <Delivery />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
