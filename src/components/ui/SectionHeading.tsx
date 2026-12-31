"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  label: string;
  title?: string;
  className?: string;
}

export function SectionHeading({
  number,
  label,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn("mb-12 md:mb-16", className)}
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-accent">
          {number}
        </span>
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-text-secondary">
          — {label}
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>
      {title ? (
        <h2 className="mt-6 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-text-primary">
          {title}
        </h2>
      ) : null}
    </motion.div>
  );
}
