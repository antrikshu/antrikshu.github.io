import { type ReactNode } from "react";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`relative z-10 px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 ${className}`}>
      <div className="mx-auto w-full min-w-0 max-w-6xl">{children}</div>
    </section>
  );
}
