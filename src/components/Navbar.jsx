import { useState, useEffect } from "react";
import { ACCENT, BORDER, MUTED, SURFACE, FONT_DISPLAY } from "../theme.js";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

// --- Clean SVG Icon Set ---
const Icons = {
  home: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  work: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>
    </svg>
  ),
  stack: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-10 5 10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>
    </svg>
  ),
  about: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  contact: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>
  )
};

const NAV_ITEMS = [
  { id: "top", label: "Home", icon: Icons.home },
  { id: "work", label: "Projects", icon: Icons.work },
  { id: "stack", label: "Stack", icon: Icons.stack }, // 👈 Added Stack Section here
  { id: "about", label: "About", icon: Icons.about },
  { id: "contact", label: "Contact", icon: Icons.contact }
];

export default function Navbar({ visible }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (id) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollTo(id);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: isMobile ? "auto" : "1.5rem", 
      bottom: isMobile ? "1.5rem" : "auto", 
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 1000,
      opacity: visible ? 1 : 0,
      transition: "opacity 0.4s ease, transform 0.4s ease"
    }}>
      <nav style={{
        display: "flex",
        gap: "0.5rem",
        alignItems: "center",
        background: "rgba(10, 10, 12, 0.8)", 
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid ${BORDER}`,
        borderRadius: "9999px", 
        padding: "0.4rem",
        boxShadow: "0 12px 40px -12px rgba(0,0,0,0.7)"
      }}>
        {NAV_ITEMS.map((item) => {
          const IconComponent = item.icon;
          const isHovered = hoveredItem === item.id;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
              onClick={() => handleNavClick(item.id)}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                cursor: "pointer",
                color: isHovered ? ACCENT : MUTED,
                background: isHovered ? "rgba(255, 255, 255, 0.05)" : "transparent",
                transition: "color 0.2s ease, background-color 0.2s ease"
              }}
            >
              {/* Icon Image */}
              <IconComponent />

              {/* Tooltip Box */}
              <div style={{
                position: "absolute",
                bottom: isMobile ? "55px" : "auto",
                top: isMobile ? "auto" : "55px",
                left: "50%",
                transform: isHovered ? "translateX(-50%) scale(1)" : "translateX(-50%) scale(0.95)",
                opacity: isHovered ? 1 : 0,
                pointerEvents: "none",
                visibility: isHovered ? "visible" : "hidden",
                
                // Styling
                background: SURFACE,
                border: `1px solid ${BORDER}`,
                padding: "0.4rem 0.8rem",
                borderRadius: "6px",
                fontFamily: FONT_DISPLAY,
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                color: "#fff",
                whiteSpace: "nowrap",
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                transition: "opacity 0.15s ease, transform 0.15s ease, visibility 0.15s"
              }}>
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );
}