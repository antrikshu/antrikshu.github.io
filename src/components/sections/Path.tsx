import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";

export function Path() {
  const { learning } = profile;

  return (
    <section id="path" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Now</p>
        <h2 className="mt-4 font-hero text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
          {learning.headline}
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">{learning.now}</p>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <SpotlightCard className="p-6">
            <p className="font-display text-[0.65rem] tracking-[0.28em] uppercase opacity-60">Next certs</p>
            <p className="mt-4 font-hero text-2xl font-extrabold tracking-tight uppercase">
              {learning.nextCerts.join(" → ")}
            </p>
          </SpotlightCard>
          <SpotlightCard className="p-6">
            <p className="font-display text-[0.65rem] tracking-[0.28em] uppercase opacity-60">Capstone</p>
            <p className="mt-4 text-base leading-relaxed">{learning.capstone}</p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
