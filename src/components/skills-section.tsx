"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Code2, Database, Server, Wrench } from "lucide-react";
import { portfolioConfig, type SkillCategory } from "@/config/portfolio";
import { SectionHeading } from "./section-heading";

const ICON_MAP: Record<SkillCategory["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  cloud: Cloud,
  server: Server,
  database: Database,
  wrench: Wrench,
};

const ACCENT_RING: Record<SkillCategory["accent"], string> = {
  cyan: "from-cyan-500/20 to-blue-500/10 border-cyan-400/30 text-cyan-600 dark:text-cyan-300",
  purple:
    "from-purple-500/20 to-pink-500/10 border-purple-400/30 text-purple-600 dark:text-purple-300",
  blue: "from-blue-500/20 to-cyan-500/10 border-blue-400/30 text-blue-600 dark:text-blue-300",
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? portfolioConfig.skills
      : portfolioConfig.skills.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Technical Skills"
        title="Tools, Platforms & Engineering Stack"
        description="Authentic capabilities spanning front-end web development, multi-cloud platforms, CI/CD automation, Linux stacks, and database management."
      />

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter skills by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          onClick={() => setSelectedCategory("all")}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            selectedCategory === "all"
              ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20"
              : "glass-panel text-slate-700 hover:border-cyan-400/40 dark:text-slate-300"
          }`}
        >
          All Categories ({portfolioConfig.skills.length})
        </button>
        {portfolioConfig.skills.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20"
                  : "glass-panel text-slate-700 hover:border-cyan-400/40 dark:text-slate-300"
              }`}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      {/* Skill Category Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {visibleCategories.map((category, idx) => {
          const Icon = ICON_MAP[category.icon];
          return (
            <motion.div
              key={category.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-panel group rounded-3xl p-6 transition hover:border-cyan-400/40"
            >
              <div className="mb-5 flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border bg-gradient-to-br ${ACCENT_RING[category.accent]}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/60 px-3 py-1.5 text-xs font-medium text-slate-800 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    <span>{skill.name}</span>
                    {skill.tag && (
                      <span className="rounded-md bg-slate-900/5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-white/10 dark:text-cyan-300">
                        {skill.tag}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
