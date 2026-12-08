"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { isValidHttpUrl, portfolioConfig } from "@/config/portfolio";
import { MagneticWrapper } from "./interactive-cards";

export function HeroSection() {
  const { personal } = portfolioConfig;
  const prefersReducedMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || personal.animatedTitles.length <= 1) return;
    const interval = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personal.animatedTitles.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, personal.animatedTitles.length]);

  const hasGithub = isValidHttpUrl(personal.socials.github);
  const hasLinkedin = isValidHttpUrl(personal.socials.linkedin);

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[92vh] max-w-6xl items-center px-4 pt-28 pb-16 sm:px-6 lg:pt-32"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12">
        {/* Left Column: Intro & CTAs */}
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          {/* Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-panel inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
          >
            <span className="relative flex h-2.5 w-2.5">
              {personal.availability.available && !prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  personal.availability.available ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
            </span>
            <span>{personal.availability.label}</span>
          </motion.div>

          {/* Name & Animated Titles */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="space-y-3"
          >
            <p className="text-sm font-medium tracking-wide text-purple-600 uppercase dark:text-cyan-300">
              Hello, I&apos;m
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl dark:text-white">
              {personal.name}
            </h1>

            <div className="flex min-h-[2.25rem] items-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={personal.animatedTitles[titleIndex]}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.32 }}
                  className="font-display gradient-text text-xl font-semibold sm:text-2xl"
                >
                  {personal.animatedTitles[titleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Summary */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            {personal.tagline}
          </motion.p>

          {/* Quick Location & Credential Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-cyan-500" />
              {personal.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-purple-500" />
              4x Oracle Cloud Infrastructure Certified
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <MagneticWrapper>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper>
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName}
                className="glass-panel inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-cyan-400/50 dark:text-white"
              >
                <Download className="h-4 w-4 text-cyan-500" />
                <span>Download CV</span>
              </a>
            </MagneticWrapper>

            {hasGithub && (
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:border-cyan-400/50 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <Github className="h-5 w-5" />
              </a>
            )}

            {hasLinkedin && (
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl text-slate-700 transition hover:border-cyan-400/50 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            )}
          </motion.div>
        </div>

        {/* Right Column: Glass Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel-strong relative mx-auto max-w-md overflow-hidden rounded-3xl p-6 sm:p-8">
            <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-purple-600/20 blur-3xl" />

            <div className="relative flex flex-col items-center text-center">
              {/* Profile Portrait or Placeholder */}
              <div className="relative mb-5">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-purple-500 via-blue-500 to-cyan-400 opacity-75 blur-sm" />
                {personal.avatarUrl ? (
                  <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/25 bg-slate-900">
                    <Image
                      src={personal.avatarUrl}
                      alt={`${personal.name} profile photograph`}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                ) : (
                  <div
                    role="img"
                    aria-label={`${personal.name} profile portrait placeholder`}
                    className="relative flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-slate-900 via-[#0f172a] to-slate-950 text-white shadow-inner"
                  >
                    <span className="font-display gradient-text text-3xl font-bold tracking-tight">
                      {personal.initials}
                    </span>
                    <span className="mt-1 text-[10px] tracking-widest text-slate-400 uppercase">
                      Portrait Slot
                    </span>
                  </div>
                )}
              </div>

              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {personal.name}
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {personal.primaryTitle}
              </p>

              {/* Authentic Quick Stats */}
              <div className="mt-6 grid w-full grid-cols-3 gap-2.5 text-left">
                <div className="rounded-2xl border border-slate-900/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    BCA CGPA
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold text-slate-900 dark:text-white">
                    8.84
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    OCI Certs
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold text-cyan-600 dark:text-cyan-400">
                    4
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-white/50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Naukri 25
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold text-purple-600 dark:text-purple-400">
                    97.99%
                  </p>
                </div>
              </div>

              <div className="mt-5 flex w-full items-center justify-between rounded-2xl border border-slate-900/10 bg-white/50 px-4 py-3 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
                  TCS iON Security Tenure
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  Aug – Oct 2025
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
