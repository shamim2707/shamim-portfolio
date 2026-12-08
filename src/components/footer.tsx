"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { isValidHttpUrl, portfolioConfig } from "@/config/portfolio";

export function Footer() {
  const { personal } = portfolioConfig;
  const hasGithub = isValidHttpUrl(personal.socials.github);
  const hasLinkedin = isValidHttpUrl(personal.socials.linkedin);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6">
      <div className="glass-panel flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            {personal.name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} {personal.name}. Built with Next.js,
            TypeScript & Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${personal.email}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/50 text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          {hasGithub && (
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/50 text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
          )}

          {hasLinkedin && (
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-900/10 bg-white/50 text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white/60 px-3 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/10 dark:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-cyan-500" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
