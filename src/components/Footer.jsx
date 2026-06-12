import { useState } from "react";
import { ACCENT, BORDER, MUTED, FONT_DISPLAY } from "../theme.js";

const SOCIAL_LINKS = ["GitHub", "LinkedIn", "Twitter"];

export default function Footer() {
  const [hovered, setHovered] = useState(null);

  return (
    <footer style={{
      borderTop: `1px solid ${BORDER}`, padding: "2rem 3rem",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: "1rem",
      maxWidth: "1100px", margin: "0 auto",
    }}>
      <span style={{ fontFamily: FONT_DISPLAY, fontSize: "0.68rem", color: MUTED, letterSpacing: "0.05em" }}>
        © 2025 — All rights reserved
      </span>

    </footer>
  );
}