"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, Download, Copy, Check, MapPin } from "lucide-react";
import { PORTFOLIO_CONFIG, OPEN_ROLES } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-obsidian bg-circuit-grid text-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              07 · Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Have an interesting problem? Let&apos;s talk.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              I&apos;m always interested in meaningful engineering challenges, research, collaborations and conversations around technology.
            </p>

            {/* Direct Contact Cards */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-navySurface border border-slate-800 p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <span className="block font-mono text-[11px] text-slate-400">
                      Email
                    </span>
                    <span className="text-sm font-medium text-slate-100 group-hover:text-sky-400 truncate block">
                      {PORTFOLIO_CONFIG.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-sky-400 hover:bg-white/10 transition-colors shrink-0"
                  title="Copy email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <a
                href={PORTFOLIO_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-navySurface border border-slate-800 p-4 flex items-center gap-3 hover:border-sky-500/40 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                  <Github className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-slate-400">
                    GitHub
                  </span>
                  <span className="text-sm font-medium text-slate-100 group-hover:text-sky-400 truncate block">
                    github.com/abhinavpajith
                  </span>
                </div>
              </a>

              <a
                href={PORTFOLIO_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-navySurface border border-slate-800 p-4 flex items-center gap-3 hover:border-sky-500/40 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] text-slate-400">
                    LinkedIn
                  </span>
                  <span className="text-sm font-medium text-slate-100 group-hover:text-sky-400 truncate block">
                    in/abhinav-p-ajith-945042289
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                className="rounded-xl bg-sky-500/15 border border-sky-400/35 p-4 flex items-center gap-3 hover:bg-sky-500/25 transition-colors text-left group"
              >
                <div className="p-2.5 rounded-lg bg-sky-500/20 text-sky-300">
                  <Download className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-sky-300">
                    Curriculum Vitae
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Download Resume
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Column: Open Opportunities */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navySurface/90 border border-slate-800 p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                <MapPin className="w-4 h-4" />
                <span>INDIA · BENGALURU &amp; HYDERABAD</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Opportunities I&apos;m Open To
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {PORTFOLIO_CONFIG.availability}
              </p>
              <ul className="space-y-2.5 pt-1">
                {OPEN_ROLES.map((role) => (
                  <li
                    key={role}
                    className="flex items-center gap-2.5 text-sm text-slate-200 font-mono"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
