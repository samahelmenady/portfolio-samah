"use client";

import React from "react";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { experiences, education } from "@/data/portfolio";
import { IconBriefcase, IconSchool, IconMapPin } from "@tabler/icons-react";

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="relative w-full py-28 md:py-40 bg-black"
    >
      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20">
          <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
            Background
          </span>
          <h2 className="font-harmond text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Experience &amp; Education
          </h2>
          <p className="font-nohemi text-base md:text-lg text-white/55 max-w-2xl">
            Hands-on AI engineering training, machine learning internships, and
            undergraduate study in Artificial Intelligence.
          </p>
        </div>

        <TracingBeam className="px-4 md:px-6">
          <div className="space-y-12 pl-6 md:pl-10">
            {/* Experience entries */}
            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <IconBriefcase className="w-4 h-4 text-accent-blue" />
                <h3 className="font-nohemi text-xs uppercase tracking-[0.25em] text-white/50">
                  Training &amp; Internships
                </h3>
              </div>

              <div className="space-y-6">
                {experiences.map((exp) => (
                  <article
                    key={`${exp.organization}-${exp.role}`}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 hover:border-white/20 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 mb-1">
                          <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
                            {exp.role}
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full border border-white/15 bg-white/[0.04] font-nohemi text-[11px] uppercase tracking-wider text-white/70">
                            {exp.type}
                          </span>
                        </div>
                        <p className="font-nohemi text-sm md:text-base text-accent-blue font-medium">
                          {exp.organization}
                          {exp.location ? (
                            <span className="text-white/50 font-normal">
                              {" "}
                              · {exp.location}
                            </span>
                          ) : null}
                        </p>
                      </div>

                      <span className="font-nohemi text-xs uppercase tracking-widest text-white/50 whitespace-nowrap pt-1">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 font-nohemi text-sm md:text-base text-white/65">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0 mt-2" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>

            {/* Education entry */}
            <div className="pt-4">
              <div className="flex items-center gap-2.5 mb-6">
                <IconSchool className="w-4 h-4 text-accent-blue" />
                <h3 className="font-nohemi text-xs uppercase tracking-[0.25em] text-white/50">
                  Education
                </h3>
              </div>

              <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h4 className="font-harmond text-2xl md:text-3xl font-bold text-white">
                        {education.degree}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full border border-accent-blue/40 bg-accent-blue/10 font-nohemi text-[11px] uppercase tracking-wider text-white/85">
                        {education.status}
                      </span>
                    </div>
                    <p className="font-nohemi text-base text-white/75 flex items-center gap-2">
                      <IconMapPin className="w-4 h-4 text-white/40" />
                      <span>{education.institution}</span>
                    </p>
                  </div>

                  <div className="md:text-right space-y-1">
                    <div className="font-nohemi text-xs uppercase tracking-widest text-white/55">
                      {education.period}
                    </div>
                    <div className="font-nohemi text-sm font-semibold text-white">
                      GPA: {education.gpa}
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </TracingBeam>
      </div>
    </section>
  );
}
