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

  // Calculates how far down the vermilion connector line fills (0% to 100%)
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

          {/* RIGHT SIDE: Pushed down to start alongside the left description */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:col-span-6 md:mt-24 lg:mt-28"
          >
            <div className="mb-5 pb-3.5 border-b border-black/[0.08]">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121212]">
                {ABOUT_DATA.sidesHeading}
              </h3>
              <p className="text-xs sm:text-sm text-[#52525B] mt-1">
                {ABOUT_DATA.sidesSubtitle}
              </p>
            </div>

            <div
              onMouseLeave={() => setHoveredId(null)}
              className="relative"
            >
              {/* Base Vertical Connecting Track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[1.85rem] sm:left-[2.1rem] top-7 bottom-7 w-[1.5px] bg-black/[0.09]"
              >
                {/* Animated Vermilion Active Progress Line */}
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

              <div className="space-y-2.5">
                {ABOUT_DATA.fourSides.map((side, index) => {
                  const isOpen = activeId === side.id;
                  const isHovered = hoveredId === side.id;

                  return (
                    <motion.div
                      key={side.id}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: 14 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.4,
                        delay: shouldReduceMotion ? 0 : 0.15 + index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => setHoveredId(side.id)}
                      className={`relative rounded-2xl transition-colors duration-300 ${
                        isOpen
                          ? "bg-white border border-black/[0.08] shadow-[0_6px_24px_rgba(18,18,18,0.05)]"
                          : "border border-transparent"
                      }`}
                    >
                      {/* iPhone Liquid Glass Light-Orange Hover Pill */}
                      {isHovered && !isOpen && (
                        <motion.div
                          layoutId="about-liquid-glass"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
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
                          className="pointer-events-none absolute inset-0 rounded-2xl bg-[#E84C22]/[0.09] backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(232,76,34,0.12),0_6px_18px_rgba(232,76,34,0.08)]"
                        >
                          {/* iOS Curved Top Specular Rim */}
                          <span className="absolute inset-x-4 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent" />
                        </motion.div>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleSide(side.id)}
                        aria-expanded={isOpen}
                        aria-controls={`about-side-${side.id}`}
                        className="relative z-10 w-full text-left px-3.5 sm:px-4 py-3.5 flex items-start justify-between gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E84C22]/50 rounded-2xl"
                      >
                        <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                          {/* Distinctive Number Badge */}
                          <span
                            className={`relative z-10 inline-flex h-9 w-10 sm:h-10 sm:w-11 items-center justify-center rounded-lg font-mono text-base sm:text-lg font-bold tracking-tight border transition-all duration-300 shrink-0 ${
                              isOpen
                                ? "bg-[#E84C22] text-white border-[#E84C22] shadow-[0_4px_12px_rgba(232,76,34,0.28)]"
                                : isHovered
                                ? "bg-white/90 text-[#E84C22] border-[#E84C22]/35"
                                : "bg-white text-[#121212]/45 border-black/[0.1]"
                            }`}
                          >
                            {side.number}
                          </span>

                          {/* Title & Subtitle */}
                          <div className="min-w-0 pt-0.5">
                            <h4
                              className={`text-base sm:text-[17px] font-bold tracking-tight leading-snug transition-colors duration-200 ${
                                isOpen
                                  ? "text-[#121212]"
                                  : isHovered
                                  ? "text-[#E84C22]"
                                  : "text-[#121212]/85"
                              }`}
                            >
                              {side.title}
                            </h4>
                            <p className="text-xs sm:text-[13px] text-[#52525B] mt-0.5">
                              {side.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Rotating Plus / Minus Indicator */}
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.25, ease: "easeOut" }
                          }
                          aria-hidden="true"
                          className={`mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-[#E84C22]/30 bg-[#E84C22]/10 text-[#E84C22]"
                              : isHovered
                              ? "border-[#E84C22]/30 bg-white/80 text-[#E84C22]"
                              : "border-black/10 bg-white/80 text-[#52525B]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </motion.span>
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
                            className="relative z-10 overflow-hidden"
                          >
                            <div className="pl-[4.25rem] sm:pl-[4.75rem] pr-5 pb-4 pt-0.5">
                              <p className="text-xs sm:text-sm leading-[1.68] text-[#52525B]">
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