"use client";

import React, { memo, useEffect, useState, useCallback } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { useLenis } from "@/components/lenis-provider";
import { heroContent, personalInfo } from "@/data/portfolio";
import {
  IconArrowDown,
  IconDownload,
  IconMail,
} from "@tabler/icons-react";

// Noisy grid background with white lines
const NoiseGridBackground = memo(function NoiseGridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base grid pattern */}
      <div className="absolute inset-0 hero-grid-pattern" />

      {/* Animated grid lines overlay */}
      <div className="absolute inset-0">
        <svg
          className="absolute inset-0 w-full h-full opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="smallGrid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.5"
              />
            </pattern>
            <pattern
              id="largeGrid"
              width="200"
              height="200"
              patternUnits="userSpaceOnUse"
            >
              <rect width="200" height="200" fill="url(#smallGrid)" />
              <path
                d="M 200 0 L 0 0 0 200"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="1"
              />
            </pattern>

            <filter id="gridGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="100%" height="100%" fill="url(#largeGrid)" />

          <g filter="url(#gridGlow)" className="animate-grid-pulse">
            <line
              x1="0"
              y1="25%"
              x2="100%"
              y2="25%"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="50%"
              x2="100%"
              y2="50%"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="75%"
              x2="100%"
              y2="75%"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          </g>

          <g filter="url(#gridGlow)" className="animate-grid-pulse-delayed">
            <line
              x1="25%"
              y1="0"
              x2="25%"
              y2="100%"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <line
              x1="50%"
              y1="0"
              x2="50%"
              y2="100%"
              stroke="rgba(255,255,255,0.03)"
              strokeWidth="1"
            />
            <line
              x1="75%"
              y1="0"
              x2="75%"
              y2="100%"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          </g>

          <g className="animate-grid-intersect">
            <circle cx="25%" cy="25%" r="3" fill="rgba(255,255,255,0.1)" />
            <circle cx="75%" cy="25%" r="2" fill="rgba(255,255,255,0.08)" />
            <circle cx="25%" cy="75%" r="2" fill="rgba(255,255,255,0.08)" />
            <circle cx="75%" cy="75%" r="3" fill="rgba(255,255,255,0.1)" />
            <circle cx="50%" cy="50%" r="4" fill="rgba(255,255,255,0.06)" />
          </g>
        </svg>
      </div>

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Subtle gradient overlays for depth */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.03) 0%, transparent 50%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(59,130,246,0.04) 0%, transparent 50%)",
        }}
      />
    </div>
  );
});

// Animated corner brackets
const CornerBrackets = memo(function CornerBrackets() {
  return (
    <>
      <div className="hidden sm:block absolute top-8 left-8 md:top-16 md:left-16 w-12 h-12 md:w-20 md:h-20">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-white/30 to-transparent" />
        <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <div className="hidden sm:block absolute top-8 right-8 md:top-16 md:right-16 w-12 h-12 md:w-20 md:h-20">
        <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-l from-white/30 to-transparent" />
        <div className="absolute top-0 right-0 w-[2px] h-full bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      <div className="hidden sm:block absolute bottom-8 left-8 md:bottom-16 md:left-16 w-12 h-12 md:w-20 md:h-20">
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-white/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-[2px] h-full bg-gradient-to-t from-white/30 to-transparent" />
      </div>

      <div className="hidden sm:block absolute bottom-8 right-8 md:bottom-16 md:right-16 w-12 h-12 md:w-20 md:h-20">
        <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-l from-white/30 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[2px] h-full bg-gradient-to-t from-white/30 to-transparent" />
      </div>
    </>
  );
});

export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollTo = useCallback(
    (e: React.MouseEvent, targetId: string) => {
      e.preventDefault();
      const el = document.getElementById(targetId);
      if (el && lenis) {
        lenis.scrollTo(el, { offset: -80, duration: 1.2 });
      } else if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black pt-24 pb-12 md:pt-24 md:pb-14">
      <NoiseGridBackground />
      <CornerBrackets />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20 pointer-events-none" />

      {/* Vignette effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      <div className="relative z-10 swiss-container w-full">
        <div
          className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
          }}
        >
          {/* Identity badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm mb-5">
            <span className="h-2 w-2 rounded-full bg-accent-blue animate-pulse" />
            <span className="font-nohemi text-xs md:text-sm font-medium uppercase tracking-[0.22em] text-white/80">
              {heroContent.title}
            </span>
          </div>

          {/* Main headline: Personal Name */}
          <h1
            className="font-harmond text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.75rem] font-bold tracking-tight leading-[0.95] text-white mb-4 lg:whitespace-nowrap"
            style={{
              textShadow: "0 0 80px rgba(255,255,255,0.12)",
            }}
          >
            {heroContent.name}.
          </h1>

          {/* Elegant tagline below name */}
          <p className="font-harmond text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-white/85 mb-5">
            {heroContent.headline}
          </p>

          {/* Supporting description */}
          <p className="font-nohemi text-sm sm:text-base md:text-lg text-white/60 max-w-2xl leading-relaxed mb-8">
            {heroContent.description}
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              as="a"
              href="#work"
              onClick={(e) => scrollTo(e, "work")}
              strength={0.3}
              className="group"
            >
              <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black font-nohemi text-sm font-semibold uppercase tracking-wide transition-all duration-300 group-hover:bg-accent-blue group-hover:text-white group-hover:shadow-[0_0_30px_rgba(59,130,246,0.45)]">
                <span>Explore My Work</span>
                <IconArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.25}
              className="group"
            >
              <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/20 bg-white/[0.04] text-white font-nohemi text-sm font-medium uppercase tracking-wide transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/10">
                <IconDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => scrollTo(e, "contact")}
              strength={0.25}
              className="group"
            >
              <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/15 text-white/80 font-nohemi text-sm font-medium uppercase tracking-wide transition-all duration-300 group-hover:border-white/40 group-hover:text-white">
                <IconMail className="w-4 h-4" />
                <span>Get in Touch</span>
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
