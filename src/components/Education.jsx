import { useState, useEffect } from "react"; // Ensure these are imported
import { ACCENT, BORDER, MUTED, SURFACE, FONT_DISPLAY, FONT_BODY } from "../theme.js";
import { EDUCATION } from "../data/index.js";
import FadeSection from "./FadeSection.jsx";

export default function Education() { // Remove the prop, handle state internally
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section style={{ padding: isMobile ? "2rem 1rem" : "3rem 3rem", maxWidth: "1100px", margin: "0 auto" }}>
      <FadeSection>
        {/* Section Label */}
        <div style={{
          fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
          letterSpacing: "0.2em", textTransform: "uppercase",
          marginBottom: "3rem", display: "flex", alignItems: "center",
          justifyContent: "flex-start",
        }}>
          <span>Education</span>
          <span style={{ flex: isMobile ? "none" : 1, width: isMobile ? 30 : 60, height: 1, background: BORDER }} />
        </div>

        {/* List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {EDUCATION.map((edu, i) => (
            <div key={i} style={{ 
              display: "flex", 
              flexDirection: isMobile ? "column" : "row", 
              gap: "1.5rem", 
              alignItems: isMobile ? "center" : "flex-start", // Logo stays on top when column
              textAlign: isMobile ? "center" : "left",
              maxWidth: "850px",
              marginLeft: isMobile ? "0" : "1.5rem"
            }}>
              {/* Logo */}
              <div style={{
                width: "60px", height: "60px", borderRadius: "12px",
                background: SURFACE, border: `1px solid ${BORDER}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0
              }}>
                <img src={edu.logo} alt={edu.institution} style={{ width: "70%", height: "70%", objectFit: "contain" }} />
              </div>

              {/* Text */}
              <div style={{ flex: 1, width: "100%" }}>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: "1.2rem", color: "#fff", margin: 0, fontWeight: 700 }}>
                  {edu.institution}
                </h3>
                <div style={{ fontFamily: FONT_BODY, fontSize: "0.9rem", color: ACCENT, margin: "0.2rem 0" }}>
                  {edu.degree}
                </div>
                <div style={{ fontSize: "0.85rem", color: MUTED }}>
                  {edu.grade} • {edu.period}
                </div>
              </div>
            </div>
          ))}
        </div>
      </FadeSection>
    </section>
  );
}