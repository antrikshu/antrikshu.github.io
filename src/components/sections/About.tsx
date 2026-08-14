import { profile } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="section-kicker">About</p>
          <h2 className="mt-4 font-hero text-4xl font-extrabold tracking-tight uppercase md:text-6xl">
            Support today.
            <br />
            Cloud next.
          </h2>
        </div>
        <div>
          <div className="gold-rule mb-6" />
          <p className="max-w-2xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">{profile.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {profile.nicknames.map((name) => (
              <li
                key={name}
                className="border-2 border-gold px-4 py-2 text-[0.68rem] font-bold tracking-[0.3em] uppercase"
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
