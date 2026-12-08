"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { SectionHeading } from "./section-heading";

export function ExperienceEducationSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      {/* Work Experience Timeline */}
      <SectionHeading
        eyebrow="Work Experience"
        title="Industry Tenure & Practical Execution"
        description="Hands-on engineering contribution alongside readiness for full-time Associate Cloud, DevOps, and Front-End Developer roles."
      />

      <div className="relative space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-px before:bg-gradient-to-b before:from-purple-500 before:via-blue-500 before:to-cyan-400">
        {portfolioConfig.experience.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 ring-4 ring-[var(--bg-primary)]"
            />

            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 text-xs font-semibold text-cyan-600 dark:text-cyan-300">
                      <Briefcase className="h-3 w-3" />
                      {exp.company}
                    </span>
                    <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 text-xs font-medium text-purple-600 dark:text-purple-300">
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-slate-600 sm:items-end dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-purple-500" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {exp.summary}
              </p>

              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Delivered Outcomes
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {exp.achievements.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-900/10 pt-4 dark:border-white/10">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-900/10 bg-white/50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Education Grid */}
      <div id="education" className="mt-20">
        <SectionHeading
          eyebrow="Education"
          title="Academic Qualifications"
          description="Computer applications, vocational programming training, and foundational academic credentials."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {portfolioConfig.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`glass-panel rounded-2xl p-6 transition hover:border-cyan-400/40 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-gradient-to-br from-purple-500/20 to-cyan-500/10 text-purple-600 dark:text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-slate-600 dark:text-slate-400">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-slate-900/10 bg-white/50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300">
                    {edu.period}
                  </span>
                  {edu.grade && (
                    <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                      {edu.grade}
                    </span>
                  )}
                </div>
              </div>

              {edu.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
