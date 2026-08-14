import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";

export function Skills() {
  return (
    <section id="skills" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Skills</p>
        <h2 className="mt-4 font-hero text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
          Floor. Quality.
          <br />
          Cloud.
        </h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <SpotlightCard key={group.title} className="flex min-h-[280px] flex-col p-6">
              <p className="font-display text-[0.65rem] tracking-[0.28em] uppercase opacity-60">{group.note}</p>
              <h3 className="mt-3 font-hero text-2xl font-extrabold tracking-tight uppercase">{group.title}</h3>
              <ul className="mt-6 flex flex-1 flex-col gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    data-cursor="link"
                    className="border-b border-ink/15 py-2 text-sm font-medium dark:border-paper/15"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {profile.competencies.map((item) => (
            <span
              key={item}
              className="border border-ink/20 px-3 py-2 text-[0.68rem] font-medium tracking-[0.08em] uppercase dark:border-paper/20"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
