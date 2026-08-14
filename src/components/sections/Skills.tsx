import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";

export function Skills() {
  return (
    <section id="skills" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Skills</p>
        <h2 className="mt-4 font-hero text-4xl font-extrabold tracking-tight uppercase md:text-6xl">
          Floor + cloud.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              data-cursor="link"
              className="border-2 border-ink/20 bg-paper/60 px-4 py-2 text-xs font-bold tracking-[0.22em] uppercase dark:border-gold/30 dark:bg-ink/50"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {profile.competencies.map((item) => (
            <SpotlightCard key={item} className="p-5">
              <p className="text-sm font-bold tracking-[0.08em] uppercase">{item}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
