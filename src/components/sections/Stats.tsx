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
      <div ref={rootRef} className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {profile.stats.map((stat) => (
          <SpotlightCard key={stat.label} className="p-6">
            <p data-stat className="font-hero text-3xl font-extrabold tracking-tight uppercase md:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.68rem] font-bold tracking-[0.28em] uppercase text-gold">{stat.label}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
