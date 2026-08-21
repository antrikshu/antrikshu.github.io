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
    label: "Start a hire thread",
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
    <Section id="contact" tone="cream">
      <h2 className="section-rule font-hero text-center text-3xl font-bold tracking-[0.18em] uppercase">
        Contact
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-ink/60">Hire me.</p>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {contacts.map((item) => (
          <Magnetic key={item.href} strength={0.08}>
            <a
              href={item.href}
              download={item.download}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              data-cursor={item.cursor}
              className="flex min-w-0 items-center gap-4 rounded-full border border-ink/10 bg-card px-5 py-4"
            >
              <item.icon className="shrink-0 text-accent" size={20} strokeWidth={1.8} />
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
