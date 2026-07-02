import { useEffect, useRef, useState } from "react";
import logoSrc from "@/imports/Logo.jpeg";

/*
  Canvas-based white-background removal.
  Strategy: pixels that are NEUTRAL (R ≈ G ≈ B, i.e. grey/white) AND bright
  are the background. Gold pixels are inherently WARM (R >> B), so they are
  safely preserved.
    isWarm   = (R - B) > 45            → gold logo → keep
    !isWarm  = neutral grey/white      → background → remove (fade alpha)
  Alpha fade: brightness 195 → 255 maps alpha 255 → 0 for smooth edges.
*/
function removeWhiteBackground(imgEl: HTMLImageElement): string {
  const canvas = document.createElement("canvas");
  canvas.width  = imgEl.naturalWidth;
  canvas.height = imgEl.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(imgEl, 0, 0);

  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const brightness = (r + g + b) / 3;
    const isWarm     = (r - b) > 45; // gold: red far exceeds blue — keep it

    if (!isWarm && brightness > 195) {
      // Neutral bright pixel = background — fade out smoothly
      const alpha = Math.max(0, Math.round((255 - brightness) / 60 * 255));
      data[i + 3] = alpha;
    }
  }

  ctx.putImageData(
    new ImageData(data, canvas.width, canvas.height),
    0, 0
  );
  return canvas.toDataURL("image/png");
}

export function Logo({ className = "" }: { className?: string }) {
  const [src, setSrc] = useState(logoSrc); // show original while processing
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    const img = new Image();
    img.onload = () => setSrc(removeWhiteBackground(img));
    img.onerror = () => {}; // silently fall back to original
    img.src = logoSrc;
  }, []);

  return (
    <img
      src={src}
      alt="VS Creation DJ Events"
      className={className}
      style={{ objectFit: "contain", display: "block" }}
    />
  );
}
