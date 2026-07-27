import {
  SiNodedotjs, SiExpress, SiTypescript, SiPostgresql, SiPrisma, SiRedis,
  SiNextdotjs, SiReact, SiExpo, SiTailwindcss, SiMongodb, SiSupabase,
  SiVercel, SiCloudflare, SiGithub, SiPython, SiFastapi, SiGoogle,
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
  { name: "Gemini / OpenAI", icon: SiGoogle, color: "#412991" },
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
    tech: ["Node.js", "Express", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Next.js", "Expo", "Razorpay"],
    highlights: [
      "17-table normalized schema with dual Partner relations and geospatial storage.",
      "4-stage weighted partner matchmaking (city → service → schedule → Haversine 10km).",
      "Redis OTP SETEX + dual-window rate limiter + SHA-256 JWT session hashing for <1ms lookups.",
      "Razorpay end-to-end: order creation (INR paise), webhook capture (payment.captured), 6+ booking state transitions, 8-hour cancellation window.",
      "Platform-agnostic Axios client factory with silent JWT refresh rotation — dual support for web and Expo keychain mobile auth.",
      "Expo React Native mobile app: state-machine-based conversational booking assistant + multilingual DistilBERT complaint classifier.",
      "34 REST endpoints across 10 domains (MVC / Service / Repository); mentoring 3 junior developers.",
    ],
  },
  {
    title: "Hubbl — Tech Community Platform",
    period: "2025 – Present · Internship",
    tag: "Internship",
    description:
      "Pan-India tech community aggregator and speaker matchmaking platform. Sole Full-Stack Engineer across 169 files, ~89K LOC.",
    tech: ["Node.js", "React", "TypeScript", "PostgreSQL", "Prisma", "GSAP", "Three.js"],
    highlights: [
      "4-role RBAC (Admin / Enabler / Leader / Speaker) with salted+peppered bcryptjs (12 rounds) + HTTP-only JWT cookies + auto-credential provisioning pipeline.",
      "Bi-directional speaker matchmaking: Leader→Speaker direct invite + Speaker→Event open application with PENDING→ACCEPTED/DECLINED state machine and Resend email dispatch.",
      "Automated Bevy platform scraper (GDG, Tableau, Databricks): 19-keyword Indian city filter, SHA-256 fingerprint deduplication, node-cron every 3 days with startup backfill.",
      "Designed 11-table polymorphic PostgreSQL schema with cascading deletes and multi-status application lifecycle enums.",
      "Resolved frame-drop bugs in concurrent Lenis + GSAP + Three.js rendering by synchronizing scroll updates to gsap.ticker.add() — achieving smooth 60fps UI.",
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
    points: [
      "Architecting a cross-platform pet-care service platform (5-package npm monorepo, 189 files, 34K+ LOC): Node.js, Express 5, TypeScript, PostgreSQL (Prisma ORM), Next.js, Expo React Native (SDK 54).",
      "Designed a 17-table normalized PostgreSQL schema; built a 4-stage weighted partner matchmaking engine with Haversine geo-radius filter and scoring (Distance×1 + ActiveBookings×2 + DailyCompletions×1).",
      "Implemented Redis caching for <1ms latency: OTP SETEX (5-min TTL), SHA-256 JWT session hashing, dual-window rate limiter (1/min + 5/24h) with fail-safe passthrough.",
      "Integrated Razorpay end-to-end: order creation (INR paise), webhook capture for payment.captured, 6+ booking state transitions, cancellation blocking within 8-hour slot window.",
      "Engineered a platform-agnostic Axios client factory (packages/core) with silent JWT refresh rotation and server-side session revocation — dual support for web and keychain mobile auth.",
      "Built multilingual complaint classifier (EN/HI/GU regex) + DistilBERT sentiment classifier; built Expo React Native mobile app with state-machine-based conversational booking assistant.",
      "Exposed 34 REST endpoints across 10 routing domains (MVC/Service/Repository); mentoring 3 junior developers.",
    ],
  },
  {
    role: "Full-Stack Lead Engineer",
    company: "Hubbl",
    period: "2025 – Present",
    location: "Remote",
    points: [
      "Leading end-to-end architecture of Hubbl — a pan-India tech community aggregator — as sole engineer across a 169-file, ~89K LOC codebase.",
      "Built a 4-role RBAC authentication engine (Admin, Enabler, Leader, Speaker) with salted+peppered bcryptjs (12 rounds), HTTP-only JWT cookies, and an auto-credential provisioning pipeline.",
      "Engineered bi-directional speaker matchmaking: Leader→Speaker invitations and Speaker→Event applications with PENDING→ACCEPTED/DECLINED state machine and automated Resend email notifications.",
      "Built automated Bevy platform event scraper ingesting GDG, Tableau, and Databricks feeds — filtering by 19 Indian tech city keywords and deduplicating via SHA-256 fingerprints.",
      "Designed 11-table polymorphic PostgreSQL schema with cascading deletes and multi-status application lifecycle enums.",
      "Built React 19 + TypeScript frontend with GSAP ScrollTrigger + Lenis smooth scroll synced via gsap.ticker.add() — eliminating frame drops in simultaneous SVG/Three.js render loops.",
    ],
  },
  {
    role: "Co-Founder & Frontend Developer",
    company: "EaseTech4 (Freelance Studio)",
    period: "Jun – Nov 2025",
    location: "Ahmedabad, IN",
    points: [
      "Co-founded EaseTech4 — shipped 3 subscription AI-powered Windows apps and client websites — generating consistent revenue across multiple product lines.",
      "Delivered real estate and gymnasium client websites with custom Node.js backends and React admin panels for lead pipeline management. Deployed on Vercel + Render.",
      "Managed 2 interns across parallel client projects — coordinating timelines, reviewing deliverables, and maintaining delivery quality.",
    ],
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

export const PROFILE = {
  name: "Vrund Upadhyay",
  role: "Full-Stack Developer",
  about:
    "Full-Stack Developer with two active internships and a production-ready personal project. Currently building Canovet (pet-care platform, 5-package monorepo) and Hubbl (pan-India tech community platform) — both from architecture to delivery. Co-founded EaseTech4 (freelance studio) shipping revenue-generating AI apps and client websites. Experienced across Node.js, PostgreSQL, Redis, React, Expo React Native, and LLM integrations.",
};
