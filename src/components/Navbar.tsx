"use client";

import React, { useEffect, useState } from "react";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const PROFILE_PHOTO_FILES = [
  "abhinav-photo1.jpg",
  "abhinav-photo1.png",
  "abhinav-photo1.jpeg",
  "abhinav-photo1.webp",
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
  const [photoIndex, setPhotoIndex] = useState(0);

  const handlePhotoError = () => {
    if (photoIndex < PROFILE_PHOTO_FILES.length - 1) {
      setPhotoIndex((prev) => prev + 1);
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
      {/* Frosted Glassmorphism Bar */}
      <div className="bg-obsidian/75 backdrop-blur-xl backdrop-saturate-150 border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Photo + Name */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-sky-400/40 bg-navyCard group-hover:border-sky-400 transition-colors shrink-0">
              <img
                src={`${BASE_PATH}/images/${PROFILE_PHOTO_FILES[photoIndex]}`}
                alt="Abhinav P Ajith"
                onError={handlePhotoError}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="font-semibold text-sm sm:text-base text-slate-100 tracking-tight">
              Abhinav P Ajith
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Global Navigation"
            className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-300"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-sky-400 transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3.5">
            <a
              href={PORTFOLIO_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-sky-400 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-sky-400 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/15 text-sky-300 border border-sky-400/30 hover:bg-sky-500/25 hover:border-sky-400/60 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Frosted Dropdown Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileMenuOpen
              ? "max-h-96 opacity-100 border-t border-white/10"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pt-3 pb-5 space-y-2 bg-obsidian/90 backdrop-blur-xl">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:text-sky-400 hover:bg-white/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between px-3">
              <div className="flex items-center gap-4 text-slate-400">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-sky-400"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-sky-400"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950"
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