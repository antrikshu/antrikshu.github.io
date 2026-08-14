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
    <section id="top" className="relative z-10 min-h-[100svh] px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-16 md:px-8">
      <div className="relative mx-auto w-full min-w-0 max-w-6xl">
        <p className="section-kicker mb-4">Also known as</p>
        <div className="h-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={aliases[index]}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="font-display text-xs tracking-[0.2em] uppercase sm:text-sm sm:tracking-[0.28em]"
            >
              {aliases[index]}
            </motion.p>
          </AnimatePresence>
        </div>
        <h1 className="mt-3 font-hero text-[clamp(2.1rem,12vw,6.4rem)] leading-[0.9] font-extrabold tracking-[-0.04em] uppercase">
          Antriksh
          <span className="mt-1 block text-[clamp(1.35rem,6.4vw,3.4rem)] tracking-[-0.03em]">Upadhyay</span>
        </h1>
        <p className="mt-6 max-w-xl text-base font-medium text-ink/75 sm:text-lg dark:text-paper/75">
          {profile.title} · {profile.years}
        </p>
        <p className="mt-3 max-w-xl text-sm sm:text-base">{profile.tagline}</p>
        <p className="mt-2 max-w-xl font-display text-[0.65rem] leading-relaxed tracking-[0.1em] uppercase opacity-70 sm:tracking-[0.16em]">
          {profile.hiringLine}
        </p>
        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:flex-wrap">
          <Magnetic>
            <a
              href={profile.hireMailto}
              data-cursor="email"
              className="inline-flex w-full items-center justify-center bg-ink px-7 py-3 text-xs font-bold tracking-[0.2em] uppercase text-paper sm:w-auto sm:tracking-[0.28em] dark:bg-paper dark:text-ink"
            >
              Hire me
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resume}
              download="Antriksh-Upadhyay-Resume.pdf"
              data-cursor="button"
              className="inline-flex w-full items-center justify-center border border-ink px-7 py-3 text-xs font-bold tracking-[0.2em] uppercase sm:w-auto sm:tracking-[0.28em] dark:border-paper"
            >
              Download resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={`tel:${profile.phone}`}
              data-cursor="button"
              className="inline-flex w-full items-center justify-center border border-ink/40 px-7 py-3 text-xs font-bold tracking-[0.2em] uppercase sm:w-auto sm:tracking-[0.28em] dark:border-paper/40"
            >
              Call now
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
