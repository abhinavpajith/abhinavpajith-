"use client";

import React, { useEffect, useState } from "react";
import { Download, Github, Linkedin, Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";
import { handleResumeDownload } from "@/utils/downloadResume";

const PROFILE_PHOTO_PATHS = [
  "/abhinavpajith-/images/abhinav-photo1.jpg",
  "/images/abhinav-photo1.jpg",
  "/abhinavpajith-/images/abhinav-photo1.png",
  "/images/abhinav-photo1.png",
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
      <div className="bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-black/10 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="h-8 w-8 rounded-full overflow-hidden border border-[#E84C22]/40 bg-[#F7F5F3] group-hover:border-[#E84C22] transition-colors shrink-0">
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

          <nav
            aria-label="Global Navigation"
            className="hidden lg:flex items-center gap-6 text-xs font-medium text-[#52525B]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#E84C22] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3.5">
            <a
              href={PORTFOLIO_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#52525B] hover:text-[#E84C22] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#52525B] hover:text-[#E84C22] transition-colors"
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

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-[#121212] hover:bg-[#F7F5F3] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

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
                className="block px-3 py-2 rounded-lg text-sm font-medium text-[#121212] hover:text-[#E84C22] hover:bg-[#F7F5F3] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-black/10 flex items-center justify-between px-3">
              <div className="flex items-center gap-4 text-[#52525B]">
                <a
                  href={PORTFOLIO_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="hover:text-[#E84C22]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="hover:text-[#E84C22]"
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
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#E84C22] text-white"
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