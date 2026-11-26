"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { cn } from "@/lib/utils";
import { useLenis } from "@/components/lenis-provider";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { personalInfo } from "@/data/portfolio";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // Smooth scroll to section using Lenis
  const scrollToSection = useCallback(
    (e: React.MouseEvent, href: string) => {
      e.preventDefault();
      setMobileMenuOpen(false);

      if (href === "#") {
        lenis?.scrollTo(0, { duration: 1.2 });
        if (!lenis) window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const targetId = href.replace("#", "");
      const targetElement = document.getElementById(targetId);

      if (targetElement && lenis) {
        lenis.scrollTo(targetElement, {
          offset: -90,
          duration: 1.2,
        });
      } else if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis]
  );

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setVisible(true);
        setScrolled(false);
        lastScrollY.current = currentScrollY;
        return;
      }

      setScrolled(true);

      if (currentScrollY < lastScrollY.current) {
        setVisible(true);
      } else if (!mobileMenuOpen) {
        setVisible(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileMenuOpen]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      className={cn(
        "fixed top-4 md:top-6 inset-x-0 mx-auto z-[5000] w-fit max-w-[95vw]",
        "transition-all duration-300 ease-out",
        visible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0",
        className
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center gap-1 px-2 py-2 rounded-full",
          "border border-white/10",
          "transition-all duration-300",
          scrolled || mobileMenuOpen
            ? "bg-black/80 backdrop-blur-xl shadow-lg shadow-black/40"
            : "bg-black/40 backdrop-blur-md"
        )}
      >
        {/* Logo with magnetic effect */}
        <MagneticButton
          as="a"
          href="#"
          onClick={(e) => scrollToSection(e, "#")}
          strength={0.3}
          aria-label="Back to top"
        >
          <span className="px-4 py-2 font-harmond text-lg font-bold tracking-tight text-white block">
            {personalInfo.shortName}
          </span>
        </MagneticButton>

        {/* Nav items with magnetic effect (desktop) */}
        <div className="hidden lg:flex items-center gap-0.5">
          {navItems.map((navItem) => (
            <MagneticButton
              key={navItem.link}
              as="a"
              href={navItem.link}
              onClick={(e) => scrollToSection(e, navItem.link)}
              strength={0.25}
            >
              <span
                className={cn(
                  "relative px-3.5 py-2 text-xs font-nohemi font-medium uppercase tracking-widest",
                  "text-white/60 hover:text-white transition-colors duration-200",
                  "hover:bg-white/5 rounded-full block whitespace-nowrap"
                )}
              >
                {navItem.name}
              </span>
            </MagneticButton>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden px-3 py-2 text-xs font-nohemi uppercase tracking-widest text-white/70 hover:text-white rounded-full hover:bg-white/5 transition-colors"
        >
          {mobileMenuOpen ? "Close" : "Menu"}
        </button>

        {/* CTA Button with magnetic effect */}
        <MagneticButton
          as="a"
          href="#contact"
          onClick={(e) => scrollToSection(e, "#contact")}
          strength={0.35}
        >
          <span
            className={cn(
              "ml-1 px-4 md:px-5 py-2 rounded-full block whitespace-nowrap",
              "bg-white text-black font-nohemi text-xs md:text-sm font-semibold uppercase tracking-wide",
              "hover:bg-white/90 transition-colors duration-200"
            )}
          >
            Get in Touch
          </span>
        </MagneticButton>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-3 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navItems.map((navItem) => (
              <a
                key={navItem.link}
                href={navItem.link}
                onClick={(e) => scrollToSection(e, navItem.link)}
                className="px-4 py-2.5 rounded-xl text-xs font-nohemi font-medium uppercase tracking-widest text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              >
                {navItem.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
