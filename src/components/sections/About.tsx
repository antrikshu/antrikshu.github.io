import { Mail, Phone, User } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="section-kicker">About me</p>
          <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
            Supporting people.
            <br />
            Building cloud.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 dark:text-white/65">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.nicknames.map((name) => (
              <span key={name} className="rounded-full border border-accent/40 px-4 py-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-accent">
                {name}
              </span>
            ))}
          </div>
        </div>
        <div className="space-y-5 rounded-2xl border border-white/8 bg-char p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <User className="text-accent" size={18} />
            <div>
              <p className="text-[0.65rem] tracking-[0.18em] uppercase text-white/40">Name</p>
              <p className="font-semibold">{profile.legalName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="text-accent" size={18} />
            <div>
              <p className="text-[0.65rem] tracking-[0.18em] uppercase text-white/40">Email</p>
              <a href={`mailto:${profile.email}`} className="font-semibold break-all hover:text-accent">
                {profile.email}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-accent" size={18} />
            <div>
              <p className="text-[0.65rem] tracking-[0.18em] uppercase text-white/40">Phone</p>
              <a href={`tel:${profile.phone}`} className="font-semibold hover:text-accent">
                {profile.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
