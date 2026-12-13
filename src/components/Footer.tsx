"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";

export default function Footer() {
  const emailAddress = PORTFOLIO_CONFIG.email || "abhinavachus@gmail.com";
  const githubUrl =
    PORTFOLIO_CONFIG.github || "https://github.com/abhinavpajith";
  const linkedinUrl =
    PORTFOLIO_CONFIG.linkedin ||
    "https://www.linkedin.com/in/abhinav-p-ajith-945042289";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#E84C22] text-white border-t border-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* LEFT SIDE: Retained Identity, Subtitle & Monospace Tagline */}
        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-white">
            Abhinav P Ajith
          </h3>
          <p className="text-xs sm:text-sm text-white/90">
            Electronics &amp; Communication Engineering · AI/ML · Embedded &amp;
            Distributed Systems
          </p>
          <p className="font-mono text-xs sm:text-[13px] text-white/95 pt-1">
            Built with curiosity, tested with persistence.
          </p>
        </div>

        {/* RIGHT SIDE: Retained Social Icons & Back to Top Button */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4 text-white/85">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-white transition-transform hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              aria-label="Email"
              className="hover:text-white transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 hover:bg-white backdrop-blur-md border border-white/35 px-4 py-2 font-mono text-xs font-semibold text-white hover:text-[#E84C22] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition-all duration-200 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}