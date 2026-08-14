import { useEffect, useRef } from "react";
import anime from "animejs";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

export function CursorTrail() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    const layer = layerRef.current;
    if (!layer) return;

    let last = 0;
    const onMove = (event: PointerEvent) => {
      const now = performance.now();
      if (now - last < 32) return;
      last = now;
      const spark = document.createElement("span");
      spark.style.cssText = [
        "position:fixed",
        "pointer-events:none",
        "width:6px",
        "height:6px",
        "border-radius:999px",
        "background:#c4a35a",
        `left:${event.clientX}px`,
        `top:${event.clientY}px`,
        "transform:translate(-50%,-50%)",
        "z-index:70",
      ].join(";");
      layer.appendChild(spark);
      anime({
        targets: spark,
        opacity: [0.85, 0],
        scale: [1, 0.15],
        translateY: [0, 18],
        duration: 520,
        easing: "easeOutQuad",
        complete: () => spark.remove(),
      });
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layerRef} className="pointer-events-none fixed inset-0 z-[70]" aria-hidden />;
}
