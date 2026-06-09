import { useRef } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Certification from "./components/Certification";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  const homeRef = useRef(null);
  const statsRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);

  return (
    <>
      <Navbar
        homeRef={homeRef}
        statsRef={statsRef}
        aboutRef={aboutRef}
        servicesRef={servicesRef}
      />

      <div ref={homeRef}>
        <Hero
          aboutRef={aboutRef}
          servicesRef={servicesRef}
        />
      </div>

      <Certification />

      <div ref={statsRef}>
        <Stats />
      </div>

      <div ref={aboutRef}>
        <About />
      </div>

      <div ref={servicesRef}>
        <Services />
      </div>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />
    </>
  );
}

export default App;