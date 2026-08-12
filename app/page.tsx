import Footer from "@/components/Footer";
import Hero from "@/components/layout/Hero";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import FinalCTA from "@/components/sections/FinalCTA";
import Process from "@/components/sections/Process";
import Services from "@/components/sections/Services";
import Technologies from "@/components/sections/Technologies";
import TrustedBy from "@/components/sections/TrustedBy";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <>
    <Navbar/>
   
    <Hero/>
    <About/>
    <Services/>
    <TrustedBy/>
    <WhyChooseUs/>
    <Technologies/>
  <Process/>
  <FinalCTA/>
  <Contact/>
     <Footer/>
    </>
  );
}