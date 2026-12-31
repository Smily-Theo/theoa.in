"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import type { ProjectItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  featuredLayout?: boolean;
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-surface">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 700px"
          className="object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent" />
      </div>
    );
  }

  if (project.visualAccent === "dashboard") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-surface bg-tech-grid p-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-border/80 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              {project.title}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
            Preview
          </span>
        </div>

        {/* Mock metric cards */}
        <div className="my-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-sm border border-border bg-background/80 p-2.5">
            <div className="h-1.5 w-10 rounded-full bg-text-secondary/30" />
            <div className="mt-2 h-3.5 w-12 rounded-sm bg-accent/35" />
          </div>
          <div className="rounded-sm border border-border bg-background/80 p-2.5">
            <div className="h-1.5 w-12 rounded-full bg-text-secondary/30" />
            <div className="mt-2 h-3.5 w-10 rounded-sm bg-text-primary/20" />
          </div>
          <div className="rounded-sm border border-border bg-background/80 p-2.5">
            <div className="h-1.5 w-8 rounded-full bg-text-secondary/30" />
            <div className="mt-2 h-3.5 w-14 rounded-sm bg-accent/25" />
          </div>
        </div>

        {/* Mock chart bar rows */}
        <div className="flex flex-1 items-end gap-1.5 rounded-sm border border-border/80 bg-background/70 p-3">
          {[38, 62, 48, 84, 56, 72, 90, 64].map((height, barIdx) => (
            <div
              key={barIdx}
              style={{ height: `${height}%` }}
              className={`flex-1 rounded-t-[2px] ${
                barIdx === 6 ? "bg-accent/65" : "bg-text-secondary/20"
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface bg-tech-grid transition-transform duration-500 ease-out group-hover:scale-[1.02]">
      {/* Architectural corner markers */}
      <span className="absolute top-3 left-3 h-2 w-2 border-t border-l border-accent/40" />
      <span className="absolute top-3 right-3 h-2 w-2 border-t border-r border-accent/40" />
      <span className="absolute bottom-3 left-3 h-2 w-2 border-b border-l border-accent/40" />
      <span className="absolute bottom-3 right-3 h-2 w-2 border-b border-r border-accent/40" />

      {/* Accent-specific minimal geometric pattern */}
      {project.visualAccent === "radar" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="h-44 w-44 rounded-full border border-accent/15" />
          <div className="absolute h-28 w-28 rounded-full border border-dashed border-accent/25" />
        </div>
      ) : null}

      {project.visualAccent === "route" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          fill="none"
        >
          <path
            d="M20 95 C 70 95, 85 30, 140 45 C 175 55, 190 25, 220 25"
            stroke="#91B5A5"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="20" cy="95" r="3.5" fill="#91B5A5" />
          <circle cx="220" cy="25" r="3.5" fill="#F3F3F0" />
        </svg>
      ) : null}

      {project.visualAccent === "nodes" ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 240 120"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          fill="none"
        >
          <line x1="45" y1="35" x2="120" y2="60" stroke="#91B5A5" strokeWidth="1" />
          <line x1="120" y1="60" x2="195" y2="35" stroke="#91B5A5" strokeWidth="1" />
          <line x1="120" y1="60" x2="165" y2="92" stroke="#91B5A5" strokeWidth="1" />
          <circle cx="45" cy="35" r="3" fill="#91B5A5" />
          <circle cx="120" cy="60" r="4" fill="#F3F3F0" />
          <circle cx="195" cy="35" r="3" fill="#91B5A5" />
          <circle cx="165" cy="92" r="3" fill="#91B5A5" />
        </svg>
      ) : null}

      {/* Initials */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-text-primary/85 transition-colors duration-300 group-hover:text-accent">
          {project.initials}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
          {project.technologies[0] ?? "Project"}
        </span>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  featuredLayout = false,
}: ProjectCardProps) {
  const isReversed = featuredLayout && index % 2 === 1;

  if (featuredLayout) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 rounded-sm border border-border bg-surface/60 p-5 sm:p-7 transition-colors duration-300 hover:border-accent/50"
      >
        {/* Visual column */}
        <div
          className={cn(
            "relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border/70 lg:col-span-7",
            isReversed ? "lg:order-2" : "lg:order-1"
          )}
        >
          <ProjectVisual project={project} />
        </div>

        {/* Content column */}
        <div
          className={cn(
            "flex flex-col justify-between gap-6 lg:col-span-5",
            isReversed ? "lg:order-1" : "lg:order-2"
          )}
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Featured — 0{index + 1}
              </span>
              <span className="font-mono text-[11px] text-text-secondary">
                {project.initials}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-text-primary">
              {project.title}
            </h3>

            {project.outcome ? (
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">
                {project.outcome}
              </p>
            ) : null}

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-secondary">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/70">
            <div className="flex flex-wrap items-center gap-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors duration-200 hover:text-accent"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors duration-200 hover:text-text-primary"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  Source
                </a>
              ) : null}
            </div>

            {project.demoNote ? (
              <span className="font-mono text-[11px] text-text-secondary">
                {project.demoNote}
              </span>
            ) : null}
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col justify-between rounded-sm border border-border bg-surface/50 p-5 transition-colors duration-300 hover:border-accent/50 hover:bg-surface"
    >
      <div>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-border/70 mb-5">
          <ProjectVisual project={project} />
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-text-primary">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-text-secondary"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) ? (
          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-border/60">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors duration-200 hover:text-accent"
              >
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors duration-200 hover:text-text-primary"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
