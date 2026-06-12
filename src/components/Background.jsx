import { BG } from "../theme.js";

export default function Background({ mousePos, gridParallaxY }) {
  return (
    <>
      {/* Mouse spotlight */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, #00FF8808 0%, transparent 60%)`,
        transition: "background 0.1s",
      }} />

      {/* Dot grid */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        transform: `translateY(${gridParallaxY}px)`,
        backgroundImage: `radial-gradient(circle, #2a2a2a 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
        opacity: 0.6,
      }} />

      {/* Bottom fade */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0, height: "200px",
        background: `linear-gradient(transparent, ${BG})`,
        pointerEvents: "none", zIndex: 1,
      }} />
    </>
  );
}