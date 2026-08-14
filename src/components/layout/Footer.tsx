import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-ink/15 px-5 py-8 dark:border-paper/15 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 font-display text-[0.68rem] tracking-[0.18em] uppercase opacity-60 md:flex-row md:items-center md:justify-between">
        <p>
          {profile.legalName} · {profile.nicknames.join(" / ")}
        </p>
        <p>Built to be seen</p>
      </div>
    </footer>
  );
}
