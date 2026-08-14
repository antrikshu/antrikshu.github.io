import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

export function Education() {
  return (
    <Section id="education">
      <p className="section-kicker">Education</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        The groundwork.
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {profile.education.map((item) => (
          <SpotlightCard key={item.school} className="p-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent">{item.dates}</p>
            <h3 className="mt-3 font-hero text-lg font-extrabold">{item.credential}</h3>
            <p className="mt-2 text-sm text-white/55">{item.school}</p>
          </SpotlightCard>
        ))}
      </div>
      <SpotlightCard className="mt-4 p-6">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent">Certification</p>
        <h3 className="mt-3 font-hero text-2xl font-extrabold">{profile.certification.name}</h3>
        <p className="mt-2 text-sm text-white/55">
          {profile.certification.detail} · {profile.certification.date}
        </p>
      </SpotlightCard>
    </Section>
  );
}
