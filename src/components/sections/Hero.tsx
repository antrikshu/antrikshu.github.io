import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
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
    <section id="top" className="relative z-10 min-h-screen px-5 pt-32 pb-16 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <p className="section-kicker mb-5">Also known as</p>
          <div className="h-6 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={aliases[index]}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="font-display text-sm tracking-[0.28em] uppercase"
              >
                {aliases[index]}
              </motion.p>
            </AnimatePresence>
          </div>
          <h1 className="mt-3 font-hero text-[clamp(2.4rem,8.4vw,6.4rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
            Antriksh
            <span className="mt-1 block text-[clamp(1.5rem,4.6vw,3.4rem)] tracking-[-0.03em]">Upadhyay</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium text-ink/75 dark:text-paper/75">
            {profile.title} · {profile.years}
          </p>
          <p className="mt-3 max-w-xl text-base">{profile.tagline}</p>
          <p className="mt-2 max-w-xl font-display text-xs tracking-[0.18em] uppercase opacity-70">
            {profile.hiringLine}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="email"
                className="inline-flex bg-ink px-7 py-3 text-xs font-bold tracking-[0.28em] uppercase text-paper dark:bg-paper dark:text-ink"
              >
                Email me
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={`tel:${profile.phone}`}
                data-cursor="button"
                className="inline-flex border border-ink px-7 py-3 text-xs font-bold tracking-[0.28em] uppercase dark:border-paper"
              >
                Call now
              </a>
            </Magnetic>
          </div>
        </div>
        <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden border border-ink/20 grayscale dark:border-paper/20">
          <img
            src="/bg-portrait.png"
            alt=""
            className="h-full w-full object-cover object-[32%_6%] opacity-90"
          />
          <div className="absolute inset-0 bg-ink/10 mix-blend-multiply dark:bg-ink/40" />
        </div>
      </div>
    </section>
  );
}
