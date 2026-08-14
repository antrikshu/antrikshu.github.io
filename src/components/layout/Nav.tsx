import { navLinks, profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { CurtainToggle } from "@/components/theme/CurtainToggle";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-paper/80 backdrop-blur-md dark:border-paper/15 dark:bg-ink/80">
      <p className="bg-ink py-1.5 text-center font-display text-[0.62rem] tracking-[0.28em] uppercase text-paper dark:bg-paper dark:text-ink">
        Open to work · Cloud Support · Cloud Engineer
      </p>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="#top" data-cursor="link" className="font-hero text-sm font-black tracking-[0.18em] uppercase">
          {profile.firstName}
        </a>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Magnetic key={link.href} strength={0.22}>
              <a
                href={link.href}
                data-cursor="link"
                className="font-display text-[0.68rem] tracking-[0.22em] uppercase opacity-70 transition-opacity hover:opacity-100"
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
