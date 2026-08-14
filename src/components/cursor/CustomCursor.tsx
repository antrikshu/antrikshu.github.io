import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

type CursorKind = "default" | "link" | "button" | "email";

const labels: Record<CursorKind, string> = {
  default: "",
  link: "VIEW",
  button: "GO",
  email: "MAIL",
};

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [kind, setKind] = useState<CursorKind>("default");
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
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      const next = (tagged?.dataset.cursor as CursorKind | undefined) ?? "default";
      setKind(next);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);

    let frame = 0;
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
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

  const expanded = kind !== "default";

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-gold text-[0.55rem] font-bold tracking-[0.28em] text-gold mix-blend-difference transition-[width,height,background] duration-200"
        style={{
          width: expanded ? 72 : 36,
          height: expanded ? 72 : 36,
          borderRadius: 999,
          background: expanded ? "rgba(196,163,90,0.12)" : "transparent",
        }}
      >
        {labels[kind]}
      </div>
    </>
  );
}
