import { useEffect, useRef } from "react";
import anime from "animejs";
import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";
import { prefersReducedMotion } from "@/lib/motion";

export function Stats() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const root = rootRef.current;
    if (!root) return;
    anime({
      targets: root.querySelectorAll("[data-stat]"),
      opacity: [0, 1],
      translateY: [28, 0],
      delay: anime.stagger(90),
      duration: 640,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <Section className="!py-8 sm:!py-10 md:!py-12">
      <div ref={rootRef} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat) => (
          <SpotlightCard key={stat.label} className="p-4 sm:p-5">
            <p
              data-stat
              className="font-hero text-[clamp(1.3rem,5vw,2.4rem)] leading-none font-extrabold tracking-tight uppercase"
            >
              {stat.value}
            </p>
            <p className="mt-2 font-display text-[0.62rem] tracking-[0.14em] uppercase opacity-60 sm:tracking-[0.22em]">
              {stat.label}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </Section>
  );
}
