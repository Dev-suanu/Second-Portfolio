import { useState, useEffect } from "react";
import { ACCENT, BORDER, MUTED, SURFACE, FONT_DISPLAY, FONT_BODY } from "../theme.js";
import { EXPERIENCE } from "../data/index.js";
import FadeSection from "./FadeSection.jsx";

function SectionLabel({ children, isMobile }) {
  return (
    <div style={{
      fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "3rem", display: "flex", alignItems: "center",
      justifyContent: isMobile ? "center" : "flex-start", gap: "1rem",
    }}>
      <span>{children}</span>
      <span style={{ flex: isMobile ? "none" : 1, width: isMobile ? 30 : 60, height: 1, background: BORDER }} />
    </div>
  );
}

function TimelineItem({ item, isMobile }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative",
        paddingLeft: isMobile ? "2rem" : "3.5rem",
        paddingBottom: "3rem",
      }}
    >
      {/* 🔴 Timeline Node Dot */}
      <div style={{
        position: "absolute",
        left: isMobile ? "-4px" : "-6px",
        top: "4px",
        width: isMobile ? "9px" : "13px",
        height: isMobile ? "9px" : "13px",
        borderRadius: "50%",
        background: isHovered ? ACCENT : SURFACE,
        border: `2px solid ${ACCENT}`,
        zIndex: 5,
        transition: "all 0.2s ease",
        transform: isHovered ? "scale(1.2)" : "scale(1)",
      }} />

      {/* 📅 Period Badge */}
      <div style={{ fontFamily: FONT_DISPLAY, fontSize: "0.72rem", fontWeight: 600, color: ACCENT, marginBottom: "0.5rem" }}>
        {item.period}
      </div>

      {/* 🚀 Main Experience Container */}
      <div style={{ 
        display: "flex", 
        flexDirection: isMobile ? "column" : "row", 
        gap: isMobile ? "1rem" : "1.5rem", 
        alignItems: isMobile ? "center" : "flex-start",
        textAlign: isMobile ? "center" : "left"
      }}>
        
        {/* Left Column: Logo */}
        {item.logo && (
          <div style={{
            width: "60px",
            height: "60px",
            borderRadius: "12px",
            background: SURFACE,
            border: `1px solid ${BORDER}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
          }}>
            <img 
              src={item.logo} 
              alt={`${item.company} logo`}
              style={{ width: "70%", height: "70%", objectFit: "contain" }}
            />
          </div>
        )}

        {/* Right Column: Title and Description */}
        <div style={{ flex: 1 }}>
          <h3 style={{
            fontFamily: FONT_DISPLAY,
            fontSize: isMobile ? "1.1rem" : "1.3rem",
            color: "#fff",
            fontWeight: 700,
            margin: "0 0 0.5rem 0"
          }}>
            {item.role} 
            <span style={{ 
              color: MUTED, 
              display: "block", 
              fontSize: isMobile ? "0.9rem" : "1rem", 
              fontWeight: 400,
              marginTop: "0.2rem"
            }}>
              {item.company}
            </span>
          </h3>

          <p style={{
            fontFamily: FONT_BODY,
            fontSize: "0.9rem",
            color: MUTED,
            lineHeight: 1.6,
            maxWidth: "720px",
            margin: 0
          }}>
            {item.desc}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="about" style={{
      padding: isMobile ? "3rem 1rem" : "5rem 3rem",
      borderTop: `1px solid ${BORDER}`,
      maxWidth: "1100px",
      margin: "0 auto"
    }}>
      <FadeSection>
        <SectionLabel isMobile={false}>Experience</SectionLabel>

        <div style={{ 
          position: "relative", 
          marginLeft: isMobile ? "0.5rem" : "1.5rem", 
          maxWidth: "850px" 
        }}>
          {/* Main Background Track Line */}
          <div style={{
            position: "absolute",
            left: 0,
            top: "8px",
            bottom: "24px",
            width: "1px",
            background: BORDER,
            zIndex: 1
          }} />

          {EXPERIENCE.map((item, i) => (
            <TimelineItem key={i} item={item} isMobile={isMobile} />
          ))}
        </div>
      </FadeSection>
    </section>
  );
}