import { useState, useEffect } from "react";
import logoImg from "@/imports/Logo.jpeg";

const EQ_DELAYS = [0, 0.15, 0.3, 0.45, 0.6];

export function Loader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">("visible");

  useEffect(() => {
    /* Start fade after 1.6 s, remove from DOM after fade completes */
    const fadeTimer   = setTimeout(() => setPhase("fading"), 1600);
    const removeTimer = setTimeout(() => setPhase("gone"),   2350);
    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      style={{
        position:   "fixed",
        inset:      0,
        zIndex:     9999,
        background: "#131C25",
        display:    "flex",
        flexDirection: "column",
        alignItems:    "center",
        justifyContent: "center",
        gap: 28,
        opacity:    phase === "fading" ? 0 : 1,
        transition: "opacity 0.75s ease",
        pointerEvents: phase === "fading" ? "none" : "auto",
      }}
    >
      {/* Logo mark */}
      <img
        src={logoImg}
        alt="VS Creation"
        style={{ width: 96, height: 96, objectFit: "contain", background: "#131C25" }}
      />

      {/* Brand text */}
      <div
        style={{
          fontFamily:    "'Space Grotesk', sans-serif",
          fontSize:      18,
          fontWeight:    700,
          letterSpacing: "0.08em",
          color:         "#E1F2F0",
        }}
      >
        VS CREATION&nbsp;
        <span
          style={{
            background:             "linear-gradient(90deg, #F3B982, #E1F2F0)",
            WebkitBackgroundClip:   "text",
            WebkitTextFillColor:    "transparent",
          }}
        >
          DJ EVENTS
        </span>
      </div>

      {/* Animated EQ bars */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 38 }}>
        {EQ_DELAYS.map((delay, i) => (
          <span
            key={i}
            style={{
              display:         "block",
              width:           6,
              height:          "100%",
              borderRadius:    3,
              background:      "linear-gradient(180deg, #F3B982, #C07830)",
              transformOrigin: "bottom",
              animation:       `eqLoaderBar 1.1s ease-in-out ${delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Tagline */}
      <p
        style={{
          fontSize:      11,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color:         "rgba(225,242,240,0.4)",
          margin:        0,
        }}
      >
        Ennore · Chennai · Tamil Nadu
      </p>
    </div>
  );
}
