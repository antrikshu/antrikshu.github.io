import { Instagram, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 px-4 py-12 sm:px-6 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <p className="flex items-center gap-2 font-hero text-lg font-extrabold">
            <span className="flex size-9 items-center justify-center rounded-md bg-accent text-sm text-white">AU</span>
            Antriksh Upadhyay
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">{profile.tagline}</p>
          <div className="mt-5 flex gap-3">
            <a href={profile.linkedin} className="text-white/60 hover:text-accent" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={profile.instagram} className="text-white/60 hover:text-accent" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href={`mailto:${profile.email}`} className="text-white/60 hover:text-accent" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-accent">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-accent">Let&apos;s connect</p>
          <ul className="mt-4 space-y-2 text-sm text-white/60">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all hover:text-white">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone}`} className="hover:text-white">
                {profile.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={profile.resume} download="Antriksh-Upadhyay-Resume.pdf" className="hover:text-white">
                Download resume
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-white/35">
        © {new Date().getFullYear()} {profile.legalName}. Known as {profile.nicknames.join(" / ")}.
      </p>
    </footer>
  );
}
