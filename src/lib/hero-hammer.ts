const hammerFiles = import.meta.glob("../assets/hero/hero-hammer.{webm,mp4,gif,webp,png}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export type HeroHammerMedia = {
  src: string;
  kind: "video" | "image";
};

function kindFromPath(path: string): HeroHammerMedia["kind"] {
  return /\.(webm|mp4)$/i.test(path) ? "video" : "image";
}

export function getHeroHammer(): HeroHammerMedia | null {
  const entry = Object.entries(hammerFiles)[0];
  if (!entry) return null;
  const [path, src] = entry;
  return { src, kind: kindFromPath(path) };
}
