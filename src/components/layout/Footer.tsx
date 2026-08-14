import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t-2 border-gold/30 px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-[0.7rem] font-bold tracking-[0.22em] uppercase text-ink/55 dark:text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>
          {profile.legalName} · {profile.nicknames.join(" / ")}
        </p>
        <p>Aligarh · Built to be seen</p>
      </div>
    </footer>
  );
}
