"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { HERO_DATA, PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

// Set to "/abhinavpajith-" if your next.config uses basePath for GitHub Pages
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const PROFILE_PHOTO_FILES = [
  "abhinav-photo1.jpg",
  "abhinav-photo1.png",
  "abhinav-photo1.jpeg",
  "abhinav-photo1.webp",
];

const PANEL_NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Hero() {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [characterError, setCharacterError] = useState(false);

  const handlePhotoError = () => {
    if (photoIndex < PROFILE_PHOTO_FILES.length - 1) {
      setPhotoIndex((prev) => prev + 1);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-pcbCopper p-3 sm:p-5 lg:p-6 flex flex-col lg:flex-row"
    >
      {/* LEFT / CENTER STAGE */}
      <div className="relative flex-1 flex flex-col justify-between min-h-[650px] lg:min-h-full px-4 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-8 overflow-hidden">
        {/* Top-Left Photo & Identity */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-30 flex items-center gap-3.5"
        >
          <div className="h-11 w-11 rounded-full overflow-hidden border-2 border-siliconIvory/85 bg-carbonInk shadow-md shrink-0">
            <img
              src={`${BASE_PATH}/images/${PROFILE_PHOTO_FILES[photoIndex]}`}
              alt="Abhinav P Ajith"
              onError={handlePhotoError}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-siliconIvory font-semibold tracking-tight text-base leading-tight">
              Abhinav P Ajith
            </span>
            <span className="text-siliconIvory/80 text-xs font-mono mt-0.5">
              B.Tech ECE • CGPA {PORTFOLIO_CONFIG.education.cgpa}
            </span>
          </div>
        </motion.div>

        {/* Center Backdrop Name ('ABHINAV') */}
        <div className="relative z-10 my-auto flex items-center justify-center select-none py-12 lg:py-0">
          <span className="hidden sm:block absolute -top-2 left-1 font-mono text-xs tracking-wider text-siliconIvory/60">
            &lt;h1&gt;
          </span>

          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="font-display font-black uppercase text-siliconIvory tracking-[-0.03em] leading-[0.85] text-center whitespace-nowrap"
            style={{ fontSize: "clamp(4.8rem, 15.5vw, 15.2rem)" }}
          >
            ABHINAV
          </motion.h1>

          <span className="hidden sm:block absolute -bottom-3 right-2 font-mono text-xs tracking-wider text-siliconIvory/60">
            &lt;/h1&gt;
          </span>
        </div>

        {/* Foreground Illustrated Portrait Layered Over 'ABHINAV' */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
        >
          {!characterError ? (
            <img
              src={`${BASE_PATH}/images/abhinav-character.png`}
              alt="Abhinav P Ajith Illustrated Portrait"
              onError={() => setCharacterError(true)}
              className="animate-float w-[300px] sm:w-[410px] lg:w-[490px] xl:w-[530px] max-w-none object-contain object-bottom drop-shadow-[0_22px_36px_rgba(0,0,0,0.38)]"
            />
          ) : (
            <div className="mb-32 w-[260px] sm:w-[320px] rounded-2xl bg-carbonInk/90 border border-siliconIvory/25 p-5 text-center shadow-2xl">
              <p className="font-mono text-[11px] uppercase tracking-widest text-siliconIvory/60 mb-1">
                Portrait Asset Ready
              </p>
              <p className="text-xs text-siliconIvory/90 leading-relaxed">
                Save your transparent cutout at{" "}
                <code className="text-amber-300">
                  public/images/abhinav-character.png
                </code>
              </p>
            </div>
          )}
        </motion.div>

        {/* Bottom-Left Role Tag, CTAs & Credential Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="relative z-30 mt-44 sm:mt-52 lg:mt-0 max-w-lg space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-siliconIvory/85" />
            <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-siliconIvory/95">
              Electronics, AI &amp; Systems Engineer
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-siliconIvory px-5 py-2.5 text-sm font-semibold text-carbonInk shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <span>Explore my work</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center py-2 text-sm font-medium text-siliconIvory underline decoration-siliconIvory/60 underline-offset-4 hover:decoration-siliconIvory"
            >
              Get in touch
            </a>
          </div>

          {/* Engineering Proof Strip */}
          <div className="pt-1 flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold">
              {["FPGA", "AI", "CI"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-siliconIvory/45 bg-pcbCopper/75 backdrop-blur-sm text-siliconIvory"
                >
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-xs text-siliconIvory/95">
              Published at <strong>ICETCI &apos;26</strong> • Ex-Automation
              Intern at <strong>Medha Servo Drives</strong>
            </p>
          </div>
        </motion.div>
      </div>

      {/* RIGHT INSET EDITORIAL & RÉSUMÉ PANEL */}
      <motion.aside
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-30 w-full lg:w-[400px] xl:w-[440px] shrink-0 rounded-[26px] bg-siliconIvory text-carbonInk p-6 sm:p-8 flex flex-col justify-between shadow-2xl mt-4 lg:mt-0"
      >
        {/* Top Navigation */}
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-medium border-b border-carbonInk/10 pb-4"
        >
          {PANEL_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-carbonInk/85 hover:text-pcbCopper transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Core Intro & Dynamic Focus Areas */}
        <div className="my-8 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold text-scopeTeal">
            {HERO_DATA.headline}
          </p>

          <h2 className="text-2xl sm:text-[28px] font-bold tracking-tight leading-[1.2] text-carbonInk">
            Hi, I&apos;m <span className="text-pcbCopper">Abhinav</span>. I
            engineer{" "}
            <span className="text-scopeTeal">intelligent systems</span>, AI
            agents &amp; FPGA-to-cloud solutions.
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed text-mutedInk">
            {HERO_DATA.intro}
          </p>

          {/* 4 Focus Areas from HERO_DATA */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {HERO_DATA.focusAreas.map((area) => (
              <span
                key={area.title}
                title={area.detail}
                className="rounded-full bg-oatmeal px-3 py-1.5 text-center text-[11px] font-medium text-carbonInk truncate"
              >
                {area.title}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Résumé Card */}
        <div className="space-y-3">
          <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-mutedInk">
            Résumé
          </span>

          <div className="rounded-2xl bg-oatmeal p-5 space-y-4">
            <div>
              <h3 className="font-bold text-base text-carbonInk">
                Abhinav P Ajith
              </h3>
              <p className="text-xs text-mutedInk mt-0.5 truncate">
                SDE, AI &amp; Data Systems •{" "}
                {PORTFOLIO_CONFIG.education.institution}
              </p>
            </div>

            <button
              type="button"
              onClick={handleResumeDownload}
              className="group flex w-full items-center justify-between rounded-full bg-carbonInk pl-5 pr-2 py-2 text-sm font-semibold text-siliconIvory transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                Download CV
                <ArrowRight className="h-3.5 w-3.5 opacity-80" />
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-pcbCopper text-siliconIvory transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <div className="pt-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                <span className="h-2 w-2 rounded-full bg-scopeTeal animate-pulse" />
                <span className="font-semibold text-scopeTeal">
                  AVAILABLE FOR WORK
                </span>
                <span className="text-mutedInk">• Bengaluru &amp; Hyderabad</span>
              </div>

              <div className="flex items-center gap-3.5 text-mutedInk">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-carbonInk transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-carbonInk transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  aria-label="Email"
                  className="hover:text-carbonInk transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </section>
  );
}