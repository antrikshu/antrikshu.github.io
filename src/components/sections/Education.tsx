import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";

export function Education() {
  return (
    <section id="education" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Education</p>
        <h2 className="mt-4 font-hero text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">The groundwork.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {profile.education.map((item) => (
            <SpotlightCard key={item.school} className="p-6">
              <p className="font-display text-[0.68rem] tracking-[0.24em] uppercase opacity-60">{item.dates}</p>
              <h3 className="mt-3 font-hero text-xl font-extrabold tracking-tight uppercase">{item.credential}</h3>
              <p className="mt-2 text-sm text-ink/70 dark:text-paper/70">{item.school}</p>
            </SpotlightCard>
          ))}
        </div>
        <SpotlightCard className="mt-4 p-6">
          <p className="font-display text-[0.68rem] tracking-[0.24em] uppercase opacity-60">Certification</p>
          <h3 className="mt-3 font-hero text-2xl font-extrabold tracking-tight uppercase">
            {profile.certification.name}
          </h3>
          <p className="mt-2 text-sm">
            {profile.certification.detail} · {profile.certification.date}
          </p>
        </SpotlightCard>
      </div>
    </section>
  );
}
