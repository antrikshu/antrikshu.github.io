export const profile = {
  legalName: "Antriksh Upadhyay",
  firstName: "Antriksh",
  title: "Customer Support → IAM & Cloud Security",
  years: "3+ years",
  nicknames: ["Antriksh", "Aryan", "Khudaa", "Vikas"] as const,
  tagline: "3 years on the floor. Next: identity.",
  heroLine: "The access queue",
  heroAccent: "was always the job.",
  verticalTags: ["Support", "Identity", "Hire"] as const,
  intro: "Air India Priority, motor insurance, 80–100 calls a day. Training toward AWS IAM.",
  hiringLine: "Open to fresher IAM and junior cloud security roles.",
  process: [
    { title: "Floor", text: "Voice, email, chat" },
    { title: "Identity", text: "AWS IAM in lab" },
    { title: "Cloud", text: "AWS + Terraform" },
    { title: "Hire", text: "Fresher IAM roles" },
  ] as const,
  skillBars: [
    { name: "High-volume voice", level: 90 },
    { name: "Access troubleshooting", level: 80 },
    { name: "Amadeus GDS", level: 78 },
    { name: "AWS IAM", level: 55 },
    { name: "AWS core", level: 46 },
    { name: "Terraform", level: 40 },
  ] as const,
  summary:
    "Customer Support Executive, 3 years 1 month. Fast resolutions, tight AHT. Training into identity and access management.",
  email: "antrikshupadhyay007@gmail.com",
  phone: "7536812693",
  phoneDisplay: "+91 75368 12693",
  linkedin: "https://www.linkedin.com/in/antriksh-upadhyay-065681231/",
  instagram: "https://www.instagram.com/aryan_upadhyay07/",
  resume: "/Antriksh-Upadhyay-Resume.pdf",
  hireMailto:
    "mailto:antrikshupadhyay007@gmail.com?subject=Hiring%20Antriksh%20Upadhyay&body=Hi%20Antriksh%2C%0A%0AI%20would%20like%20to%20discuss%20a%20role%20with%20you.",
  languages: ["Hindi", "English"],
  stats: [
    { value: "80–100", label: "Calls / day" },
    { value: "3 min", label: "Handle time" },
    { value: "Priority", label: "Air India" },
    { value: "Amadeus", label: "GDS" },
  ],
  skillGroups: [
    {
      title: "Support floor",
      note: "Ships every day",
      items: [
        "High-volume voice",
        "Email & chat",
        "CRM / BMS",
        "Amadeus GDS",
        "Escalation control",
        "Time management",
      ],
    },
    {
      title: "Identity & access",
      note: "Built in lab",
      items: ["AWS IAM", "JSON policies", "STS AssumeRole", "MFA", "Least privilege", "Access reviews"],
    },
    {
      title: "Cloud track",
      note: "Toward cloud security",
      items: ["AWS core", "EC2 / Lambda", "VPC / Route 53", "S3", "RDS / DynamoDB", "Terraform"],
    },
  ],
  iam: {
    identities: ["Users", "Groups", "Roles"],
    policies: ["JSON policies", "Explicit deny", "Implicit deny", "Least privilege", "Permission boundary"],
    access: ["STS AssumeRole", "Cross-account", "Temporary credentials", "MFA", "Access reviews"],
  },
  services: [
    {
      title: "Customer Support",
      text: "Voice, email, chat. 3-minute AHT. First-contact first.",
    },
    {
      title: "Premium Travel Ops",
      text: "Air India Priority Connect — itineraries, fare rules, airport handoff.",
    },
    {
      title: "Access Troubleshooting",
      text: "Why they cannot get in, and what the policy actually says.",
    },
    {
      title: "Cloud Security Path",
      text: "AWS identity path with a Student Portal capstone.",
    },
  ],
  experience: [
    {
      company: "Praxis Service Pvt Ltd",
      role: "Senior Service Expert",
      tag: "Travel Ops",
      dates: "Jan 2026 – Mar 2026",
      bullets: [
        "30–40 daily contacts for Air India Priority Connect. 10-minute AHT.",
        "Amadeus GDS: itineraries, amendments, fare rules.",
        "Ticketing and airport coordination for priority passengers.",
      ],
    },
    {
      company: "Policybazaar Pvt Ltd",
      role: "Customer Support Executive",
      tag: "Insurance",
      dates: "Aug 2024 – Aug 2025",
      bullets: [
        "80–100 motor-insurance calls a day, plus email. 3-minute AHT.",
        "Live portal updates for policy changes.",
        "BMS CRM logging with data-privacy standards.",
      ],
    },
    {
      company: "Concentrix Daksh Pvt Ltd",
      role: "Customer Service Representative",
      tag: "Support floor",
      dates: "Sep 2022 – Jul 2024",
      bullets: [
        "Daily product inquiries. First-contact resolution.",
        "YURT tracking. Low escalations.",
        "Fed process notes back to the floor.",
      ],
    },
  ],
  education: [
    {
      school: "College of Engineering and Technology",
      credential: "Bachelor of Computer Application",
      dates: "2018 – 2021",
    },
    {
      school: "Board of High School and Intermediate Education, U.P.",
      credential: "Intermediate",
      dates: "2015 – 2017",
    },
    {
      school: "Ingraham Institute of Senior Secondary School",
      credential: "High School",
      dates: "2013 – 2015",
    },
  ],
  certification: {
    name: "NCC A+ Certification",
    detail: "Battalion 48",
    date: "30 Oct 2013",
  },
  learning: {
    headline: "IAM track",
    now: "Training for IAM — users, roles, JSON policies, STS AssumeRole, MFA and least privilege, built in lab.",
    nextCerts: ["AWS Cloud Practitioner", "AWS Solutions Architect Associate"],
    capstone: "Student Portal on AWS. Terraform + GitHub. Study build, not production.",
  },
  capstoneProof: [
    { title: "GitHub", text: "Repo + IaC" },
    { title: "Terraform", text: "AWS resources" },
    { title: "Portal", text: "App on AWS" },
    { title: "Diagram", text: "4-box plan" },
  ],
} as const;

export const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#path", label: "Services" },
  { href: "#experience", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
