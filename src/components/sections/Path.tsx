import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

export function Path() {
  const { learning } = profile;

  return (
    <Section id="path">
      <p className="section-kicker">Now</p>
      <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        {learning.headline}
      </h2>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/80 sm:text-lg dark:text-paper/80">{learning.now}</p>
      <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2">
        <SpotlightCard className="p-5 sm:p-6">
          <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.28em]">Next certs</p>
          <p className="mt-4 font-hero text-xl font-extrabold tracking-tight uppercase sm:text-2xl">
            {learning.nextCerts.join(" → ")}
          </p>
        </SpotlightCard>
        <SpotlightCard className="p-5 sm:p-6">
          <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.28em]">Capstone</p>
          <p className="mt-4 text-sm leading-relaxed sm:text-base">{learning.capstone}</p>
        </SpotlightCard>
      </div>
    </Section>
  );
}
