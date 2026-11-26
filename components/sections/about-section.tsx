"use client";

import React, { memo } from "react";
import { EncryptedText } from "@/components/ui/encrypted-text";
import { cn } from "@/lib/utils";
import { aboutContent } from "@/data/portfolio";

const GlowText = memo(function GlowText({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline transition-all duration-300 hover:text-white",
        className
      )}
      onMouseEnter={(e) => {
        (e.target as HTMLElement).style.textShadow =
          "0 0 20px rgba(255,255,255,0.35)";
      }}
      onMouseLeave={(e) => {
        (e.target as HTMLElement).style.textShadow = "none";
      }}
      data-cursor-hover
    >
      {children}
    </span>
  );
});

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-28 md:py-40 bg-black"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02]" />

      <div className="swiss-container relative z-10">
        <div className="swiss-grid">
          {/* Section label */}
          <div className="col-span-4 md:col-span-2 lg:col-span-3 mb-10 md:mb-0">
            <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40">
              About Me
            </span>
            <div className="mt-4 w-12 h-px bg-white/20" />
          </div>

          {/* Main content */}
          <div className="col-span-4 md:col-span-6 lg:col-span-9">
            <h2 className="font-harmond text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-10">
              <EncryptedText
                text={aboutContent.headline}
                encryptedClassName="text-white/30"
                revealedClassName="text-white"
                revealDelayMs={35}
              />
            </h2>

            {/* Concise bio paragraphs */}
            <div className="space-y-6 font-nohemi text-[17px] md:text-[19px] leading-[1.8] tracking-[-0.01em] font-light text-white/70 max-w-3xl">
              <p>
                I am a{" "}
                <GlowText className="text-white font-medium">
                  Generative AI Engineer
                </GlowText>{" "}
                with a background in Artificial Intelligence, Machine Learning,
                and Data Science. My work focuses on developing intelligent
                systems that combine large language models,
                retrieval-augmented generation, multimodal AI, and agentic
                workflows.
              </p>

              <p>
                I approach AI engineering as an{" "}
                <GlowText className="text-white font-medium">
                  end-to-end discipline
                </GlowText>
                , from data preparation, model experimentation, and evaluation
                to API development, system integration, containerization, and
                cloud deployment.
              </p>

              <p>
                Through hands-on projects and professional training, I have
                worked across{" "}
                <GlowText className="text-white font-medium">
                  healthcare AI, intelligent shopping assistants, interior
                  design, customer support analytics, and real estate
                  intelligence
                </GlowText>
                .
              </p>

              <p>
                I am particularly interested in building reliable, explainable,
                and practical AI applications that bridge the gap between
                research and real-world software.
              </p>
            </div>

            {/* Grounded Engineering Pillars */}
            <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {aboutContent.corePillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="p-4 rounded-xl border border-white/10 bg-white/[0.02]"
                >
                  <div className="font-nohemi text-[11px] uppercase tracking-[0.25em] text-white/40 mb-1.5">
                    {pillar.label}
                  </div>
                  <div className="font-nohemi text-sm md:text-base font-medium text-white">
                    {pillar.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
