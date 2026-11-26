"use client";

import React, { useEffect, useRef, useState, memo } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/portfolio";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMail,
  IconMapPin,
} from "@tabler/icons-react";

const DottedGlowBackground = memo(function DottedGlowBackground({
  className,
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = canvasRef.current;
    const container = containerRef.current;
    if (!el || !container) return;

    const ctx = el.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let stopped = false;
    let isVisible = false;

    const gap = 16;
    const radius = 1;
    const opacity = 0.4;

    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      el.width = Math.floor(width);
      el.height = Math.floor(height);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible && !raf) {
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.1 }
    );
    io.observe(container);

    let dots: { x: number; y: number; phase: number }[] = [];

    const regenDots = () => {
      dots = [];
      const { width, height } = container.getBoundingClientRect();
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * gap;
          const y = j * gap;
          const phase = Math.random() * Math.PI * 2;
          dots.push({ x, y, phase });
        }
      }
    };

    regenDots();

    const draw = (now: number) => {
      if (stopped || !isVisible) {
        raf = 0;
        return;
      }

      const { width, height } = container.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#3b82f6";

      const time = now / 2000;
      for (const d of dots) {
        const mod = (time + d.phase) % 2;
        const lin = mod < 1 ? mod : 2 - mod;
        const a = 0.1 + 0.5 * lin;

        ctx.globalAlpha = a * opacity;
        ctx.beginPath();
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "absolute", inset: 0 }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
      />
    </div>
  );
});

function FlippingEmail({ email }: { email: string }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <a
      href={`mailto:${email}`}
      className="relative inline-block cursor-pointer perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      data-cursor-hover
    >
      <div
        className="relative preserve-3d transition-transform duration-300"
        style={{
          transform: isFlipped ? "rotateX(180deg)" : "rotateX(0deg)",
        }}
      >
        <div className="font-nohemi text-base md:text-xl text-white/65 hover:text-white transition-colors backface-hidden">
          {email} →
        </div>
        <div
          className="absolute inset-0 font-nohemi text-base md:text-xl text-white backface-hidden"
          style={{ transform: "rotateX(180deg)" }}
        >
          Send Email →
        </div>
      </div>
    </a>
  );
}

export function FooterSection() {
  return (
    <footer id="contact" className="relative w-full bg-black">
      <DottedGlowBackground className="pointer-events-none opacity-20 [mask-image:radial-gradient(ellipse_at_center,white_30%,transparent_80%)]" />

      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 via-transparent to-transparent pointer-events-none" />

      <div className="swiss-container relative z-10 py-20 md:py-32">
        <div className="flex flex-col items-center justify-center text-center w-full">
          <span className="font-nohemi text-xs font-medium uppercase tracking-[0.3em] text-white/40 mb-6">
            Contact
          </span>

          <h2
            className="font-harmond text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[0.95] max-w-4xl mb-6"
            style={{
              textShadow:
                "0 0 100px rgba(59,130,246,0.25), 0 0 200px rgba(139,92,246,0.15)",
            }}
          >
            Let&apos;s Build Something Intelligent.
          </h2>

          <p className="font-nohemi text-base md:text-xl text-white/55 max-w-2xl mb-10 leading-relaxed">
            I am open to AI engineering opportunities, technical collaborations,
            internships, and projects involving Generative AI, Machine Learning,
            intelligent agents, and cloud-based AI systems.
          </p>

          {/* Primary Contact Actions */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              as="a"
              href={`mailto:${personalInfo.email}`}
              strength={0.35}
              className="group"
            >
              <span
                className={cn(
                  "inline-flex items-center gap-2.5 px-8 py-4 rounded-full",
                  "bg-white text-black font-nohemi text-sm font-semibold uppercase tracking-wide",
                  "transition-all duration-300",
                  "group-hover:bg-accent-blue group-hover:text-white",
                  "group-hover:shadow-[0_0_40px_rgba(59,130,246,0.45)]"
                )}
              >
                <IconMail className="w-4 h-4" />
                <span>Email Me</span>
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
              <span className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-white/20 bg-white/[0.04] text-white font-nohemi text-sm font-medium uppercase tracking-wide transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/10">
                <IconDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </span>
            </MagneticButton>
          </div>

          {/* Email & Location */}
          <div className="mt-10 flex flex-col items-center gap-3">
            <FlippingEmail email={personalInfo.email} />
            <div className="inline-flex items-center gap-2 font-nohemi text-sm text-white/50">
              <IconMapPin className="w-4 h-4 text-accent-blue" />
              <span>{personalInfo.location}</span>
              <span className="text-white/25">·</span>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {personalInfo.phone}
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="mt-12 flex items-center gap-6 flex-wrap justify-center">
            <MagneticButton
              as="a"
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.4}
            >
              <span className="inline-flex items-center gap-2 font-nohemi text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-200 px-3 py-2 rounded-full border border-white/10 hover:border-white/30">
                <IconBrandGithub className="w-4 h-4" />
                <span>GitHub</span>
              </span>
            </MagneticButton>

            <MagneticButton
              as="a"
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.4}
            >
              <span className="inline-flex items-center gap-2 font-nohemi text-xs uppercase tracking-widest text-white/60 hover:text-white transition-colors duration-200 px-3 py-2 rounded-full border border-white/10 hover:border-white/30">
                <IconBrandLinkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Copyright & Required Template License Notice */}
      <div className="relative z-10 w-full py-8 border-t border-white/10">
        <div className="swiss-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p className="font-nohemi text-xs text-white/45">
              © {new Date().getFullYear()} {personalInfo.name}. All rights
              reserved.
            </p>
            <p className="font-nohemi text-xs text-white/35">
              Built on Pitch Black Swiss template (MIT License, dev-sufyaan)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
