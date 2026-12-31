export type Experience = {
  company: string;
  href?: string;
  position: string;
  period: string;
  location: string;
  achievements: string[];
  technologies?: string[];
};

export type SkillGroup = {
  category: string;
  skills: string[];
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  technologies?: string[];
};

export type Certificate = {
  title: string;
  date: string;
  href: string;
  issuer: string;
  technologies?: string[];
};

export type Project = {
  name: string;
  description: string;
  href: string;
  tech: string[];
};

export type PersonalInfo = {
  name: string;
  title: string;
  headline: string;
  email: string;
  location: string;
  links: {
    portfolio: string;
    resume: string;
    profile: string;
    github: string;
    linkedin: string;
    twitter: string;
  };
};

export type AboutInfo = {
  yearsOfExperience: string;
  description: string[];
  specializations: string[];
};

export type Language = {
  name: string;
  level: string;
};

export const personalInfo: PersonalInfo = {
  name: "Cornelius Venti",
  title: "Full Stack Engineer",
  headline:
    "Full Stack Engineer | 6+ Years | Go, Python, React | Remote",
  email: "cornelius@corneliusventi.dev",
  location: "Global",
  links: {
    portfolio: "https://corneliusventi.dev",
    resume: "https://corneliusventi.dev/resume.pdf",
    profile: "https://corneliusventi.dev/profile.jpg",
    github: "https://github.com/corneliusventi",
    linkedin: "https://linkedin.com/in/corneliusventi",
    twitter: "https://x.com/corneliusventi",
  },
};

export const aboutInfo: AboutInfo = {
  yearsOfExperience: "6+ years",
  description: [
    "Full Stack Engineer with 6+ years of experience building web products and APIs with Go, Python, TypeScript, and React. Founder of SiftlyAPI, a signup fraud detection API. Previously at Nubela and FWD Insurance.",
  ],
  specializations: [
    "Distributed Systems",
    "Golang",
    "Python",
    "React",
    "Next.js",
    "AI-Driven Development",
    "Async Remote Specialist",
    "Global Timezone Flexibility",
    "Documentation-Driven Development",
  ],
};

export const projects: Project[] = [
  {
    name: "jobsh",
    description:
      "A terminal app in Go for collecting and managing remote job postings. Fetches RSS feeds concurrently and stores jobs in SQLite for offline access.",
    href: "https://github.com/corneliusventi/jobsh",
    tech: [
      "Golang",
      "SQLite",
      "TUI",
      "Bubble Tea",
      "Background Processing",
      "Rate Limiting",
    ],
  },
  {
    name: "preces",
    description:
      "A minimalist digital prayer companion built with Next.js and React Server Components, with a focus on speed and accessibility.",
    href: "https://preces.corneliusventi.dev/",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React"],
  },
];

