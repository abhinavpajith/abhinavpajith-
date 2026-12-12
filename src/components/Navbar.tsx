"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";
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

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string>("#about");

  const handlePhotoError = () => {
    if (photoIdx < PROFILE_PHOTO_PATHS.length - 1) {
      setPhotoIdx((prev) => prev + 1);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        const { top } = aboutSection.getBoundingClientRect();
        const shouldShow = top <= 100;
        setIsVisible(shouldShow);
        if (!shouldShow) setMobileMenuOpen(false);
      } else {
        const shouldShow = window.scrollY > window.innerHeight * 0.75;
        setIsVisible(shouldShow);
        if (!shouldShow) setMobileMenuOpen(false);
      }

      const scrollMarker = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].href.replace("#", "");
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveHref(NAV_ITEMS[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-full pointer-events-none"
      }`}
    >
      {/* 90% Transparent (10% white opacity) Frosted Top Bar */}
      <div className="bg-white/10 backdrop-blur-xl backdrop-saturate-150 border-b border-black/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Photo + Name */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-[#E84C22]/50 bg-[#F7F5F3] group-hover:border-[#E84C22] transition-colors shrink-0">
              <img
                src={PROFILE_PHOTO_PATHS[photoIdx]}
                alt="Abhinav P Ajith"
                onError={handlePhotoError}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="font-semibold text-sm sm:text-base text-[#121212] tracking-tight">
              Abhinav P Ajith
            </span>
          </a>

          {/* Desktop Navigation with iPhone Liquid Glass Hover Pill */}
          <nav
            aria-label="Global Navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center gap-1 text-xs font-medium"
          >
            <AnimatePresence>
              {NAV_ITEMS.map((item) => {
                const isHovered = hoveredHref === item.href;
                const isActive = activeHref === item.href;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={`relative z-10 px-3.5 py-1.5 rounded-full transition-colors duration-200 ${
                      isHovered || isActive
                        ? "text-[#E84C22] font-semibold"
                        : "text-[#121212]/80"
                    }`}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="navbar-liquid-glass"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{
                          type: "spring",
                          stiffness: 430,
                          damping: 30,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#E84C22]/[0.14] backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(232,76,34,0.15),0_4px_14px_rgba(232,76,34,0.14)]"
                      >
                        <span className="pointer-events-none absolute inset-x-2.5 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent" />
                      </motion.span>
                    )}
                    {item.label}
                  </a>
                );
              })}
            </AnimatePresence>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3.5">
            <a
              href={PORTFOLIO_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#121212]/75 hover:text-[#E84C22] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#121212]/75 hover:text-[#E84C22] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#E84C22] text-white hover:bg-[#C93B15] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </button>
          </div>

          {/* Mobile Light-Orange Liquid Glass Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E84C22]/[0.16] hover:bg-[#E84C22]/[0.24] active:scale-95 backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/30 text-[#E84C22] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(232,76,34,0.14),0_4px_14px_rgba(232,76,34,0.14)] transition-all duration-200 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-2 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent"
            />
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Frosted Dropdown Menu (Full height clearance so Resume button is never cut off) */}
        <div
          className={`lg:hidden transition-all duration-300 ease-out ${
            mobileMenuOpen
              ? "max-h-[85svh] opacity-100 border-t border-[#E84C22]/15 overflow-y-auto"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-4 pt-3 pb-6 space-y-1 bg-white/90 backdrop-blur-2xl backdrop-saturate-150">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#E84C22]/[0.11] text-[#E84C22] font-semibold border border-[#E84C22]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                      : "text-[#121212] hover:text-[#E84C22] hover:bg-[#E84C22]/[0.08]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-3.5 mt-2.5 border-t border-black/10 flex items-center justify-between px-3">
              <div className="flex items-center gap-4 text-[#52525B]">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#E84C22] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#E84C22] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleResumeDownload();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#E84C22] text-white hover:bg-[#C93B15] shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}