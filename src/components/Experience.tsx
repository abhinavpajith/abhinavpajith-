import React from "react";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolioData";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-600 mb-2">
            02 · Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Where I&apos;ve been building.
          </h2>
          <p className="text-slate-600 mt-3 text-base">
            Hands-on exposure to Linux server testing, architecture validation, automation workflows, and quality engineering processes.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-200 ml-3 sm:ml-6 space-y-10">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="relative pl-8 sm:pl-10">
              {/* Timeline Node */}
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-sky-500" />

              <div className="rounded-2xl bg-slate-50/80 border border-slate-200 p-6 sm:p-8 hover:border-sky-300 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200/80">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-sky-700 mb-1">
                      <span>EXPERIENCE {exp.number}</span>
                      <span>·</span>
                      <span>{exp.type}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-700 font-medium mt-1">
                      <Briefcase className="w-4 h-4 text-sky-600" />
                      <span>{exp.organisation}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-mono text-xs font-medium text-slate-700">
                    <Calendar className="w-3.5 h-3.5 text-sky-600" />
                    {exp.period}
                  </span>
                </div>

                <p className="text-slate-700 text-sm sm:text-base mt-4 leading-relaxed">
                  {exp.summary}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Key Responsibilities
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2.5">
                    {exp.responsibilities.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-slate-500 mr-1">
                    Technical exposure:
                  </span>
                  {exp.technicalExposure.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
