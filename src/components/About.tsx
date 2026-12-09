import React from "react";
import { ABOUT_DATA, PORTFOLIO_CONFIG } from "@/data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-slate-50 text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600">
              01 · About Me
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              {ABOUT_DATA.title}
            </h2>
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Engineering Approach & Academic Context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                How I Approach Engineering Problems
              </h3>
              <div className="space-y-3">
                {ABOUT_DATA.approachSteps.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <span className="font-mono text-xs font-bold text-sky-600 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-md">
                      {item.step}
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Academic Foundation
              </h3>
              <div>
                <p className="text-base font-semibold text-slate-900">
                  {PORTFOLIO_CONFIG.education.degree}
                </p>
                <p className="text-sm text-slate-600 mt-0.5">
                  {PORTFOLIO_CONFIG.education.institution}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200">
                  CGPA: {PORTFOLIO_CONFIG.education.cgpa}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                  {PORTFOLIO_CONFIG.education.standing}
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed pt-1">
                {PORTFOLIO_CONFIG.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
