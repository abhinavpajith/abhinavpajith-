"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, BookOpen, Calendar } from "lucide-react";
import { PUBLICATIONS } from "@/data/portfolioData";

export default function Research() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="py-16 sm:py-20 lg:py-24 bg-white text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER — Matches About, Experience & Projects */}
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
              04 · Research &amp; Publications
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
            Since just &ldquo;I think so&rdquo; is not enough
          </h2>

          <div className="space-y-4 pt-1 text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
            <p>
              Sometimes, experimenting isn&apos;t enough. You want to understand
              the why, explore the possibilities, test your assumptions and see
              where the evidence takes you.
            </p>
            <p>
              That&apos;s what got me into research — exploring ideas, working
              through the details, and eventually turning two of those
              explorations into published conference papers.
            </p>
          </div>
        </motion.div>

        {/* PUBLICATIONS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PUBLICATIONS.map((pub, index) => (
            <motion.article
              key={pub.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[26px] bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_12px_34px_rgba(18,18,18,0.05)] hover:shadow-[0_18px_44px_rgba(232,76,34,0.08)] transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between"
            >
              <div className="space-y-5">
                {/* Top Bar: Index + Conference/Year + Light-Orange Liquid-Glass PUBLISHED Stamp */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/[0.07]">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-9 items-center justify-center rounded-lg bg-[#FAF8F6] border border-black/[0.09] font-mono text-xs font-bold text-[#E84C22]">
                      {pub.number}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#121212]">
                      <BookOpen className="h-3.5 w-3.5 text-[#E84C22]" />
                      {pub.conference}
                    </span>
                  </div>

                  {/* Year Pill + Glassmorphism PUBLISHED Stamp */}
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F6] border border-black/[0.09] px-2.5 py-1 font-mono text-[11px] font-medium text-[#52525B]">
                      <Calendar className="h-3 w-3 text-[#E84C22]" />
                      {pub.year}
                    </span>

                    {/* Light-Orange Liquid-Glass PUBLISHED Stamp */}
                    <span
                      aria-label="Published Paper"
                      className="relative inline-flex items-center gap-1.5 -rotate-2 rounded-lg bg-[#E84C22]/[0.11] backdrop-blur-md backdrop-saturate-150 border border-[#E84C22]/35 px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#E84C22] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(232,76,34,0.16),0_4px_12px_rgba(232,76,34,0.12)] select-none"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-1.5 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/95 to-transparent"
                      />
                      <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>PUBLISHED</span>
                    </span>
                  </div>
                </div>

                {/* Research Area & Paper Title */}
                <div className="space-y-2">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#E84C22]">
                    {pub.researchArea}
                  </p>
                  <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-[#121212] leading-snug group-hover:text-[#E84C22] transition-colors">
                    {pub.title}
                  </h3>
                </div>

                {/* Abstract Box */}
                <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.06] p-4 sm:p-5 space-y-1.5">
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#52525B]">
                    Abstract
                  </span>
                  <p className="text-xs sm:text-sm leading-[1.68] text-[#121212]/85">
                    {pub.abstract}
                  </p>
                </div>
              </div>

              {/* Contribution Footer */}
              <div className="pt-5 mt-5 border-t border-black/[0.07] space-y-2">
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#E84C22]">
                  My Contribution
                </span>
                <p className="text-xs sm:text-[13.5px] leading-[1.65] text-[#52525B]">
                  {pub.contribution}
                </p>

                {pub.publicationLink && (
                  <div className="pt-2">
                    <a
                      href={pub.publicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E84C22] hover:underline"
                    >
                      <span>View Conference Paper</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}