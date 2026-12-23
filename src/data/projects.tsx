import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            GitHub
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const textBadge = (title: string, short: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold">{short}</span>,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  react: brand("React", "react-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  sqlite: brand("SQLite / DuckDB", "sqlite-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  vercel: brand("Vercel", "vercel-mono.svg"),
  duckdb: textBadge("DuckDB", "DB"),
  gemini: textBadge("Gemini Vision AI", "AI"),
  monaco: textBadge("Monaco Editor", "VS"),
  judge0: textBadge("Judge0 CE", "J0"),
  plotly: textBadge("Plotly 3D", "3D"),
  three: textBadge("Three.js", "R3F"),
  transformers: textBadge("Transformers.js", "TF"),
  ci: textBadge("GitHub Actions", "CI"),
  linux: textBadge("Linux & CLI", "SH"),
  html: textBadge("HTML5 / CSS3", "UI"),
  git: textBadge("Git", "GIT"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "worldquant-brain-engine",
    category: "Quantitative Research Engine",
    title: "WorldQuant BRAIN Engine",
    src: "/assets/projects-screenshots/worldquant-brain-engine/landing.svg",
    screenshots: ["landing.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.python],
      backend: [
        PROJECT_SKILLS.duckdb,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.ci,
        PROJECT_SKILLS.linux,
      ],
    },
    live: "#",
    // Private research repository — intentionally omitted from public repo link
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            103 alphas researched · Autonomous multi-region discovery &amp;
            correlation hygiene.
          </TypographyP>
          <TypographyP className="font-mono">
            An opinionated, fail-closed quantitative research engine built in
            Python 3.11+ around clean <code>MATRIX</code> economic ratios, a
            two-stage <strong>QUICK → FULL</strong> simulation funnel, strict
            anti-overfit gates, and automated peer-correlation deduplication
            across <strong>10 isolated market regions</strong>.
          </TypographyP>
          <p className="font-mono text-xs text-muted-foreground mb-6">
            Private research repository — source code kept private while
            sharing the architecture and engineering highlights below.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Two-Stage Simulation Funnel
          </TypographyH3>
          <p className="font-mono mb-2">
            Screens clean economic ratio hypotheses and blends in a fast{" "}
            <code>QUICK</code> stage before promoting top candidates to{" "}
            <code>FULL</code> single-region simulations. Deterministic
            pre-simulation checks enforce complexity limits (&le; 8 operators,
            &le; 4 fields, decay 4–12) across 82 verified WorldQuant BRAIN
            operators and zero silent region switching.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Fail-Closed Gates &amp; Anti-Overfit Discipline
          </TypographyH3>
          <p className="font-mono mb-2">
            Every candidate must pass 10/10 platform checks within strict
            Delay-1 Sharpe bands (<strong>1.58–3.00</strong> standard,{" "}
            <strong>2.01–3.00</strong> JPN/CHN), Fitness &ge; 1.00, and Turnover
            between 3%–25%. Alphas above 3.00 Sharpe are quarantined as{" "}
            <strong>PURPLE</strong> overfit reserves instead of being treated as
            primary candidates.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Correlation Hygiene &amp; Safety Guardrails
          </TypographyH3>
          <p className="font-mono mb-2">
            Deduplicates correlated clusters using pairwise self-correlation
            (&lt; 0.70) and categorizes validated alphas by production
            correlation band (BLUE / GREEN / YELLOW / RED). Auto-submission is{" "}
            <strong>strictly disabled</strong> — the engine raises a{" "}
            <code>RuntimeError</code> on any submit call so every alpha is
            human-reviewed before submission.
          </p>
        </div>
      );
    },
  },
  {
    id: "codelens",
    category: "AI Developer Tool",
    title: "CodeLens",
    src: "/assets/projects-screenshots/codelens/landing.svg",
    screenshots: ["landing.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.monaco,
      ],
      backend: [PROJECT_SKILLS.gemini, PROJECT_SKILLS.judge0],
    },
    live: "https://codelens-seven-alpha.vercel.app",
    github: "https://github.com/kvvishal7396/codelens",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Turn code screenshots into editable, runnable code in seconds.
          </TypographyP>
          <TypographyP className="font-mono">
            CodeLens converts code captured from screenshots, tutorial videos,
            lecture slides, and social media directly into runnable code inside
            a browser-based compiler interface powered by{" "}
            <strong>Google Gemini Vision AI</strong>,{" "}
            <strong>Monaco Editor</strong>, and <strong>Judge0 CE</strong>.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            VS Code-Grade Editing &amp; Multi-Language Execution
          </TypographyH3>
          <p className="font-mono mb-2">
            Built with Next.js 16, TypeScript, and Tailwind CSS v4, featuring
            Monaco Editor syntax highlighting, interactive <code>stdin</code>{" "}
            support, runtime &amp; memory telemetry, and sandboxed execution for
            Python, C++, C, JavaScript, TypeScript, Java, Go, Rust, Ruby, PHP,
            Swift, and Kotlin.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Built-in AI Superpowers
          </TypographyH3>
          <p className="font-mono mb-2">
            Includes 1-click AI bug diagnosis and fixes for compilation/runtime
            errors, step-by-step code explanations with Big-O complexity
            analysis, and cross-language code conversion. API keys stay strictly
            in local browser storage.
          </p>
        </div>
      );
    },
  },
  {
    id: "llm-pipeline-explorer",
    category: "Interactive AI Visualizer",
    title: "LLM Pipeline Explorer",
    src: "/assets/projects-screenshots/llm-pipeline-explorer/landing.svg",
    screenshots: ["landing.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.js,
        PROJECT_SKILLS.plotly,
      ],
      backend: [PROJECT_SKILLS.transformers],
    },
    live: "https://llm-pipeline-explorer-orcin.vercel.app",
    github: "https://github.com/kvvishal7396/llm-pipeline-explorer",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An interactive, zero-dependency visual guide to how LLMs read text.
          </TypographyP>
          <TypographyP className="font-mono">
            A single-file educational web app that walks through the core LLM
            text pipeline — from tokenization and vocabulary pruning to 3D
            embedding spaces and cosine semantic similarity — with zero build
            steps, no backend, and no API keys required.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">
            Part 1 — Interactive Tokenizer
          </TypographyH3>
          <p className="font-mono mb-2">
            Builds vocabularies from training sentences, isolates punctuation,
            computes token frequencies, and lets you dynamically prune the top-N
            words with a live slider to observe subword splitting (
            <code>##</code> prefixes) and compression ratios in real time.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Part 2 — 3D Embeddings &amp; Similarity
          </TypographyH3>
          <p className="font-mono mb-2">
            Supports both spelling-based character 3-gram hashing (64-dim
            vectors) and optional in-browser neural embeddings via{" "}
            <strong>Transformers.js</strong> (<code>Xenova/all-MiniLM-L6-v2</code>
            ), projected into an interactive 3D scatter plot using PCA via power
            iteration in plain JavaScript and Plotly.js.
          </p>
        </div>
      );
    },
  },
  {
    id: "algoscope",
    category: "Algorithm Visualizer",
    title: "AlgoScope",
    src: "/assets/projects-screenshots/algoscope/landing.jpg",
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.vite,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.js,
      ],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.vercel],
    },
    live: "https://algo-scope-virid.vercel.app",
    github: "https://github.com/kvvishal7396/AlgoScope",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An interactive algorithm visualizer with real-time animations.
          </TypographyP>
          <TypographyP className="font-mono">
            Forked and explored as part of strengthening algorithmic intuition —
            demystifying sorting, searching, and graph logic through
            high-fidelity, step-by-step browser animations built with React 19,
            Vite 7, Node.js, and Tailwind CSS 4.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "digital-detective-8470",
    category: "CS Systems Curriculum",
    title: "Digital Detective 8470",
    src: "/assets/projects-screenshots/digital-detective-8470/landing.svg",
    screenshots: ["landing.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.linux, PROJECT_SKILLS.git],
      backend: [PROJECT_SKILLS.python],
    },
    live: "#",
    github: "https://github.com/kvvishal7396/digital-detective-8470",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            9 hands-on missions exploring how computers actually work.
          </TypographyP>
          <TypographyP className="font-mono">
            A structured computer systems investigation completed at{" "}
            <strong>Newton School of Technology (S-VYASA), Bangalore</strong>,
            covering command-line operations, operating systems, program
            execution, number systems, Git version control, and computer
            networking from Mission 00 through the final report.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
  {
    id: "portfolio",
    category: "Interactive 3D Portfolio",
    title: "3D Portfolio",
    src: "/assets/projects-screenshots/portfolio/landing.svg",
    screenshots: ["landing.svg"],
    skills: {
      frontend: [
        PROJECT_SKILLS.next,
        PROJECT_SKILLS.ts,
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.three,
        PROJECT_SKILLS.gsap,
        PROJECT_SKILLS.motion,
      ],
      backend: [PROJECT_SKILLS.vercel],
    },
    live: "#",
    github: "https://github.com/kvvishal7396",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A playful 3D developer portfolio with an interactive skill keyboard.
          </TypographyP>
          <TypographyP className="font-mono">
            Built with Next.js 16, React 19, Three.js /{" "}
            <code>@chibi3d/runtime</code>, GSAP, and Framer Motion — customized
            from the open-source{" "}
            <Link
              href="https://github.com/Naresh-Khatri/3d-portfolio"
              target="_blank"
              className="underline"
            >
              Naresh-Khatri/3d-portfolio
            </Link>{" "}
            template to showcase my WorldQuant research engine, AI tools, and
            GitHub projects.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
];

export default projects;
