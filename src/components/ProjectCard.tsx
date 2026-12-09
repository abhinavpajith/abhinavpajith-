"use client";

import React from "react";
import { ArrowUpRight, Calendar, Award, Users } from "lucide-react";
import { ProjectItem } from "@/data/portfolioData";

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  featured = false,
  onSelect,
}: ProjectCardProps) {
  const isOngoing =
    project.status.toLowerCase().includes("ongoing") ||
    project.status.toLowerCase().includes("development");

  return (
    <article
      className={`group rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
        featured
          ? "bg-white border-slate-200/90 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:border-sky-300"
          : "bg-white border-slate-200/90 p-6 shadow-sm hover:shadow-lg hover:border-sky-300"
      }`}
    >
      <div>
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="font-mono text-xs font-semibold text-sky-700">
            PROJECT {project.number} · {project.categoryLabel}
          </span>
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium ${
              isOngoing
                ? "bg-amber-50 text-amber-800 border border-amber-200"
                : "bg-emerald-50 text-emerald-800 border border-emerald-200"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Title */}
        <h3
          className={`font-bold text-slate-900 group-hover:text-sky-700 transition-colors ${
            featured ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
          }`}
        >
          {project.title}
        </h3>

        {/* Period / Publication / Role */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-xs font-mono text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {project.period}
          </span>
          {project.publication && (
            <span className="inline-flex items-center gap-1 text-sky-700 font-semibold">
              <Award className="w-3.5 h-3.5" />
              {project.publication}
            </span>
          )}
          {project.role && (
            <span className="inline-flex items-center gap-1 text-slate-700">
              <Users className="w-3.5 h-3.5 text-sky-600" />
              {project.role}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mt-4">
          {project.shortDescription}
        </p>

        {/* Key Results / Highlights */}
        <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Key Outcomes &amp; Scope
          </p>
          <ul className="space-y-1">
            {project.keyResults.map((res, i) => (
              <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                <span className="text-sky-600 font-bold">•</span>
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Tech Tags & Case Study Button */}
      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[11px]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold font-mono text-sky-700 hover:text-sky-900 group/btn"
          >
            <span>View Full 10-Part Case Study &amp; Architecture</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
