import NetworkBackground from "./components/NetworkBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CyberSkills from "./components/CyberSkills";
import TechSkills from "./components/TechSkills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <NetworkBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <CyberSkills />
        <TechSkills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
