"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Terminal } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolioData";

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const totalCount = String(EXPERIENCES.length).padStart(2, "0");

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-20 lg:py-24 bg-white text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#E84C22]" />
              <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#E84C22]">
                02 · Experience
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212]">
              Where I&apos;ve learned, grown &amp; contributed.
            </h2>
          </div>

          <p className="font-mono text-xs text-[#52525B]">
            {totalCount} INDUSTRY INTERNSHIPS
          </p>
        </div>

        {/* Stacked Editorial Split Cards */}
        <div className="space-y-8 lg:space-y-10">
          {EXPERIENCES.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            const visibleResponsibilities = isExpanded
              ? exp.responsibilities
              : exp.responsibilities.slice(0, 4);
            const remainingCount =
              exp.responsibilities.length - visibleResponsibilities.length;

            const metricValue =
              exp.highlightMetric ||
              String(exp.responsibilities.length).padStart(2, "0");
            const metricLabel =
              exp.highlightLabel || "core engineering responsibilities";

            return (
              <motion.article
                key={exp.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-[28px] bg-white border border-black/[0.09] shadow-[0_16px_44px_rgba(18,18,18,0.06)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* LEFT HALF: Clean Pure White Editorial Stage */}
                <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-white">
                  {/* Top Index & Period Row */}
                  <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#52525B]">
                    <span>
                      {exp.number} / {totalCount}
                    </span>
                    <span>{exp.period}</span>
                  </div>

                  {/* Middle Company Title, Role, Summary & Pills */}
                  <div className="my-7 sm:my-9 space-y-5">
                    <div>
                      <h3 className="text-3xl sm:text-4xl xl:text-[42px] font-bold tracking-tight text-[#121212] leading-[1.1]">
                        {exp.organisation}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#52525B] mt-2">
                        {exp.role}
                        {exp.location ? ` • ${exp.location}` : ""}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] leading-[1.68] text-[#121212]/80 max-w-lg">
                      {exp.summary}
                    </p>

                    {/* Domain & Skill Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {exp.technicalExposure.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-black/15 bg-white px-3.5 py-1 text-xs font-medium text-[#121212] transition-colors hover:border-[#E84C22] hover:text-[#E84C22]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Highlight Stat & Dark Pill CTA */}
                  <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <span className="block text-3xl sm:text-4xl font-bold tracking-tight text-[#E84C22] leading-none">
                        {metricValue}
                      </span>
                      <span className="block text-xs text-[#52525B] mt-1.5">
                        {metricLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#121212] pl-5 pr-1.5 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E84C22]"
                    >
                      <span>
                        {isExpanded
                          ? "Hide responsibilities"
                          : "View responsibilities"}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#121212] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight
                          className={`h-4 w-4 transition-transform duration-300 ${
                            isExpanded ? "rotate-90 text-[#E84C22]" : ""
                          }`}
                        />
                      </span>
                    </button>
                  </div>
                </div>

                {/* RIGHT HALF: Electric Vermilion Stage + Floating Validation Card */}
                <div className="lg:col-span-6 relative bg-[#E84C22] p-6 sm:p-8 lg:p-10 flex items-center justify-center overflow-hidden">
                  {/* Subtle Tactile Dot Texture on Vermilion Stage */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />

                  {/* Subtle Right-Edge Index Dots (Echoing Reference Design) */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex flex-col gap-1.5 absolute right-4 top-1/2 -translate-y-1/2 z-20"
                  >
                    {EXPERIENCES.map((item) => (
                      <span
                        key={item.id}
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          item.id === exp.id
                            ? "bg-[#121212] scale-125"
                            : "bg-white/45"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Floating Crisp White Execution & Responsibilities Window */}
                  <div className="relative z-10 w-full max-w-md rounded-[22px] bg-[#FAF8F6] text-[#121212] border border-black/10 shadow-[0_24px_48px_rgba(18,18,18,0.26)] overflow-hidden">
                    {/* Window Top Bar */}
                    <div className="px-4 py-3 bg-white border-b border-black/[0.07] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Terminal className="h-3.5 w-3.5 text-[#E84C22] shrink-0" />
                        <span className="font-mono text-[11px] font-semibold text-[#121212] truncate">
                          {exp.type}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E84C22]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#E84C22] shrink-0">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E84C22]" />
                        {exp.period.includes("Present") ? "ACTIVE" : "COMPLETED"}
                      </span>
                    </div>

                    {/* Responsibilities List */}
                    <div className="p-5 space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]">
                        Key Responsibilities &amp; Execution
                      </p>

                      <ul className="space-y-2.5">
                        <AnimatePresence initial={false}>
                          {visibleResponsibilities.map((item, idx) => (
                            <motion.li
                              key={item}
                              initial={
                                shouldReduceMotion
                                  ? false
                                  : { opacity: 0, y: 6 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{
                                duration: 0.22,
                                delay: shouldReduceMotion ? 0 : idx * 0.03,
                              }}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug text-[#121212]/90"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#E84C22] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>

                      {/* Optional Impact Note (Appears when filled in portfolioData.ts) */}
                      {isExpanded && exp.impactNote && (
                        <div className="mt-3 rounded-xl bg-white border border-[#E84C22]/25 p-3">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#E84C22] font-semibold mb-1">
                            Key Impact
                          </span>
                          <p className="text-xs text-[#52525B] leading-relaxed">
                            {exp.impactNote}
                          </p>
                        </div>
                      )}

                      {/* Expand Prompt Footer Inside Window */}
                      {remainingCount > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(exp.id)}
                          className="pt-1 font-mono text-[11px] font-semibold text-[#E84C22] hover:underline cursor-pointer"
                        >
                          + {remainingCount} more responsibilities →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}