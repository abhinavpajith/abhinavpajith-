"use client";

import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { HERO_DATA, PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

const PROFILE_PHOTO_PATHS = [
  "/abhinavpajith-/images/abhinav-photo1.jpg",
  "/images/abhinav-photo1.jpg",
  "/abhinavpajith-/images/abhinav-photo1.png",
  "/images/abhinav-photo1.png",
  "/abhinavpajith-/images/abhinav-photo1.jpeg",
  "/images/abhinav-photo1.jpeg",
  "/abhinavpajith-/images/abhinav-photo1.webp",
  "/images/abhinav-photo1.webp",
];

const CHARACTER_PATHS = [
  "/abhinavpajith-/images/abhinav-character.png",
  "/images/abhinav-character.png",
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
  const [photoIdx, setPhotoIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [charFailed, setCharFailed] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  // 3D Cursor Parallax & Tilt Motion Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 130, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 130, damping: 20, mass: 0.5 });

  // Foreground portrait moves & tilts toward cursor in 3D
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const portraitRotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const portraitRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);

  // Background 'ABHINAV' shifts subtly in opposite direction for 3D depth
  const textX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePhotoError = () => {
    if (photoIdx < PROFILE_PHOTO_PATHS.length - 1) {
      setPhotoIdx((prev) => prev + 1);
    }
  };

  const handleCharError = () => {
    if (charIdx < CHARACTER_PATHS.length - 1) {
      setCharIdx((prev) => prev + 1);
    } else {
      setCharFailed(true);
    }
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen lg:h-screen lg:max-h-screen w-full overflow-hidden bg-[#E84C22] p-3 sm:p-4 lg:p-5 flex flex-col lg:flex-row gap-4 lg:gap-5"
    >
      <style>{`
        .hero-backdrop-name {
          font-family: Impact, "Trebuchet MS", system-ui, sans-serif;
          font-size: clamp(4.75rem, 20.5vw, 8.5rem);
        }
        @media (min-width: 1024px) {
          .hero-backdrop-name {
            font-size: clamp(6.5rem, 15.2vw, 18rem);
          }
        }
      `}</style>

      {/* LEFT / CENTER HERO STAGE */}
      <div className="relative flex-1 flex flex-col justify-between min-h-[86svh] sm:min-h-[88svh] lg:min-h-0 lg:h-full px-2 pt-1 pb-3 sm:px-5 sm:pt-1.5 sm:pb-4 overflow-hidden">
        {/* Top-Left Photo & Identity */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative z-30 flex items-center gap-3"
        >
          <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-full overflow-hidden border-2 border-white bg-[#121212] shadow-md shrink-0">
            <img
              src={PROFILE_PHOTO_PATHS[photoIdx]}
              alt="Abhinav P Ajith"
              loading="eager"
              decoding="async"
              onError={handlePhotoError}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-semibold tracking-tight text-sm sm:text-base leading-tight">
              Abhinav P Ajith
            </span>
            <span className="text-white/85 text-[11px] sm:text-xs font-mono mt-0.5">
              Driven by curiosity. Sometimes by coffee.
            </span>
          </div>
        </motion.div>

        {/* Center Backdrop Name ('ABHINAV') with Counter-Parallax */}
        <motion.div
          style={{ x: textX, y: textY }}
          className="relative z-10 mt-6 mb-auto lg:my-auto flex items-center justify-center select-none lg:py-0"
        >
          <span className="absolute -top-4 left-0.5 sm:left-1 font-mono text-[11px] sm:text-xs tracking-wider text-white/70">
            &lt;--&gt;
          </span>

          <motion.h1
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="hero-backdrop-name font-black uppercase text-white tracking-[0.04em] sm:tracking-[0.05em] leading-[0.85] text-center whitespace-nowrap"
          >
            ABHINAV
          </motion.h1>

          <span className="absolute -bottom-5 right-0.5 sm:right-2 font-mono text-[11px] sm:text-xs tracking-wider text-white/70">
            &lt;--&gt;
          </span>
        </motion.div>

        {/* 3D Cursor-Interactive Illustrated Portrait with Smooth Bottom Dissolve */}
        <div
          style={{ perspective: 1000 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 lg:-bottom-3 z-20 flex justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{
              x: portraitX,
              y: portraitY,
              rotateX: portraitRotateX,
              rotateY: portraitRotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative will-change-transform flex justify-center"
          >
            {!charFailed ? (
              <>
                <img
                  src={CHARACTER_PATHS[charIdx]}
                  alt="Abhinav P Ajith Illustrated Portrait"
                  loading="eager"
                  decoding="async"
                  onError={handleCharError}
                  className="animate-hero-float h-[63svh] min-h-[420px] max-h-[540px] sm:h-[560px] sm:max-h-none lg:h-[90vh] xl:h-[93vh] w-auto max-w-none object-contain object-bottom drop-shadow-[0_26px_40px_rgba(0,0,0,0.36)]"
                />
                {/* Soft vermilion gradient fade along the jacket base to eliminate hard cutout edges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[-20%] bottom-0 h-24 sm:h-28 lg:h-16 bg-gradient-to-t from-[#E84C22] via-[#E84C22]/80 to-transparent"
                />
              </>
            ) : (
              <div className="mb-28 w-[260px] sm:w-[320px] rounded-2xl bg-[#121212]/90 border border-white/25 p-5 text-center shadow-2xl">
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/60 mb-1">
                  Portrait Asset Missing
                </p>
                <p className="text-xs text-white/90 leading-relaxed">
                  Upload your cutout to{" "}
                  <code className="text-white font-semibold">
                    public/images/abhinav-character.png
                  </code>
                </p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Bottom-Left Role Tag, CTAs & Credential Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="relative z-30 mt-auto max-w-lg space-y-3"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-[1.5px] w-6 bg-white/90" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
              Electronics, AI &amp; Systems Engineer
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-xs sm:text-sm font-semibold text-[#121212] shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Explore my work</span>
              <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#E84C22] text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center py-1.5 text-xs sm:text-sm font-medium text-white underline decoration-white/75 underline-offset-4 hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded"
            >
              Drop me a Line!
            </a>
          </div>

          <div className="pt-0.5 flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold">
              {["FPGA", "AI", "CI"].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-[#E84C22]/85 backdrop-blur-sm text-white"
                >
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-xs text-white">
              Engineering Intern <strong>NUVIA</strong> • Ex-Automation
              Intern at <strong>Medha Servo Drives</strong>
            </p>
          </div>
        </motion.div>
      </div>

      {/* RIGHT INSET PURE WHITE PANEL */}
      <motion.aside
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-30 w-full lg:w-[420px] xl:w-[455px] lg:h-full shrink-0 rounded-[24px] bg-white text-[#121212] px-5 pt-3.5 pb-4 sm:px-6 sm:pt-4 sm:pb-5 xl:px-6 xl:pt-4 xl:pb-5 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* 1. TOP NAV WITH IPHONE LIQUID GLASS HOVER PILL */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
          className="relative flex items-center justify-between gap-0.5 text-xs font-medium border-b border-black/10 pb-2.5"
        >
          <AnimatePresence initial={false}>
            {PANEL_NAV_LINKS.map((link) => {
              const isHovered = hoveredNav === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredNav(link.href)}
                  className={`relative z-10 px-2 py-1 rounded-full transition-colors duration-200 ${
                    isHovered ? "text-[#E84C22] font-semibold" : "text-[#121212]/80"
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="hero-liquid-glass"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{
                        type: "spring",
                        stiffness: 430,
                        damping: 30,
                        mass: 0.7,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#E84C22]/[0.12] backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(232,76,34,0.15),0_4px_14px_rgba(232,76,34,0.14)]"
                    >
                      <span className="pointer-events-none absolute inset-x-2 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent" />
                    </motion.span>
                  )}
                  {link.label}
                </a>
              );
            })}
          </AnimatePresence>
        </nav>

        {/* 2. MIDDLE INTRO & DOMAIN PILLS */}
        <div className="my-auto py-3 lg:py-2 space-y-3.5">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E84C22]">
              {HERO_DATA.headline}
            </p>

            <h2 className="text-xl sm:text-[23px] xl:text-[25px] font-bold tracking-tight leading-[1.22] text-[#121212]">
              Hi, I&apos;m <span className="text-[#E84C22]">Abhinav</span>. I
              like making machines think,{" "}
              <span className="text-[#E84C22]">hardware talk</span>, &amp; software behave.
            </h2>

            <p className="text-xs xl:text-[13px] leading-[1.55] text-[#52525B]">
              {HERO_DATA.intro}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {HERO_DATA.focusAreas.map((area) => (
              <div
                key={area.title}
                title={area.detail}
                className="rounded-xl bg-[#F7F5F3] border border-black/[0.06] px-3 py-2 text-[11px] font-medium text-[#121212] leading-snug flex items-center justify-center text-center"
              >
                {area.title}
              </div>
            ))}
          </div>
        </div>

        {/* 3. BOTTOM RESUME CARD */}
        <div className="space-y-1.5">
          <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]">
            Resume
          </span>

          <div className="rounded-2xl bg-[#F7F5F3] border border-black/[0.06] p-3.5 xl:p-4 space-y-2.5">
            <div>
              <h3 className="font-bold text-sm xl:text-base text-[#121212]">
                Abhinav P Ajith
              </h3>
              <p className="text-[11px] xl:text-xs text-[#52525B] mt-0.5 leading-snug">
                - Engineering • Data Analytics • Product &amp; Business Analysis
              </p>
            </div>

            <button
              type="button"
              onClick={handleResumeDownload}
              className="group flex w-full items-center justify-between rounded-full bg-[#121212] pl-5 pr-1.5 py-2 text-xs xl:text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E84C22]"
            >
              <span className="inline-flex items-center gap-2">
                Download Resume
                <ArrowRight className="h-3.5 w-3.5 opacity-80" />
              </span>
              <span className="flex h-7 w-7 xl:h-8 xl:w-8 items-center justify-center rounded-full bg-[#E84C22] text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
              </span>
            </button>

            <div className="pt-0.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] xl:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-[#E84C22] animate-pulse shrink-0" />
                <span className="font-semibold text-[#E84C22]">
                  AVAILABLE FOR WORK
                </span>
              </div>

              <div className="flex items-center gap-3 text-[#52525B]">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#E84C22] transition-colors"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#E84C22] transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  aria-label="Email"
                  className="hover:text-[#E84C22] transition-colors"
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