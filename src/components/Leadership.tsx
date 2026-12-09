import React from "react";
import { Compass } from "lucide-react";
import { LEADERSHIP_ROLES, CURRENTLY_EXPLORING } from "@/data/portfolioData";

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="py-20 lg:py-28 bg-slate-50 text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Leadership & Extracurricular Experience */}
        <div>
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 mb-2">
              06 · Leadership &amp; Extracurriculars
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Engineering isn&apos;t the only thing I build.
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Leading student festivals and national science exhibitions strengthened how I coordinate teams, manage budgets, and communicate across stakeholders.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {LEADERSHIP_ROLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block font-mono text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-md mb-3">
                    {item.role}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  {item.organisation && (
                    <p className="text-xs text-slate-500 mt-1">
                      {item.organisation}
                    </p>
                  )}

                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    {item.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-700 flex items-start gap-2"
                      >
                        <span className="text-sky-600 font-bold">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Currently Exploring (Understated Personal Learning Block) */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-700 mb-1.5">
                <Compass className="w-4 h-4" />
                <span>Continuous Learning · Personal Exploration</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                What I&apos;m exploring next.
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Active areas of self-directed study and experimentation alongside my coursework and internship responsibilities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 max-w-xl">
              {CURRENTLY_EXPLORING.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
