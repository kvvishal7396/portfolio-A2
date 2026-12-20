// order = keycap layout, 6 per row (18 skills = 3 balanced rows)
export enum SkillNames {
  PYTHON = "python",
  TS = "ts",
  JS = "js",
  REACT = "react",
  NEXTJS = "nextjs",
  NODEJS = "nodejs",
  TAILWIND = "tailwind",
  VITE = "vite",
  POSTGRES = "postgres",
  SQLITE = "sqlite",
  EXPRESS = "express",
  MONGODB = "mongodb",
  GIT = "git",
  LINUX = "linux",
  DOCKER = "docker",
  CLAUDE = "claude",
  CLOUDFLARE = "cloudflare",
  GCP = "gcp",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    label: "Python",
    shortDescription:
      "My daily driver for WorldQuant BRAIN alpha engines, data pipelines & automation.",
    color: "#3776ab",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    keyboardColor: "#3776ab",
  },
  [SkillNames.TS]: {
    id: 2,
    name: "ts",
    label: "TypeScript",
    shortDescription:
      "JavaScript with guardrails — powering CodeLens and full-stack web apps.",
    color: "#007acc",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/ts.svg",
    keyboardColor: "#008fd5",
  },
  [SkillNames.JS]: {
    id: 3,
    name: "js",
    label: "JavaScript",
    shortDescription:
      "Powering interactive visualizers, browser tools & 3D web experiences.",
    color: "#f0db4f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    keyboardIcon: "/assets/keyboard/logos/js.svg",
    keyboardColor: "#ff9408",
  },
  [SkillNames.REACT]: {
    id: 4,
    name: "react",
    label: "React",
    shortDescription:
      "Component-driven UIs for real-time tools and algorithm visualizers.",
    color: "#61dafb",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    keyboardIcon: "/assets/keyboard/logos/react.svg",
    keyboardColor: "#00cce8",
  },
  [SkillNames.NEXTJS]: {
    id: 5,
    name: "nextjs",
    label: "Next.js",
    shortDescription:
      "Full-stack React framework behind CodeLens and this 3D portfolio.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.NODEJS]: {
    id: 6,
    name: "nodejs",
    label: "Node.js",
    shortDescription:
      "Fast JavaScript runtime for APIs, build scripts, and developer tooling.",
    color: "#6cc24a",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg",
    keyboardColor: "#00952c",
  },
  [SkillNames.TAILWIND]: {
    id: 7,
    name: "tailwind",
    label: "Tailwind CSS",
    shortDescription:
      "Utility-first styling for crisp dark-mode interfaces at high speed.",
    color: "#38bdf8",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg",
    keyboardColor: "#00bfd8",
  },
  [SkillNames.VITE]: {
    id: 8,
    name: "vite",
    label: "Vite",
    shortDescription:
      "Instant dev server & bundling for snappy React experiments like AlgoScope.",
    color: "#646cff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg",
    keyboardIcon: "/assets/keyboard/logos/vite.svg",
    keyboardColor: "#646cff",
  },
  [SkillNames.POSTGRES]: {
    id: 9,
    name: "postgres",
    label: "PostgreSQL",
    shortDescription:
      "Structured SQL modeling for reliable application and research data.",
    color: "#336791",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardIcon: "/assets/keyboard/logos/postgres.svg",
    keyboardColor: "#146888",
  },
  [SkillNames.SQLITE]: {
    id: 10,
    name: "sqlite",
    label: "SQL / DuckDB",
    shortDescription:
      "Local-first analytical storage for fast alpha caching & correlation queries.",
    color: "#fff000",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    keyboardColor: "#0f766e",
  },
  [SkillNames.EXPRESS]: {
    id: 11,
    name: "express",
    label: "Express",
    shortDescription: "Lightweight Node backend APIs and middleware.",
    color: "#fff",
    icon: "https://cdn.simpleicons.org/express/9CA3AF",
    keyboardIcon: "/assets/keyboard/logos/express.svg",
    keyboardColor: "#343638",
  },
  [SkillNames.MONGODB]: {
    id: 12,
    name: "mongodb",
    label: "MongoDB",
    shortDescription: "Flexible document storage for fast prototyping.",
    color: "#47a248",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    keyboardIcon: "/assets/keyboard/logos/mongodb.svg",
    keyboardColor: "#00c51b",
  },
  [SkillNames.GIT]: {
    id: 13,
    name: "git",
    label: "Git & GitHub",
    shortDescription:
      "Version control, PR workflows, CI actions, and collaborative building.",
    color: "#f1502f",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    keyboardColor: "#ff4622",
  },
  [SkillNames.LINUX]: {
    id: 14,
    name: "linux",
    label: "Linux & CLI",
    shortDescription:
      "Terminal workflows, OS fundamentals, scripting, and networking.",
    color: "#fff",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    keyboardIcon: "/assets/keyboard/logos/linux.svg",
    keyboardColor: "#333537",
  },
  [SkillNames.DOCKER]: {
    id: 15,
    name: "docker",
    label: "Docker",
    shortDescription:
      "Reproducible containers for clean local and sandboxed environments.",
    color: "#2496ed",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    keyboardColor: "#009fe8",
  },
  [SkillNames.CLAUDE]: {
    id: 16,
    name: "claude",
    label: "AI / LLMs",
    shortDescription:
      "Working with Gemini Vision, Transformers.js, embeddings & agentic tools.",
    color: "#d97757",
    icon: "https://cdn.simpleicons.org/claude/D97757",
    keyboardIcon: "/assets/keyboard/logos/claude.svg",
    keyboardColor: "#d97757",
  },
  [SkillNames.CLOUDFLARE]: {
    id: 17,
    name: "cloudflare",
    label: "Cloudflare",
    shortDescription: "Edge networking, fast DNS, and modern web deployment.",
    color: "#f38020",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
    keyboardIcon: "/assets/keyboard/logos/cloudflare.svg",
    keyboardColor: "#f38020",
  },
  [SkillNames.GCP]: {
    id: 18,
    name: "gcp",
    label: "Google Cloud & AI",
    shortDescription:
      "Google AI Studio / Gemini Vision API integrations and cloud tooling.",
    color: "#4285f4",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
    keyboardIcon: "/assets/keyboard/logos/gcp.svg",
    keyboardColor: "#008fd5",
  },
};

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Oct 2026", end: "Present" }],
    title: "WorldQuant BRAIN Explorer & Alpha Researcher",
    company: "Independent Quantitative Research · Remote",
    description: [
      "Generated and researched 103 alphas on WorldQuant BRAIN while building an autonomous multi-region alpha engine in Python.",
      "Designed a two-stage QUICK → FULL simulation funnel across 10 isolated market regions using clean MATRIX economic ratios.",
      "Implemented fail-closed 10/10 validation gates with Sharpe anti-overfit bands (1.58–3.00) and pairwise correlation deduplication (< 0.70).",
      "Enforced strict manual-submission safety so every candidate is human-reviewed prior to submission.",
    ],
    skills: [SkillNames.PYTHON, SkillNames.SQLITE, SkillNames.GIT, SkillNames.LINUX],
  },
  {
    id: 2,
    periods: [{ start: "Aug 2026", end: "Present" }],
    title: "B.Tech Undergraduate Student (Computer Science & AI)",
    company: "Newton School of Technology (S-VYASA) · Bangalore",
    description: [
      "1st-year CS undergraduate building practical full-stack, AI, and quantitative research projects alongside core coursework.",
      "Attended and actively engaged with the developer community (including Google DevFest), sharing technical builds and learnings on LinkedIn.",
      "Shipped CodeLens — a Next.js + Monaco + Gemini Vision web app that turns code screenshots into runnable programs.",
      "Built LLM Pipeline Explorer (tokenizer + 3D PCA embeddings) and completed the 9-mission Digital Detective systems curriculum.",
    ],
    skills: [
      SkillNames.TS,
      SkillNames.NEXTJS,
      SkillNames.REACT,
      SkillNames.TAILWIND,
      SkillNames.PYTHON,
      SkillNames.CLAUDE,
    ],
  },
];

export const themeDisclaimers = {
  light: [] as string[],
  dark: [] as string[],
};
