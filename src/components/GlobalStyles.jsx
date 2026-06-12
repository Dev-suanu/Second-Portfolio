import { ACCENT, BG, TEXT, BORDER } from "../theme.js";

export default function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Inter:wght@400;500&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: ${BG}; overflow-x: hidden; }

      @keyframes blink      { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes pulse      { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.8)} }
      @keyframes ringPulse  { 0%{box-shadow:0 0 0 0 #00FF8844} 70%{box-shadow:0 0 0 18px #00FF8800} 100%{box-shadow:0 0 0 0 #00FF8800} }
      @keyframes spin       { to { transform: rotate(360deg); } }
      @keyframes floatUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

      ::selection { background: #00FF8833; color: ${ACCENT}; }
      ::-webkit-scrollbar       { width: 3px; }
      ::-webkit-scrollbar-track { background: ${BG}; }
      ::-webkit-scrollbar-thumb { background: #222; border-radius: 2px; }

      .nav-link:hover       { color: ${ACCENT} !important; }
      .skill-chip:hover     { border-color: #ffffff22 !important; color: ${TEXT} !important; background: #181818 !important; transform: translateY(-2px); }
      .project-card:hover   { background: #141414 !important; }
      .project-card:hover .proj-arrow { opacity: 1 !important; transform: translateX(0) !important; }
      .social-link:hover    { color: ${ACCENT} !important; }
      .btn-secondary:hover  { border-color: ${ACCENT} !important; color: ${ACCENT} !important; }
      .btn-primary:hover    { opacity: 0.85 !important; }
    `}</style>
  );
}