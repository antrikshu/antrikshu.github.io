import { profile } from "@/data/profile";
import { Section } from "@/components/layout/Section";

export function About() {
  return (
    <Section id="about">
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
        <div>
          <p className="section-kicker">About</p>
          <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
            Support today.
            <br />
            Cloud next.
          </h2>
        </div>
        <div className="min-w-0">
          <div className="ink-rule mb-6" />
          <p className="max-w-2xl text-base leading-relaxed text-ink/80 sm:text-lg dark:text-paper/80">{profile.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            {profile.nicknames.map((name) => (
              <li
                key={name}
                className="border border-ink px-3 py-2 font-display text-[0.62rem] tracking-[0.16em] uppercase sm:px-4 sm:tracking-[0.24em] dark:border-paper"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
