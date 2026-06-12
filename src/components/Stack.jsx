import { useState, useEffect } from "react";
import { ACCENT, BORDER, MUTED, SURFACE, FONT_DISPLAY } from "../theme.js";
import { SKILLS } from "../data/index.js";
import FadeSection from "./FadeSection.jsx";

function SectionLabel({ children, isMobile }) {
  return (
    <div style={{
      fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "2rem", display: "flex", 
      alignItems: "center", 
      justifyContent: isMobile ? "center" : "flex-start", 
      gap: "1rem",
    }}>
      <span>{children}</span>
      <span style={{ flex: isMobile ? "none" : 1, width: isMobile ? 30 : 60, height: 1, background: BORDER }} />
    </div>
  );
}

function SkillChip({ skill, isMobile }) {
  const isImage = skill.logo.includes(".");
  
  return (
    <div
      className="skill-chip"
      style={{
        background: SURFACE, 
        border: `1px solid ${BORDER}`, 
        // 1. Less rounded corners (6px instead of 8px or more)
        borderRadius: "6px",
        padding: "0.75rem 0.5rem", 
        display: "flex", 
        flexDirection: "column", 
        alignItems: "center", 
        gap: "0.5rem",
        // 2. Tighter, more uniform width
        width: isMobile ? "80px" : "100px", 
        transition: "all 0.2s ease",
        cursor: "default"
      }}
    >
      <div style={{ 
        width: "32px", 
        height: "32px", 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center" 
      }}>
        {isImage ? (
          <img src={skill.logo} alt={skill.name} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        ) : (
          <span dangerouslySetInnerHTML={{ __html: skill.logo }} style={{ display: "block", width: "100%", height: "100%" }} />
        )}
      </div>
      <span style={{ 
        fontFamily: FONT_DISPLAY,
        fontSize: "0.6rem", 
        fontWeight: 500, 
        color: "#fff",
        // 3. Changed from uppercase to normal casing for a cleaner look
        textTransform: "none", 
        letterSpacing: "0.02em",
        whiteSpace: "nowrap"
      }}>
        {skill.name}
      </span>
    </div>
  );
}

export default function Stack() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize(); 
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="stack" style={{ 
      padding: isMobile ? "3rem 1rem" : "4rem 3rem", 
      borderTop: `1px solid ${BORDER}`, 
      maxWidth: "1100px", 
      margin: "0 auto" 
    }}>
      <FadeSection>
        <SectionLabel isMobile={false}>Stack</SectionLabel>
        
        <div style={{ 
          display: "flex",
          flexWrap: "wrap",
          justifyContent: isMobile ? "center" : "flex-start",
          gap: "0.75rem"
        }}>
          {SKILLS.map((skill) => (
            <SkillChip key={skill.name} skill={skill} isMobile={isMobile} />
          ))}
        </div>
      </FadeSection>
    </section>
  );
}