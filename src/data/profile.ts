export const profile = {
  legalName: "Antriksh Upadhyay",
  firstName: "Antriksh",
  title: "Customer Support Executive → Cloud Engineer",
  years: "3+ years",
  nicknames: ["Antriksh", "Aryan", "Khudaa", "Vikas"] as const,
  tagline: "Three years on the floor. Next stop: AWS.",
  hiringLine: "Open to Cloud Support, Cloud Engineer, and AWS operations roles.",
  summary:
    "Dedicated and results-driven Customer Support Executive with 3 years and 1 month of experience resolving inquiries fast, building client trust, and beating service targets. Known as Antriksh, Aryan, Khudaa, and Vikas — one standard, four names. Now training as a Cloud Engineer and looking for roles that put that support instinct on AWS.",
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
      note: "What he already ships every day",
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
      title: "Quality & Playwright",
      note: "Automation track in motion",
      items: ["Playwright", "Selenium", "Java", "TestNG", "RestAssured", "Git / CI/CD"],
    },
    {
      title: "Cloud track",
      note: "Heading toward Cloud Support / Engineer",
      items: ["AWS core", "EC2 / Lambda", "VPC / Route 53", "S3", "RDS / DynamoDB", "Terraform"],
    },
  ],
  skillBars: [
    { name: "Customer Support", level: 95 },
    { name: "CRM / BMS", level: 90 },
    { name: "Amadeus GDS", level: 86 },
    { name: "Playwright", level: 64 },
    { name: "Java / Selenium", level: 58 },
    { name: "AWS / Terraform", level: 55 },
  ],
  services: [
    {
      title: "Customer Support",
      text: "High-volume voice, email, and chat with a 3-minute handle time and first-contact focus.",
    },
    {
      title: "Premium Travel Ops",
      text: "Air India Priority Connect, Amadeus GDS, itineraries, fare rules, and airport coordination.",
    },
    {
      title: "Quality Automation",
      text: "Playwright, Selenium, Java, TestNG, and RestAssured for reliable end-to-end coverage.",
    },
    {
      title: "Cloud Support Path",
      text: "AWS fundamentals, Terraform, and a Student Portal capstone aimed at Cloud Engineer roles.",
    },
  ],
  competencies: [
    "Multi-channel support (voice, email, chat, social)",
    "CRM proficiency (BMS tool)",
    "High-volume call handling",
    "Problem resolution and escalation",
    "Cross-functional collaboration",
    "GDS software (Amadeus)",
    "Playwright end-to-end testing",
    "QA automation (Java / Selenium)",
  ],
  experience: [
    {
      company: "Praxis Service Pvt Ltd",
      role: "Senior Service Expert",
      dates: "Jan 2026 – Mar 2026",
      bullets: [
        "Managed 30–40 daily customer interactions for Air India Priority Connect with a 10-minute AHT.",
        "Used Amadeus GDS to build itineraries, process complex amendments, and explain fare rules.",
        "Resolved ticketing, flight changes, and travel conditions as the central contact for priority passengers.",
        "Coordinated with airport ground support so premium travelers moved through the terminal without friction.",
      ],
    },
    {
      company: "Policybazaar Pvt Ltd",
      role: "Customer Support Executive",
      dates: "Aug 2024 – Aug 2025",
      bullets: [
        "Handled 80–100 customer calls per day plus email queries, specializing in motor insurance.",
        "Delivered customer-focused resolutions with an average handling time of 3 minutes.",
        "Updated the insurance portal in real time for policy changes and detail corrections.",
        "Logged, tracked, and closed queries in the BMS CRM while holding data-privacy standards.",
      ],
    },
    {
      company: "Concentrix Daksh Pvt Ltd",
      role: "Customer Service Representative",
      dates: "Sep 2022 – Jul 2024",
      bullets: [
        "Engaged customers daily on product inquiries with a focus on satisfaction and first-contact resolution.",
        "Troubleshot issues promptly to keep escalations low.",
        "Translated complex information into clear language customers could act on.",
        "Followed service protocols and used the YURT tool to track customer information and improve process.",
        "Shared insights with cross-functional teams to tighten the overall service loop.",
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
    headline: "Becoming a Cloud Engineer",
    now: "Training toward Cloud Support and Cloud Engineer roles — AWS fundamentals, Playwright automation, and a Terraform capstone.",
    nextCerts: ["AWS Cloud Practitioner", "AWS Solutions Architect Associate"],
    capstone: "Student Portal on AWS with Terraform, GitHub, and an architecture diagram.",
  },
} as const;

export const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#path", label: "Services" },
  { href: "#experience", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
