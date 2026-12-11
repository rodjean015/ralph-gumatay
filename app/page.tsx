import About from "./components/About";
import Contact from "./components/Contact";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import Services from "./components/Services";
import Tools from "./components/Tools";
import Work from "./components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Services />
        <Work />
        <Tools />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
