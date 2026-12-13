"use client";

import React, { useState } from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioData";

const PHOTO_EXTENSIONS = ["jpg", "png", "jpeg", "webp"];

export default function Footer() {
  const [extIndex, setExtIndex] = useState(0);

  const emailAddress = PORTFOLIO_CONFIG.email || "abhinavachus@gmail.com";
  const githubUrl =
    PORTFOLIO_CONFIG.github || "https://github.com/abhinavpajith";
  const linkedinUrl =
    PORTFOLIO_CONFIG.linkedin ||
    "https://www.linkedin.com/in/abhinav-p-ajith-945042289";

  const basePath =
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/abhinavpajith-")
      ? "/abhinavpajith-"
      : "";

  const photoSrc = `${basePath}/images/abhinav-photo.${PHOTO_EXTENSIONS[extIndex]}`;

  const handleImageError = () => {
    if (extIndex < PHOTO_EXTENSIONS.length - 1) {
      setExtIndex((prev) => prev + 1);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#FFF6F2] text-[#121212] border-t border-[#E84C22]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* LEFT SIDE: Circular Profile Photo + Name & Descriptions */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="relative h-16 w-16 sm:h-[72px] sm:w-[72px] shrink-0 rounded-full p-[2px] bg-gradient-to-br from-[#E84C22] to-[#E84C22]/35 shadow-[0_6px_18px_rgba(232,76,34,0.16)]">
            <img
              src={photoSrc}
              alt="Abhinav P Ajith"
              onError={handleImageError}
              className="h-full w-full rounded-full object-cover object-top bg-white border-2 border-white"
            />
          </div>

          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#121212]">
              Abhinav P Ajith
            </h3>
            <p className="text-xs sm:text-sm text-[#52525B]">
              B-Tech Graduate · AI/ML · Embedded &amp; Distributed Systems
            </p>
            <p className="font-mono text-xs sm:text-[13px] font-medium text-[#E84C22] pt-0.5">
              Built with curiosity, tested with persistence.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: Retained Social Icons & Back to Top Button */}
        <div className="flex items-center gap-5 self-end md:self-center">
          <div className="flex items-center gap-4 text-[#52525B]">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#E84C22] transition-all hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#E84C22] transition-all hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              aria-label="Email"
              className="hover:text-[#E84C22] transition-all hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-[#E84C22] border border-[#E84C22]/25 px-4 py-2 font-mono text-xs font-semibold text-[#E84C22] hover:text-white shadow-[0_4px_14px_rgba(232,76,34,0.08)] transition-all duration-200 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}