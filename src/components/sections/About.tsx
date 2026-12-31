"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const quickFacts = [
    { label: "Location", value: "Dindigul, Tamil Nadu" },
    { label: "Education", value: portfolio.personal.education },
    { label: "College", value: portfolio.personal.college },
    { label: "Current status", value: portfolio.personal.currentStatus },
    {
      label: "Availability",
      value: portfolio.personal.availability
        ? portfolio.personal.availabilityText
        : "Currently unavailable",
      highlight: portfolio.personal.availability,
    },
  ];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="01" label="ABOUT" />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-5 lg:col-span-7"
        >
          {portfolio.personal.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-lg leading-relaxed text-text-secondary first:text-text-primary first:text-lg first:sm:text-xl"
            >
              {paragraph}
            </p>
          ))}
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-sm border border-border bg-surface/50 p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-5">
              Quick Facts
            </h3>
            <dl className="divide-y divide-border/70">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-1"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-secondary">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-text-primary flex items-center gap-2">
                    {fact.highlight ? (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                    ) : null}
                    <span className={fact.highlight ? "text-accent" : ""}>
                      {fact.value}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
