import { navLinks, profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { CurtainToggle } from "@/components/theme/CurtainToggle";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b-2 border-gold/30 bg-paper/80 backdrop-blur-md dark:bg-ink/80">
      <p className="bg-gold py-1.5 text-center text-[0.62rem] font-black tracking-[0.32em] uppercase text-ink">
        Open to work · Cloud Support · Cloud Engineer
      </p>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#top" data-cursor="link" className="font-display text-sm font-black tracking-[0.28em] uppercase">
          {profile.firstName}
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Magnetic key={link.href} strength={0.22}>
              <a
                href={link.href}
                data-cursor="link"
                className="text-[0.7rem] font-bold tracking-[0.28em] uppercase text-ink/70 transition-colors hover:text-gold dark:text-paper/75 dark:hover:text-gold"
              >
                {link.label}
              </a>
            </Magnetic>
          ))}
        </nav>
        <CurtainToggle />
      </div>
    </header>
  );
}
