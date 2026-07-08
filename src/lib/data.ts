/** Set to your production domain for SEO, Open Graph, sitemap, and robots. */
export const siteUrl = "https://puneetverma.dev";

export const profile = {
  name: "Puneet Verma",
  role: "Full Stack Developer",
  tagline: "I build scalable, real-time web applications",
  email: "Puneet12345v@gmail.com",
  linkedin: "https://www.linkedin.com/in/puneetvermax/",
  github: "https://github.com/Puneet95-max",
  yearsExperience: 3,
};

export type EngineerThinkingItem = {
  id: string;
  title: string;
  body: string;
};

/** “How I Think as an Engineer” — concise principles for the Thinking section. */
export const engineerThinking: EngineerThinkingItem[] = [
  {
    id: "scalability",
    title: "Scalability-first mindset",
    body:
      "I design for growth before it hurts: clear service boundaries, stateless workers where possible, and data models that won’t trap the team when load 10×s. Trade-offs are explicit—not accidental.",
  },
  {
    id: "performance",
    title: "Performance optimization thinking",
    body:
      "Measure first, then sharpen hot paths: the right indexes, cache shape, and fewer round-trips. I care about perceived speed and stable tail latencies—not premature micro-optimizations.",
  },
  {
    id: "architecture",
    title: "Clean architecture & maintainability",
    body:
      "Predictable structure beats cleverness: readable modules, honest interfaces, and boring defaults where they reduce risk. Code should be easy to change when requirements inevitably shift.",
  },
  {
    id: "problem-solving",
    title: "Real-world problem solving",
    body:
      "Start from impact and constraints; decompose; ship thin vertical slices; validate with observability and feedback. Practical beats theoretical when users are waiting.",
  },
];

export const skills = {
  Frontend: ["Next.js", "React", "Shadcn UI", "TypeScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "Django", "FastAPI"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB"],
  Tools: ["Socket.IO", "Redis", "Prisma", "Sequelize"],
} as const;

export type ArchitectureNodeData = {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  items: readonly string[];
  accent: string;
  stroke: string;
};

/** Systems & architecture view for the Skills section (flow diagram). */
export const skillsArchitecture: ArchitectureNodeData[] = [
  {
    id: "realtime",
    title: "Real-time Systems",
    shortLabel: "Realtime",
    description:
      "Bidirectional channels, presence, and fan-out with backpressure-aware workers. Socket.IO clusters with Redis adapter, pub/sub for cross-node coherence, and TTL-backed session affinity.",
    items: ["Socket.IO", "Redis", "Pub/Sub"],
    accent: "from-cyan-500/25 via-cyan-500/5 to-transparent",
    stroke: "#22d3ee",
  },
  {
    id: "backend",
    title: "Scalable Backend",
    shortLabel: "Services",
    description:
      "Horizontally scaled Node services with connection pooling, idempotent jobs, and cache-aside reads. PostgreSQL as source of truth with Redis for hot paths and thundering herd protection.",
    items: ["Node.js", "PostgreSQL", "Caching"],
    accent: "from-violet-500/25 via-violet-500/5 to-transparent",
    stroke: "#a78bfa",
  },
  {
    id: "api",
    title: "API Design",
    shortLabel: "Gateway",
    description:
      "Versioned REST contracts, JWT-based auth with rotation, and token-bucket rate limits per tenant. Structured errors, request IDs, and OpenAPI as the handshake with clients.",
    items: ["REST", "JWT auth", "Rate limiting"],
    accent: "from-fuchsia-500/20 via-fuchsia-500/5 to-transparent",
    stroke: "#e879f9",
  },
  {
    id: "multitenant",
    title: "Multi-tenant Systems",
    shortLabel: "Tenants",
    description:
      "Row-level isolation with tenant-scoped queries, RBAC on resources, and audit trails. Safe migrations per tenant cohort and feature flags without noisy neighbors.",
    items: ["RBAC", "Tenant isolation", "Audit"],
    accent: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    stroke: "#34d399",
  },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  github: string;
  live: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "Real-time Chat Platform",
    description:
      "Low-latency messaging with rooms, typing indicators, and presence. Built for reliability at scale with horizontal Socket.IO adapters and Redis-backed sessions.",
    stack: ["Next.js", "Socket.IO", "Redis", "Node.js", "PostgreSQL"],
    github: "https://github.com/Puneet95-max",
    live: "https://vercel.com",
    accent: "from-cyan-500/30 to-blue-600/20",
  },
  {
    title: "Multi-tenant Project OS",
    description:
      "Workspace isolation, role-based access, and kanban workflows for distributed teams. API-first architecture with Prisma and background job processing.",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Redis", "Express"],
    github: "https://github.com/Puneet95-max",
    live: "https://vercel.com",
    accent: "from-violet-500/30 to-fuchsia-600/20",
  },
  {
    title: "Content Studio — Blog Platform",
    description:
      "Full CRUD authoring experience, rich metadata, and fast reads over MongoDB with indexed queries and edge-cached public pages.",
    stack: ["Next.js", "MongoDB", "FastAPI", "Tailwind CSS"],
    github: "https://github.com/Puneet95-max",
    live: "https://vercel.com",
    accent: "from-emerald-500/30 to-teal-600/20",
  },
  {
    title: "Unified Commerce API",
    description:
      "Versioned REST surface with rate limiting, webhooks, and observability. Django + DRF with structured logging and third-party integrations.",
    stack: ["Django", "DRF", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/Puneet95-max",
    live: "https://vercel.com",
    accent: "from-amber-500/30 to-orange-600/20",
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  description: string;
};

export const timeline: TimelineItem[] = [
  {
    period: "Foundations",
    title: "Core web & APIs",
    description:
      "Shipped CRUD apps, learned HTTP deeply, and built confidence with databases and ORMs.",
  },
  {
    period: "Growth",
    title: "Full stack delivery",
    description:
      "Owned features end-to-end: React/Next frontends with Express and Django backends.",
  },
  {
    period: "Today",
    title: "Real-time & scale",
    description:
      "Designing Socket.IO systems, caching with Redis, and multi-tenant data models for product teams.",
  },
];
