import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { prefersReducedMotion } from "@/lib/motion";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [spot, setSpot] = useState({ x: 28, y: 40 });
  const name = profile.nicknames[index];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % profile.nicknames.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  function onMove(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <section
      id="top"
      onPointerMove={onMove}
      className="relative z-10 flex min-h-screen items-center px-5 pt-32 pb-16 md:px-8"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(196,163,90,0.18), transparent 58%)`,
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl">
        <p className="section-kicker mb-6">Known as</p>
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.h1
              key={name}
              initial={{ y: 80, opacity: 0, rotateX: 18 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: -70, opacity: 0, rotateX: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-hero text-[clamp(3.4rem,14vw,9.5rem)] leading-[0.82] font-extrabold tracking-tight uppercase text-ink dark:text-paper"
            >
              {name}
            </motion.h1>
          </AnimatePresence>
        </div>
        <h2 className="mt-6 max-w-3xl font-display text-2xl font-bold tracking-[0.08em] uppercase md:text-4xl">
          {profile.legalName}
        </h2>
        <p className="mt-4 max-w-xl text-lg font-medium text-ink/75 dark:text-paper/75">
          {profile.title} · {profile.location} · {profile.years}
        </p>
        <p className="mt-3 max-w-xl text-base tracking-wide text-gold">{profile.tagline}</p>
        <p className="mt-2 max-w-xl text-sm font-bold tracking-[0.14em] uppercase text-ink/70 dark:text-paper/70">
          {profile.hiringLine}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              data-cursor="email"
              className="inline-flex border-2 border-gold bg-gold px-7 py-3 text-xs font-bold tracking-[0.32em] uppercase text-ink"
            >
              Email me
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={`tel:${profile.phone}`}
              data-cursor="button"
              className="inline-flex border-2 border-ink px-7 py-3 text-xs font-bold tracking-[0.32em] uppercase dark:border-paper"
            >
              Call now
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
