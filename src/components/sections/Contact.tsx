import { Briefcase, FileDown, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "@/components/cursor/Magnetic";
import { Section } from "@/components/layout/Section";

type ContactItem = {
  href: string;
  label: string;
  kicker: string;
  cursor: "email" | "button" | "link";
  icon: typeof Mail;
  download?: string;
};

const contacts: ContactItem[] = [
  {
    href: profile.hireMailto,
    label: "Start a hiring conversation",
    kicker: "Hire me",
    cursor: "email",
    icon: Briefcase,
  },
  {
    href: profile.resume,
    label: "Antriksh-Upadhyay-Resume.pdf",
    kicker: "Resume",
    cursor: "button",
    icon: FileDown,
    download: "Antriksh-Upadhyay-Resume.pdf",
  },
  {
    href: `mailto:${profile.email}`,
    label: profile.email,
    kicker: "Email",
    cursor: "email",
    icon: Mail,
  },
  {
    href: `tel:${profile.phone}`,
    label: profile.phoneDisplay,
    kicker: "Phone",
    cursor: "button",
    icon: Phone,
  },
  {
    href: profile.linkedin,
    label: "LinkedIn",
    kicker: "Network",
    cursor: "link",
    icon: Linkedin,
  },
  {
    href: profile.instagram,
    label: "@aryan_upadhyay07",
    kicker: "Instagram",
    cursor: "link",
    icon: Instagram,
  },
];

export function Contact() {
  return (
    <Section id="contact">
      <p className="section-kicker">Contact</p>
      <h2 className="mt-4 font-hero text-[clamp(2rem,6vw,3.8rem)] leading-[1.05] font-extrabold tracking-tight">
        Let&apos;s build something.
      </h2>
      <p className="mt-4 max-w-2xl text-ink/70 dark:text-white/65">{profile.hiringLine}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {contacts.map((item) => (
          <Magnetic key={item.href} strength={0.1}>
            <a
              href={item.href}
              download={item.download}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              data-cursor={item.cursor}
              className="flex min-w-0 items-center gap-4 rounded-xl border border-white/8 bg-char px-4 py-5 sm:px-5"
            >
              <item.icon className="shrink-0 text-accent" size={22} strokeWidth={2.2} />
              <span className="min-w-0">
                <span className="block text-[0.62rem] font-semibold tracking-[0.16em] uppercase text-accent">
                  {item.kicker}
                </span>
                <span className="mt-1 block truncate text-sm font-bold">{item.label}</span>
              </span>
            </a>
          </Magnetic>
        ))}
      </div>
    </Section>
  );
}
