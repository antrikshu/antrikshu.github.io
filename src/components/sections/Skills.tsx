import { ArrowRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";
import { Planet } from "@/components/decor/Cosmic";

const playwrightRows = [
  { label: "Browsers", items: profile.playwright.browsers },
  { label: "Practices", items: profile.playwright.practices },
  { label: "Related", items: profile.playwright.related },
] as const;

export function Skills() {
  return (
    <Section id="skills" tone="void">
      <Planet className="right-[-18%] bottom-[-30%] size-[26rem] opacity-70" />
      <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr_0.8fr] lg:items-center">
        <div>
          <p className="section-kicker">Skills</p>
          <div className="mt-8 space-y-5">
            {profile.skillBars.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase">{skill.name}</p>
                  <p className="text-[0.62rem] tabular-nums text-accent">{skill.level}%</p>
                </div>
                <div className="mt-2 h-px bg-cream/15">
                  <div className="h-0.5 bg-accent" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-hero text-[clamp(2rem,5vw,3.2rem)] font-bold uppercase leading-[1.05]">
            Floor. Quality.
            <br />
            Cloud.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/65">{profile.learning.now}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {profile.process.map((step, index) => (
              <div key={step.title} className="flex items-center gap-3">
                <div className="flex size-16 flex-col items-center justify-center rounded-full border border-accent/50 text-center">
                  <p className="font-hero text-xs font-bold uppercase">{step.title}</p>
                </div>
                {index < profile.process.length - 1 ? <ArrowRight className="hidden text-accent sm:block" size={16} /> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto size-56 overflow-hidden rounded-full border border-accent/40 sm:size-64">
          <img src="/bg-portrait.png" alt="" className="h-full w-full object-cover object-[32%_18%] opacity-70 grayscale" />
          <div className="absolute inset-6 rounded-full border border-accent/50" />
          <div className="absolute inset-12 rounded-full border border-cream/20" />
        </div>
      </div>

      <div className="relative mt-16 grid gap-8 lg:grid-cols-3">
        {profile.skillGroups.map((group) => {
          const isPlaywright = group.title.includes("Playwright");
          return (
            <article key={group.title}>
              <p className="text-[0.62rem] tracking-[0.22em] uppercase text-cream/40">{group.note}</p>
              <h3 className="mt-2 font-hero text-2xl font-bold uppercase">{group.title}</h3>
              {isPlaywright ? (
                <dl className="mt-6 flex flex-col gap-4">
                  {playwrightRows.map((row) => (
                    <div key={row.label}>
                      <dt className="text-[0.62rem] font-bold tracking-[0.16em] uppercase text-accent">{row.label}</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {row.items.map((item) => (
                          <span key={item} className="rounded-full border border-cream/15 px-2.5 py-1 text-[0.72rem] font-medium text-cream/80">
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className="mt-6 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="border-b border-cream/10 py-2 text-sm font-medium text-cream/80">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
