import { useState, useEffect } from "react";
import { ACCENT, BORDER, MUTED, SURFACE, TEXT, FONT_DISPLAY, FONT_BODY } from "../theme.js";
import FadeSection from "./FadeSection.jsx";

function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: ACCENT,
      letterSpacing: "0.2em", textTransform: "uppercase",
      marginBottom: "2rem", display: "flex", alignItems: "center", gap: "1rem",
    }}>
      <span>{children}</span>
      <span style={{ flex: 1, maxWidth: 60, height: 1, background: BORDER }} />
    </div>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    try {
      const response = await fetch("https://formspree.io/f/xbdezqya", {
        method: "POST",
        body: formData,
        headers: { "Accept": "application/json" }
      });
      if (response.ok) {
        setSent(true);
      }
    } catch (error) {
      console.error("Submission failed", error);
    }
  };

  const inputStyle = {
    background: SURFACE, border: `1px solid ${BORDER}`, borderRadius: "2px",
    padding: "0.85rem 1rem", color: TEXT, fontFamily: FONT_BODY,
    fontSize: "0.9rem", outline: "none", width: "100%",
    transition: "border-color 0.2s"
  };

  return (
    <section id="contact" style={{ 
      padding: isMobile ? "3rem 1rem" : "5rem 3rem", 
      borderTop: `1px solid ${BORDER}`, 
      maxWidth: "1100px", 
      margin: "0 auto" 
    }}>
      <FadeSection>
        <SectionLabel>Contact</SectionLabel>

        <div style={{ 
          display: "flex", 
          flexDirection: isMobile ? "column" : "row", 
          gap: isMobile ? "2.5rem" : "5rem" 
        }}>
          
          <div style={{ flex: 1 }}>
            <h2 style={{
              fontFamily: FONT_DISPLAY, 
              fontSize: isMobile ? "2rem" : "2.5rem",
              fontWeight: 700, color: "#fff", marginBottom: "1rem", 
              letterSpacing: "-0.02em"
            }}>
              Let's build something.
            </h2>
            <p style={{ 
              fontFamily: FONT_BODY, fontSize: "1.1rem", color: MUTED, 
              lineHeight: 1.7, maxWidth: "400px" 
            }}>
              Open to freelance projects, full-time roles, and interesting collaborations. 
              Let’s discuss how we can work together.
            </p>
          </div>

          <div style={{ flex: 1, width: "100%", maxWidth: "500px" }}>
            {sent ? (
              <p style={{ fontFamily: FONT_DISPLAY, fontSize: "1rem", color: ACCENT }}>
                ✓ Message sent. I'll be in touch soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <input name="name" placeholder="Name" required style={inputStyle} onFocus={(e) => e.target.style.borderColor = ACCENT} onBlur={(e) => e.target.style.borderColor = BORDER} />
                <input name="email" type="email" placeholder="Email" required style={inputStyle} onFocus={(e) => e.target.style.borderColor = ACCENT} onBlur={(e) => e.target.style.borderColor = BORDER} />
                <textarea
                  name="message"
                  placeholder="What are you building?"
                  required
                  style={{ ...inputStyle, minHeight: "140px", resize: "vertical" }}
                  onFocus={(e) => e.target.style.borderColor = ACCENT}
                  onBlur={(e) => e.target.style.borderColor = BORDER}
                />
                <button
                  type="submit"
                  style={{
                    background: ACCENT, color: "#000", border: "none",
                    padding: "0.9rem 2rem", fontFamily: FONT_DISPLAY,
                    fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em",
                    cursor: "pointer", borderRadius: "2px", textTransform: "uppercase",
                    transition: "opacity 0.2s", width: isMobile ? "100%" : "auto"
                  }}
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </FadeSection>
    </section>
  );
}