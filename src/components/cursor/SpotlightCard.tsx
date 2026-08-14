import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/motion";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={`group relative overflow-hidden rounded-xl border border-ink/10 bg-card ${className}`}
      style={{ "--spot-x": "50%", "--spot-y": "50%" } as CSSProperties}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--spot-x) var(--spot-y), color-mix(in srgb, var(--color-accent) 22%, transparent), transparent 55%)",
        }}
      />
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}
