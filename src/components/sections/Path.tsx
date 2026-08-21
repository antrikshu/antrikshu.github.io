import { Cloud, Headphones, ShieldCheck, Waypoints } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

const icons = [Headphones, Waypoints, ShieldCheck, Cloud];

export function Path() {
  return (
    <Section id="path" tone="cream">
      <h2 className="section-rule font-hero text-center text-3xl font-bold tracking-[0.2em] uppercase sm:text-4xl">
        Services
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-ink/65">{profile.learning.now}</p>
      <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {profile.services.map((service, index) => {
          const Icon = icons[index] ?? Cloud;
          return (
            <article key={service.title} className="text-center">
              <Icon className="mx-auto text-accent" size={34} strokeWidth={1.4} />
              <h3 className="mt-5 font-hero text-lg font-bold tracking-[0.08em] uppercase">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60">{service.text}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-16">
        <p className="section-kicker">Capstone in training</p>
        <h3 className="mt-3 font-hero text-2xl font-bold tracking-tight uppercase sm:text-3xl">Student Portal on AWS</h3>
        <p className="mt-2 max-w-xl text-sm text-ink/60">{profile.learning.capstone}</p>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {profile.capstoneProof.map((box, index) => (
            <div key={box.title} className="relative rounded-full border border-ink/10 bg-card px-5 py-6 text-center">
              <p className="text-[0.62rem] font-bold tracking-[0.16em] uppercase text-accent">0{index + 1}</p>
              <p className="mt-2 font-hero text-lg font-bold uppercase">{box.title}</p>
              <p className="mt-1 text-sm text-ink/55">{box.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
