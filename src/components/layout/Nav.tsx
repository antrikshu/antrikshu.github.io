import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="grain fixed inset-x-0 top-0 z-40 bg-cream/92 text-ink backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 md:px-8">
        <a href="#top" data-cursor="link" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-accent font-hero text-sm font-bold tracking-wide text-cream">
            AU
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block font-hero text-lg font-bold tracking-[0.08em] uppercase">Antriksh</span>
            <span className="block text-[0.58rem] tracking-[0.22em] uppercase text-ink/50">Cloud Support</span>
          </span>
        </a>
        <nav className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="link"
              className="text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-ink/70 transition-colors duration-150 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.hireMailto} data-cursor="email" className="pill hidden bg-accent text-cream sm:inline-flex">
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full bg-void text-cream xl:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-ink/10 bg-cream px-4 py-4 xl:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold tracking-[0.16em] uppercase">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.hireMailto} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold tracking-[0.16em] uppercase text-accent">
                Let&apos;s talk
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
