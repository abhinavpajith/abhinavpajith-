import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 bg-white text-slate-900 border-b border-slate-200"
    >
      <div className="space-y-4 max-w-3xl mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-3">
          <span className="h-[2px] w-7 bg-[#E84C22]" />
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#E84C22]">
            05 · Technical Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] leading-[1.18]">
            Tools I work with.
          </h2>
          <p className="text-[#52525B] text-sm sm:text-[15.5px] leading-[1.72]">
            A mix of tools and technologies I&apos;ve worked with across different projects and experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {category.title}
                </h3>
                <p className="text-xs text-slate-500 mt-1 mb-5">
                  {category.subtitle}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-800"
                    >
                      <span>{skill.name}</span>
                      {skill.tag && (
                        <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200 text-[10px]">
                          {skill.tag}
                        </span>
                      )}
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