export const experiences: Experience[] = [
  {
    company: "siftlyapi",
    href: "https://siftlyapi.com/",
    position: "Founder & Full Stack Engineer",
    period: "Jul 2025 - Present",
    location: "Indonesia (Remote)",
    achievements: [
      "Built and launched a signup fraud detection API in Go that runs email, IP, velocity, and user-agent checks in parallel and returns an allow, challenge, or block decision",
      "Built Redis-based velocity checks with HyperLogLog to detect multi-account signups and rotating IPs",
      "Hardened the API with idempotent retries, load shedding, PII masking, and automatic quota refunds for failed requests",
      "Built the dashboard, docs, and marketing site in Next.js, with Convex for data, Clerk for auth, and Polar for billing",
    ],
    technologies: [
      "Golang",
      "Redis",
      "TypeScript",
      "Next.js",
      "React",
      "Convex",
      "Clerk",
      "Polar",
      "Railway",
    ],
  },
  {
    company: "icebaths",
    position: "Full Stack Engineer (Contract)",
    period: "Jul 2025 - Sep 2025",
    location: "Indonesia (Remote)",
    achievements: [
      "Built a lead generation system in Go using the Google Maps Places API and Apollo.io",
      "Synced leads to Google Sheets in real time, giving the sales team immediate access",
      "Automated lead collection and qualification, reducing manual research",
    ],
    technologies: [
      "Golang",
      "Google Maps API",
      "Apollo.io",
      "Google Sheets API",
      "Cursor",
      "AI Development",
      "GitLab",
    ],
  },
  {
    company: "nubela",
    position: "Full Stack Engineer",
    period: "Jul 2023 - Jan 2025",
    location: "Singapore (Remote)",
    achievements: [
      "Built the Teams feature end to end in Python and Flask, including user management and role-based access control",
      "Built two-way sync between Invoice Ninja and Xero, removing manual data entry and cutting processing time by 80%",
      "Built and maintained ETL pipelines across multiple platforms",
    ],
    technologies: [
      "Python",
      "Flask",
      "React",
      "Docker",
      "Kubernetes",
      "Stripe",
      "Invoice Ninja",
      "Xero API",
      "Cursor",
      "GitLab",
    ],
  },
  {
    company: "fwd insurance",
    position: "Full Stack Engineer",
    period: "Oct 2020 - Aug 2022",
    location: "Singapore (Remote)",
    achievements: [
      "Built a lead generation form with Vue.js and Nest.js, delivered in 3 months",
      "Created a shared logging module for microservices with Nest.js, Winston, and CloudWatch, cutting debugging time by 60%",
      "Built an email and report microservice that sends thousands of automated reports monthly",
      "Developed a back-office promotion management system with Nest.js, Next.js, and Material UI",
    ],
    technologies: [
      "Vue.js",
      "Nest.js",
      "Next.js",
      "Material UI",
      "AWS CloudWatch",
      "Microservices",
      "Email Systems",
      "GitLab",
    ],
  },
  {
    company: "satumarket",
    position: "Full Stack Engineer",
    period: "Feb 2020 - Sep 2020",
    location: "Indonesia",
    achievements: [
      "Built a local e-commerce marketplace from scratch with Nuxt.js and Laravel in 3 months",
      "Developed the back-office system for managing store operations with Vue.js and Laravel",
    ],
    technologies: [
      "Nuxt.js",
      "Vue.js",
      "Vuetify",
      "Vuex",
      "Laravel",
      "E-commerce",
      "GitLab",
    ],
  },
  {
    company: "orange multimedia",
    position: "Web Developer",
    period: "Feb 2018 - Feb 2020",
    location: "Indonesia",
    achievements: [
      "Developed an e-signature letter system that cut document processing time by 70%",
      "Built an online tax reporting system for local businesses",
      "Developed a financial management system used across regional offices",
      "Delivered a health data system with 81 resource tables, speeding up development by 50% with reusable components",
    ],
    technologies: ["Laravel", "Bootstrap", "jQuery", "GitLab"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend & Systems",
    skills: ["Golang", "Python", "Node.js", "Nest.js", "Flask", "TypeScript", "SQL"],
  },
  {
    category: "Frontend & UX",
    skills: [
      "React",
      "Next.js",
      "Vue.js",
      "Nuxt.js",
      "Tailwind CSS",
      "Material UI",
      "Figma",
    ],
  },
  {
    category: "Cloud & Infrastructure",
    skills: ["Docker", "Kubernetes", "AWS", "Redis", "PostgreSQL", "MongoDB", "Linux"],
  },
  {
    category: "Architecture & Engineering",
    skills: [
      "Distributed Systems",
      "ETL Pipelines",
      "API Design",
      "System Design",
      "AI-Driven Development",
    ],
  },
  {
    category: "Development Tools",
    skills: ["Git", "GitLab CI/CD", "Cursor", "Claude Code", "Postman", "Jira"],
  },
];

export const certificates: Certificate[] = [
  {
    title: "Data Structures & Algorithms in Python",
    date: "2025",
    href: "https://www.boot.dev/certificates/e8e5051f-127f-4ff8-86c5-09d2092af4bc",
    issuer: "Boot.dev",
  },
  {
    title: "Backend Development Specialization",
    date: "2025",
    href: "https://www.boot.dev/certificates/cb012954-b97c-4ab2-bbdd-1414ec974465",
    issuer: "Boot.dev",
  },
];

export const languages: Language[] = [
  {
    name: "English",
    level: "Professional Working Proficiency",
  },
  {
    name: "Indonesian",
    level: "Native or Bilingual Proficiency",
  },
];

export const educations: Education[] = [
  {
    institution: "Tanjungpura University, Indonesia",
    degree: "B.S. Computer Science in Informatics",
    period: "2015 - 2019",
  },
];
