"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { ABOUT_DATA } from "@/data/portfolioData";

export default function About() {
  const [activeId, setActiveId] = useState<string>("01");
  const shouldReduceMotion = useReducedMotion();

  const toggleSide = (id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  const accordionTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F5F3] text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE: Personal Introduction */}
          <div className="md:col-span-6 space-y-5 max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E84C22]">
              {ABOUT_DATA.eyebrow}
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
              {ABOUT_DATA.title}
            </h2>

            <div className="space-y-4 text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: Four Sides of Me (Interactive Accordion) */}
          <div className="md:col-span-6">
            <div className="mb-5 pb-3.5 border-b border-black/[0.08]">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
                {ABOUT_DATA.sidesHeading}
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] mt-1">
                {ABOUT_DATA.sidesSubtitle}
              </p>
            </div>

            <div className="relative">
              {/* Subtle Vertical Connecting Line Through Number Nodes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[1.85rem] sm:left-[2.1rem] top-7 bottom-7 w-[1px] bg-black/[0.12]"
              />

              <div className="space-y-2">
                {ABOUT_DATA.fourSides.map((side) => {
                  const isOpen = activeId === side.id;

                  return (
                    <div
                      key={side.id}
                      className={`relative rounded-xl transition-all duration-300 ${
                        isOpen
                          ? "bg-white border border-black/[0.07] shadow-[0_4px_20px_rgba(18,18,18,0.04)]"
                          : "bg-transparent border border-transparent hover:bg-white/60"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSide(side.id)}
                        aria-expanded={isOpen}
                        aria-controls={`about-side-${side.id}`}
                        className="w-full text-left px-3.5 sm:px-4 py-3.5 flex items-start justify-between gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E84C22]/50 rounded-xl"
                      >
                        <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                          {/* Distinctive Number Badge */}
                          <span
                            className={`relative z-10 inline-flex h-9 w-10 sm:h-10 sm:w-11 items-center justify-center rounded-lg font-mono text-base sm:text-lg font-bold tracking-tight border transition-colors duration-300 shrink-0 ${
                              isOpen
                                ? "bg-[#E84C22] text-white border-[#E84C22]"
                                : "bg-white text-[#121212]/45 border-black/[0.1]"
                            }`}
                          >
                            {side.number}
                          </span>

                          {/* Title & Subtitle */}
                          <div className="min-w-0 pt-0.5">
                            <h4
                              className={`text-base sm:text-[17px] font-bold tracking-tight leading-snug transition-colors duration-200 ${
                                isOpen ? "text-[#121212]" : "text-[#121212]/85"
                              }`}
                            >
                              {side.title}
                            </h4>
                            <p className="text-xs sm:text-[13px] text-[#52525B] mt-0.5">
                              {side.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Plus / Minus Indicator */}
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-[#E84C22]/30 bg-[#E84C22]/10 text-[#E84C22]"
                              : "border-black/10 bg-white/80 text-[#52525B]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>

                      {/* Smooth Expandable Description */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`about-side-${side.id}`}
                            role="region"
                            initial={
                              shouldReduceMotion
                                ? { opacity: 1, height: "auto" }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={accordionTransition}
                            className="overflow-hidden"
                          >
                            <div className="pl-[4.25rem] sm:pl-[4.75rem] pr-5 pb-4 pt-0.5">
                              <p className="text-xs sm:text-sm leading-[1.68] text-[#52525B]">
                                {side.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* CLOSING STATEMENT */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <p className="text-base sm:text-lg font-bold tracking-tight text-[#121212] inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#E84C22] shrink-0" />
            {ABOUT_DATA.closing.statement}
          </p>
          <p className="text-xs sm:text-sm text-[#52525B]">
            {ABOUT_DATA.closing.supporting}
          </p>
        </div>
      </div>
    </section>
  );
}