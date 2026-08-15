import { ArrowUpRight, Cloud, Headphones, ShieldCheck, Waypoints } from "lucide-react";
import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

const icons = [Headphones, Waypoints, ShieldCheck, Cloud];

export function Path() {
  return (
    <Section id="path">
      <p className="section-kicker">Services</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        What I do
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70">{profile.learning.now}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {profile.services.map((service, index) => {
          const Icon = icons[index] ?? Cloud;
          return (
            <SpotlightCard key={service.title} className="flex min-h-[180px] flex-col p-6">
              <Icon className="text-accent" size={28} />
              <h3 className="mt-5 font-hero text-xl font-extrabold">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/60">{service.text}</p>
              <ArrowUpRight className="mt-5 self-end text-accent" size={18} />
            </SpotlightCard>
          );
        })}
      </div>

      <div className="mt-12">
        <p className="section-kicker">Capstone in training</p>
        <h3 className="mt-3 font-hero text-2xl font-extrabold tracking-tight sm:text-3xl">Student Portal on AWS</h3>
        <p className="mt-2 max-w-xl text-sm text-ink/60">{profile.learning.capstone}</p>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {profile.capstoneProof.map((box, index) => (
            <div key={box.title} className="relative rounded-xl border border-ink/10 bg-char p-4">
              {index < profile.capstoneProof.length - 1 ? (
                <span className="absolute top-1/2 -right-2 hidden h-px w-3 bg-accent/50 md:block" aria-hidden />
              ) : null}
              <p className="font-display text-[0.62rem] tracking-[0.16em] uppercase text-accent">0{index + 1}</p>
              <p className="mt-2 font-hero text-lg font-extrabold">{box.title}</p>
              <p className="mt-1 text-sm text-ink/55">{box.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
