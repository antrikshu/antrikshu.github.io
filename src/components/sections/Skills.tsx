import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Skills() {
  return (
    <Section id="skills">
      <p className="section-kicker">Skills</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        Floor. Quality. Cloud.
      </h2>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5">
          {profile.skillBars.map((skill) => (
            <div key={skill.name}>
              <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                <span>{skill.name}</span>
                <span className="text-accent">{skill.level}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-accent" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap content-start gap-2">
          {profile.competencies.map((item) => (
            <span key={item} className="rounded-full border border-white/10 bg-char px-3 py-2 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-white/70">
              {item}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
