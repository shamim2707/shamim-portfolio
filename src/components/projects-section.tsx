"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Lock,
  Maximize2,
  Shield,
  X,
} from "lucide-react";
import {
  isValidHttpUrl,
  portfolioConfig,
  type ProjectItem,
} from "@/config/portfolio";
import { GlassTiltCard } from "./interactive-cards";
import { SectionHeading } from "./section-heading";

function CaptchaArchitecturePreview({ label }: { label: string }) {
  return (
    <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#09122b] via-[#0d193b] to-[#13112d] p-5 text-white">
      <div className="bg-grid-pattern absolute inset-0 opacity-40" />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
          <Shield className="h-3 w-3" />
          CAPTCHA Verification Flow
        </span>
        <span className="text-[10px] font-medium text-slate-400">
          {label}
        </span>
      </div>

      {/* Architectural flow diagram */}
      <div className="relative my-auto flex items-center justify-between gap-2 text-center">
        <div className="flex-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-3 backdrop-blur">
          <p className="text-[11px] font-semibold text-cyan-300">Client UI</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Challenge Request</p>
        </div>
        <span className="text-xs text-cyan-400">→</span>
        <div className="flex-1 rounded-xl border border-purple-400/35 bg-purple-500/15 px-2.5 py-3 backdrop-blur">
          <Lock className="mx-auto mb-1 h-3.5 w-3.5 text-purple-300" />
          <p className="text-[11px] font-semibold text-white">CAPTCHA Service</p>
          <p className="mt-0.5 text-[10px] text-slate-300">Token Validation</p>
        </div>
        <span className="text-xs text-cyan-400">→</span>
        <div className="flex-1 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-3 backdrop-blur">
          <p className="text-[11px] font-semibold text-emerald-300">Protected App</p>
          <p className="mt-0.5 text-[10px] text-slate-400">Jenkins / Container</p>
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[10px] text-slate-400">
        <span>TCS iON Tenure Project</span>
        <span>Placeholder visual (no raw screenshot in CV)</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const categories = [
    "All",
    ...Array.from(new Set(portfolioConfig.projects.map((p) => p.category))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filtered =
    activeCategory === "All"
      ? portfolioConfig.projects
      : portfolioConfig.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Applied Engineering & Security Work"
        description="Authentic project delivery extracted from my CV, highlighting problem solving, containerization, and CI/CD automation."
      />

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20"
                  : "glass-panel text-slate-700 hover:border-cyan-400/40 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((project, idx) => {
          const hasGithub = isValidHttpUrl(project.githubUrl);
          const hasLive = isValidHttpUrl(project.liveUrl);

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={filtered.length === 1 ? "lg:col-span-2" : ""}
            >
              <GlassTiltCard className="overflow-hidden p-6 sm:p-8">
                <div
                  className={`grid gap-6 ${
                    filtered.length === 1 ? "lg:grid-cols-12 lg:items-center" : ""
                  }`}
                >
                  {/* Visual Preview */}
                  <div className={filtered.length === 1 ? "lg:col-span-5" : ""}>
                    {project.screenshotUrl ? (
                      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/10">
                        <Image
                          src={project.screenshotUrl}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <CaptchaArchitecturePreview
                        label={project.screenshotLabel}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div
                    className={`flex flex-col justify-between gap-4 ${
                      filtered.length === 1 ? "lg:col-span-7" : ""
                    }`}
                  >
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-semibold text-purple-600 dark:text-purple-300">
                          {project.category}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {project.organization} · {project.period}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <ul className="mt-4 space-y-1.5">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-xs text-slate-600 sm:text-sm dark:text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-500" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-900/10 bg-white/50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex flex-wrap items-center gap-3 border-t border-slate-900/10 pt-4 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition hover:brightness-110"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Case Study</span>
                      </button>

                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:text-white"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-purple-400" />
                          <span>Repository</span>
                        </a>
                      )}

                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glass-panel inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassTiltCard>
            </motion.article>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/50 text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                {selectedProject.organization} · {selectedProject.period}
              </span>

              <h3
                id="project-modal-title"
                className="font-display mt-3 pr-10 text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-purple-600 dark:text-purple-300">
                {selectedProject.subtitle}
              </p>

              <div className="mt-5">
                <CaptchaArchitecturePreview
                  label={selectedProject.screenshotLabel}
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-purple-300">
                    Challenge
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-300">
                    Solution
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.solution}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-xs font-semibold tracking-wider text-cyan-600 uppercase dark:text-cyan-300">
                    Outcome
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Key Capabilities
                </p>
                <ul className="mt-2 space-y-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-900/10 bg-white/50 px-3 py-1 text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
