"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Cpu,
  Brain,
  Terminal,
  Database,
  MapPin,
} from "lucide-react";
import { HERO_DATA, PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

const FOCUS_ICONS = [Brain, Cpu, Terminal, Database];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-20 lg:pt-32 lg:pb-28 bg-obsidian bg-circuit-grid overflow-hidden flex items-center"
    >
      {/* Restrained ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 w-[460px] h-[460px] rounded-full bg-sky-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 w-[340px] h-[340px] rounded-full bg-cyan-500/5 blur-[110px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Core Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              <span className="font-mono text-xs tracking-wider text-sky-300 uppercase">
                {HERO_DATA.eyebrow}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                {HERO_DATA.headline}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-sky-400">
                {HERO_DATA.subheadline}
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {HERO_DATA.intro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 transition-all shadow-lg shadow-sky-500/20"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-white/5 text-slate-100 border border-slate-700 hover:border-sky-400/50 hover:bg-white/10 transition-all"
              >
                <Download className="w-4 h-4 text-sky-400" />
                Download Resume
              </button>
            </div>

            {/* Secondary Links & Availability */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
              <a
                href={PORTFOLIO_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PORTFOLIO_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 hover:text-sky-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                {PORTFOLIO_CONFIG.email}
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                Bengaluru &amp; Hyderabad
              </span>
            </div>
          </motion.div>

          {/* Right Column: Subtle Systems Topology Illustration */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-navySurface/90 border border-slate-800/90 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  system_layers.topology
                </span>
              </div>

              {/* Clean SVG Interconnected System Architecture Graphic */}
              <svg
                viewBox="0 0 420 220"
                className="w-full h-auto mb-5"
                role="img"
                aria-label="Interconnected engineering domains diagram"
              >
                <defs>
                  <linearGradient id="traceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#0284C7" stopOpacity="0.2" />
                  </linearGradient>
                </defs>

                {/* Circuit PCB Trace Lines */}
                <path
                  d="M 85 52 L 165 52 L 195 95 L 225 95"
                  fill="none"
                  stroke="url(#traceGrad)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 85 168 L 165 168 L 195 125 L 225 125"
                  fill="none"
                  stroke="url(#traceGrad)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 335 52 L 265 52 L 245 95"
                  fill="none"
                  stroke="url(#traceGrad)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 335 168 L 265 168 L 245 125"
                  fill="none"
                  stroke="url(#traceGrad)"
                  strokeWidth="1.5"
                />
                <line
                  x1="60"
                  y1="74"
                  x2="60"
                  y2="146"
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="360"
                  y1="74"
                  x2="360"
                  y2="146"
                  stroke="#1E293B"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Central Synthesis Node */}
                <rect
                  x="175"
                  y="86"
                  width="92"
                  height="48"
                  rx="10"
                  fill="#0B1324"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                />
                <text
                  x="221"
                  y="107"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  SYSTEMS
                </text>
                <text
                  x="221"
                  y="121"
                  textAnchor="middle"
                  fill="#38BDF8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  INTEGRATION
                </text>

                {/* Node 1: Top Left */}
                <rect
                  x="14"
                  y="30"
                  width="94"
                  height="44"
                  rx="8"
                  fill="#0F172A"
                  stroke="#334155"
                />
                <circle cx="26" cy="52" r="3" fill="#38BDF8" className="animate-pulse-slow" />
                <text x="35" y="49" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
                  FPGA / RTL
                </text>
                <text x="35" y="62" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                  Signal Proc
                </text>

                {/* Node 2: Bottom Left */}
                <rect
                  x="14"
                  y="146"
                  width="94"
                  height="44"
                  rx="8"
                  fill="#0F172A"
                  stroke="#334155"
                />
                <circle cx="26" cy="168" r="3" fill="#38BDF8" />
                <text x="35" y="165" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
                  EMBEDDED
                </text>
                <text x="35" y="178" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                  Linux / I²C
                </text>

                {/* Node 3: Top Right */}
                <rect
                  x="312"
                  y="30"
                  width="94"
                  height="44"
                  rx="8"
                  fill="#0F172A"
                  stroke="#334155"
                />
                <circle cx="324" cy="52" r="3" fill="#38BDF8" />
                <text x="333" y="49" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
                  AI / AGENTS
                </text>
                <text x="333" y="62" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                  ML / Vision
                </text>

                {/* Node 4: Bottom Right */}
                <rect
                  x="312"
                  y="146"
                  width="94"
                  height="44"
                  rx="8"
                  fill="#0F172A"
                  stroke="#334155"
                />
                <circle cx="324" cy="168" r="3" fill="#38BDF8" className="animate-pulse-slow" />
                <text x="333" y="165" fill="#F8FAFC" fontSize="9.5" fontFamily="monospace">
                  DATA / KAFKA
                </text>
                <text x="333" y="178" fill="#94A3B8" fontSize="8" fontFamily="monospace">
                  Iceberg / SQL
                </text>
              </svg>

              {/* Education Snapshot */}
              <div className="rounded-xl bg-obsidian/80 border border-slate-800/90 p-4 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-sky-400">B.Tech ECE · Final Year</span>
                  <span className="font-mono text-slate-300">
                    CGPA: {PORTFOLIO_CONFIG.education.cgpa}
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  {PORTFOLIO_CONFIG.education.institution}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Four Focus Areas Strip */}
        <div className="mt-14 pt-10 border-t border-slate-800/80 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_DATA.focusAreas.map((area, idx) => {
            const Icon = FOCUS_ICONS[idx % FOCUS_ICONS.length];
            return (
              <div
                key={area.title}
                className="rounded-xl bg-navySurface/70 border border-slate-800/90 p-4 hover:border-sky-500/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-sm font-semibold text-slate-100">
                    {area.title}
                  </h2>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {area.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
