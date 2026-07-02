import { useEffect, useRef } from "react";

export function CursorEffect() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* Desktop-only — skip on touch devices */
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const dot  = dotRef.current!;
    const ring = ringRef.current!;

    dot.style.opacity  = "1";
    ring.style.opacity = "1";

    let mx = 0, my = 0, rx = 0, ry = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };

    const lerp = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      rafId = requestAnimationFrame(lerp);
    };
    rafId = requestAnimationFrame(lerp);

    window.addEventListener("mousemove", onMove, { passive: true });

    /* Expand ring on interactive elements */
    const expand = () => ring.classList.add("cursor-ring-active");
    const shrink = () => ring.classList.remove("cursor-ring-active");

    const targets = () =>
      document.querySelectorAll("a, button, [role='button'], input, select, textarea");

    const attach = () => {
      targets().forEach(el => {
        el.addEventListener("mouseenter", expand);
        el.addEventListener("mouseleave", shrink);
      });
    };
    attach();

    /* Re-attach when DOM changes (e.g. loader removed) */
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      {/* Dot — snaps instantly to cursor */}
      <div
        ref={dotRef}
        aria-hidden
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          pointerEvents: "none",
          zIndex:        9999,
          borderRadius:  "50%",
          width:         7,
          height:        7,
          background:    "#F3B982",
          boxShadow:     "0 0 10px rgba(243,185,130,0.9)",
          willChange:    "transform",
          opacity:       0,
          transition:    "opacity .3s",
        }}
      />

      {/* Ring — follows with smooth lerp lag */}
      <div
        ref={ringRef}
        aria-hidden
        style={{
          position:      "fixed",
          top:           0,
          left:          0,
          pointerEvents: "none",
          zIndex:        9998,
          borderRadius:  "50%",
          width:         34,
          height:        34,
          border:        "1.5px solid rgba(243,185,130,0.55)",
          willChange:    "transform",
          opacity:       0,
          transition:    "opacity .3s, width .25s, height .25s, border-color .25s, background .25s",
        }}
      />
    </>
  );
}
