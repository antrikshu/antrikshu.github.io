import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";
import { Planet } from "@/components/decor/Cosmic";

export function About() {
  const highlightStats = profile.stats.slice(0, 3);

  return (
    <Section id="about" tone="void">
      <Planet className="top-[-20%] right-[-12%] size-[28rem] opacity-80" />
      <div className="relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr_0.7fr]">
        <div className="mx-auto size-56 overflow-hidden rounded-full border-[6px] border-accent sm:size-64">
          <img src="/bg-portrait.png" alt="" className="h-full w-full object-cover object-[32%_8%] grayscale-[0.2]" />
        </div>
        <div>
          <p className="section-kicker">About me</p>
          <h2 className="mt-4 font-hero text-[clamp(2rem,5vw,3.4rem)] leading-[1.05] font-bold uppercase">
            I&apos;m {profile.legalName}, a{" "}
            <span className="text-accent">support specialist</span> training for Cloud.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/70">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {profile.nicknames.map((name) => (
              <span key={name} className="rounded-full border border-accent/40 px-4 py-1.5 text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-accent">
                {name}
              </span>
            ))}
          </div>
          <a href="#contact" data-cursor="link" className="pill mt-8 border border-cream/20 text-cream">
            More about me
          </a>
        </div>
        <div className="space-y-8">
          {highlightStats.map((stat) => (
            <div key={stat.label}>
              <p className="font-hero text-4xl font-bold tracking-tight text-accent tabular-nums">{stat.value}</p>
              <p className="mt-1 text-[0.68rem] font-semibold tracking-[0.2em] uppercase text-cream/55">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
