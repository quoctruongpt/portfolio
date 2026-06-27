import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Highlights from "@/components/Highlights";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Philosophy from "@/components/Philosophy";
import Projects from "@/components/Projects";
import CaseStudy from "@/components/CaseStudy";
import Architecture from "@/components/Architecture";
import Timeline from "@/components/Timeline";
import Blog from "@/components/Blog";
import CV from "@/components/CV";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Services />
        <Skills />
        <Philosophy />
        <Projects />
        <CaseStudy />
        <Architecture />
        <Timeline />
        <Blog />
        <CV />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
