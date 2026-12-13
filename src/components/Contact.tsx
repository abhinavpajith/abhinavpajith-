"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

const TARGET_ROLES = [
  "AI/ML Engineer",
  "Generative AI / Agentic AI Engineer",
  "AI Application & RAG Development",
  "Embedded Systems / FPGA Engineer",
  "Data Analyst / Junior Data Engineer",
  "Product Analyst / Associate Product Analyst",
  "Business Analyst",
  "Technical Business Analyst",
  "System Test Engineer",
  "Test Automation Engineer",
  "AI Model / Voice AI Testing & Evaluation",
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const emailAddress = PORTFOLIO_CONFIG.email || "abhinavachus@gmail.com";
  const githubUrl =
    PORTFOLIO_CONFIG.github || "https://github.com/abhinavpajith";
  const linkedinUrl =
    PORTFOLIO_CONFIG.linkedin ||
    "https://www.linkedin.com/in/abhinav-p-ajith-945042289";

  const githubDisplay = githubUrl.replace(/^https?:\/\/(www\.)?/, "");
  const linkedinDisplay = linkedinUrl.replace(
    /^https?:\/\/(www\.)?linkedin\.com\//,
    ""
  );

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 lg:py-24 bg-[#F7F5F3] text-[#121212] border-b border-black/[0.08] overflow-hidden"
    >
      {/* Subtle Editorial Dot Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(18,18,18,0.09) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Heading, Intro & 2x2 Retained Contact / Resume Cards */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#E84C22]" />
                <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#E84C22]">
                  07 · Contact
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
                I would love to meet and discuss possibilities.
              </h2>

              <p className="text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
                I&apos;m always interested in connecting with professionals,
                teams and organisations working on meaningful ideas and
                challenges. Whether it&apos;s a career opportunity, a technical
                discussion, a research initiative or a potential collaboration,
                I&apos;d be happy to connect and exchange perspectives.
              </p>
            </div>

            {/* 2x2 Retained Contact & Resume Action Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* 1. Email Card with Copy Button */}
              <div className="group relative rounded-2xl bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_8px_24px_rgba(18,18,18,0.04)] p-4 flex items-center justify-between gap-3 transition-all">
                <a
                  href={`mailto:${emailAddress}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E84C22]/10 text-[#E84C22]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] text-[#52525B]">
                      Email
                    </span>
                    <span className="block text-xs sm:text-[13px] font-semibold text-[#E84C22] truncate group-hover:underline">
                      {emailAddress}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F6] hover:bg-[#E84C22]/10 border border-black/[0.08] text-[#E84C22] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* 2. GitHub Card */}
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_8px_24px_rgba(18,18,18,0.04)] p-4 flex items-center gap-3.5 transition-all"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E84C22]/10 text-[#E84C22]">
                  <Github className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-[#52525B]">
                    GitHub
                  </span>
                  <span className="block text-xs sm:text-[13px] font-semibold text-[#E84C22] truncate group-hover:underline">
                    {githubDisplay}
                  </span>
                </div>
              </a>

              {/* 3. LinkedIn Card */}
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_8px_24px_rgba(18,18,18,0.04)] p-4 flex items-center gap-3.5 transition-all"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E84C22]/10 text-[#E84C22]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-[#52525B]">
                    LinkedIn
                  </span>
                  <span className="block text-xs sm:text-[13px] font-semibold text-[#E84C22] truncate group-hover:underline">
                    {linkedinDisplay}
                  </span>
                </div>
              </a>

              {/* 4. Curriculum Vitae / Download Resume Card */}
              <button
                type="button"
                onClick={handleResumeDownload}
                className="group text-left rounded-2xl bg-[#FFF3EF] hover:bg-[#FFE9E2] border border-[#E84C22]/25 shadow-[0_8px_24px_rgba(232,76,34,0.06)] p-4 flex items-center gap-3.5 transition-all cursor-pointer"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E84C22]/15 text-[#E84C22] group-hover:bg-[#E84C22] group-hover:text-white transition-colors">
                  <Download className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] font-medium text-[#E84C22]">
                    Curriculum Vitae
                  </span>
                  <span className="block text-xs sm:text-[13px] font-bold text-[#121212] truncate">
                    Download Resume
                  </span>
                </div>
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Opportunities & Location Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="rounded-[28px] bg-white border border-black/[0.09] shadow-[0_14px_38px_rgba(18,18,18,0.06)] p-6 sm:p-8 space-y-5">
              {/* Location Strip with Logo */}
              <div className="inline-flex items-start sm:items-center gap-2 font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#E84C22]">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  Bengaluru · Hyderabad · PAN-India · On-site/Remote / Hybrid
                </span>
              </div>

              {/* Card Title & Overview */}
              <div className="space-y-2.5">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
                  Opportunities I&apos;m Open to
                </h3>
                <p className="text-xs sm:text-[14px] leading-[1.68] text-[#52525B]">
                  I&apos;m open to graduate, fresher and entry-level opportunities
                  where I can combine my engineering background, project
                  experience and analytical thinking. I&apos;m interested in
                  both building technical solutions and understanding how
                  products, systems and businesses work.
                </p>
              </div>

              {/* Target Roles List */}
              <ul className="space-y-2 pt-1">
                {TARGET_ROLES.map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2.5 font-mono text-xs sm:text-[13px] text-[#121212]/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E84C22] shrink-0" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>

              {/* Additional Opportunities Footer */}
              <div className="pt-4 border-t border-black/[0.08]">
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B]">
                  <span className="font-semibold text-[#121212]">
                    Also open to:
                  </span>{" "}
                  Technical Internships, Research Collaborations, and
                  Early-stage Startup Opportunities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}