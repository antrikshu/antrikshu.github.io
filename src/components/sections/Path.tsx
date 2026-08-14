import { profile } from "@/data/profile";
import { SpotlightCard } from "@/components/cursor/SpotlightCard";

export function Path() {
  const { learning } = profile;

  return (
    <section id="path" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Now</p>
        <h2 className="mt-4 font-hero text-4xl font-extrabold tracking-tight uppercase md:text-6xl">
          {learning.headline}
        </h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/80 dark:text-paper/80">{learning.now}</p>
        <p className="mt-3 font-display text-sm font-bold tracking-[0.16em] uppercase text-gold">
          {profile.hiringLine}
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {learning.awsSteps.map((item) => (
            <SpotlightCard key={item.step} className="p-6">
              <p className="font-hero text-3xl font-extrabold text-gold">{item.step}</p>
              <h3 className="mt-2 text-sm font-bold tracking-[0.08em] uppercase">{item.topic}</h3>
            </SpotlightCard>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <SpotlightCard className="p-6">
            <p className="text-[0.68rem] font-bold tracking-[0.28em] uppercase text-gold">Also studying</p>
            <ul className="mt-4 space-y-2 text-sm font-medium">
              {learning.extras.map((item) => (
                <li key={item} className="border-l-2 border-gold pl-3">
                  {item}
                </li>
              ))}
            </ul>
          </SpotlightCard>
          <SpotlightCard className="p-6">
            <p className="text-[0.68rem] font-bold tracking-[0.28em] uppercase text-gold">Next</p>
            <p className="mt-4 font-hero text-2xl font-extrabold tracking-tight uppercase">
              {learning.nextCerts.join(" → ")}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink/75 dark:text-paper/75">{learning.capstone}</p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
