"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
  Users,
  X,
} from "lucide-react";
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from "@/data/portfolioData";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";

const CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "AI / ML",
  "Embedded Systems",
  "FPGA / Digital Design",
  "Software / Data Engineering",
  "Agentic AI",
  "Research",
];

function getStatusBadgeClasses(status: string): string {
  const normalized = status.toLowerCase();
  if (normalized.includes("ongoing") || normalized.includes("progress")) {
    return "bg-amber-50 text-amber-800 border-amber-200";
  }
  return "bg-emerald-50 text-emerald-700 border-emerald-200";
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All Projects");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  // Lock background scroll & close on Escape when Case Study modal is open
  useEffect(() => {
    if (!activeProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 lg:py-24 bg-[#F7F5F3] text-[#121212] border-b border-black/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER — Matches About & Experience typography & scale */}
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
              03 · Things I&apos;ve Built
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
            Okay, so here&apos;s what I&apos;ve been up to.
          </h2>

          <div className="space-y-4 pt-1 text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
            <p>
              I&apos;ve never been very good at leaving an interesting question
              alone. I like pulling things apart, understanding what&apos;s
              happening underneath, and seeing whether I can make something work
              a little differently.
            </p>
            <p>
              That habit has taken me through quite a few unexpected directions.
              Some taught me new skills, some tested my patience, and all of
              them left me with something new to learn.
            </p>
            <p>This is a collection of those journeys.</p>
          </div>
        </motion.div>

        {/* CATEGORY FILTER BAR */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10 pb-6 border-b border-black/[0.08]">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#E84C22] text-white shadow-[0_4px_14px_rgba(232,76,34,0.28)]"
                    : "bg-white text-[#52525B] border border-black/[0.09] hover:border-[#E84C22]/40 hover:text-[#E84C22]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* PROJECT CARDS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.42,
                delay: shouldReduceMotion ? 0 : (index % 2) * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-[24px] bg-white border border-black/[0.09] hover:border-[#E84C22]/40 shadow-[0_10px_30px_rgba(18,18,18,0.04)] hover:shadow-[0_16px_40px_rgba(232,76,34,0.08)] transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Top Index, Status & Publication Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-9 items-center justify-center rounded-lg bg-[#FAF8F6] border border-black/[0.09] font-mono text-xs font-bold text-[#E84C22]">
                      {project.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#52525B]">
                      {project.period}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.publication && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E84C22]/10 border border-[#E84C22]/25 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#E84C22]">
                        <Award className="h-3 w-3" />
                        {project.publication}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10.5px] font-semibold border ${getStatusBadgeClasses(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Title & Role / Affiliation Metadata */}
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#E84C22] font-semibold mb-1">
                    {project.categoryLabel}
                  </p>
                  <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-[#121212] leading-snug group-hover:text-[#E84C22] transition-colors">
                    {project.title}
                  </h3>

                  {(project.role || project.affiliation) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#52525B]">
                      {project.role && (
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#121212]/80">
                          <Users className="h-3.5 w-3.5 text-[#E84C22]" />
                          {project.role}
                        </span>
                      )}
                      {project.affiliation && (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5 text-[#E84C22]" />
                          {project.affiliation}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm leading-[1.68] text-[#52525B]">
                  {project.shortDescription}
                </p>

                {/* Key Quantified Highlights */}
                <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.06] p-3.5 space-y-2">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#52525B]">
                    Key Highlights
                  </span>
                  <ul className="space-y-1.5">
                    {project.keyResults.map((result) => (
                      <li
                        key={result}
                        className="flex items-start gap-2 text-xs font-medium text-[#121212]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#E84C22] shrink-0 mt-0.5" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer: Tech Stack & Case Study Button */}
              <div className="pt-5 mt-5 border-t border-black/[0.07] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white border border-black/12 px-2.5 py-0.5 text-[11px] font-medium text-[#121212]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FAF8F6] hover:bg-[#E84C22] text-[#E84C22] hover:text-white border border-[#E84C22]/25 px-4 py-2.5 font-mono text-xs font-semibold transition-all duration-200 cursor-pointer"
                >
                  <span>View Full Case Study &amp; Architecture</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* LIGHT EDITORIAL CASE STUDY MODAL */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#121212]/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90svh] overflow-y-auto rounded-[28px] bg-white text-[#121212] border border-black/10 shadow-2xl"
            >
              {/* Sticky Light Modal Header */}
              <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-black/[0.08] px-5 sm:px-8 py-4 flex items-start justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    <span className="text-[#E84C22] font-bold">
                      PROJECT {activeProject.number}
                    </span>
                    <span className="text-[#52525B]">
                      • {activeProject.period}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-semibold ${getStatusBadgeClasses(
                        activeProject.status
                      )}`}
                    >
                      {activeProject.status}
                    </span>
                    {activeProject.publication && (
                      <span className="rounded-full bg-[#E84C22]/10 border border-[#E84C22]/25 px-2.5 py-0.5 text-[#E84C22] font-semibold">
                        {activeProject.publication}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-[#121212]">
                    {activeProject.title}
                  </h3>
                  {(activeProject.role || activeProject.affiliation) && (
                    <p className="text-xs text-[#52525B]">
                      {[activeProject.role, activeProject.affiliation]
                        .filter(Boolean)
                        .join(" • ")}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close Case Study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF8F6] hover:bg-[#E84C22] text-[#121212] hover:text-white border border-black/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-8 space-y-7">
                {/* Light Theme Architecture Diagram */}
                <ArchitectureDiagram type={activeProject.diagramType} />

                {/* Overview, Problem, Motivation & Proposed Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      01 · Overview
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.overview}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      02 · Problem Statement
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.problemStatement}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      03 · Motivation
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.motivation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      04 · Proposed Solution
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* Technical Architecture & Implementation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white border border-black/[0.09] p-5 space-y-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      <Layers className="h-3.5 w-3.5" />
                      05 · Technical Architecture Breakdown
                    </span>
                    <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.technicalArchitecture.map(
                        (step) => (
                          <li key={step}>{step}</li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white border border-black/[0.09] p-5 space-y-3">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      06 · Implementation Details
                    </span>
                    <ul className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.implementationDetails.map(
                        (detail) => (
                          <li key={detail} className="flex items-start gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E84C22] mt-2 shrink-0" />
                            <span>{detail}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>

                {/* Optional Benchmark Table */}
                {activeProject.benchmarkTable && (
                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.08] p-5 space-y-3">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      Development Benchmark Metrics
                    </span>
                    <div className="overflow-x-auto rounded-xl border border-black/[0.08] bg-white">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-[#FAF8F6] border-b border-black/[0.08] font-mono text-[11px] uppercase text-[#52525B]">
                          <tr>
                            <th className="px-4 py-2.5">Metric</th>
                            <th className="px-4 py-2.5">Measured Result</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/[0.06]">
                          {activeProject.benchmarkTable.rows.map((row) => (
                            <tr key={row.metric}>
                              <td className="px-4 py-2.5 text-[#121212]">
                                {row.metric}
                              </td>
                              <td className="px-4 py-2.5 font-mono font-semibold text-[#E84C22]">
                                {row.result}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-[#52525B]">
                      {activeProject.benchmarkTable.disclaimer}
                    </p>
                  </div>
                )}

                {/* Optional Implementation Status Note */}
                {activeProject.implementationStatusNote && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                        Implemented Modules
                      </span>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#121212]/85">
                        {activeProject.implementationStatusNote.implemented.map(
                          (item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#E84C22] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>

                    <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-2">
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#52525B]">
                        Planned / In Progress
                      </span>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#52525B]">
                        {activeProject.implementationStatusNote.plannedOrInProgress.map(
                          (item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Calendar className="h-3.5 w-3.5 text-[#E84C22] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Results, Contribution & Learnings */}
                <div className="rounded-2xl bg-[#FFF7F5] border border-[#E84C22]/25 p-5 space-y-3">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                    07 · Results &amp; Evaluation
                  </span>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#121212]">
                    {activeProject.caseStudy.resultsAndEvaluation.map((res) => (
                      <li key={res} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#E84C22] shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-1.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      08 · My Contribution
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.myContribution}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.07] p-5 space-y-1.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E84C22]">
                      09 · Challenges &amp; Key Learnings
                    </span>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#121212]/85">
                      {activeProject.caseStudy.challengesAndLearning}
                    </p>
                  </div>
                </div>

                {/* External Reference Repository Note */}
                {activeProject.referenceRepo && (
                  <div className="rounded-2xl bg-[#FAF8F6] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#52525B]">
                      {activeProject.referenceRepo.note}
                    </p>
                    <a
                      href={activeProject.referenceRepo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#E84C22] hover:underline shrink-0"
                    >
                      <span>Reference Repo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}