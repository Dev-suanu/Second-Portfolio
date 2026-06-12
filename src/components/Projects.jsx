import { useState, useEffect } from "react";
import { ACCENT, BORDER, SURFACE, MUTED, FONT_DISPLAY, FONT_BODY } from "../theme.js";
import { PROJECTS } from "../data/index.js";
import FadeSection from "./FadeSection.jsx";

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "2rem", display: "flex", alignItems: "center",
      justifyContent: "flex-start", gap: "1rem",
    }}>
      <span>{children}</span>
      <span style={{ flex: 1, height: 1, background: BORDER }} />
    </div>
  );
}

function ProjectCard({ project, isMobile }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: SURFACE,
        border: `1px solid ${isHovered ? ACCENT : BORDER}`,
        borderRadius: "8px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.3s ease",
        transform: isHovered && !isMobile ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* 📸 Screenshot Container */}
      <div style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        overflow: "hidden",
        background: "#16110F",
        borderBottom: `1px solid ${BORDER}`,
      }}>
        {/* 🚧 In Development Flag */}
        {project.inDev && (
          <div style={{
            position: "absolute", top: "10px", right: "10px",
            background: "rgba(0,0,0,0.8)", color: ACCENT,
            fontFamily: FONT_DISPLAY, fontSize: "0.6rem",
            padding: "0.3rem 0.6rem", borderRadius: "4px",
            border: `1px solid ${ACCENT}`, textTransform: "uppercase",
            letterSpacing: "0.05em", zIndex: 10
          }}>
            In Development
          </div>
        )}

        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            transition: "transform 0.4s ease",
            transform: isHovered && !isMobile ? "scale(1.05)" : "scale(1)"
          }}
        />
      </div>

      {/* 📝 Content Block */}
      <div style={{ padding: "1.1rem", display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
          <span style={{
            fontFamily: FONT_DISPLAY, fontSize: "0.6rem", color: ACCENT,
            letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 700
          }}>
            {project.tag}
          </span>
          
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            style={{
              display: "flex", alignItems: "center", gap: "0.4rem",
              fontFamily: FONT_DISPLAY, fontSize: "0.6rem", color: "#fff",
              textDecoration: "none", fontWeight: 700, background: BORDER,
              padding: "0.3rem 0.6rem", borderRadius: "4px",
              transition: "background 0.2s ease"
            }}
            onMouseEnter={(e) => e.target.style.background = ACCENT}
            onMouseLeave={(e) => e.target.style.background = BORDER}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
            PREVIEW
          </a>
        </div>

        <h3 style={{ fontFamily: FONT_DISPLAY, fontSize: "1.1rem", color: "#fff", fontWeight: 700, margin: "0 0 0.5rem" }}>
          {project.title}
        </h3>

        <p style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: MUTED, lineHeight: 1.5, margin: "0 0 1.25rem", flex: 1 }}>
          {project.desc}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {project.stack.map((tech) => (
            <span key={tech} style={{
              fontFamily: FONT_BODY, fontSize: "0.6rem", color: MUTED,
              border: `1px solid ${BORDER}`, padding: "0.1rem 0.4rem", borderRadius: "3px"
            }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="work" style={{
      padding: isMobile ? "3rem 1rem" : "5rem 3rem",
      borderTop: `1px solid ${BORDER}`,
      maxWidth: "1100px",
      margin: "0 auto"
    }}>
      <FadeSection>
        <SectionLabel>Selected Work</SectionLabel>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.25rem"
        }}>
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} project={project} isMobile={isMobile} />
          ))}
        </div>
      </FadeSection>
    </section>
  );
}