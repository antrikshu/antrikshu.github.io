import { ArrowUpRight, Cloud, Headphones, ShieldCheck, Waypoints } from "lucide-react";
import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";
import { Section } from "@/components/layout/Section";

const icons = [Headphones, Waypoints, ShieldCheck, Cloud];

export function Path() {
  return (
    <Section id="path">
      <p className="section-kicker">Services</p>
      <h2 className="mt-4 max-w-2xl font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        How I can help
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70 dark:text-white/65">{profile.learning.now}</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {profile.services.map((service, index) => {
          const Icon = icons[index] ?? Cloud;
          return (
            <SpotlightCard key={service.title} className="flex min-h-[220px] flex-col p-6">
              <Icon className="text-accent" size={28} />
              <h3 className="mt-6 font-hero text-xl font-extrabold">{service.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">{service.text}</p>
              <ArrowUpRight className="mt-6 self-end text-accent" size={18} />
            </SpotlightCard>
          );
        })}
      </div>
    </Section>
  );
}
