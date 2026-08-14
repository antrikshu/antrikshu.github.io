import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

export function Skills() {
  return (
    <Section id="skills">
      <p className="section-kicker">Skills</p>
      <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        Floor. Quality.
        <br />
        Cloud.
      </h2>
      <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {profile.skillGroups.map((group) => (
          <SpotlightCard key={group.title} className="flex flex-col p-5 sm:min-h-[280px] sm:p-6">
            <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.28em]">
              {group.note}
            </p>
            <h3 className="mt-3 font-hero text-xl font-extrabold tracking-tight uppercase sm:text-2xl">{group.title}</h3>
            <ul className="mt-5 flex flex-1 flex-col gap-2 sm:mt-6">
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
            className="max-w-full border border-ink/20 px-3 py-2 text-[0.62rem] leading-snug font-medium tracking-[0.06em] uppercase dark:border-paper/20"
          >
            {item}
          </span>
        ))}
      </div>
    </Section>
  );
}
