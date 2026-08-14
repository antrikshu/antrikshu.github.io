import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { TiltCard } from "@/components/cursor/TiltCard";

export function Experience() {
  return (
    <section id="experience" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Experience</p>
        <h2 className="mt-4 font-hero text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">The floor.</h2>
        <div className="mt-12 space-y-6">
          {profile.experience.map((job) => (
            <TiltCard key={job.company}>
              <SpotlightCard className="p-6 md:p-8">
                <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-display text-[0.68rem] tracking-[0.24em] uppercase opacity-60">{job.dates}</p>
                    <h3 className="mt-2 font-hero text-2xl font-extrabold tracking-tight uppercase md:text-3xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 font-display text-sm tracking-[0.12em] uppercase">{job.company}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 text-[0.95rem] leading-relaxed text-ink/75 dark:text-paper/75">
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
      </div>
    </section>
  );
}
