import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

export function Education() {
  return (
    <Section id="education">
      <p className="section-kicker">Education</p>
      <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        The groundwork.
      </h2>
      <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3">
        {profile.education.map((item) => (
          <SpotlightCard key={item.school} className="p-5 sm:p-6">
            <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.24em]">
              {item.dates}
            </p>
            <h3 className="mt-3 font-hero text-lg font-extrabold tracking-tight uppercase sm:text-xl">{item.credential}</h3>
            <p className="mt-2 text-sm text-ink/70 dark:text-paper/70">{item.school}</p>
          </SpotlightCard>
        ))}
      </div>
      <SpotlightCard className="mt-4 p-5 sm:p-6">
        <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.24em]">
          Certification
        </p>
        <h3 className="mt-3 font-hero text-xl font-extrabold tracking-tight uppercase sm:text-2xl">
          {profile.certification.name}
        </h3>
        <p className="mt-2 text-sm">
          {profile.certification.detail} · {profile.certification.date}
        </p>
      </SpotlightCard>
    </Section>
  );
}
