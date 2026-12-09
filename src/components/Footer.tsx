import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-slate-800/90 text-slate-400 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <p className="text-sm font-semibold text-slate-100">
            {PORTFOLIO_CONFIG.name}
          </p>
          <p className="text-xs text-slate-400">
            Electronics &amp; Communication Engineering · AI/ML · Embedded &amp; Distributed Systems
          </p>
          <p className="font-mono text-xs text-sky-400/90 pt-1">
            Built with curiosity, tested with persistence.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PORTFOLIO_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg bg-white/5 hover:text-sky-400 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PORTFOLIO_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg bg-white/5 hover:text-sky-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PORTFOLIO_CONFIG.email}`}
            aria-label="Email"
            className="p-2 rounded-lg bg-white/5 hover:text-sky-400 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-slate-800 text-xs font-mono text-slate-200 hover:border-sky-500/40 hover:text-sky-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
