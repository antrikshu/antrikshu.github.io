import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { CurtainToggle } from "@/components/theme/CurtainToggle";

export function Nav() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur-md dark:border-paper/15 dark:bg-ink/90">
      <p className="bg-ink px-3 py-2 text-center font-display text-[0.58rem] leading-none tracking-[0.12em] uppercase text-paper sm:tracking-[0.22em] dark:bg-paper dark:text-ink">
        <span className="sm:hidden">Open to work · Cloud Engineer</span>
        <span className="hidden sm:inline">Open to work · Cloud Support · Cloud Engineer</span>
      </p>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8">
        <a href="#top" data-cursor="link" className="shrink-0 font-hero text-sm font-black tracking-[0.12em] uppercase">
          {profile.firstName}
        </a>
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <Magnetic key={link.href} strength={0.18}>
              <a
                href={link.href}
                data-cursor="link"
                className="font-display text-[0.65rem] tracking-[0.14em] uppercase opacity-70 transition-opacity hover:opacity-100"
              >
                {link.label}
              </a>
            </Magnetic>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={profile.hireMailto}
            data-cursor="email"
            className="hidden border border-ink bg-ink px-3 py-2 font-display text-[0.62rem] tracking-[0.14em] uppercase text-paper sm:inline-flex dark:border-paper dark:bg-paper dark:text-ink"
          >
            Hire me
          </a>
          <CurtainToggle />
          <button
            type="button"
            className="flex size-11 items-center justify-center border border-ink lg:hidden dark:border-paper"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-ink/15 px-4 py-4 lg:hidden dark:border-paper/15">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor="link"
                  onClick={close}
                  className="block py-3 font-display text-sm tracking-[0.16em] uppercase"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.hireMailto}
                data-cursor="email"
                onClick={close}
                className="block py-3 font-display text-sm tracking-[0.16em] uppercase"
              >
                Hire me
              </a>
            </li>
            <li>
              <a
                href={profile.resume}
                download="Antriksh-Upadhyay-Resume.pdf"
                data-cursor="button"
                onClick={close}
                className="block py-3 font-display text-sm tracking-[0.16em] uppercase"
              >
                Download resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
