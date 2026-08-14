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
    cursor: "email" as const,
    icon: Briefcase,
  },
  {
    href: profile.resume,
    label: "Antriksh-Upadhyay-Resume.pdf",
    kicker: "Resume",
    cursor: "button" as const,
    icon: FileDown,
    download: "Antriksh-Upadhyay-Resume.pdf",
  },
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
    <Section id="contact">
      <p className="section-kicker">Contact</p>
      <h2 className="mt-4 font-hero text-[clamp(1.9rem,7vw,4.6rem)] leading-[0.95] font-extrabold tracking-tight uppercase">
        Hire the next cloud.
      </h2>
      <p className="mt-4 max-w-2xl text-base text-ink/75 sm:text-lg dark:text-paper/75">{profile.hiringLine}</p>
      <div className="mt-8 grid gap-4 sm:mt-12 md:grid-cols-2">
        {contacts.map((item) => (
          <Magnetic key={item.href} strength={0.12}>
            <a
              href={item.href}
              download={item.download}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              data-cursor={item.cursor}
              className="flex min-w-0 items-center gap-4 border border-ink/20 bg-paper/60 px-4 py-5 sm:px-5 sm:py-6 dark:border-paper/20 dark:bg-ink/50"
            >
              <item.icon className="shrink-0" size={22} strokeWidth={2.2} />
              <span className="min-w-0">
                <span className="block font-display text-[0.62rem] tracking-[0.16em] uppercase opacity-60 sm:tracking-[0.24em]">
                  {item.kicker}
                </span>
                <span className="mt-1 block truncate text-sm font-bold sm:text-base">{item.label}</span>
              </span>
            </a>
          </Magnetic>
        ))}
      </div>
    </Section>
  );
}
