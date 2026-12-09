"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Award, Users, ExternalLink, Layers } from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 bg-obsidian text-white px-6 py-5 border-b border-slate-800 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-sky-400 mb-1">
                  <span>PROJECT {project.number}</span>
                  <span>·</span>
                  <span>{project.status}</span>
                  {project.publication && (
                    <>
                      <span>·</span>
                      <span>{project.publication}</span>
                    </>
                  )}
                </div>
                <h2
                  id="case-study-title"
                  className="text-lg sm:text-2xl font-bold leading-snug"
                >
                  {project.title}
                </h2>
                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    {project.period}
                  </span>
                  {project.role && (
                    <span className="inline-flex items-center gap-1 text-slate-300">
                      <Users className="w-3.5 h-3.5 text-sky-400" />
                      {project.role}
                    </span>
                  )}
                  {project.publication && (
                    <span className="inline-flex items-center gap-1 text-sky-300">
                      <Award className="w-3.5 h-3.5" />
                      Published: {project.publication}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="p-2 rounded-lg bg-white/10 text-slate-300 hover:text-white hover:bg-white/20 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Case Study Body (All 10 Structured Sections) */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Interactive System Architecture Visual */}
              <div>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 mb-3">
                  <Layers className="w-4 h-4" />
                  <span>System Architecture &amp; Workflow Visualisation</span>
                </div>
                <ArchitectureDiagram type={project.diagramType} />
              </div>

              {/* Implemented vs Planned Safeguard Banner (for ongoing projects) */}
              {project.implementationStatusNote && (
                <div className="grid sm:grid-cols-2 gap-4 rounded-xl bg-amber-50/70 border border-amber-200 p-4">
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase text-emerald-800 mb-2">
                      Currently Implemented
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {project.implementationStatusNote.implemented.map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-bold uppercase text-amber-800 mb-2">
                      Planned / In Active Development
                    </h4>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {project.implementationStatusNote.plannedOrInProgress.map(
                        (item, i) => (
                          <li key={i}>• {item}</li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              )}

              {/* External Reference Repository Attribution (Project 07) */}
              {project.referenceRepo && (
                <div className="rounded-xl bg-slate-100 border border-slate-300 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-slate-700">
                    <strong className="font-mono uppercase text-slate-900">
                      External Reference Repository:
                    </strong>{" "}
                    {project.referenceRepo.note}
                  </div>
                  <a
                    href={project.referenceRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono text-slate-800 hover:border-sky-500"
                  >
                    <span>dedupeio/dedupe</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* 1. Overview & 2. Problem Statement */}
              <div className="grid md:grid-cols-2 gap-6">
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    01. Overview
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.overview}
                  </p>
                </section>
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    02. Problem Statement
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.problemStatement}
                  </p>
                </section>
              </div>

              {/* 3. Motivation & 4. Proposed Solution */}
              <div className="grid md:grid-cols-2 gap-6">
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    03. Motivation
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.motivation}
                  </p>
                </section>
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    04. Proposed Solution
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.proposedSolution}
                  </p>
                </section>
              </div>

              {/* 5. Technical Architecture */}
              <section className="space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                  05. Technical Architecture
                </h3>
                <ul className="space-y-2 bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {project.caseStudy.technicalArchitecture.map((item, idx) => (
                    <li key={idx} className="text-sm text-slate-700 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* 6. Implementation Details */}
              <section className="space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                  06. Implementation Details
                </h3>
                <ul className="space-y-2">
                  {project.caseStudy.implementationDetails.map((detail, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <span className="text-sky-600 font-bold">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7. Technologies Used */}
              <section className="space-y-2.5">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                  07. Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.caseStudy.technologiesUsed.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 font-mono text-xs text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {/* 8. Results and Evaluation (+ Separate Benchmarking Table if present) */}
              <section className="space-y-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                  08. Results and Evaluation
                </h3>
                <ul className="space-y-2">
                  {project.caseStudy.resultsAndEvaluation.map((res, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-800 font-medium"
                    >
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>

                {project.benchmarkTable && (
                  <div className="mt-4 rounded-xl border border-slate-200 overflow-hidden">
                    <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold">
                        PERFORMANCE BENCHMARKING (DEVELOPMENT BENCHMARKS)
                      </span>
                    </div>
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200 font-mono text-xs text-slate-600">
                          <th className="py-2.5 px-4">Metric</th>
                          <th className="py-2.5 px-4">Reported Benchmark Result</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {project.benchmarkTable.rows.map((row) => (
                          <tr key={row.metric}>
                            <td className="py-2.5 px-4 text-slate-700">{row.metric}</td>
                            <td className="py-2.5 px-4 font-mono font-semibold text-slate-900">
                              {row.result}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="bg-amber-50 px-4 py-2 text-xs text-amber-900 border-t border-amber-200">
                      {project.benchmarkTable.disclaimer}
                    </div>
                  </div>
                )}
              </section>

              {/* 9. My Contribution & 10. Challenges and Learning */}
              <div className="grid md:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    09. My Contribution
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.myContribution}
                  </p>
                </section>
                <section className="space-y-2">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-sky-700">
                    10. Challenges and Learning
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {project.caseStudy.challengesAndLearning}
                  </p>
                </section>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
