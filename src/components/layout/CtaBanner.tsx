import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export function CtaBanner() {
  return (
    <section className="relative z-10 px-4 pb-4 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl bg-accent px-6 py-10 text-white sm:flex-row sm:items-center sm:px-10">
        <h2 className="font-hero text-[clamp(1.6rem,4vw,2.6rem)] leading-tight font-extrabold">
          Let&apos;s build something great together.
        </h2>
        <a
          href={profile.hireMailto}
          data-cursor="email"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-paper px-6 py-3 text-xs font-bold tracking-[0.16em] uppercase text-ink"
        >
          Get in touch
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
