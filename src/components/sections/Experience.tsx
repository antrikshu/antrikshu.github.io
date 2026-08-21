import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function Experience() {
  return (
    <Section id="experience" tone="cream">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-hero text-[clamp(1.8rem,4vw,2.8rem)] font-bold tracking-[0.08em] uppercase">
          Featured work
        </h2>
        <a href="#contact" data-cursor="link" className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-accent">
          Hire me
          <ArrowUpRight className="ml-1 inline" size={14} />
        </a>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profile.experience.map((job) => (
          <article key={job.company} className="group">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-void">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#c45a27_0%,transparent_42%),linear-gradient(160deg,#1c1815_0%,#14110f_100%)] transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute -right-8 -bottom-10 size-40 rounded-full border border-accent/40" />
              <div className="absolute top-8 right-10 size-16 rounded-full bg-accent/80" />
              <p className="absolute top-4 left-4 text-[0.62rem] font-bold tracking-[0.18em] uppercase text-accent">{job.tag}</p>
              <p className="absolute right-4 bottom-4 text-[0.62rem] tracking-[0.14em] uppercase text-cream/70">{job.dates}</p>
            </div>
            <h3 className="mt-4 font-hero text-xl font-bold uppercase">{job.role}</h3>
            <p className="mt-1 text-sm text-ink/50">{job.company}</p>
            <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink/70">
              {job.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
