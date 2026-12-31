"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="04" label="EXPERIENCE" />

      <div className="relative pl-6 sm:pl-10">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-1.5 sm:left-3 w-px bg-border"
        />

        <div className="space-y-10">
          {portfolio.experience.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[33px] top-2 h-2.5 w-2.5 rounded-full border border-accent bg-background transition-colors duration-200 group-hover:bg-accent"
              />

              <div className="rounded-sm border border-border bg-surface/40 p-5 sm:p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-surface/70">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-text-primary">
                    {item.role}
                    {item.organization ? (
                      <span className="text-text-secondary font-normal">
                        {" "}
                        — {item.organization}
                      </span>
                    ) : null}
                  </h3>

                  {item.period ? (
                    <span className="font-mono text-xs uppercase tracking-wider text-accent shrink-0">
                      {item.period}
                    </span>
                  ) : null}
                </div>

                {item.description ? (
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                ) : null}

                {item.link ? (
                  <div className="mt-4">
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors hover:text-accent"
                    >
                      {item.link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
