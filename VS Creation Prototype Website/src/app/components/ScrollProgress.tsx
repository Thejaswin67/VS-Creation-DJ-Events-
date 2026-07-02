import { useState, useEffect } from "react";

export function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden
      style={{
        position:   "fixed",
        top:        0,
        left:       0,
        height:     3,
        width:      `${pct}%`,
        background: "linear-gradient(90deg, #F3B982, #E1F2F0, #F3B982)",
        boxShadow:  "0 0 10px rgba(243,185,130,0.8)",
        zIndex:     9000,
        pointerEvents: "none",
        transition: "width 0.08s linear",
      }}
    />
  );
}
