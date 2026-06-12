import { useState, useEffect } from "react";
import { ACCENT, BG, BORDER, MUTED, FONT_DISPLAY, FONT_BODY } from "../theme.js";
import FadeSection from "./FadeSection.jsx";

const STATS = [
  ["5+",   "Years exp."],
  ["20+",  "Projects shipped"],
  ["5",    "Open source libs"],
  ["100%", "Remote-ready"],
];

function SectionLabel({ children, isMobile }) {
  return (
    <div style={{
      fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "2rem", display: "flex", alignItems: "center",
      justifyContent: isMobile ? "center" : "flex-start", gap: "1rem",
    }}>
      <span>{children}</span>
      <span style={{ flex: isMobile ? "none" : 1, width: isMobile ? 30 : 60, height: 1, background: BORDER }} />
    </div>
  );
}

function StatGrid({ isMobile }) {
  return (
    <div style={{ 
      display: "grid", 
      // Keep a tight 2x2 grid on mobile and desktop, just scale padding down on small viewports
      gridTemplateColumns: "1fr 1fr", 
      gap: "1px", 
      background: BORDER, 
      border: `1px solid ${BORDER}` 
    }}>
      {STATS.map(([num, label]) => (
        <div key={label} style={{ background: BG, padding: isMobile ? "1rem" : "1.5rem" }}>
          <div style={{ 
            fontFamily: FONT_DISPLAY, 
            fontSize: isMobile ? "1.8rem" : "2.2rem", 
            fontWeight: 700, 
            color: "#fff", 
            lineHeight: 1, 
            marginBottom: "0.4rem" 
          }}>
            {num}
          </div>
          <div style={{ 
            fontFamily: FONT_DISPLAY, 
            fontSize: "0.62rem", 
            color: MUTED, 
            letterSpacing: "0.08em", 
            textTransform: "uppercase" 
          }}>
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="about" style={{ 
      // Drops outer padding on mobile devices for edge safety
      padding: isMobile ? "3.5rem 1rem" : "5rem 3rem", 
      borderTop: `1px solid ${BORDER}`, 
      maxWidth: "1100px", 
      margin: "0 auto" 
    }}>
      <FadeSection>
        <SectionLabel isMobile={false}>About</SectionLabel>
      </FadeSection>

      <div style={{ 
        display: "grid", 
        // 1 column stack layout on mobile devices, 2 equal columns on desktop viewports
        gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", 
        gap: isMobile ? "2rem" : "4rem", 
        alignItems: "start" 
      }}>
        <FadeSection delay={0.1}>
          <h2 style={{
            fontFamily: FONT_DISPLAY, 
            fontSize: isMobile ? "1.5rem" : "clamp(1.4rem, 3vw, 2.2rem)",
            fontWeight: 700, 
            color: "#fff", 
            marginBottom: "1.5rem", 
            letterSpacing: "-0.02em",
            textAlign: isMobile ? "center" : "left"
          }}>
            Building the web,<br />one component at a time.
          </h2>
          <p style={{ 
            fontFamily: FONT_BODY, 
            fontSize: "0.95rem", 
            color: MUTED, 
            lineHeight: 1.8, 
            marginBottom: "1rem",
            textAlign: isMobile ? "center" : "left" 
          }}>
            I’m a software developer obsessed with the intersection of design and engineering. I believe the best interfaces are invisible, they get out of the way and let users focus on what matters.

When I’m not building scalable systems or refining user experiences, I contribute to open source and mentor junior developers. Currently based in Nigeria, open to remote opportunities.
          </p>
        
        </FadeSection>

        <FadeSection delay={0.2}>
          <StatGrid isMobile={isMobile} />
        </FadeSection>
      </div>
    </section>
  );
}