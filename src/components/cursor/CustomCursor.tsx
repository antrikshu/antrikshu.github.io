import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

type CursorKind = "default" | "link" | "button" | "email";

export function CustomCursor() {
  const barRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ghost = useRef({ x: 0, y: 0 });
  const moving = useRef(false);
  const idleTimer = useRef(0);
  const [kind, setKind] = useState<CursorKind>("default");
  const [enabled, setEnabled] = useState(false);
  const [idle, setIdle] = useState(true);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      pos.current = { x: event.clientX, y: event.clientY };
      moving.current = true;
      setIdle(false);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => {
        moving.current = false;
        setIdle(true);
      }, 180);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      const next = (tagged?.dataset.cursor as CursorKind | undefined) ?? "default";
      setKind(next);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);

    let frame = 0;
    const tick = () => {
      ghost.current.x += (pos.current.x - ghost.current.x) * 0.22;
      ghost.current.y += (pos.current.y - ghost.current.y) * 0.22;
      if (barRef.current) {
        barRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (ghostRef.current) {
        ghostRef.current.style.transform = `translate3d(${ghost.current.x}px, ${ghost.current.y}px, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idleTimer.current);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  const hover = kind !== "default";

  return (
    <>
      <div
        ref={ghostRef}
        className="pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          width: hover ? 28 : 10,
          height: hover ? 28 : 22,
          border: "1px solid #fff",
          opacity: 0.45,
          transition: "width 80ms ease, height 80ms ease",
        }}
      />
      <div
        ref={barRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          width: hover ? 18 : 2,
          height: hover ? 18 : 22,
          background: "#fff",
          animation: idle && !hover ? "cursor-blink 1000ms ease-in-out infinite" : "none",
          transition: "width 80ms ease, height 80ms ease",
        }}
      />
    </>
  );
}
