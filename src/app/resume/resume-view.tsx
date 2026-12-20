"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Github,
  Linkedin,
  GraduationCap,
  TrendingUp,
  Code2,
  Sparkles,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { config } from "@/data/config";

const RESUME_PATH = "/Venkata_Vishaleswar_Reddy_Resume.pdf";

const EDUCATION = [
  {
    school: "Newton School of Technology (S-VYASA, Deemed to be University)",
    period: "Aug 2026 – Present",
    degree: "B.Tech in Computer Science & Artificial Intelligence · Bangalore, India",
    notes: [
      "1st-year undergraduate focusing on Python, web development, command-line/OS fundamentals, Git, and computer networking.",
      "Completed hands-on lab coursework including the 9-mission Digital Detective 8470 systems curriculum.",
    ],
  },
  {
    school: "FIITJEE Junior College",
    period: "Hyderabad, India",
    degree: "Intermediate (Class XII)",
    notes: [],
  },
  {
    school: "Maharishi Vidya Mandir",
    period: "Hyderabad, India",
    degree: "Secondary School (Class X)",
    notes: [],
  },
];

const PROJECTS = [
  {
    title: "CodeLens — Screenshot to Runnable Code",
    stack: "Next.js 16 · TypeScript · Gemini Vision · Judge0 CE",
    live: "https://codelens-seven-alpha.vercel.app",
    github: "https://github.com/kvvishal7396/codelens",
    bullets: [
      "Converts code from screenshots, slides, and tutorials into editable, runnable code using Google Gemini Vision AI.",
      "Integrates Monaco Editor with 12-language Judge0 CE execution, interactive stdin, and 1-click AI bug fixing & Big-O explanations.",
      "Deployed live on Vercel under the COdeLens team workspace with local browser storage for API keys.",
    ],
  },
  {
    title: "WorldQuant BRAIN Alpha Engine",
    stack: "Python 3.11+ · DuckDB · SQLite · GitHub Actions",
    badge: "Private Repo",
    bullets: [
      "Built a two-stage QUICK → FULL simulation funnel across 10 isolated market regions with 82 verified BRAIN operators.",
      "Implemented deterministic pre-sim complexity caps (≤ 8 ops, ≤ 4 fields) and fail-closed correlation hygiene (< 0.70).",
    ],
  },
  {
    title: "LLM Pipeline Explorer",
    stack: "JavaScript · HTML5 · Plotly.js · Transformers.js",
    github: "https://github.com/kvvishal7396/llm-pipeline-explorer",
    bullets: [
      "Zero-dependency interactive tool visualizing tokenization, dynamic vocabulary pruning (## subwords), and compression ratios.",
      "64-dim character n-gram embeddings + optional in-browser neural embeddings projected into 3D PCA space.",
    ],
  },
  {
    title: "Interactive 3D Developer Portfolio",
    stack: "Next.js 16 · React 19 · Three.js · Tailwind CSS",
    github: "https://github.com/kvvishal7396",
    bullets: [
      "Features an interactive 18-key 3D skill keyboard, draggable Three.js concept scenes per project, and a studio-lit hero portrait.",
    ],
  },
  {
    title: "AlgoScope — Algorithm Visualizer",
    stack: "React 19 · Vite 7 · Tailwind CSS 4 · Node.js",
    live: "https://algo-scope-virid.vercel.app",
    github: "https://github.com/kvvishal7396/AlgoScope",
    bullets: [
      "Forked and explored animated sorting, searching, and graph algorithms to strengthen foundational DSA intuition.",
    ],
  },
  {
    title: "Digital Detective 8470 — CS Systems Lab",
    stack: "Python · Linux/CLI · Git · Networking",
    github: "https://github.com/kvvishal7396/digital-detective-8470",
    bullets: [
      "Completed 9 structured missions covering computer basics, terminal commands, OS, binary data, Git, and networking.",
    ],
  },
];

const SKILL_GROUPS = [
  { label: "Languages", items: "Python, TypeScript, JavaScript, SQL, HTML5, CSS3" },
  { label: "Web & 3D", items: "Next.js, React, Node.js, Express, Tailwind CSS, Vite, Three.js" },
  { label: "Quant & Data", items: "WorldQuant BRAIN (103 alphas), DuckDB, PostgreSQL, SQLite, MongoDB" },
  { label: "AI & Tooling", items: "Gemini Vision API, Transformers.js, Monaco Editor, Judge0 CE, Git, GitHub Actions, Docker, Linux/CLI, Vercel" },
];

