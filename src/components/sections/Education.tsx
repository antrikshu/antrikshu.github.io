import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Education() {
  return (
    <Section id="education" tone="void">
      <h2 className="font-hero text-center text-3xl font-bold tracking-[0.18em] uppercase text-accent sm:text-4xl">
        School
      </h2>
      <div className="mt-14 grid gap-10 md:grid-cols-3">
        {profile.education.map((item) => (
          <article key={item.school} className="text-center md:text-left">
            <p className="font-hero text-5xl leading-none text-accent">&ldquo;</p>
            <p className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-accent">{item.dates}</p>
            <h3 className="mt-3 font-hero text-xl font-bold uppercase">{item.credential}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/60">{item.school}</p>
          </article>
        ))}
      </div>
      <article className="mt-12 border-t border-cream/10 pt-8 text-center">
        <p className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-accent">Certification</p>
        <h3 className="mt-3 font-hero text-2xl font-bold uppercase">{profile.certification.name}</h3>
        <p className="mt-2 text-sm text-cream/55">
          {profile.certification.detail} · {profile.certification.date}
        </p>
      </article>
    </Section>
  );
}
