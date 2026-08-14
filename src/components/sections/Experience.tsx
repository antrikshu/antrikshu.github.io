import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Experience() {
  return (
    <Section id="experience">
      <p className="section-kicker">Experience</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        The floor.
      </h2>
      <div className="mt-10 space-y-0 border-l border-white/10 pl-6 sm:pl-8">
        {profile.experience.map((job) => (
          <article key={job.company} className="relative pb-10 last:pb-0">
            <span className="absolute top-1.5 -left-[31px] size-3 rounded-full bg-accent sm:-left-[39px]" />
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent">{job.dates}</p>
            <h3 className="mt-2 font-hero text-2xl font-extrabold">{job.role}</h3>
            <p className="mt-1 text-sm text-white/50">{job.company}</p>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/70 dark:text-white/65">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
