import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Planet } from "@/components/decor/Cosmic";

export function CtaBanner() {
  return (
    <section className="grain relative z-10 overflow-hidden bg-accent px-4 py-16 text-cream sm:px-6 md:px-8 md:py-20">
      <Planet className="top-[-40%] left-[-8%] size-[22rem] opacity-50" />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <h2 className="font-hero text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] font-bold tracking-tight uppercase">
          Have a role in mind?
        </h2>
        <a href={profile.hireMailto} data-cursor="email" className="pill bg-void text-cream">
          Get in touch
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
