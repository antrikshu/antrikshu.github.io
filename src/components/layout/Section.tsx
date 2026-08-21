import { type ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "cream" | "void";
};

export function Section({ id, children, className = "", tone = "cream" }: SectionProps) {
  const tones = tone === "void" ? "tone-void bg-void text-cream" : "bg-cream text-ink";
  return (
    <section id={id} className={`grain relative z-10 overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-28 ${tones} ${className}`}>
      <div className="relative z-10 mx-auto w-full min-w-0 max-w-6xl">{children}</div>
    </section>
  );
}
