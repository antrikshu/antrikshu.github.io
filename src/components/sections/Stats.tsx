import { useEffect, useRef } from "react";
import anime from "animejs";
import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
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
    <section className="relative z-10 px-5 py-8 md:px-8">
      <div ref={rootRef} className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat) => (
          <SpotlightCard key={stat.label} className="p-5">
            <p
              data-stat
              className="font-hero text-[clamp(1.4rem,4vw,2.4rem)] leading-none font-extrabold tracking-tight uppercase"
            >
              {stat.value}
            </p>
            <p className="mt-2 font-display text-[0.65rem] tracking-[0.22em] uppercase opacity-60">{stat.label}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
