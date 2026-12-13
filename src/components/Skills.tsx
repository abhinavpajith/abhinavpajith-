"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F5F3] text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-4 max-w-3xl mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#E84C22]" />
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#E84C22]">
              05 · Technical Skills
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
            Tools I work with.
          </h2>

          <p className="text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
            A mix of tools and technologies I&apos;ve worked with across
            different projects and experiences.
          </p>
        </motion.div>

        {/* FULL-WIDTH 5-CARD GRID (3 cards top row + 2 wide cards bottom row) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const spanClass = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={category.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.42,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${spanClass} group rounded-[24px] bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_10px_30px_rgba(18,18,18,0.04)] hover:shadow-[0_16px_40px_rgba(232,76,34,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#121212] group-hover:text-[#E84C22] transition-colors">
                      {category.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#E84C22]/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13.5px] text-[#52525B] mt-1.5 mb-5 pb-4 border-b border-black/[0.07] leading-relaxed">
                    {category.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8F6] border border-black/[0.09] hover:border-[#E84C22]/35 text-xs font-mono text-[#121212] transition-colors"
                      >
                        <span>{skill.name}</span>
                        {skill.tag && (
                          <span className="px-1.5 py-0.5 rounded-md bg-[#E84C22]/10 text-[#E84C22] border border-[#E84C22]/25 text-[10px] font-semibold">
                            {skill.tag}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}