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
      {/* Frosted Pure White Glassmorphism Bar */}
      <div className="bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Photo + Name */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-vermilion/40 bg-surface group-hover:border-vermilion transition-colors shrink-0">
              <img
                src={`${BASE_PATH}/images/${PROFILE_PHOTO_FILES[photoIndex]}`}
                alt="Abhinav P Ajith"
                onError={handlePhotoError}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="font-semibold text-sm sm:text-base text-ink tracking-tight">
              Abhinav P Ajith
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Global Navigation"
            className="hidden lg:flex items-center gap-6 text-xs font-medium text-muted"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-vermilion transition-colors py-1"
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
              className="text-muted hover:text-vermilion transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-vermilion transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleResumeDownload}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-vermilion text-white hover:bg-vermilionDark transition-colors shadow-xs cursor-pointer"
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
            className="lg:hidden p-2 rounded-lg text-ink hover:bg-surface transition-colors"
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
              ? "max-h-96 opacity-100 border-t border-black/10"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pt-3 pb-5 space-y-1.5 bg-white/95 backdrop-blur-xl">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-ink hover:text-vermilion hover:bg-surface transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-black/10 flex items-center justify-between px-3">
              <div className="flex items-center gap-4 text-muted">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-vermilion"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-vermilion"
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
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-vermilion text-white"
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