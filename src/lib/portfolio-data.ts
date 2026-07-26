import {
  SiNodedotjs, SiExpress, SiTypescript, SiPostgresql, SiPrisma, SiRedis,
  SiNextdotjs, SiReact, SiExpo, SiTailwindcss, SiMongodb, SiSupabase,
  SiVercel, SiCloudflare, SiGithub, SiPython, SiFastapi, SiOpenai as SiAI,
  SiRailway, SiFramer, SiGreensock, SiThreedotjs,
} from "react-icons/si";

export const TECH_STACK = [
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express.js", icon: SiExpress, color: "#000000" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Expo / React Native", icon: SiExpo, color: "#000020" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Gemini / OpenAI", icon: SiOpenai as SiAI, color: "#412991" },
  { name: "Cloudflare", icon: SiCloudflare, color: "#F38020" },
  { name: "Vercel", icon: SiVercel, color: "#000000" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
  { name: "Three.js", icon: SiThreedotjs, color: "#000000" },
  { name: "Framer Motion", icon: SiFramer, color: "#0055FF" },
  { name: "Render", icon: SiRailway, color: "#46E3B7" },
];

export type ProjectItem = {
  title: string;
  period: string;
  description: string;
  tech: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  tag: "Personal" | "Client" | "Internship" | "Academic";
};

export const PROJECTS: ProjectItem[] = [
  {
    title: "Canovet — Pet-Care Platform",
    period: "Jan 2026 – Present · Internship",
    tag: "Internship",
    description:
      "Cross-platform pet-care service platform. 5-package monorepo, 189 files, 34K+ LOC. Node.js, Express 5, PostgreSQL (Prisma), Next.js, Expo RN (SDK 54).",
    tech: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Next.js", "Expo"],
    highlights: [
      "17-table normalized schema with dual Partner relations and geospatial storage.",
      "4-stage weighted partner matchmaking (city → service → schedule → Haversine 10km).",
      "Redis OTP SETEX + dual-window rate limiter + SHA-256 JWT session hashing.",
      "Razorpay end-to-end: order creation, webhooks, 6+ booking state transitions.",
      "34 REST endpoints across 10 domains (MVC / Service / Repository).",
    ],
  },
  {
    title: "Hubbl — Tech Community Platform",
    period: "2025 – Present · Internship",
    tag: "Internship",
    description:
      "Pan-India tech community aggregator and speaker matchmaking platform. Sole Full-Stack Engineer across 169 files, ~89K LOC.",
    tech: ["Node.js", "React", "TypeScript", "PostgreSQL", "Prisma", "GSAP"],
    highlights: [
      "4-role RBAC (Admin / Enabler / Leader / Speaker) with peppered bcryptjs + HTTP-only JWTs.",
      "Bi-directional speaker matchmaking with PENDING → ACCEPTED / DECLINED state machine.",
      "Automated Bevy scraper (GDG, Tableau, Databricks) with SHA-256 dedupe.",
      "GSAP ScrollTrigger + Lenis smooth scroll, synced via gsap.ticker.add().",
      "node-cron scheduled scraper every 3 days with startup backfill.",
    ],
  },
  {
    title: "Postik Aahar",
    period: "2025 – 2026 · Personal",
    tag: "Personal",
    description:
      "Multi-tenant restaurant OS: 3 Next.js 14 apps (customer PWA, KDS, super-admin) + Hono.js backend. 327 files, ~50K LOC, 172 REST endpoints.",
    tech: ["Hono.js", "Next.js", "PostgreSQL", "Prisma", "Gemini", "Cloudflare"],
    highlights: [
      "Custom SSE real-time engine replacing Socket.io for sub-second KDS streaming.",
      "Gemini 2.0 Flash via zero-SDK REST for async complaint analysis.",
      "Binary magic-byte header validation before Cloudflare R2 uploads.",
      "28-table schema, 15 enums, dual-token auth across 3 session tables.",
    ],
    github: "https://github.com/Vrund-11",
  },
  {
    title: "Coologs",
    period: "2025 – 2026 · Final Year Project",
    tag: "Academic",
    description:
      "3-tier hybrid log classifier: Regex → BERT (all-MiniLM-L6-v2 + Logistic Regression) → Gemini LLM fallback.",
    tech: ["Python", "FastAPI", "Next.js", "Gemini"],
    highlights: [
      "Lazy model loading prevents cold-start crashes on Render.",
      "8-category classification with >0.5 confidence gate.",
      "FastAPI backend + Next.js TS dashboard deployed on Vercel.",
    ],
    demo: "https://coologs.vercel.app",
  },
  {
    title: "Talk2Hire",
    period: "Aug – Nov 2025",
    tag: "Personal",
    description:
      "Real-time AI interviewer platform: VAPI voice agents + Mistral (OpenRouter) for dynamic role-specific question generation.",
    tech: ["Next.js", "Supabase", "VAPI", "OpenRouter", "n8n"],
    highlights: [
      "Structured prompt pipelines for dynamic interview flows.",
      "n8n multi-step automation for candidate evaluation.",
      "Supabase auth + multi-turn conversation state.",
    ],
  },
  {
    title: "Flatmate Finder Pro",
    period: "2026",
    tag: "Personal",
    description:
      "Flatmate discovery web app deployed on Cloudflare Workers for edge-native performance.",
    tech: ["React", "TanStack", "Tailwind CSS", "Cloudflare"],
    highlights: [
      "TanStack Query async caching + type-safe file-based routing.",
      "Radix UI + Tailwind CSS 4 component system.",
      "Zod validation end-to-end.",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Full-Stack Developer Intern",
    company: "Canovet",
    period: "Jan 2026 – Present",
    location: "Ahmedabad, IN",
  },
  {
    role: "Full-Stack Lead Engineer",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
  },
  {
    role: "Co-Founder & Frontend Developer",
    company: "EaseTech4 (Freelance Studio)",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
  },
];

export const EDUCATION = [
  {
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    org: "Silver Oak University, Ahmedabad",
    period: "2022 – 2026",
  },
  {
    title: "Job Ready Full-Stack Development Cohort",
    org: "Sheryians Coding School",
    period: "Sep 2025",
  },
];

export const CONTACT = {
  email: "vrundupadhyay1103@gmail.com",
  phone: "+91 99788 03941",
  location: "Ahmedabad, IN",
  linkedin: "https://www.linkedin.com/in/vrund-upadhyay",
  github: "https://github.com/Vrund-11",
};
