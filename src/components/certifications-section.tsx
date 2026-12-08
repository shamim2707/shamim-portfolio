"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, ExternalLink, Trophy } from "lucide-react";
import { isValidHttpUrl, portfolioConfig } from "@/config/portfolio";
import { GlassTiltCard } from "./interactive-cards";
import { SectionHeading } from "./section-heading";

export function CertificationsSection() {
  const [filter, setFilter] = useState<"all" | "certification" | "achievement">(
    "all"
  );

  const items =
    filter === "all"
      ? portfolioConfig.certifications
      : portfolioConfig.certifications.filter((item) => item.type === filter);

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHeading
        eyebrow="Credentials & Honors"
        title="Certifications & Achievements"
        description="Verified Oracle Cloud Infrastructure credentials, vocational NCVT programming certification, and national assessment recognition."
      />

      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Credentials" },
          { id: "certification", label: "Certifications" },
          { id: "achievement", label: "Awards & Achievements" },
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setFilter(tab.id as "all" | "certification" | "achievement")
              }
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                active
                  ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-600/20"
                  : "glass-panel text-slate-700 hover:border-cyan-400/40 dark:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, idx) => {
          const isAchievement = cert.type === "achievement";
          const hasVerifyUrl = isValidHttpUrl(cert.credentialUrl);

          return (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <GlassTiltCard className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isAchievement
                          ? "border-amber-400/35 bg-amber-500/15 text-amber-500 dark:text-amber-300"
                          : "border-cyan-400/30 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300"
                      }`}
                    >
                      {isAchievement ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <Award className="h-5 w-5" />
                      )}
                    </div>
                    <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-purple-600 dark:text-purple-300">
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-cyan-600 dark:text-cyan-300">
                    {cert.issuer} · {cert.date}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {cert.summary}
                  </p>
                </div>

                {hasVerifyUrl && (
                  <div className="mt-5 border-t border-slate-900/10 pt-3 dark:border-white/10">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-600 transition hover:underline dark:text-cyan-300"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </GlassTiltCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
