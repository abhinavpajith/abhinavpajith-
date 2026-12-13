"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  Calendar,
  CheckCircle2,
  HeartHandshake,
} from "lucide-react";
import { LEADERSHIP_ROLES } from "@/data/portfolioData";

export default function Leadership() {
  const shouldReduceMotion = useReducedMotion();

  const reliefRoles = LEADERSHIP_ROLES.filter(
    (item) => item.category === "Community & Relief"
  );
  const campusRoles = LEADERSHIP_ROLES.filter(
    (item) => item.category === "Campus Leadership"
  );

  return (
    <section
      id="leadership"
      className="py-16 sm:py-20 lg:py-24 bg-white text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 max-w-3xl mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#E84C22]" />
            <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#E84C22]">
              06 · People, Leadership &amp; Community
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
            Different causes. Different teams. One thing in common, showing up.
          </h2>

          <p className="text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72] pt-1">
            Some experiences put me in charge of an event, others put me
            alongside people working towards something much bigger. From bringing
            festivals together to helping coordinate relief efforts, I&apos;ve
            learned that getting things done is always about people.
          </p>
        </motion.div>

        {/* TIER 1: COMMUNITY & RELIEF INITIATIVES */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7 mb-6 lg:mb-7">
          {reliefRoles.map((item, index) => (
            <motion.article
              key={item.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[24px] bg-[#FAF8F6] border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_10px_30px_rgba(18,18,18,0.04)] hover:shadow-[0_16px_40px_rgba(232,76,34,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Signature Vermilion Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E84C22] via-[#E84C22] to-[#E84C22]/30"
              />

              <div className="space-y-4">
                {/* Top Row: Index + Role (Left) & Category + Year Pill (Right) */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-9 items-center justify-center rounded-lg bg-white border border-black/[0.09] font-mono text-xs font-bold text-[#E84C22]">
                      {item.number}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E84C22]">
                      {item.role}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E84C22]/[0.1] backdrop-blur-md border border-[#E84C22]/25 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#E84C22]">
                      <HeartHandshake className="h-3 w-3" />
                      {item.category}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#121212]">
                      <Calendar className="h-3 w-3 text-[#E84C22]" />
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Title & Intro Summary */}
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-[#121212] leading-snug group-hover:text-[#E84C22] transition-colors">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="text-xs sm:text-sm leading-[1.68] text-[#52525B]">
                      {item.summary}
                    </p>
                  )}
                </div>

                {/* Contributions List */}
                <div className="rounded-2xl bg-white border border-black/[0.07] p-4 space-y-2.5">
                  <ul className="space-y-2">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-snug text-[#121212]/85"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#E84C22] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* TIER 2: CAMPUS FEST & EXHIBITION LEADERSHIP */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {campusRoles.map((item, index) => (
            <motion.article
              key={item.title}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-[24px] bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_10px_30px_rgba(18,18,18,0.04)] hover:shadow-[0_16px_40px_rgba(232,76,34,0.08)] transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Row: Index + Role (Left) & Year Pill (Right) */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 w-9 items-center justify-center rounded-lg bg-[#FAF8F6] border border-black/[0.09] font-mono text-xs font-bold text-[#E84C22]">
                      {item.number}
                    </span>
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#E84C22]">
                      {item.role}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F6] border border-black/[0.1] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#121212] shrink-0">
                    <Calendar className="h-3 w-3 text-[#E84C22]" />
                    {item.year}
                  </span>
                </div>

                {/* Event Title & Institution */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#121212] leading-snug group-hover:text-[#E84C22] transition-colors">
                    {item.title}
                  </h3>
                  {item.organisation && (
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#52525B]">
                      <Building2 className="h-3.5 w-3.5 text-[#E84C22] shrink-0" />
                      <span>{item.organisation}</span>
                    </p>
                  )}
                </div>

                {/* Highlights */}
                <ul className="pt-2 border-t border-black/[0.07] space-y-2">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-[13px] leading-snug text-[#121212]/85"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#E84C22] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}