"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, MapPin, Music, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const FEATURE_ICONS: Record<string, typeof Music> = {
  Music: Music,
  Countdowns: Calendar,
  Galleries: ImageIcon,
  Maps: MapPin,
  RSVP: CheckCircle2,
};

export function InviteKart() {
  const data = portfolio.inviteKart;

  return (
    <section
      id="invitekart"
      className="mx-auto max-w-6xl border-t border-border px-5 pt-12 pb-20 sm:px-8 sm:pt-14 sm:pb-24"
    >
      <SectionHeading
        number={data.sectionNumber}
        label={data.sectionLabel}
        className="mb-8 md:mb-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-sm border border-accent/25 bg-gradient-to-br from-surface via-surface to-accent/[0.06] p-6 sm:p-10 md:p-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <span className="inline-block rounded-sm border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Independent Venture
            </span>

            <h2 className="mt-6 font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              {data.heading}
            </h2>

            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-text-secondary">
              {data.description}
            </p>

            {/* Feature Pills */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {data.features.map((feature) => {
                const Icon = FEATURE_ICONS[feature];
                return (
                  <span
                    key={feature}
                    className="inline-flex items-center gap-2 rounded-sm border border-border bg-background/70 px-3 py-1.5 font-mono text-xs text-text-primary"
                  >
                    {Icon ? (
                      <Icon className="h-3.5 w-3.5 text-accent" />
                    ) : null}
                    {feature}
                  </span>
                );
              })}
            </div>

            <div className="mt-9">
              <Button
                href={data.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
              >
                {data.ctaLabel}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Editorial Invitation Frame / Preview */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            {data.previewImage ? (
              <div className="relative aspect-[9/14] w-full max-w-[280px] overflow-hidden rounded-sm border border-border bg-background">
                <Image
                  src={data.previewImage}
                  alt="InviteKart digital invitation preview"
                  fill
                  sizes="280px"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="relative w-full max-w-[290px] rounded-sm border border-border bg-background/90 p-6">
                <div className="flex items-center justify-between border-b border-border/70 pb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    Digital Invitations
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </div>

                <div className="my-8 border border-dashed border-accent/30 bg-surface/60 p-6 text-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-text-secondary">
                    Digital Celebration
                  </p>
                  <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-text-primary">
                    One Link.
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    Every detail, curated.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                  <div className="rounded-sm border border-border/70 py-2 text-center">
                    RSVP
                  </div>
                  <div className="rounded-sm border border-border/70 py-2 text-center">
                    Maps
                  </div>
                  <div className="rounded-sm border border-border/70 py-2 text-center">
                    Music
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
