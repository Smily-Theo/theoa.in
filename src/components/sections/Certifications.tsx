"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import {
  portfolio,
  type CertificationCategory,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORIES: Array<"All" | CertificationCategory> = [
  "All",
  "Internships",
  "Courses",
  "Hackathons",
];

const INITIAL_VISIBLE_COUNT = 8;

export function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | CertificationCategory
  >("All");
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selectedCategory === "All"
      ? portfolio.certifications
      : portfolio.certifications.filter((c) => c.category === selectedCategory);

  const displayed =
    showAll || selectedCategory !== "All"
      ? filtered
      : filtered.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      id="certifications"
      className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
    >
      <SectionHeading number="06" label="CERTIFICATIONS" />

      {/* Category Filter Tabs (shown only when there are more than 4 certifications) */}
      {portfolio.certifications.length > 4 ? (
        <div
          role="tablist"
          aria-label="Filter certifications by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === "All"
                ? portfolio.certifications.length
                : portfolio.certifications.filter((c) => c.category === category)
                    .length;

            if (category !== "All" && count === 0) return null;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border bg-surface/40 text-text-secondary hover:border-accent/40 hover:text-text-primary"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="divide-y divide-border border-y border-border">
        {displayed.map((cert, idx) => {
          const hasLinks = Boolean(
            cert.credentialUrl || cert.pdfUrl || cert.image
          );

          return (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx, 6) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col gap-4 px-2 py-5 transition-colors hover:bg-surface/30 sm:flex-row sm:items-center sm:justify-between sm:px-4"
            >
              <div className="flex items-start gap-4">
                <span className="mt-1 font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                {cert.image ? (
                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative h-12 w-16 shrink-0 overflow-hidden rounded-sm border border-border bg-surface transition-colors hover:border-accent/60"
                  >
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </a>
                ) : null}

                <div>
                  <h3 className="font-display text-base sm:text-lg font-medium tracking-tight text-text-primary">
                    {cert.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-wider text-text-secondary">
                    {cert.issuer}
                    {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                  </p>
                </div>
              </div>

              {hasLinks ? (
                <div className="flex flex-wrap items-center gap-4 pl-8 sm:pl-0 shrink-0">
                  {cert.pdfUrl ? (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors hover:text-text-primary"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Certificate
                    </a>
                  ) : null}

                  {cert.image && !cert.pdfUrl ? (
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary transition-colors hover:text-text-primary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      View
                    </a>
                  ) : null}

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:text-text-primary"
                    >
                      Credential
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </motion.article>
          );
        })}
      </div>

      {selectedCategory === "All" &&
      filtered.length > INITIAL_VISIBLE_COUNT ? (
        <div className="mt-8 flex justify-start">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-sm border border-border bg-surface px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-text-primary transition-colors hover:border-accent/60 hover:text-accent cursor-pointer"
          >
            {showAll
              ? "Show fewer"
              : `View all ${filtered.length} certificates`}
          </button>
        </div>
      ) : null}
    </section>
  );
}
