import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Play } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { prefersReducedMotion } from "@/lib/motion";

export function Hero() {
  const aliases = profile.nicknames.filter((name) => name !== "Antriksh");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % aliases.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [aliases.length]);

  return (
    <section id="top" className="grain grid-sky relative z-10 overflow-hidden bg-cream px-4 pt-28 pb-16 text-ink sm:px-6 sm:pt-32 sm:pb-20 md:px-8">
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-7rem)] w-full min-w-0 max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.92fr)]">
        <div className="relative min-w-0">
          <p className="section-kicker mb-3">Also known as</p>
          <div className="h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={aliases[index]}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="text-xs tracking-[0.28em] uppercase"
              >
                {aliases[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 className="mt-5 max-w-xl font-hero text-[clamp(2.4rem,8vw,5.4rem)] leading-[0.92] font-bold tracking-[-0.02em] uppercase">
            <span className="mb-3 block text-[clamp(1rem,2.4vw,1.35rem)] tracking-[0.18em] text-accent">
              Antriksh Upadhyay
            </span>
            {profile.heroLine}{" "}
            <span className="text-accent">{profile.heroAccent}</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">{profile.intro}</p>
          <p className="mt-3 text-[0.68rem] tracking-[0.18em] uppercase text-ink/50">{profile.hiringLine}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Magnetic>
              <a href={profile.hireMailto} data-cursor="email" className="pill bg-accent text-cream">
                Hire me
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download="Antriksh-Upadhyay-Resume.pdf"
                data-cursor="button"
                className="pill border border-ink/20 bg-transparent text-ink"
              >
                <Download size={14} />
                Download resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#experience" data-cursor="button" className="pill gap-3 bg-transparent px-2 text-ink">
                <span className="flex size-11 items-center justify-center rounded-full bg-accent text-cream">
                  <Play size={14} fill="currentColor" className="ml-0.5" />
                </span>
                View work
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="relative">
          <HeroVisual />
          <p className="pointer-events-none absolute top-1/2 -right-2 hidden origin-center rotate-90 text-[0.62rem] tracking-[0.38em] uppercase text-ink/45 lg:block">
            {profile.verticalTags.join(" / ")}
          </p>
        </div>
      </div>
    </section>
  );
}
