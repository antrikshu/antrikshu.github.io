import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="section-kicker">About</p>
          <h2 className="mt-4 font-hero text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
            Support today.
            <br />
            Cloud next.
          </h2>
        </div>
        <div>
          <div className="ink-rule mb-6" />
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">{profile.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {profile.nicknames.map((name) => (
              <li
                key={name}
                className="border border-ink px-4 py-2 font-display text-[0.68rem] tracking-[0.24em] uppercase dark:border-paper"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
