"use client";

import React, { memo } from "react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { skillGroups } from "@/data/portfolio";
import {
  IconDatabase,
  IconSparkles,
  IconBrain,
  IconEye,
  IconServer,
  IconCloud,
  IconTerminal2,
} from "@tabler/icons-react";

const iconMap: Record<string, React.ReactNode> = {
  "programming-data": <IconDatabase className="h-5 w-5 text-accent-blue" />,
  "genai-llm": <IconSparkles className="h-5 w-5 text-accent-blue" />,
  "ml-dl": <IconBrain className="h-5 w-5 text-accent-blue" />,
  "applied-multimodal": <IconEye className="h-5 w-5 text-accent-blue" />,
  "backend-integration": <IconServer className="h-5 w-5 text-accent-blue" />,
  "cloud-deployment": <IconCloud className="h-5 w-5 text-accent-blue" />,
  "dev-tools": <IconTerminal2 className="h-5 w-5 text-accent-blue" />,
};

const SkillGroupCard = memo(function SkillGroupCard({
  id,
  title,
  description,
  skills,
  className,
}: {
  id: string;
  title: string;
  description: string;
  skills: string[];
  className?: string;
}) {
  return (
    <li className={cn("list-none", className)}>
      <div className="relative h-full rounded-2xl border border-white/10 p-2 md:rounded-3xl md:p-3 bg-black-50">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={2}
        />

        <div className="relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-xl p-6 md:p-7 bg-gradient-to-br from-white/[0.03] to-transparent">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-fit rounded-xl border border-white/10 bg-white/5 p-2.5">
                {iconMap[id] ?? <IconBrain className="h-5 w-5 text-accent-blue" />}
              </div>
              <h3 className="font-harmond text-xl md:text-2xl font-bold text-white">
                {title}
              </h3>
            </div>
            <p className="font-nohemi text-sm text-white/55 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] font-nohemi text-xs text-white/80 hover:border-white/30 hover:text-white transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
});

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full py-28 md:py-40 bg-black"
    >
      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-14 md:mb-20">
          <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
            Technical Stack
          </span>
          <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6">
            Engineering Capabilities
          </h2>
          <p className="font-nohemi text-base md:text-lg text-white/55 max-w-2xl">
            Core disciplines and technologies applied across generative AI,
            machine learning, multimodal systems, backend APIs, and cloud
            infrastructure.
          </p>
        </div>

        {/* Disciplines grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {skillGroups.map((group, idx) => {
            const spanClass =
              idx < 3
                ? "lg:col-span-2"
                : idx < 5
                  ? "lg:col-span-3"
                  : idx === 5
                    ? "lg:col-span-4"
                    : "lg:col-span-2";

            return (
              <SkillGroupCard
                key={group.id}
                id={group.id}
                title={group.title}
                description={group.description}
                skills={group.skills}
                className={spanClass}
              />
            );
          })}
        </ul>
      </div>
    </section>
  );
}
