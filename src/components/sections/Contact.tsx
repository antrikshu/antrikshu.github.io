import { Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";

const contacts = [
  {
    href: `mailto:${profile.email}`,
    label: profile.email,
    kicker: "Email",
    cursor: "email" as const,
    icon: Mail,
  },
  {
    href: `tel:${profile.phone}`,
    label: profile.phoneDisplay,
    kicker: "Phone",
    cursor: "button" as const,
    icon: Phone,
  },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    kicker: "Network",
    cursor: "link" as const,
    icon: Linkedin,
  },
  {
    href: profile.instagram,
    label: "@aryan_upadhyay07",
    kicker: "Instagram",
    cursor: "link" as const,
    icon: Instagram,
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative z-10 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Contact</p>
        <h2 className="mt-4 font-hero text-4xl font-extrabold tracking-tight uppercase md:text-6xl">
          Hire the next cloud.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-ink/75 dark:text-paper/75">{profile.hiringLine}</p>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {contacts.map((item) => (
            <Magnetic key={item.href} strength={0.12}>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor={item.cursor}
                className="flex items-center gap-4 border-2 border-gold/40 bg-paper/60 px-5 py-6 dark:bg-ink/50"
              >
                <item.icon className="text-gold" size={22} strokeWidth={2.2} />
                <span>
                  <span className="block text-[0.65rem] font-bold tracking-[0.3em] uppercase text-gold">
                    {item.kicker}
                  </span>
                  <span className="mt-1 block text-base font-bold">{item.label}</span>
                </span>
              </a>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
}
