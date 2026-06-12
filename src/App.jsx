import { useState } from "react";
import { TEXT, FONT_BODY } from "./theme.js";
import { useParallax, useMousePosition } from "./hooks/index.js";

import GlobalStyles  from "./components/GlobalStyles.jsx";
import Background    from "./components/Background.jsx";
import Navbar        from "./components/Navbar.jsx";
import Hero          from "./components/Hero.jsx";
import Stack         from "./components/Stack.jsx";
import Projects      from "./components/Projects.jsx";
import About         from "./components/About.jsx";
import Contact       from "./components/Contact.jsx";
import Footer        from "./components/Footer.jsx";
import Experience    from "./components/Experience.jsx";
import Education from "./components/Education.jsx";


export default function App() {
  const scrollY   = useParallax();
  const mousePos  = useMousePosition();
  const [navVisible] = useState(true);   // nav fades in on mount via Hero's visible state

  const gridParallaxY  = scrollY * 0.05;
  const photoParallaxY = scrollY * 0.18;

  return (
    <>
      <GlobalStyles />

      <Background mousePos={mousePos} gridParallaxY={gridParallaxY} />

      <div style={{ position: "relative", zIndex: 2, color: TEXT, fontFamily: FONT_BODY, minHeight: "100vh" }}>
        <Navbar visible={navVisible} />
        <Hero   photoParallaxY={photoParallaxY} />
        <Stack />
        <Experience />
        <Education />
        <Projects />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}