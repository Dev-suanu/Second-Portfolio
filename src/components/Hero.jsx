import { useState, useEffect } from "react";
import { ACCENT, BG, BORDER, MUTED, SURFACE, TEXT, FONT_DISPLAY, FONT_BODY } from "../theme.js";

const FULL_TITLE = "Software\nDeveloper.";

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function ProfilePhoto({ photoParallaxY, visible, isMobile }) {
  // Disable heavy parallax tracking on mobile viewports for smooth scrolling
  const currentY = isMobile ? 0 : photoParallaxY;

  return (
    <div style={{
      opacity: visible ? 1 : 0, 
      transition: "opacity 0.8s ease 0.5s",
      transform: `translateY(${-currentY}px)`,
      flexShrink: 0,
      order: isMobile ? 2 : "unset", 
      marginTop: isMobile ? "2.5rem" : "0"
    }}>
      <div style={{ position: "relative", width: isMobile ? 180 : 220, height: isMobile ? 180 : 220, margin: "0 auto" }}>
        {/* Spinning dashed ring */}
        <div style={{
          position: "absolute", inset: -10, borderRadius: "50%",
          border: `1px dashed ${ACCENT}33`,
          animation: "spin 18s linear infinite",
        }} />
        {/* Pulsing accent ring */}
        <div style={{
          position: "absolute", inset: -4, borderRadius: "50%",
          border: `1.5px solid ${ACCENT}22`,
          animation: "ringPulse 3s ease-out infinite",
        }} />
        {/* Photo circle */}
        <div style={{
          width: "100%", height: "100%", borderRadius: "50%",
          border: `2px solid ${ACCENT}55`,
          overflow: "hidden", position: "relative",
          background: SURFACE,
        }}>
          {/* REMOVED THE SCANLINE OVERLAY DIV FROM HERE */}
          <img
            src="/hero5.png"
            alt="Profile photo"
            style={{ width: "100%", height: "100%", objectFit: "cover",filter: "brightness(70%)", display: "block" }}
            onError={(e) => { e.target.style.display = "none"; }}
          />
          {/* Fallback initials */}
          <div style={{
            position: "absolute", inset: 0, display: "flex", alignItems: "center",
            justifyContent: "center", fontFamily: FONT_DISPLAY,
            fontSize: isMobile ? "2rem" : "2.5rem", fontWeight: 700, color: ACCENT,
            background: SURFACE, zIndex: -1,
          }}>
            LS
          </div>
        </div>

        <div style={{ position: "absolute", top: 8, right: 0, width: 8, height: 8, background: ACCENT, borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: 12, left: 2, width: 5, height: 5, background: `${ACCENT}55`, borderRadius: "50%" }} />
      </div>

      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: "0.75rem", color: ACCENT, letterSpacing: "0.12em" }}>
          Lucky Suanu
        </div>
        <div style={{ fontFamily: FONT_DISPLAY, fontSize: "0.65rem", color: MUTED, letterSpacing: "0.08em", marginTop: "0.25rem" }}>
          Port Harcourt, NG
        </div>
      </div>
    </div>
  );
}

export default function Hero({ photoParallaxY }) {
  const [displayText, setDisplayText] = useState("");
  const [titleDone, setTitleDone]     = useState(false);
  const [visible, setVisible]         = useState(false);
  const [isMobile, setIsMobile]       = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 868);
    handleResize();
    window.addEventListener("resize", handleResize);

    const t = setTimeout(() => setVisible(true), 100);
    let i = 0;
    const interval = setInterval(() => {
      if (i <= FULL_TITLE.length) { setDisplayText(FULL_TITLE.slice(0, i)); i++; }
      else { setTitleDone(true); clearInterval(interval); }
    }, 50);

    return () => { 
      window.removeEventListener("resize", handleResize);
      clearTimeout(t); 
      clearInterval(interval); 
    };
  }, []);

  return (
    <section style={{
      padding: isMobile ? "3rem 1.5rem 4rem" : "6rem 3rem 5rem",
      display: "grid", 
      gridTemplateColumns: isMobile ? "1fr" : "1fr auto",
      gap: isMobile ? "1.5rem" : "4rem", 
      alignItems: "center",
      maxWidth: "1100px", 
      margin: "0 auto",
    }}>
      {/* Text side */}
      <div style={{ 
        textAlign: isMobile ? "center" : "left",
        order: isMobile ? 1 : "unset" // Forces text wrapper to load first on phone screens
      }}>
        {/* Available badge */}
        <div style={{
          fontFamily: FONT_DISPLAY, fontSize: "0.72rem", color: ACCENT,
          letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1.5rem",
          display: "flex", alignItems: "center", justifyContent: isMobile ? "center" : "flex-start", gap: "0.75rem",
          opacity: visible ? 1 : 0, transition: "opacity 0.5s ease 0.3s",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT, display: "inline-block", animation: "pulse 2s infinite" }} />
          Available for work
        </div>

        {/* Typewriter title */}
        <h1 style={{
          fontFamily: FONT_DISPLAY,
          fontSize: "clamp(2.4rem, 8vw, 4.5rem)", 
          fontWeight: 700, lineHeight: 1.05,
          margin: "0 0 1.5rem", letterSpacing: "-0.03em", color: "#fff",
          opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 0.4s",
        }}>
          {displayText.split("\n").map((line, i, arr) => (
            <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
          ))}
          {!titleDone && (
            <span style={{
              display: "inline-block", width: "0.07em", height: "0.85em",
              background: ACCENT, marginLeft: 4, verticalAlign: "middle",
              animation: "blink 1s step-end infinite",
            }} />
          )}
        </h1>

        <p style={{
          fontFamily: FONT_BODY, fontSize: "1rem", color: MUTED, lineHeight: 1.75,
          maxWidth: "480px", 
          margin: isMobile ? "0 auto 2.5rem" : "0 0 2.5rem",
          opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 0.6s",
        }}>
          I craft pixel-perfect interfaces and design systems that balance aesthetics
          with performance. 5 years turning Figma files into fast, accessible React apps.
        </p>

        {/* CTAs */}
        <div style={{
          display: "flex", 
          gap: "0.75rem", 
          flexWrap: "wrap",
          justifyContent: isMobile ? "center" : "flex-start",
          opacity: visible ? 1 : 0, transition: "opacity 0.6s ease 0.8s",
        }}>
          <button
            className="btn-primary"
            onClick={() => scrollTo("work")}
            style={{
              background: ACCENT, color: "#000", border: "none",
              padding: "0.7rem 1.6rem", fontFamily: FONT_DISPLAY,
              fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em",
              cursor: "pointer", borderRadius: "2px", textTransform: "uppercase",
              transition: "opacity 0.2s",
            }}
          >
            View work
          </button>
          <button
            className="btn-secondary"
            onClick={() => scrollTo("contact")}
            style={{
              background: "transparent", color: TEXT,
              border: `1px solid ${BORDER}`, padding: "0.7rem 1.6rem",
              fontFamily: FONT_DISPLAY, fontSize: "0.75rem",
              letterSpacing: "0.08em", cursor: "pointer", borderRadius: "2px",
              textTransform: "uppercase", transition: "border-color 0.2s, color 0.2s",
            }}
          >
            Get in touch
          </button>
        </div>
      </div>

      {/* Photo side */}
      <ProfilePhoto photoParallaxY={photoParallaxY} visible={visible} isMobile={isMobile} />
    </section>
  );
}