"use client";

import React, { useState } from "react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolioData";
import ProjectCard from "./ProjectCard";
import ProjectDetails from "./ProjectDetails";

const CATEGORIES: ProjectCategory[] = [
  "All Projects",
  "AI / ML",
  "Embedded Systems",
  "FPGA / Digital Design",
  "Software / Data Engineering",
  "Agentic AI",
  "Research",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All Projects");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeCategory));

  const featuredTier = filteredProjects.filter((p) => p.tier === "featured");
  const aiResearchTier = filteredProjects.filter((p) => p.tier === "ai-research");
  const embeddedCvTier = filteredProjects.filter((p) => p.tier === "embedded-cv");

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-slate-50 bg-dot-matrix text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 mb-2">
            03 · Engineering Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Things I&apos;ve explored, built and engineered.
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Eight systems spanning FPGA radar acceleration, distributed financial data pipelines, probabilistic entity resolution, multi-agent orchestration, computer vision, and embedded hardware. Click any project to inspect its 10-part technical case study and architecture diagram.
          </p>
        </div>

        {/* Multi-Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-sky-400 hover:text-sky-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Tier 1: Featured Engineering Systems */}
        {featuredTier.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Featured Engineering Systems
              </h3>
              <div className="h-px bg-slate-200 flex-1" />
            </div>
            <div className="grid lg:grid-cols-2 gap-6">
              {featuredTier.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  featured
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tier 2: AI, Machine Learning and Research */}
        {aiResearchTier.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                AI, Machine Learning and Research
              </h3>
              <div className="h-px bg-slate-200 flex-1" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {aiResearchTier.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tier 3: Embedded Systems and Computer Vision */}
        {embeddedCvTier.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
                Embedded Systems and Computer Vision
              </h3>
              <div className="h-px bg-slate-200 flex-1" />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {embeddedCvTier.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Expandable Case Study Modal */}
      <ProjectDetails
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