export default function ResumeView() {
  return (
    <div className="relative min-h-screen bg-slate-100 dark:bg-[#05080f] text-foreground pt-24 pb-20 px-4">
      {/* Subtle ambient glow matching homepage */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-teal-500/10 blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 h-[380px] w-[380px] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Top Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <div className="flex items-center gap-2.5">
            <Button variant="outline" size="sm" asChild className="rounded-full">
              <a href={RESUME_PATH} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                Open PDF
              </a>
            </Button>
            <Button size="sm" asChild className="rounded-full">
              <a href={RESUME_PATH} download="Venkata_Vishaleswar_Reddy_Resume.pdf">
                <Download className="mr-1.5 h-3.5 w-3.5" />
                Download PDF
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Main Dark-Mode Glass Resume Sheet */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="rounded-3xl border border-border/70 bg-white/80 dark:bg-slate-950/75 p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-8"
        >
          {/* Header */}
          <header className="border-b border-border/70 pb-6 flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-teal-400/30 bg-slate-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/profile-art.jpg"
                alt={config.author}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Venkata Vishaleswar Reddy Kandula
              </h1>
              <p className="mt-1 text-sm text-teal-600 dark:text-teal-300 font-medium">
                1st-Year CS &amp; AI Undergraduate · WorldQuant BRAIN Explorer &amp; Builder
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-teal-400" />
                  From Hyderabad · Bangalore, India
                </span>
                <a
                  href={`mailto:${config.email}`}
                  className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-400" />
                  {config.email}
                </a>
                <a
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                {config.social.linkedin && (
                  <a
                    href={config.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-sky-400" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </header>

          {/* Summary */}
          <section>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Curious, hands-on first-year B.Tech Computer Science &amp; AI student at{" "}
              <span className="text-foreground font-medium">
                Newton School of Technology (S-VYASA), Bangalore
              </span>
              , originally from <span className="text-foreground font-medium">Hyderabad</span>.
              Learning by building real projects across quantitative research (
              <span className="text-teal-600 dark:text-teal-300 font-semibold">
                103 alphas on WorldQuant BRAIN
              </span>
              ), AI-assisted developer tools (<span className="text-foreground font-medium">CodeLens</span>),
              and interactive web visualizations.
            </p>
          </section>

          {/* Education */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-border/60 pb-2">
              <GraduationCap className="h-4 w-4 text-sky-400" />
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Education
              </h2>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((ed) => (
                <div key={ed.school}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-foreground">
                      {ed.school}
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground">
                      {ed.period}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-teal-600/90 dark:text-teal-300/90">
                    {ed.degree}
                  </p>
                  {ed.notes.length > 0 && (
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                      {ed.notes.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-border/60 pb-2">
              <TrendingUp className="h-4 w-4 text-teal-400" />
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Quantitative Research Experience
              </h2>
            </div>
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-foreground">
                  WorldQuant BRAIN Explorer &amp; Alpha Researcher
                </h3>
                <span className="text-xs font-mono text-muted-foreground">
                  Oct 2026 – Present
                </span>
              </div>
              <p className="text-xs sm:text-sm text-teal-600/90 dark:text-teal-300/90">
                Independent Quantitative Research · Remote
              </p>
              <ul className="mt-2 list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                <li>
                  Researched, tested, and generated <strong className="text-foreground">103 quantitative alphas</strong> across WorldQuant BRAIN delay-1 universes.
                </li>
                <li>
                  Built a Python 3.11+ automation workflow with DuckDB caching, GitHub Actions CI, and a two-stage QUICK → FULL funnel across 10 isolated regions.
                </li>
                <li>
                  Enforced Sharpe anti-overfit bands (1.58–3.00 standard; 2.01–3.00 JPN/CHN), turnover bounds (3%–25%), and pairwise correlation deduplication (&lt; 0.70).
                </li>
                <li>
                  Disabled auto-submission paths so every candidate is human-reviewed prior to submission.
                </li>
              </ul>
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-border/60 pb-2">
              <Code2 className="h-4 w-4 text-violet-400" />
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Projects
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {PROJECTS.map((proj) => (
                <div
                  key={proj.title}
                  className="rounded-2xl border border-border/50 bg-secondary/20 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-foreground">
                      {proj.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs">
                      {proj.badge && (
                        <span className="rounded-full border border-teal-500/40 bg-teal-500/10 px-2.5 py-0.5 text-[10px] font-mono text-teal-600 dark:text-teal-300">
                          {proj.badge}
                        </span>
                      )}
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-950 hover:opacity-90"
                        >
                          Live <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 rounded-full border border-border px-2.5 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
                        >
                          GitHub <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="mt-1 text-[11px] font-mono text-muted-foreground">
                    {proj.stack}
                  </p>
                  <ul className="mt-2 list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                    {proj.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-border/60 pb-2">
              <Sparkles className="h-4 w-4 text-teal-400" />
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                Technical Skills
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_GROUPS.map((g) => (
                <div
                  key={g.label}
                  className="rounded-xl border border-border/50 bg-secondary/20 p-3.5"
                >
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-teal-600 dark:text-teal-300 mb-1">
                    {g.label}
                  </span>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {g.items}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Community & Personal */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border/60">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-sky-400" />
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  Community &amp; Highlights
                </h2>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">Google DevFest:</strong> Attended sessions, engaged with developers, and shared takeaways on LinkedIn.
                </li>
                <li>
                  <strong className="text-foreground">Open-Source Practice:</strong> Completed DevForge 10 PR workbook and shared public build logs.
                </li>
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <User className="h-4 w-4 text-violet-400" />
                <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">
                  Personal Snapshot
                </h2>
              </div>
              <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                <li><strong className="text-foreground">Strengths:</strong> Curiosity, learning by building, debugging patiently.</li>
                <li><strong className="text-foreground">Area of Growth:</strong> Quick decisions (practicing pausing to review trade-offs).</li>
                <li><strong className="text-foreground">Hobbies:</strong> Watching movies.</li>
                <li><strong className="text-foreground">Hometown:</strong> Hyderabad, India.</li>
              </ul>
            </div>
          </section>
        </motion.article>
      </div>
    </div>
  );
}
