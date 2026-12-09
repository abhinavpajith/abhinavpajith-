import React from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { PUBLICATIONS } from "@/data/portfolioData";

export default function Research() {
  return (
    <section
      id="research"
      className="py-20 lg:py-28 bg-obsidian bg-circuit-grid text-slate-100 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400 mb-2">
            04 · Research &amp; Publications
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Research that started with a question.
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            Peer-reviewed conference papers spanning hardware-accelerated radar signal processing and machine-learning-based environmental trajectory modeling.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {PUBLICATIONS.map((pub) => (
            <article
              key={pub.id}
              className="rounded-2xl bg-navySurface/90 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-sky-500/40 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-sky-400 font-semibold">
                    PUBLICATION {pub.number} · {pub.conference}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-500/10 border border-sky-400/25 font-mono text-xs text-sky-300">
                    {pub.year}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  {pub.title}
                </h3>

                <p className="font-mono text-xs text-slate-400 mt-2">
                  {pub.researchArea}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-800 space-y-3">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      Abstract Summary
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pub.abstract}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-1">
                      Verified Contribution
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {pub.contribution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-1.5 text-slate-400">
                  <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                  Conference Proceedings · {pub.conference}
                </span>
                {pub.publicationLink ? (
                  <a
                    href={pub.publicationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                  >
                    View Paper <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="text-slate-500">Proceedings Record</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
