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
      if (now - last < 28) return;
      last = now;
      const spark = document.createElement("span");
      spark.style.cssText = [
        "position:fixed",
        "pointer-events:none",
        "width:7px",
        "height:7px",
        "background:#fff",
        "mix-blend-mode:difference",
        `left:${event.clientX}px`,
        `top:${event.clientY}px`,
        "transform:translate(-50%,-50%) rotate(45deg)",
        "z-index:70",
      ].join(";");
      layer.appendChild(spark);
      anime({
        targets: spark,
        opacity: [0.7, 0],
        scale: [1, 0.2],
        rotate: "+=120",
        duration: 420,
        easing: "easeOutQuad",
        complete: () => spark.remove(),
      });
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layerRef} className="pointer-events-none fixed inset-0 z-[70]" aria-hidden />;
}
