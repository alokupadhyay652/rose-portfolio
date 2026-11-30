import { useState, useEffect } from "react";
import Lenis from "lenis";
import RoseLoader from "./components/RoseLoader";
import FloatingPetals from "./components/FloatingPetals";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen relative">
      <RoseLoader onComplete={() => setLoaded(true)} />

      {loaded && (
        <>
          <FloatingPetals />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
          </main>
          <Contact />
        </>
      )}
    </div>
  );
}