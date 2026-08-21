import { getHeroHammer } from "@/lib/hero-hammer";
import { prefersReducedMotion } from "@/lib/motion";

export function HeroHammer() {
  const media = getHeroHammer();
  if (!media) return null;

  const reduceMotion = prefersReducedMotion();

  return (
    <aside className="relative mx-auto w-full max-w-md shrink-0 lg:mx-0 lg:w-[min(42%,28rem)]" aria-hidden>
      {media.kind === "video" ? (
        <video
          data-hero-hammer
          src={media.src}
          autoPlay={!reduceMotion}
          muted
          loop={!reduceMotion}
          playsInline
          preload="metadata"
          className="w-full object-contain"
        />
      ) : (
        <img data-hero-hammer src={media.src} alt="" className="w-full object-contain" />
      )}
    </aside>
  );
}
