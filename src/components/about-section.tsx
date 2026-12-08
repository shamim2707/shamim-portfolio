"use client";

import { motion } from "framer-motion";
import { Compass, Globe2, Layers, Target } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { GlassTiltCard } from "./interactive-cards";
import { SectionHeading } from "./section-heading";

const ACCENT_MAP = {
  purple: "from-purple-500/20 to-indigo-500/10 text-purple-500 dark:text-purple-300",
  cyan: "from-cyan-500/20 to-blue-500/10 text-cyan-600 dark:text-cyan-300",
  blue: "from-blue-500/20 to-cyan-500/10 text-blue-600 dark:text-blue-300",
};

export function AboutSection() {
  const { personal, bentoHighlights, specializations } = portfolioConfig;

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="About Me"
        title="Cloud, Security & Front-End Engineering"
        description="Combining formal Cloud & Security academics with Oracle Cloud certifications, WordPress engineering, and real-world CAPTCHA application security experience."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Biography + Career Objective (Left 7 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-cyan-500" />
              <span>Professional Biography</span>
            </div>
            {personal.bio.map((paragraph, index) => (
              <p
                key={index}
                className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid gap-4 border-t border-slate-900/10 pt-5 sm:grid-cols-2 dark:border-white/10">
            <div className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-purple-600 uppercase dark:text-cyan-300">
                <Target className="h-3.5 w-3.5" />
                Career Objective
              </div>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                {personal.objective}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-900/10 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-purple-300">
                <Globe2 className="h-3.5 w-3.5" />
                Languages & Base
              </div>
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                Based in <strong className="font-semibold text-slate-900 dark:text-white">{personal.location}</strong>. Fluent in{" "}
                {personal.languages.join(", ")}.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bento Highlights (Right 5 cols) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          {bentoHighlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
            >
              <GlassTiltCard className="flex h-full flex-col justify-between p-5">
                <div>
                  <span
                    className={`inline-flex rounded-lg bg-gradient-to-r px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${ACCENT_MAP[item.accent]}`}
                  >
                    {item.eyebrow}
                  </span>
                  <p className="font-display mt-3 text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {item.label}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </GlassTiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Specializations Bento Strip */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {specializations.map((spec, idx) => (
          <motion.div
            key={spec.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="glass-panel rounded-2xl p-5 transition hover:border-purple-400/40 dark:hover:border-cyan-400/40"
          >
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Compass className="h-4 w-4 text-purple-500 dark:text-cyan-400" />
              <h3>{spec.title}</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {spec.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
