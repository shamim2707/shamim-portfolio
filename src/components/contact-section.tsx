"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { isValidHttpUrl, portfolioConfig } from "@/config/portfolio";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { MagneticWrapper } from "./interactive-cards";
import { SectionHeading } from "./section-heading";

export function ContactSection() {
  const { personal } = portfolioConfig;
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message:
            data.error ||
            "Could not deliver your message. Please try emailing directly.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          data.message ||
          "Thank you! Your message has been sent successfully.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message:
          "Network error while sending your message. Please verify your connection or email directly.",
      });
    }
  };

  const hasGithub = isValidHttpUrl(personal.socials.github);
  const hasLinkedin = isValidHttpUrl(personal.socials.linkedin);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's Connect"
        description="Open to Front-End Web Developer, Cloud Engineering, and DevOps opportunities. Reach out directly or send a message below."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          <div className="glass-panel rounded-3xl p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Direct Contact Information
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Feel free to contact me regarding full-time roles, internships,
              cloud projects, or web development collaborations.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-900/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <a
                      href={`mailto:${personal.email}`}
                      className="block truncate text-sm font-semibold text-slate-900 hover:underline dark:text-white"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-white/70 text-slate-700 transition hover:border-cyan-400/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-slate-900/10 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-600 dark:text-purple-300">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {personal.location}
                  </p>
                </div>
              </div>
            </div>

            {(hasGithub || hasLinkedin) && (
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
                {hasGithub && (
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:text-white"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {hasLinkedin && (
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-cyan-400/50 dark:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right: Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="glass-panel-strong rounded-3xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Recruiter or Hiring Manager"
                  {...register("name")}
                  className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder-slate-500"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  {...register("email")}
                  className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder-slate-500"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Frontend / Cloud / DevOps Opportunity"
                {...register("subject")}
                className="w-full rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder-slate-500"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Share role details, interview schedule, or project requirements..."
                {...register("message")}
                className="w-full resize-y rounded-xl border border-slate-900/15 bg-white/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-white/10 dark:bg-white/[0.05] dark:text-white dark:placeholder-slate-500"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-500 dark:text-rose-400">
                  {errors.message.message}
                </p>
              )}
            </div>

            {/* Status Feedback */}
            {submitState.status === "success" && (
              <div
                role="status"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-700 sm:text-sm dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            {submitState.status === "error" && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-700 sm:text-sm dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{submitState.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <MagneticWrapper>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </MagneticWrapper>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Or email{" "}
                <a
                  href={`mailto:${personal.email}`}
                  className="font-medium text-cyan-600 underline-offset-2 hover:underline dark:text-cyan-300"
                >
                  {personal.email}
                </a>
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
