"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="02" label="SKILLS" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.45,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-sm border border-border bg-surface/40 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-surface/80"
          >
            <div className="flex items-center justify-between border-b border-border/70 pb-3 mb-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {group.category}
              </h3>
              <span className="font-mono text-[11px] text-text-secondary">
                0{idx + 1}
              </span>
            </div>

            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-sm border border-border bg-background/70 px-3 py-1.5 text-sm text-text-primary transition-colors duration-200 hover:border-accent/50 hover:text-accent"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
