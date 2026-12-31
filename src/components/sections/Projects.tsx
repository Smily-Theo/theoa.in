"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  const featuredProjects = portfolio.projects.filter((p) => p.featured);
  const supportingProjects = portfolio.projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="03" label="SELECTED WORK" />

      {/* Featured Projects */}
      <div className="space-y-8">
        {featuredProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            featuredLayout
          />
        ))}
      </div>

      {/* Supporting Projects */}
      {supportingProjects.length > 0 ? (
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
              Additional Projects
            </span>
            <div className="h-px flex-1 bg-border/70" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {supportingProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                featuredLayout={false}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
