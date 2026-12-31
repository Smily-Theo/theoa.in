"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, FileDown } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { ParticlePortrait } from "@/components/intro/ParticlePortrait";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroProps {
  hasPortrait: boolean;
  hasResume: boolean;
}

export function Hero({ hasPortrait, hasResume }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = portfolio.personal.roles;

  useEffect(() => {
    if (prefersReducedMotion || roles.length <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, roles.length]);

  const resumeHref = hasResume
    ? portfolio.personal.resume
    : `mailto:${portfolio.personal.email}?subject=${encodeURIComponent("Resume Request — Theo A")}`;

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28"
    >
      {/* Oversized Display Heading */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-border pb-8 sm:pb-10"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.22em] text-text-secondary">
          <span>{portfolio.personal.eyebrow}</span>
          {portfolio.personal.availability ? (
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {portfolio.personal.availabilityText}
            </span>
          ) : null}
        </div>

        <h1 className="font-display text-[clamp(3.25rem,13vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.045em] text-text-primary select-none">
          {portfolio.personal.heroTitle}
        </h1>
      </motion.div>

      {/* Main Hero Grid */}
      <div className="mt-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Role Rotator, Welcome Line, CTAs, Social */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          {/* Role Rotator */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
              Focus /
            </span>
            <div className="relative h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="block font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-accent"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Welcome Line */}
          <p className="mt-6 max-w-2xl text-lg sm:text-xl md:text-2xl font-normal leading-relaxed tracking-tight text-text-primary/95">
            {portfolio.personal.welcomeLine}
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <Button href="#projects" variant="primary" size="lg">
              View My Work
              <ArrowDownRight className="h-4 w-4" />
            </Button>

            <Button href="#contact" variant="secondary" size="lg">
              Contact Me
            </Button>

            <Button
              href={resumeHref}
              download={hasResume ? "Theo-A-Resume.pdf" : undefined}
              variant="ghost"
              size="lg"
            >
              <FileDown className="h-4 w-4" />
              {hasResume ? "Download Resume" : "Request Resume"}
            </Button>
          </div>

          {/* Social Links */}
          <div className="mt-12 pt-8 border-t border-border/70 flex flex-wrap items-center justify-between gap-4">
            <SocialLinks showLabels />
            <span className="font-mono text-xs text-text-secondary">
              {portfolio.personal.location}
            </span>
          </div>
        </motion.div>

        {/* Right Column: Particle Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-start lg:col-span-5 lg:justify-end"
        >
          <ParticlePortrait hasPortrait={hasPortrait} />
        </motion.div>
      </div>
    </section>
  );
}
