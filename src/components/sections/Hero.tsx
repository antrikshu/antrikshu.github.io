import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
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
    <section id="top" className="relative z-10 flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 md:px-8">
      <svg
        className="pointer-events-none absolute -top-16 -left-10 hidden h-64 w-64 text-accent opacity-80 sm:h-80 sm:w-80 dark:block"
        viewBox="0 0 200 200"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M42.3,-62.4C54.6,-54.2,64.1,-41.3,70.2,-26.8C76.3,-12.3,79,3.8,74.6,18.1C70.2,32.4,58.7,44.9,45.4,54.6C32.1,64.3,16.1,71.2,0.4,70.7C-15.3,70.1,-30.6,62.1,-44.4,52C-58.2,41.9,-70.4,29.7,-75.1,14.6C-79.8,-0.5,-77,-18.5,-68.6,-33.1C-60.2,-47.7,-46.2,-58.9,-31.5,-66.1C-16.8,-73.3,-1.4,-76.5,12.3,-73.4C26,-70.3,30,-70.6,42.3,-62.4Z"
          transform="translate(100 100)"
        />
      </svg>
      <svg
        className="pointer-events-none absolute right-0 bottom-8 hidden h-48 w-48 text-accent opacity-70 sm:h-64 sm:w-64 dark:block"
        viewBox="0 0 200 200"
        aria-hidden
      >
        <path
          fill="currentColor"
          d="M39.9,-58.1C51.6,-50.3,60.5,-37.7,66.4,-23.4C72.3,-9.1,75.2,6.8,71.1,21.1C67,35.4,55.9,48.1,42.5,57.4C29.1,66.7,13.4,72.6,-1.8,75C-17,77.4,-34,76.3,-47.2,67.8C-60.4,59.3,-69.8,43.4,-74.6,26.3C-79.4,9.2,-79.6,-9.1,-73.2,-24.7C-66.8,-40.3,-53.8,-53.2,-39.4,-60.3C-25,-67.4,-9.2,-68.7,3.8,-73.9C16.8,-79.1,28.2,-65.9,39.9,-58.1Z"
          transform="translate(100 100)"
        />
      </svg>

      <div className="relative mx-auto w-full min-w-0 max-w-6xl">
        <div className="absolute top-0 right-0 hidden size-28 items-center justify-center lg:flex">
          <svg viewBox="0 0 140 140" className="spin-slow size-28 fill-accent">
            <defs>
              <path id="circlePath" d="M70,70 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
            </defs>
            <text fontSize="11" letterSpacing="3" fontWeight="700">
              <textPath href="#circlePath">AVAILABLE FOR WORK • HIRE ME • </textPath>
            </text>
          </svg>
          <ArrowUpRight className="absolute text-accent" size={22} />
        </div>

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

        <h1 className="mt-4 max-w-5xl font-hero text-[clamp(2.6rem,11vw,7.2rem)] leading-[0.86] font-extrabold tracking-[-0.04em] uppercase text-ink lg:pr-32">
          Antriksh
          <span className="mt-1 block text-[clamp(1.5rem,6.2vw,3.6rem)] tracking-[-0.03em]">
            Upadhyay<span className="text-accent">.</span>
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base font-medium text-ink/80 sm:text-xl">{profile.title}</p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">{profile.intro}</p>
        <p className="mt-3 max-w-2xl font-display text-[0.68rem] tracking-[0.12em] uppercase text-ink/55 sm:tracking-[0.18em]">
          {profile.hiringLine}
        </p>

        <div className="mt-10 flex w-full max-w-xl flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
          <Magnetic>
            <a
              href={profile.hireMailto}
              data-cursor="email"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-white sm:w-auto"
            >
              Hire me
              <ArrowUpRight size={16} />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.resume}
              download="Antriksh-Upadhyay-Resume.pdf"
              data-cursor="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-ink/20 px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase sm:w-auto"
            >
              <Download size={16} />
              Download resume
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#experience"
              data-cursor="button"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md px-7 py-3.5 text-xs font-bold tracking-[0.18em] uppercase text-ink/70 hover:text-accent sm:w-auto"
            >
              View work
              <ArrowUpRight size={16} />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
