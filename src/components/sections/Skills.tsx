import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

const playwrightRows = [
  { label: "Browsers", items: profile.playwright.browsers },
  { label: "Practices", items: profile.playwright.practices },
  { label: "Related", items: profile.playwright.related },
] as const;

export function Skills() {
  return (
    <Section id="skills">
      <p className="section-kicker">Skills</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        Floor. Quality.
        <br />
        Cloud.
      </h2>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {profile.skillGroups.map((group) => {
          const isPlaywright = group.title.includes("Playwright");
          return (
            <SpotlightCard key={group.title} className="flex min-h-[280px] flex-col p-6">
              <p className="font-display text-[0.65rem] tracking-[0.22em] uppercase text-ink/50">{group.note}</p>
              <h3 className="mt-3 font-hero text-2xl font-extrabold tracking-tight">{group.title}</h3>
              {isPlaywright ? (
                <dl className="mt-6 flex flex-1 flex-col gap-4">
                  {playwrightRows.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[0.62rem] font-bold tracking-[0.16em] uppercase text-accent">{row.label}</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {row.items.map((item) => (
                          <span key={item} className="rounded-md border border-ink/12 bg-paper px-2.5 py-1 text-[0.72rem] font-medium text-ink/80">
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className="mt-6 flex flex-1 flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-ink/15 py-2 text-sm font-medium">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </SpotlightCard>
          );
        })}
      </div>
    </Section>
  );
}
