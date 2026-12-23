"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  MapPin,
  Flame,
  Sprout,
  Film,
  Scale,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { config } from "@/data/config";

const CARDS = [
  {
    icon: Flame,
    label: "Passions",
    accent: "text-teal-400",
    title: "Quant Finance & AI Tools",
    text: "Exploring quantitative research and alpha building on WorldQuant BRAIN (103 alphas so far), creating useful developer tools like CodeLens, and learning how systems work from first principles.",
  },
  {
    icon: Sprout,
    label: "Strengths",
    accent: "text-sky-400",
    title: "Curiosity & Learning by Building",
    text: "Picking up new concepts by actually shipping small projects — comfortable debugging through mistakes, reading docs, and improving a little with every build rather than waiting to know everything first.",
  },
  {
    icon: Film,
    label: "Hobbies",
    accent: "text-violet-400",
    title: "Movies",
    text: "Watching movies to unwind — appreciating good storytelling, pacing, and visual direction alongside coding and research.",
  },
  {
    icon: Scale,
    label: "Area of Growth",
    accent: "text-amber-400",
    title: "Quick Decisions",
    text: "I sometimes jump into decisions quickly on first instinct. I'm actively working on pausing to double-check trade-offs, test assumptions, and review results before committing.",
  },
];

const SKILL_GROUPS = [
  {
    label: "Core Skills",
    accent: "text-teal-400",
    items: ["Python", "Terminal / Command Line", "Git & GitHub"],
  },
  {
    label: "AI & Quant",
    accent: "text-sky-400",
    items: [
      "AI / LLM Basics",
      "Prompting & AI-Assisted Building",
      "WorldQuant BRAIN (103 alphas)",
    ],
  },
  {
    label: "Web Basics",
    accent: "text-violet-400",
    items: ["HTML", "CSS", "Basic JavaScript (learning)"],
  },
  {
    label: "Project Tools",
    accent: "text-amber-400",
    items: ["Google Gemini API", "Vercel", "VS Code"],
  },
];

const HIGHLIGHTS = [
  {
    tag: "Community",
    title: "Google DevFest",
    detail:
      "Engaged with the developer community, attended sessions, and shared takeaways on LinkedIn.",
  },
  {
    tag: "Milestone",
    title: "103 WorldQuant BRAIN Alphas",
    detail:
      "Started exploring quantitative alpha research in Oct 2026 and documented key learnings from building a structured research workflow.",
  },
  {
    tag: "Build Logs",
    title: "Sharing Projects Publicly",
    detail:
      "Posted progress around practical student builds including CodeLens, LLM Pipeline Explorer, and CS systems missions at NST Bangalore.",
  },
];

export default function AboutSection() {
  return (
    <SectionWrapper
      id="about"
      className="max-w-6xl mx-auto px-4 py-20 md:py-28"
    >
      <SectionHeader id="about" title="About Me" desc="Who I am beyond the code" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mb-8 rounded-2xl border border-border/70 bg-background/60 p-6 md:p-8 backdrop-blur-md shadow-lg"
      >
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Venkata Vishaleswar Reddy Kandula
          </h3>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-500/40 bg-teal-500/10 px-3 py-1 text-xs font-mono text-teal-300">
            <MapPin className="h-3.5 w-3.5" />
            From Hyderabad
          </span>
        </div>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
          I&apos;m a first-year B.Tech Computer Science &amp; AI undergraduate at{" "}
          <span className="text-foreground font-medium">
            Newton School of Technology (S-VYASA), Bangalore
          </span>{" "}
          (joined Aug 2026), originally from{" "}
          <span className="text-foreground font-medium">Hyderabad</span>. I&apos;m
          early in my CS journey and excited about learning through real
          projects — from WorldQuant BRAIN alpha research to practical AI web
          apps.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {CARDS.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl border border-border/60 bg-background/55 p-6 backdrop-blur-md transition-colors hover:border-border"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/70">
                  <Icon className={`h-4 w-4 ${card.accent}`} />
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  {card.label}
                </span>
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-1.5">
                {card.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {card.text}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Honest Skills Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mb-6 rounded-2xl border border-border/60 bg-background/55 p-6 backdrop-blur-md"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
            Skills &amp; Tools I Actually Use
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-border/50 bg-secondary/20 p-4"
            >
              <span
                className={`block text-[11px] font-mono uppercase tracking-wider mb-2.5 ${group.accent}`}
              >
                {group.label}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs font-medium text-foreground/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* LinkedIn & Community Experience Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-border/60 bg-background/55 p-6 backdrop-blur-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-teal-400" />
            <span className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Experience &amp; LinkedIn Highlights
            </span>
          </div>
          {config.social.linkedin && (
            <Link
              href={config.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-teal-300 hover:text-teal-200 transition-colors"
            >
              View on LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border/50 bg-secondary/20 p-4"
            >
              <span className="inline-block mb-2 rounded-full bg-secondary/70 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                {item.tag}
              </span>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
