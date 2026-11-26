"use client";

import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { workflowStages } from "@/data/portfolio";

export function ProcessSection() {
  const timelineData = workflowStages.map((stage) => ({
    title: stage.number,
    date: stage.label,
    content: (
      <div className="space-y-4">
        <h3 className="font-harmond text-2xl md:text-3xl font-bold text-white">
          {stage.title}
        </h3>
        <p className="font-nohemi text-base text-white/65 max-w-lg leading-relaxed">
          {stage.description}
        </p>
        <ul className="space-y-2 font-nohemi text-sm text-white/55">
          {stage.details.map((detail) => (
            <li key={detail} className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-blue shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <section
      id="process"
      className="relative w-full py-28 md:py-40 bg-black"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/[0.02] to-transparent" />

      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20 max-w-7xl mx-auto px-4 md:px-8 lg:px-10">
          <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
            AI Engineering Workflow
          </span>
          <h2 className="font-harmond text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            From Data to Intelligent Systems
          </h2>
          <p className="font-nohemi text-base md:text-lg text-white/55 max-w-2xl">
            A structured engineering lifecycle connecting problem framing,
            experimentation, system design, reliability guardrails, and cloud
            deployment.
          </p>
        </div>

        {/* Timeline */}
        <Timeline data={timelineData} />
      </div>
    </section>
  );
}
