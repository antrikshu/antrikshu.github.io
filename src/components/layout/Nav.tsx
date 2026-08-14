import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { CurtainToggle } from "@/components/theme/CurtainToggle";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink/80 backdrop-blur-md dark:border-white/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-8">
        <a href="#top" data-cursor="link" className="flex items-center gap-2 font-hero text-lg font-extrabold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-md bg-accent text-sm text-white">AU</span>
          <span className="hidden sm:inline">Antriksh</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="link"
              className="text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-white/70 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={profile.hireMailto}
            data-cursor="email"
            className="hidden items-center gap-1 rounded-md bg-accent px-4 py-2 text-[0.68rem] font-bold tracking-[0.14em] uppercase text-white sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight size={14} />
          </a>
          <CurtainToggle />
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-md border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-white/10 px-4 py-4 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold uppercase tracking-[0.16em]">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.hireMailto} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Let&apos;s talk
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
