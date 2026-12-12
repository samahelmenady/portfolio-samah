"use client";

import React, { useState, useEffect, useCallback } from "react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { projects, type ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import {
  IconBrandGithub,
  IconExternalLink,
  IconArrowUpRight,
  IconX,
  IconCheck,
  IconInfoCircle,
} from "@tabler/icons-react";

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[6000] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#070707] p-6 md:p-10 shadow-2xl"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="sticky top-0 float-right z-10 p-2.5 rounded-full border border-white/15 bg-black/80 text-white/70 hover:text-white hover:border-white/40 transition-colors"
        >
          <IconX className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-12">
          <span className="font-nohemi text-xs uppercase tracking-[0.25em] text-accent-blue block mb-2">
            Project {project.number} · {project.category}
          </span>
          <h3
            id={`modal-title-${project.id}`}
            className="font-harmond text-3xl md:text-5xl font-bold text-white mb-2"
          >
            {project.title}
          </h3>
          <p className="font-nohemi text-base md:text-lg text-white/60">
            {project.subtitle}
          </p>
        </div>

        {/* Screenshot */}
        <div className="relative w-full max-h-[65vh] rounded-xl overflow-hidden border border-white/10 bg-[#050505] flex items-center justify-center mb-8">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full max-h-[65vh] object-contain"
          />
        </div>

        {/* Action links */}
        <div className="flex flex-wrap gap-3 mb-8">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-nohemi text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            <IconBrandGithub className="w-4 h-4" />
            <span>GitHub Repository</span>
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-accent-blue/60 bg-accent-blue/15 text-white font-nohemi text-sm font-medium hover:bg-accent-blue/25 transition-colors"
            >
              <IconExternalLink className="w-4 h-4" />
              <span>Live Application</span>
            </a>
          )}
        </div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-5 rounded-xl border border-white/10 bg-white/[0.02]">
            <h4 className="font-nohemi text-xs uppercase tracking-[0.2em] text-white/45 mb-2">
              Problem Addressed
            </h4>
            <p className="font-nohemi text-sm md:text-base text-white/75 leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-white/10 bg-white/[0.02]">
            <h4 className="font-nohemi text-xs uppercase tracking-[0.2em] text-white/45 mb-2">
              Technical Solution
            </h4>
            <p className="font-nohemi text-sm md:text-base text-white/75 leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Technical Workflow */}
        <div className="mb-8">
          <h4 className="font-nohemi text-xs uppercase tracking-[0.2em] text-white/45 mb-3">
            System Workflow
          </h4>
          <div className="flex flex-wrap items-center gap-2">
            {project.workflow.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.04] font-nohemi text-xs md:text-sm text-white/85">
                  {step}
                </span>
                {idx < project.workflow.length - 1 && (
                  <span className="text-white/30 text-xs">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Key Capabilities */}
        <div className="mb-8">
          <h4 className="font-nohemi text-xs uppercase tracking-[0.2em] text-white/45 mb-3">
            Key Capabilities
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {project.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 font-nohemi text-sm text-white/75"
              >
                <IconCheck className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Research Note or Disclaimer if present */}
        {(project.researchNote || project.disclaimer) && (
          <div className="mb-8 p-4 rounded-xl border border-white/15 bg-white/[0.03] flex items-start gap-3">
            <IconInfoCircle className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" />
            <p className="font-nohemi text-xs md:text-sm text-white/70 leading-relaxed">
              {project.researchNote || project.disclaimer}
            </p>
          </div>
        )}

        {/* Tech Stack & Highlight */}
        <div className="pt-6 border-t border-white/10 space-y-4">
          <div>
            <h4 className="font-nohemi text-xs uppercase tracking-[0.2em] text-white/45 mb-3">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.04] font-nohemi text-xs text-white/75"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <p className="font-nohemi text-xs md:text-sm text-white/50">
            <span className="text-white/80 font-medium">Engineering Focus: </span>
            {project.highlight}
          </p>
        </div>
      </div>
    </div>
  );
}

export function WorksSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const handleOpen = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section id="work" className="relative w-full py-28 md:py-40 bg-black">
      <div className="absolute inset-0 bg-gradient-radial from-white/[0.02] via-transparent to-transparent" />

      <div className="swiss-container relative z-10">
        {/* Section header */}
        <div className="mb-16 md:mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 block mb-4">
                Selected Projects
              </span>
              <h2 className="font-harmond text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
                AI Systems
              </h2>
            </div>

            <p className="font-nohemi text-base md:text-lg text-white/55 max-w-md">
              Five end-to-end engineering projects spanning multimodal medical
              AI, multi-agent systems, computer vision, speech analytics, and
              machine learning platforms.
            </p>
          </div>

          <div className="mt-8 h-px bg-gradient-to-r from-white/20 via-white/5 to-transparent" />
        </div>

        {/* 5 Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, idx) => {
            const isFeaturedWide = idx === 0;
            return (
              <article
                key={project.id}
                className={cn(
                  "group relative rounded-2xl border border-white/10 bg-black-50 p-2 md:p-3 transition-colors duration-300 hover:border-white/20",
                  isFeaturedWide && "lg:col-span-2"
                )}
              >
                <GlowingEffect
                  spread={40}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={2}
                />

                <div
                  className={cn(
                    "relative h-full rounded-xl overflow-hidden bg-gradient-to-br from-white/[0.03] to-transparent p-5 md:p-7 flex flex-col justify-between gap-6",
                    isFeaturedWide && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                  )}
                >
                  {/* Screenshot */}
                  <div
                    className={cn(
                      "relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-[#050505] flex items-center justify-center",
                      isFeaturedWide && "lg:col-span-6"
                    )}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 font-nohemi text-[11px] uppercase tracking-widest text-white/80">
                      {project.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={cn(
                      "flex flex-col justify-between flex-1 space-y-4",
                      isFeaturedWide && "lg:col-span-6"
                    )}
                  >
                    <div>
                      <span className="font-nohemi text-[11px] font-medium uppercase tracking-[0.22em] text-accent-blue block mb-2">
                        {project.category}
                      </span>
                      <h3 className="font-harmond text-2xl md:text-3xl font-bold text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="font-nohemi text-sm font-medium text-white/75 mb-3">
                        {project.subtitle}
                      </p>
                      <p className="font-nohemi text-sm text-white/60 leading-relaxed">
                        {project.overview}
                      </p>
                    </div>

                    {/* Tech stack preview */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] font-nohemi text-[11px] text-white/70"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 6 && (
                        <span className="px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] font-nohemi text-[11px] text-white/45">
                          +{project.techStack.length - 6} more
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => handleOpen(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black font-nohemi text-xs font-semibold uppercase tracking-wide hover:bg-accent-blue hover:text-white transition-colors"
                      >
                        <span>Case Study</span>
                        <IconArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-white/80 font-nohemi text-xs font-medium uppercase tracking-wide hover:border-white/40 hover:text-white transition-colors"
                      >
                        <IconBrandGithub className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-accent-blue/50 bg-accent-blue/10 text-white font-nohemi text-xs font-medium uppercase tracking-wide hover:bg-accent-blue/25 transition-colors"
                        >
                          <IconExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleClose} />
      )}
    </section>
  );
}
