import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { TiltCard } from "@/components/cursor/TiltCard";
import { Section } from "@/components/layout/Section";

export function Experience() {
  return (
    <Section id="experience">
      <p className="section-kicker">Experience</p>
      <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        The floor.
      </h2>
      <div className="mt-8 space-y-6 sm:mt-12">
        {profile.experience.map((job) => (
          <TiltCard key={job.company}>
            <SpotlightCard className="p-5 sm:p-6 md:p-8">
              <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.24em]">
                {job.dates}
              </p>
              <h3 className="mt-2 font-hero text-xl font-extrabold tracking-tight uppercase sm:text-2xl md:text-3xl">
                {job.role}
              </h3>
              <p className="mt-1 font-display text-xs tracking-[0.08em] uppercase sm:text-sm sm:tracking-[0.12em]">
                {job.company}
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-ink/75 sm:text-[0.95rem] dark:text-paper/75">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="border-l-2 border-ink/30 pl-4 dark:border-paper/30">
                    {bullet}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </TiltCard>
        ))}
      </div>
    </Section>
  );
}
