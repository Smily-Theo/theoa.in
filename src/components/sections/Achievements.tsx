"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="05" label="ACHIEVEMENTS" />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {portfolio.achievements.map((item, idx) => (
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
            className="flex flex-col justify-between rounded-sm border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/50"
          >
            <div>
              <div className="flex items-center justify-between border-b border-border/70 pb-3 mb-5">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                  {item.number}
                </span>
                {item.meta ? (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                    {item.meta}
                  </span>
                ) : null}
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-text-primary">
                {item.title}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {item.highlights.map((line, lineIdx) => (
                  <li
                    key={lineIdx}
                    className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-text-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {item.certificateUrl ? (
              <div className="mt-6 border-t border-border/60 pt-3">
                <a
                  href={item.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors hover:text-accent"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View Certificate
                </a>
              </div>
            ) : null}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
