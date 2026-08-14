import { Headphones, Timer, Plane, Database } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

const icons = [Headphones, Timer, Plane, Database];

export function Stats() {
  return (
    <Section className="!py-6 sm:!py-8">
      <div className="grid gap-4 rounded-2xl border border-white/8 bg-char px-4 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {profile.stats.map((stat, index) => {
          const Icon = icons[index] ?? Headphones;
          return (
            <div key={stat.label} className="flex items-center gap-4 px-2 py-2">
              <span className="flex size-11 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Icon size={18} />
              </span>
              <div>
                <p className="font-hero text-xl font-extrabold">{stat.value}</p>
                <p className="text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-white/50">{stat.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
