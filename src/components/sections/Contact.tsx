"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Contact() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <section
        id="contact"
        className="mx-auto max-w-6xl border-t border-border px-5 py-20 sm:px-8 sm:py-28"
      >
        <SectionHeading number="08" label="CONTACT" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {portfolio.contact.heading}
          </h2>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-text-secondary">
            {portfolio.contact.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              href={`mailto:${portfolio.personal.email}`}
              variant="primary"
              size="lg"
            >
              <Mail className="h-4 w-4" />
              {portfolio.personal.email}
              <ArrowUpRight className="h-4 w-4" />
            </Button>

            {portfolio.social.whatsapp ? (
              <Button
                href={portfolio.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <MessageCircle className="h-4 w-4 text-accent" />
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            ) : null}
          </div>

          <div className="mt-10">
            <SocialLinks showLabels />
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-display text-sm font-semibold text-text-primary">
              {portfolio.personal.shortName}
            </span>
            <span className="text-text-secondary/50">/</span>
            <span className="font-mono text-xs text-text-secondary">
              {portfolio.personal.role}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-text-secondary">
            <span>
              © {currentYear} {portfolio.personal.name}
            </span>
            <span className="text-text-secondary/40">·</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-text-primary transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
