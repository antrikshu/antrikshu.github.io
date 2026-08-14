import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

export function CustomCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      pos.current = { x: event.clientX, y: event.clientY };
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      setHover(Boolean(target?.closest("a, button, [data-cursor]")));
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);

    let frame = 0;
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.16;
      ring.current.y += (pos.current.y - ring.current.y) * 0.16;
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference"
        style={{
          width: hover ? 44 : 28,
          height: hover ? 44 : 28,
          border: "1.5px solid #fff",
          transition: "width 180ms ease, height 180ms ease",
        }}
      />
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 z-[91] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
