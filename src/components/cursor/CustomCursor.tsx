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
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [kind, setKind] = useState<CursorKind>("default");
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);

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
      setKind((tagged?.dataset.cursor as CursorKind | undefined) ?? "default");
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    let frame = 0;
    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.14;
      ring.current.y += (pos.current.y - ring.current.y) * 0.14;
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
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.body.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  const hover = kind !== "default";

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[89] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center mix-blend-difference"
      >
        <span
          className="flex items-center justify-center border border-white font-display text-[0.5rem] tracking-[0.24em] text-white"
          style={{
            width: hover ? 72 : pressed ? 18 : 36,
            height: hover ? 72 : pressed ? 18 : 36,
            borderRadius: hover ? 0 : 999,
            transform: hover ? "rotate(45deg)" : "rotate(0deg)",
            transition: "width 220ms cubic-bezier(0.22,1,0.36,1), height 220ms cubic-bezier(0.22,1,0.36,1), border-radius 220ms ease, transform 220ms ease",
          }}
        >
          <span style={{ transform: hover ? "rotate(-45deg)" : "none" }}>{labels[kind]}</span>
        </span>
      </div>
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{
          width: hover ? 6 : 8,
          height: hover ? 6 : 8,
          background: "#fff",
          borderRadius: hover ? 0 : 999,
          transition: "width 180ms ease, height 180ms ease, border-radius 180ms ease",
        }}
      />
    </>
  );
}
