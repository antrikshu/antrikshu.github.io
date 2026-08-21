import { getHeroHammer } from "@/lib/hero-hammer";
import { prefersReducedMotion } from "@/lib/motion";
import { Orbits, Skyline } from "@/components/decor/Cosmic";

export function HeroVisual() {
  const media = getHeroHammer();
  const reduceMotion = prefersReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none">
      <Orbits />
      <span className="float-y absolute top-[12%] left-[8%] size-3 rounded-full bg-accent" />
      <span className="float-y absolute top-[22%] right-[10%] size-5 rounded-full bg-accent/80" style={{ animationDelay: "1.2s" }} />
      <span className="absolute bottom-[18%] left-[4%] size-2.5 rounded-full bg-accent/70" />

      <div className="absolute inset-[12%] overflow-hidden rounded-full bg-accent shadow-[0_0_0_10px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]">
        {media ? (
          media.kind === "video" ? (
            <video
              data-hero-hammer
              src={media.src}
              autoPlay={!reduceMotion}
              muted
              loop={!reduceMotion}
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <img data-hero-hammer src={media.src} alt="" className="h-full w-full object-cover" />
          )
        ) : (
          <img src="/bg-portrait.png" alt="" className="h-full w-full object-cover object-[32%_8%] grayscale-[0.15]" />
        )}
        <Skyline />
      </div>
    </div>
  );
}
