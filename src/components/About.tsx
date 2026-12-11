"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { ABOUT_DATA } from "@/data/portfolioData";

export default function About() {
  const [activeId, setActiveId] = useState<string>("01");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleSide = (id: string) => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  const activeIndex = ABOUT_DATA.fourSides.findIndex(
    (side) => side.id === activeId
  );

  const connectorProgress =
    activeIndex >= 0
      ? `${(activeIndex / (ABOUT_DATA.fourSides.length - 1)) * 100}%`
      : "0%";

  const accordionTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F5F3] text-[#121212] border-b border-black/[0.08] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT SIDE: Personal Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 space-y-5 max-w-xl"
          >
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1.5px] w-6 bg-[#E84C22]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E84C22]">
                {ABOUT_DATA.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
              {ABOUT_DATA.title}
            </h2>

            <div className="space-y-4 pt-1 text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>

          {/* RIGHT SIDE: Unique Editorial Index Table Box */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:col-span-6 md:mt-22 lg:mt-24"
          >
            <div className="relative rounded-[24px] bg-white border border-black/[0.09] shadow-[0_14px_38px_rgba(18,18,18,0.06)] overflow-hidden">
              {/* Top Signature Electric Vermilion Accent Bar */}
              <div
                aria-hidden="true"
                className="h-[3.5px] w-full bg-gradient-to-r from-[#E84C22] via-[#E84C22] to-[#E84C22]/35"
              />

              {/* TABLE HEADER BAR */}
              <div className="px-5 sm:px-6 py-4 bg-[#FAF8F6] border-b border-black/[0.08] flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#121212]">
                    {ABOUT_DATA.sidesHeading}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#52525B] mt-0.5">
                    {ABOUT_DATA.sidesSubtitle}
                  </p>
                </div>

                {/* Live Index Counter Pill */}
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-3 py-1 font-mono text-[11px] font-semibold text-[#121212] shadow-2xs shrink-0">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E84C22] animate-pulse" />
                  <span>{activeId ? `${activeId} / 04` : "00 / 04"}</span>
                </div>
              </div>

              {/* TABLE COLUMN HEADERS */}
              <div
                aria-hidden="true"
                className="hidden sm:grid sm:grid-cols-[76px_1fr_44px] items-center px-5 py-2 bg-white border-b border-black/[0.06] font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]/75"
              >
                <span className="pl-1">No.</span>
                <span className="pl-4">Persona &amp; Trait</span>
                <span className="text-right pr-1">View</span>
              </div>

              {/* TABLE ROWS (Interactive Accordion) */}
              <div
                onMouseLeave={() => setHoveredId(null)}
                className="relative divide-y divide-black/[0.08]"
              >
                {/* Vertical Connecting Track Inside the Number Column */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[2.15rem] sm:left-[2.45rem] top-7 bottom-7 w-[1.5px] bg-black/[0.08] z-0"
                >
                  <motion.div
                    animate={{ height: connectorProgress }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 260, damping: 28 }
                    }
                    className="w-full bg-[#E84C22] origin-top"
                  />
                </div>

                {ABOUT_DATA.fourSides.map((side, index) => {
                  const isOpen = activeId === side.id;
                  const isHovered = hoveredId === side.id;

                  return (
                    <motion.div
                      key={side.id}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 10 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: shouldReduceMotion ? 0 : 0.12 + index * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredId(side.id)}
                      className={`relative transition-colors duration-300 ${
                        isOpen ? "bg-[#E84C22]/[0.035]" : "bg-white"
                      }`}
                    >
                      {/* Active Left Vermilion Row Indicator */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-300 ${
                          isOpen ? "bg-[#E84C22] opacity-100" : "opacity-0"
                        }`}
                      />

                      {/* iPhone Liquid Glass Light-Orange Hover Overlay */}
                      {isHovered && !isOpen && (
                        <motion.div
                          layoutId="about-table-liquid-glass"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 32,
                                  mass: 0.75,
                                }
                          }
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1.5 rounded-xl bg-[#E84C22]/[0.09] backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(232,76,34,0.12)]"
                        >
                          <span className="absolute inset-x-4 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent" />
                        </motion.div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleSide(side.id)}
                        aria-expanded={isOpen}
                        aria-controls={`about-side-${side.id}`}
                        className="relative z-10 w-full text-left px-4 sm:px-5 py-3.5 grid grid-cols-[54px_1fr_32px] sm:grid-cols-[76px_1fr_44px] items-center gap-2 sm:gap-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E84C22]/50"
                      >
                        {/* Column 1: Number Cell */}
                        <div className="flex items-center sm:border-r sm:border-black/[0.06] sm:pr-4">
                          <span
                            className={`relative z-10 inline-flex h-9 w-10 sm:h-9 sm:w-11 items-center justify-center rounded-lg font-mono text-sm sm:text-base font-bold tracking-tight border transition-all duration-300 ${
                              isOpen
                                ? "bg-[#E84C22] text-white border-[#E84C22] shadow-[0_4px_12px_rgba(232,76,34,0.28)]"
                                : isHovered
                                ? "bg-white text-[#E84C22] border-[#E84C22]/35"
                                : "bg-[#FAF8F6] text-[#121212]/50 border-black/[0.09]"
                            }`}
                          >
                            {side.number}
                          </span>
                        </div>

                        {/* Column 2: Title & Subtitle Cell */}
                        <div className="min-w-0 sm:pl-4 pr-2">
                          <h4
                            className={`text-[15px] sm:text-base font-bold tracking-tight leading-snug transition-colors duration-200 ${
                              isOpen
                                ? "text-[#121212]"
                                : isHovered
                                ? "text-[#E84C22]"
                                : "text-[#121212]/85"
                            }`}
                          >
                            {side.title}
                          </h4>
                          <p className="text-xs text-[#52525B] mt-0.5 truncate">
                            {side.subtitle}
                          </p>
                        </div>

                        {/* Column 3: Toggle Action Cell */}
                        <div className="flex justify-end">
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={
                              shouldReduceMotion
                                ? { duration: 0 }
                                : { duration: 0.25, ease: "easeOut" }
                            }
                            aria-hidden="true"
                            className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-300 ${
                              isOpen
                                ? "border-[#E84C22]/30 bg-[#E84C22]/10 text-[#E84C22]"
                                : isHovered
                                ? "border-[#E84C22]/30 bg-white text-[#E84C22]"
                                : "border-black/10 bg-[#FAF8F6] text-[#52525B]"
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                          </motion.span>
                        </div>
                      </button>

                      {/* Smooth Expandable Description Drawer */}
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
                            className="relative z-10 overflow-hidden"
                          >
                            <div className="pl-[4.75rem] sm:pl-[6.25rem] pr-5 sm:pr-6 pb-4 pt-0.5">
                              <p className="text-xs sm:text-[13.5px] leading-[1.68] text-[#52525B]">
                                {side.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>

              {/* TABLE FOOTER BAR */}
              <div className="px-5 sm:px-6 py-2.5 bg-[#FAF8F6] border-t border-black/[0.08] flex items-center justify-between gap-2 font-mono text-[10.5px] text-[#52525B]">
                <span>Select a row to inspect</span>
                <div className="flex items-center gap-1.5">
                  {ABOUT_DATA.fourSides.map((side) => {
                    const isActive = activeId === side.id;
                    return (
                      <button
                        key={side.id}
                        type="button"
                        onClick={() => setActiveId(side.id)}
                        aria-label={`Show ${side.title}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-5 bg-[#E84C22]"
                            : "w-1.5 bg-black/20 hover:bg-[#E84C22]/50"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CLOSING STATEMENT */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 sm:mt-14 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
        >
          <p className="text-base sm:text-lg font-bold tracking-tight text-[#121212] inline-flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#E84C22] shrink-0" />
            {ABOUT_DATA.closing.statement}
          </p>
          <p className="text-xs sm:text-sm text-[#52525B]">
            {ABOUT_DATA.closing.supporting}
          </p>
        </motion.div>
      </div>
    </section>
  );
}