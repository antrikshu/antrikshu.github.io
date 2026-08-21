import { Instagram, Linkedin, Mail } from "lucide-react";
import { navLinks, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="grain relative z-10 bg-void px-4 py-14 text-cream sm:px-6 md:px-8">
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div>
          <p className="flex items-center gap-2 font-hero text-lg font-bold uppercase tracking-[0.08em]">
            <span className="flex size-9 items-center justify-center rounded-full bg-accent text-sm text-cream">AU</span>
            Antriksh
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/55">{profile.tagline}</p>
        </div>
        <div>
          <p className="text-[0.62rem] font-bold tracking-[0.2em] uppercase text-accent">Navigation</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/60">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-cream">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.62rem] font-bold tracking-[0.2em] uppercase text-accent">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/60">
            {profile.services.map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.62rem] font-bold tracking-[0.2em] uppercase text-accent">Let&apos;s connect</p>
          <div className="mt-4 flex gap-3">
            <a href={profile.linkedin} className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 hover:border-accent hover:text-accent" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a href={profile.instagram} className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 hover:border-accent hover:text-accent" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href={`mailto:${profile.email}`} className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 hover:border-accent hover:text-accent" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-cream/60">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all hover:text-cream">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone}`} className="hover:text-cream">
                {profile.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={profile.resume} download="Antriksh-Upadhyay-Resume.pdf" className="hover:text-cream">
                Download resume
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="relative z-10 mx-auto mt-12 max-w-6xl border-t border-cream/10 pt-6 text-xs text-cream/35">
        © {new Date().getFullYear()} {profile.legalName} · {profile.nicknames.join(" / ")}
      </p>
    </footer>
  );
}
